export interface Jawaban {
  klaim: string;
  alasan: string;
  bukti: string;
}

export type Aspek = "bukti" | "alasan" | "dampak" | "sudut_pandang";

export interface Siswa {
  id: string;
  nama: string;
  /** Tugas terakhir saat siswa mendapat verifikasi lisan. null = belum pernah. */
  giliranTerakhir: string | null;
  /** Nomor undian tetap, dipakai untuk memilih di antara siswa dengan prioritas sama. */
  undian: number;
}

export interface Putaran {
  aspek: Aspek;
  pertanyaan: string;
  sumber: "ai" | "contoh";
  tanggapan: string;
  ditanggapiPada?: number;
}

/** Jejak berpikir: rekaman jawaban awal, pertanyaan AI, dan revisi beserta alasannya. */
export interface Jejak {
  siswaId: string;
  tugasId: string;
  draf: Jawaban;
  awal?: Jawaban;
  terkunciPada?: number;
  putaran: Putaran[];
  drafTanggapan: string;
  drafRevisi?: Jawaban;
  drafAlasan: string;
  revisi?: Jawaban;
  alasanRevisi?: string;
  selesaiPada?: number;
}

export type Bagian = "klaim" | "alasan" | "bukti" | "dampak" | "sudut_pandang";

export interface Soal {
  id: string;
  bagian: Bagian;
  konteks: string;
  tanya: string;
  pilihan: string[];
  kunci: number;
  contohAlasan: string;
  /** Pilihan yang dipakai tombol "Isi dengan contoh". */
  contohPilihan: number;
}

export type JenisCatatan = "halaman" | "layar-penuh" | "tempel";

export interface Catatan {
  id: string;
  jenis: JenisCatatan;
  pada: number;
  durasiDetik?: number;
  nomorSoal: number;
}

export type KeputusanCatatan = "tidak-masalah" | "perlu-bicara";

export interface SesiUjian {
  id: string;
  siswaId: string;
  ujianId: string;
  ke: 1 | 2;
  urutan: string[];
  indeks: number;
  jawaban: Record<string, { pilihan?: number; alasan: string }>;
  ragu: string[];
  mulaiPada: number;
  durasiMenit: number;
  kumpulPada?: number;
  waktuHabis?: boolean;
  catatan: Catatan[];
  tinggalSejak?: number;
  penjelasan: string;
  penjelasanPada?: number;
  tinjauan?: { keputusan: KeputusanCatatan; pada: number };
}

export type Tingkat = "dasar" | "sedang" | "lanjut";
export type HasilVerifikasi = "memahami" | "sebagian" | "pendampingan";

export interface Verifikasi {
  siswaId: string;
  tugasId: string;
  tingkat: Tingkat;
  pertanyaan: string;
  hasil: HasilVerifikasi;
  catatan: string;
  pada: number;
}

export type PetaBagian = Partial<Record<Bagian, boolean>>;

export interface Perbaikan {
  siswaId: string;
  ujianId: string;
  lemah: Bagian[];
  dibukaPada: number;
  latihan: Partial<Record<Bagian, string>>;
  latihanSelesai: boolean;
  hasilPertama: PetaBagian;
  hasilKedua?: PetaBagian;
  selesaiPada?: number;
}

export interface Aktivitas {
  id: string;
  pelaku: string;
  tindakan: string;
  pada: number;
}

export interface DataNalar {
  versi: number;
  dibuatPada: number;
  sesiKelasTerbuka: boolean;
  siswa: Siswa[];
  giliran: string[];
  jejak: Jejak[];
  ujian: SesiUjian[];
  tambahanMenit: Record<string, number>;
  verifikasi: Verifikasi[];
  perbaikan: Perbaikan[];
  aktivitas: Aktivitas[];
  panduanTertutup: boolean;
}
