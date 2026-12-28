import { periksaPertanyaan, pertanyaanCadangan, type HasilTanya, type MasukanTanya } from "./bank-pertanyaan";

export const BATAS_TUNGGU_MS = 8000;

/** Meminta pertanyaan ke server. Selalu berhasil: bila gagal, memakai bank pertanyaan lokal. */
export async function mintaPertanyaan(masukan: MasukanTanya): Promise<HasilTanya> {
  try {
    const r = await fetch("/api/tanya", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(masukan),
      signal: AbortSignal.timeout(BATAS_TUNGGU_MS),
    });
    if (r.ok) {
      const isi = (await r.json()) as { sumber?: string };
      const sah = periksaPertanyaan(isi);
      if (sah) return { ...sah, sumber: isi.sumber === "ai" ? "ai" : "contoh" };
    }
  } catch {
    // Jaringan putus atau terlalu lama: lanjut ke cadangan.
  }
  return pertanyaanCadangan(masukan);
}
