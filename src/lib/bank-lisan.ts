import { kutip } from "./bank-pertanyaan";
import { bandingkan } from "./diff";
import type { Aspek, Jejak, Tingkat } from "./tipe";

const ASPEK: Record<Aspek, string> = {
  bukti: "bukti",
  alasan: "alasan",
  dampak: "dampak",
  sudut_pandang: "sudut pandang orang lain",
};

const BAGIAN = ["klaim", "alasan", "bukti"] as const;

/** Kalimat awal yang paling banyak dihapus siswa. Dikutip utuh supaya tetap bermakna. */
function kalimatDiubah(j: Jejak) {
  if (!j.awal || !j.revisi) return null;
  const calon = BAGIAN.map((k) => ({
    teks: j.awal![k],
    hapus: bandingkan(j.awal![k], j.revisi![k]).reduce((n, p) => n + (p.jenis === "hapus" ? p.teks.split(" ").length : 0), 0),
  })).sort((a, b) => b.hapus - a.hapus);
  return calon[0].hapus > 0 ? calon[0].teks : null;
}

/** Tambahan terpanjang di revisi. */
function tambahanTerpanjang(j: Jejak) {
  if (!j.awal || !j.revisi) return null;
  const calon = BAGIAN.flatMap((k) => bandingkan(j.awal![k], j.revisi![k]))
    .filter((p) => p.jenis === "tambah" && p.teks.split(" ").length >= 3)
    .sort((a, b) => b.teks.length - a.teks.length);
  return calon[0]?.teks ?? null;
}

/**
 * Usulan pertanyaan lisan yang disusun dari jejak siswa, tanpa AI.
 * Guru bebas menggantinya, dan guru pula yang menilai jawabannya.
 */
export function pertanyaanLisan(j: Jejak, tingkat: Tingkat): string[] {
  const kini = j.revisi ?? j.awal!;
  if (tingkat === "dasar")
    return [
      `Coba jelaskan pendapatmu ini dengan kata-kata lain: ${kutip(kini.klaim, 18)}.`,
      `Kamu memakai bukti ${kutip(kini.bukti, 16)}. Ceritakan apa yang kamu ketahui tentang itu.`,
      `Apa hubungan alasanmu, ${kutip(kini.alasan, 14)}, dengan pendapatmu?`,
    ];
  if (tingkat === "sedang") {
    const hapus = kalimatDiubah(j);
    const tambah = tambahanTerpanjang(j);
    const tanya = j.putaran[0];
    return [
      ...(hapus ? [`Di jawaban awal kamu menulis ${kutip(hapus, 18)}. Mengapa kamu mengubahnya?`] : []),
      ...(tambah ? [`Di revisi kamu menambahkan ${kutip(tambah, 14)}. Apa yang membuatmu menambahkannya?`] : []),
      ...(tanya ? [`Kamu sempat ditanya tentang ${ASPEK[tanya.aspek]}. Apa yang berubah dari cara berpikirmu setelah itu?`] : []),
    ];
  }
  return [
    `Siapa yang mungkin tidak setuju dengan pendapatmu, dan apa jawabanmu untuk orang itu?`,
    `Andaikan buktimu, ${kutip(kini.bukti, 12)}, hanya berlaku di satu tempat. Apakah pendapatmu masih berlaku?`,
    `Apa satu hal yang perlu kamu cari tahu lagi supaya lebih yakin dengan pendapatmu?`,
  ];
}
