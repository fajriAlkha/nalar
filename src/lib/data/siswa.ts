import type { Siswa } from "../tipe";

/** Semua nama fiktif. */
export const SISWA_DEMO = "alya-rahmadani";
export const GURU_DEMO = "Ibu Ratna";
export const KELAS = "XI-3";

const NAMA = [
  "Aditya Nugroho", "Alya Rahmadani", "Andreas Simbolon", "Anisa Fitriani", "Bagas Prasetyo",
  "Bunga Lestari", "Citra Maharani", "Damar Wicaksono", "Daniel Sihombing", "Dewa Ayu Pramesti",
  "Dimas Saputro", "Elisabet Mandacan", "Farhan Maulana", "Fransiska Tandi", "Galih Permana",
  "Gita Anggraini", "Hana Salsabila", "I Made Suryawan", "Ilham Ramadhan", "Indah Puspitasari",
  "Jonathan Tanoto", "Kartika Dewi", "Lalu Rizki Hidayat", "Maria Goreti Bere", "Michael Latuheru",
  "Nabila Azzahra", "Naufal Hakim", "Nur Aisyah", "Putu Dian Savitri", "Rangga Aditama",
  "Rizky Siregar", "Salma Nurhaliza", "Theresia Wulan", "Wahyu Hidayatullah", "Yohanes Wenda",
  "Zahra Khairunnisa",
];

export const idDari = (nama: string) => nama.toLowerCase().replace(/[^a-z]+/g, "-");

// Tiga tugas sebelumnya x 8 giliran = 24 siswa sudah pernah, 12 siswa belum pernah.
const BELUM_PERNAH = [
  "Alya Rahmadani", "Nabila Azzahra", "Daniel Sihombing", "Maria Goreti Bere", "Bagas Prasetyo",
  "Elisabet Mandacan", "Ilham Ramadhan", "Wahyu Hidayatullah",
  "Gita Anggraini", "Jonathan Tanoto", "Putu Dian Savitri", "Zahra Khairunnisa",
];
const TUGAS_LAMA = ["Jam masuk sekolah", "Iklan di layar ponsel", "Pekerjaan rumah"];

export function buatSiswa(): Siswa[] {
  let urut = 0;
  return NAMA.map((nama) => {
    const belum = BELUM_PERNAH.indexOf(nama);
    return {
      id: idDari(nama),
      nama,
      giliranTerakhir: belum >= 0 ? null : TUGAS_LAMA[urut++ % 3],
      undian: belum >= 0 ? belum : 100 + urut,
    };
  });
}

export const JUMLAH_GILIRAN = 8;

/** Siswa yang belum pernah mendapat giliran didahulukan, sisanya menurut nomor undian. */
export function pilihGiliran(siswa: Siswa[]): string[] {
  return [...siswa]
    .sort(
      (a, b) =>
        Number(a.giliranTerakhir !== null) - Number(b.giliranTerakhir !== null) || a.undian - b.undian,
    )
    .slice(0, JUMLAH_GILIRAN)
    .map((s) => s.id);
}

export const alasanGiliran = (s: Siswa) =>
  s.giliranTerakhir === null
    ? "Belum pernah mendapat giliran"
    : `Terakhir mendapat giliran pada tugas “${s.giliranTerakhir}”`;

export const inisial = (nama: string) => {
  const k = nama.split(" ");
  return (k[0][0] + (k.length > 1 ? k[k.length - 1][0] : "")).toUpperCase();
};
