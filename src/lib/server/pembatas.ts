import "server-only";

/**
 * Pembatas sederhana di memori: cukup untuk demo. Di Vercel tiap instans punya
 * hitungan sendiri, jadi pasang juga batas pengeluaran di akun penyedia AI.
 */
const JENDELA_MS = 10 * 60_000;
const MAKS = 20;
const riwayat = new Map<string, number[]>();

export function bolehMinta(pengunjung: string, sekarang = Date.now()) {
  if (riwayat.size > 5000) {
    for (const [k, v] of riwayat) if (v.every((t) => sekarang - t > JENDELA_MS)) riwayat.delete(k);
  }
  const baru = (riwayat.get(pengunjung) ?? []).filter((t) => sekarang - t < JENDELA_MS);
  if (baru.length >= MAKS) {
    riwayat.set(pengunjung, baru);
    return false;
  }
  baru.push(sekarang);
  riwayat.set(pengunjung, baru);
  return true;
}
