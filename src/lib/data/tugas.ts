import { SOAL_PLASTIK } from "../contoh";

export interface Tugas {
  id: string;
  judul: string;
  soal: string;
  mapel: string;
}

export const TUGAS: Tugas[] = [
  { id: "kantong-plastik", judul: "Larangan kantong plastik", soal: SOAL_PLASTIK, mapel: "Bahasa Indonesia" },
  {
    id: "jam-masuk-sekolah",
    judul: "Jam masuk sekolah",
    soal: "Apakah sekolah sebaiknya masuk lebih siang agar siswa lebih siap belajar?",
    mapel: "Bahasa Indonesia",
  },
];

export const TUGAS_AKTIF = "kantong-plastik";
export const cariTugas = (id: string) => TUGAS.find((t) => t.id === id);

export interface Ujian {
  id: string;
  judul: string;
  durasiMenit: number;
}

export const UJIAN: Ujian[] = [
  { id: "menilai-argumen", judul: "Ulangan: Menilai Argumen", durasiMenit: 20 },
  { id: "teks-argumentasi", judul: "Ulangan: Teks Argumentasi", durasiMenit: 20 },
];

export const UJIAN_AKTIF = "menilai-argumen";
export const cariUjian = (id: string) => UJIAN.find((u) => u.id === id);
export const MENIT_PER_SOAL_KEDUA = 4;
