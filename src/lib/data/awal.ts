import type { Catatan, DataNalar, SesiUjian } from "../tipe";
import { buatJejakAwal } from "./jejak-contoh";
import { GURU_DEMO, SISWA_DEMO, buatSiswa, idDari, pilihGiliran } from "./siswa";
import { SOAL_PERTAMA } from "./soal";
import { TUGAS_AKTIF, UJIAN_AKTIF, UJIAN } from "./tugas";

export const VERSI_DATA = 1;
const MENIT = 60_000;
const HARI = 24 * 60 * MENIT;

export function buatDataAwal(sekarang = Date.now()): DataNalar {
  const siswa = buatSiswa();
  const mulaiKelas = sekarang - 48 * MENIT;
  const kemarin = sekarang - HARI;

  const ujian = (
    nama: string,
    pilihan: number[],
    catatan: Omit<Catatan, "id">[],
    penjelasan: string,
    tambahan: Partial<SesiUjian> = {},
  ): SesiUjian => {
    const siswaId = idDari(nama);
    return {
      id: `${siswaId}:${UJIAN_AKTIF}:1`,
      siswaId,
      ujianId: UJIAN_AKTIF,
      ke: 1,
      urutan: SOAL_PERTAMA.map((s) => s.id),
      indeks: 4,
      jawaban: Object.fromEntries(
        SOAL_PERTAMA.map((s, i) => [s.id, { pilihan: pilihan[i], alasan: s.kunci === pilihan[i] ? s.contohAlasan : "Menurutku ini yang paling masuk akal." }]),
      ),
      ragu: [],
      mulaiPada: kemarin,
      durasiMenit: UJIAN[0].durasiMenit,
      kumpulPada: kemarin + 17 * MENIT,
      catatan: catatan.map((c, i) => ({ ...c, id: `${siswaId}-c${i}` })),
      penjelasan,
      penjelasanPada: penjelasan ? kemarin + 19 * MENIT : undefined,
      ...tambahan,
    };
  };

  return {
    versi: VERSI_DATA,
    dibuatPada: sekarang,
    sesiKelasTerbuka: true,
    siswa,
    giliran: pilihGiliran(siswa),
    jejak: buatJejakAwal(TUGAS_AKTIF, mulaiKelas),
    ujian: [
      ujian(
        "Dimas Saputro",
        [2, 3, 0, 3, 2],
        [
          { jenis: "halaman", pada: kemarin + 6 * MENIT, durasiDetik: 18, nomorSoal: 2 },
          { jenis: "halaman", pada: kemarin + 9 * MENIT, durasiDetik: 41, nomorSoal: 3 },
        ],
        "Paket dataku habis, jadi aku pindah ke Wi-Fi sekolah. Yang kedua karena harus memasukkan sandinya lagi.",
      ),
      ujian(
        "Kartika Dewi",
        [2, 0, 1, 1, 2],
        [{ jenis: "tempel", pada: kemarin + 11 * MENIT, nomorSoal: 4 }],
        "Aku menyalin kalimatku sendiri karena ingin memindahkannya ke bagian awal.",
      ),
      ujian(
        "Rangga Aditama",
        [2, 0, 1, 3, 2],
        [{ jenis: "layar-penuh", pada: kemarin + 3 * MENIT, nomorSoal: 1 }],
        "",
      ),
      ujian(
        "Theresia Wulan",
        [2, 0, 1, 3, 2],
        [{ jenis: "halaman", pada: kemarin + 7 * MENIT, durasiDetik: 9, nomorSoal: 2 }],
        "Ada telepon masuk dari rumah dan layarnya berpindah sendiri.",
        { tinjauan: { keputusan: "tidak-masalah", pada: kemarin + 90 * MENIT } },
      ),
    ],
    tambahanMenit: {},
    verifikasi: [],
    perbaikan: [
      {
        siswaId: SISWA_DEMO,
        ujianId: "teks-argumentasi",
        lemah: ["bukti", "sudut_pandang"],
        dibukaPada: kemarin + 100 * MENIT,
        latihan: {},
        latihanSelesai: false,
        hasilPertama: { klaim: true, alasan: true, bukti: false, dampak: true, sudut_pandang: false },
      },
      {
        siswaId: idDari("Farhan Maulana"),
        ujianId: "teks-argumentasi",
        lemah: ["alasan", "bukti"],
        dibukaPada: sekarang - 3 * HARI,
        latihan: {},
        latihanSelesai: true,
        hasilPertama: { klaim: true, alasan: false, bukti: false, dampak: true, sudut_pandang: true },
        hasilKedua: { alasan: true, bukti: true },
        selesaiPada: sekarang - 2 * HARI,
      },
      {
        siswaId: idDari("Indah Puspitasari"),
        ujianId: "teks-argumentasi",
        lemah: ["klaim", "dampak"],
        dibukaPada: sekarang - 3 * HARI,
        latihan: {},
        latihanSelesai: true,
        hasilPertama: { klaim: false, alasan: true, bukti: true, dampak: false, sudut_pandang: true },
        hasilKedua: { klaim: true, dampak: false },
        selesaiPada: sekarang - 2 * HARI,
      },
    ],
    aktivitas: [
      { id: "a4", pelaku: GURU_DEMO, tindakan: "Membuka sesi kelas XI-3", pada: mulaiKelas },
      { id: "a3", pelaku: GURU_DEMO, tindakan: "Membuka ulangan kedua untuk Alya Rahmadani", pada: kemarin + 100 * MENIT },
      { id: "a2", pelaku: GURU_DEMO, tindakan: "Mengubah keputusan catatan Theresia Wulan dari “Perlu bicara dengan siswa” menjadi “Tidak masalah”", pada: kemarin + 90 * MENIT },
      { id: "a1", pelaku: "Pengawas ujian", tindakan: "Menambah waktu ulangan 5 menit karena listrik sempat padam", pada: kemarin + 12 * MENIT },
    ],
    panduanTertutup: false,
  };
}
