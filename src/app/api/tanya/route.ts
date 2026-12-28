import { periksaMasukan, periksaPertanyaan, pertanyaanCadangan } from "@/lib/bank-pertanyaan";
import { bolehMinta } from "@/lib/server/pembatas";
import { siapkanPenyedia } from "@/lib/server/penyedia";

export const maxDuration = 15;

const MAKS_BYTE = 8000;
/** Sedikit di bawah batas 8 detik di browser, agar cadangan server sempat terkirim. */
const BATAS_AI_MS = 7000;

function uraikan(teks: string): unknown {
  const awal = teks.indexOf("{");
  const akhir = teks.lastIndexOf("}");
  if (awal < 0 || akhir <= awal) return null;
  try {
    return JSON.parse(teks.slice(awal, akhir + 1));
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const mentah = await request.text();
  if (mentah.length > MAKS_BYTE) return Response.json({ galat: "Jawaban terlalu panjang." }, { status: 413 });

  let badan: unknown;
  try {
    badan = JSON.parse(mentah);
  } catch {
    return Response.json({ galat: "Format tidak dikenali." }, { status: 400 });
  }
  const masukan = periksaMasukan(badan);
  if (!masukan) return Response.json({ galat: "Isian tidak lengkap atau terlalu panjang." }, { status: 400 });

  const tanya = siapkanPenyedia();
  const pengunjung = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "lokal";
  if (tanya && bolehMinta(pengunjung)) {
    try {
      const hasil = periksaPertanyaan(uraikan(await tanya(masukan, AbortSignal.timeout(BATAS_AI_MS))));
      if (hasil) return Response.json({ ...hasil, sumber: "ai" });
      console.warn("[tanya] balasan AI tidak sesuai aturan, memakai cadangan");
    } catch (e) {
      console.warn("[tanya] AI gagal, memakai cadangan:", e instanceof Error ? e.message : "tidak diketahui");
    }
  }
  return Response.json(pertanyaanCadangan(masukan));
}
