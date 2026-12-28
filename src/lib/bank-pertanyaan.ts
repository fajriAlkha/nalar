import type { Aspek, Jawaban } from "./tipe";

export interface HasilTanya {
  aspek: Aspek;
  pertanyaan: string;
  sumber: "ai" | "contoh";
}

export interface MasukanTanya {
  soal: string;
  jawaban: Jawaban;
  putaran: { aspek: Aspek; pertanyaan: string; tanggapan: string }[];
}

export const BATAS = { bagian: 800, soal: 300, tanggapan: 800, putaran: 1 };
const ASPEK: Aspek[] = ["bukti", "alasan", "dampak", "sudut_pandang"];

const MUTLAK =
  /(?:\b(?:solusi|cara|pilihan)\s+)?(?:\bsatu-satunya\b|\bterbaik\b|\bpaling \w+\b|\bsemua(?:nya)?\b|\bselalu\b|\bpasti\b|\btidak (?:pernah|mungkin)\b|\bmustahil\b)/i;
const SUMBER_BUKTI =
  /\b(di|dari|menurut|saat|ketika|setiap|pernah|melihat|kulihat|data|catatan|berita|laporan|hasil|contoh(?:nya)?)\b/i;
const PIHAK =
  /\b(pedagang|penjual|pembeli|warga|masyarakat|petani|nelayan|pemulung|petugas|pabrik|orang tua|keluarga|ibu\w*|tetangga|siswa|konsumen|pemerintah)\b/i;
const PEMBANDING = /\b(selain|alternatif|dibanding\w*|daripada|tetapi|namun|walaupun|meskipun|jika|asalkan|sedangkan)\b/i;
const MINTA_JAWABAN = /\b(apa jawabannya|(?:kasih|beri|berikan|minta|buatkan|tuliskan) (?:\w+ )?jawaban|jawabkan)\b/i;

export function kutip(teks: string, maks = 12) {
  const kata = teks.trim().split(/\s+/);
  const potong = kata.slice(0, maks).join(" ").replace(/[.,;:!?“”"]+$/, "").replace(/[“”"]/g, "");
  return `“${potong}${kata.length > maks ? " …" : ""}”`;
}

/** Bank pertanyaan lokal. Dipilih berdasarkan bagian yang paling lemah dari jawaban siswa. */
export function pertanyaanCadangan({ jawaban, putaran }: MasukanTanya): HasilTanya {
  const sudah = new Set(putaran.map((p) => p.aspek));
  const { klaim, alasan, bukti } = jawaban;
  const gabung = `${klaim} ${alasan} ${putaran.map((p) => p.tanggapan).join(" ")}`;
  const kataBukti = bukti.trim().split(/\s+/).filter(Boolean).length;
  const calon: [Aspek, string][] = [];

  if (MINTA_JAWABAN.test(`${klaim} ${alasan} ${bukti}`))
    calon.push(["alasan", "Sebelum sampai ke jawabannya, apa yang sudah kamu ketahui tentang hal ini dari pengalamanmu sendiri?"]);

  const mutlak = `${klaim} ${alasan}`.match(MUTLAK)?.[0].trim();
  if (mutlak)
    calon.push([
      "alasan",
      /terbaik|paling/i.test(mutlak)
        ? `Kamu menulis “${mutlak}”. Dibandingkan dengan cara apa saja kamu menilainya begitu?`
        : `Kamu menulis “${mutlak}”. Dalam keadaan apa hal itu bisa tidak berlaku?`,
    ]);

  if (kataBukti < 4)
    calon.push(["bukti", `Kamu menulis ${kutip(klaim)}. Apa yang pernah kamu lihat atau baca sehingga kamu yakin?`]);
  else if (!SUMBER_BUKTI.test(bukti))
    calon.push(["bukti", `Tentang ${kutip(bukti)}, bagaimana orang lain bisa mengecek bahwa itu benar?`]);

  if (!PIHAK.test(gabung))
    calon.push(["dampak", `Pendapatmu: ${kutip(klaim)}. Kalau itu dijalankan, siapa yang paling merasakan akibatnya?`]);
  if (!PEMBANDING.test(gabung))
    calon.push(["sudut_pandang", `Apa yang mungkin dikatakan orang yang tidak setuju dengan ${kutip(klaim)}?`]);

  calon.push(
    ["bukti", `Kamu memakai bukti ${kutip(bukti || klaim)}. Seberapa sering hal itu terjadi, dan di mana saja?`],
    ["dampak", `Dari usulanmu, ${kutip(klaim)}, siapa yang paling mungkin merasa dirugikan?`],
    ["sudut_pandang", `Keberatan apa yang paling sulit kamu jawab tentang ${kutip(klaim)}?`],
    ["alasan", `Bagaimana ${kutip(alasan || klaim)} membuat klaimmu lebih kuat?`],
  );

  const [aspek, pertanyaan] = calon.find(([a]) => !sudah.has(a)) ?? calon[0];
  return { aspek, pertanyaan, sumber: "contoh" };
}

const BOCOR = /\b(jawabannya adalah|jawaban yang benar|contoh jawaban|seharusnya kamu menulis|nilai(?:mu| kamu))\b/i;

/** Memastikan balasan model hanya berupa satu pertanyaan singkat. */
export function periksaPertanyaan(x: unknown): { aspek: Aspek; pertanyaan: string } | null {
  if (typeof x !== "object" || x === null) return null;
  const { aspek, pertanyaan } = x as Record<string, unknown>;
  if (typeof aspek !== "string" || !ASPEK.includes(aspek as Aspek) || typeof pertanyaan !== "string") return null;
  const bersih = pertanyaan.trim().replace(/\s+/g, " ");
  const kata = bersih.split(" ").length;
  if (kata < 3 || kata > 30 || !bersih.endsWith("?") || bersih.split("?").length !== 2) return null;
  if (BOCOR.test(bersih)) return null;
  return { aspek: aspek as Aspek, pertanyaan: bersih };
}

/** Memeriksa bentuk dan panjang masukan dari browser. */
export function periksaMasukan(x: unknown): MasukanTanya | null {
  const teks = (v: unknown, maks: number): v is string => typeof v === "string" && v.length <= maks;
  if (typeof x !== "object" || x === null) return null;
  const m = x as Record<string, unknown>;
  const jw = m.jawaban as Record<string, unknown> | null | undefined;
  if (!teks(m.soal, BATAS.soal) || typeof jw !== "object" || !jw) return null;
  if (!teks(jw.klaim, BATAS.bagian) || !teks(jw.alasan, BATAS.bagian) || !teks(jw.bukti, BATAS.bagian)) return null;
  if (!jw.klaim.trim() || !Array.isArray(m.putaran) || m.putaran.length > BATAS.putaran) return null;
  const putaran: MasukanTanya["putaran"] = [];
  for (const p of m.putaran as Record<string, unknown>[]) {
    if (!p || !teks(p.pertanyaan, 400) || !teks(p.tanggapan, BATAS.tanggapan)) return null;
    if (!ASPEK.includes(p.aspek as Aspek)) return null;
    putaran.push({ aspek: p.aspek as Aspek, pertanyaan: p.pertanyaan, tanggapan: p.tanggapan });
  }
  return { soal: m.soal, jawaban: { klaim: jw.klaim, alasan: jw.alasan, bukti: jw.bukti }, putaran };
}
