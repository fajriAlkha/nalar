import { TUGAS_AKTIF } from "./data/tugas";
import { NAMA_HASIL, cariJejak, cariVerifikasi, langkahBelajar } from "./toko";
import type { DataNalar } from "./tipe";

export const STATUS_JEJAK = {
  1: "Belum mengunci jawaban",
  2: "Menanggapi pertanyaan AI",
  3: "Menulis revisi",
  4: "Jejak lengkap",
} as const;

export function statusSiswa(d: DataNalar, siswaId: string, tugasId = TUGAS_AKTIF) {
  const langkah = langkahBelajar(cariJejak(d, siswaId, tugasId));
  const verifikasi = cariVerifikasi(d, siswaId, tugasId);
  return { langkah, siap: langkah === 4, verifikasi, teks: STATUS_JEJAK[langkah] };
}

/** Teks status untuk siswa yang mendapat giliran verifikasi lisan. */
export function statusGiliran(d: DataNalar, siswaId: string) {
  const s = statusSiswa(d, siswaId);
  if (s.verifikasi) return NAMA_HASIL[s.verifikasi.hasil];
  return s.siap ? "Siap ditanya" : s.teks;
}

/** Siswa yang jejaknya sudah lengkap didahulukan. Urutan undian tetap dipertahankan. */
export const antreanGiliran = (d: DataNalar) =>
  [...d.giliran].sort((a, b) => Number(statusSiswa(d, b).siap) - Number(statusSiswa(d, a).siap));
