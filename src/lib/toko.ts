"use client";

import { useSyncExternalStore } from "react";
import { buatDataAwal } from "./data/awal";
import { jejakKosong } from "./data/jejak-contoh";
import { repositoriBrowser as repo } from "./data/repositori";
import { GURU_DEMO } from "./data/siswa";
import { SEMUA_SOAL, SOAL_PERTAMA, soalKedua } from "./data/soal";
import { MENIT_PER_SOAL_KEDUA, cariUjian } from "./data/tugas";
import type {
  Bagian, DataNalar, HasilVerifikasi, Jawaban, Jejak, JenisCatatan, KeputusanCatatan,
  Perbaikan, PetaBagian, Putaran, SesiUjian, Tingkat,
} from "./tipe";

let data: DataNalar | null = null;
let tersimpan = true;
const pendengar = new Set<() => void>();
let lepas: (() => void) | null = null;

const kabari = () => pendengar.forEach((f) => f());

function ambil(): DataNalar {
  if (!data) {
    data = repo.muat();
    tersimpan = repo.simpan(data);
  }
  return data;
}

function berlangganan(f: () => void) {
  pendengar.add(f);
  lepas ??= repo.langganan((baru) => {
    data = baru;
    kabari();
  });
  return () => {
    pendengar.delete(f);
    if (!pendengar.size) {
      lepas?.();
      lepas = null;
    }
  };
}

function ubah(f: (d: DataNalar) => void) {
  const baru = structuredClone(ambil());
  f(baru);
  data = baru;
  tersimpan = repo.simpan(baru);
  kabari();
}

/** null selama halaman belum terhubung dengan penyimpanan browser. */
export function useData(): DataNalar | null {
  return useSyncExternalStore(berlangganan, ambil, () => null);
}

export const usePenyimpananAktif = () =>
  useSyncExternalStore(berlangganan, () => tersimpan, () => true);

/* ---------- Pembaca ---------- */

export const cariJejak = (d: DataNalar, siswaId: string, tugasId: string) =>
  d.jejak.find((j) => j.siswaId === siswaId && j.tugasId === tugasId);

export const cariSesi = (d: DataNalar, siswaId: string, ujianId: string, ke: 1 | 2) =>
  d.ujian.find((u) => u.id === `${siswaId}:${ujianId}:${ke}`);

export const cariPerbaikan = (d: DataNalar, siswaId: string, ujianId: string) =>
  d.perbaikan.find((p) => p.siswaId === siswaId && p.ujianId === ujianId);

export const cariVerifikasi = (d: DataNalar, siswaId: string, tugasId: string) =>
  d.verifikasi.find((v) => v.siswaId === siswaId && v.tugasId === tugasId);

export const cariSiswa = (d: DataNalar, id: string) => d.siswa.find((s) => s.id === id);

export type LangkahBelajar = 1 | 2 | 3 | 4;
export const MAKS_PUTARAN = 2;

export function langkahBelajar(j: Jejak | undefined): LangkahBelajar {
  if (!j?.awal) return 1;
  if (j.revisi) return 4;
  const selesai = j.putaran.filter((p) => p.ditanggapiPada).length;
  return selesai >= MAKS_PUTARAN ? 3 : 2;
}

/** Hasil per bagian menurut kunci yang disusun guru. Bukan nilai dari AI. */
export function hasilUjian(s: SesiUjian): PetaBagian {
  const peta: PetaBagian = {};
  for (const id of s.urutan) {
    const soal = SEMUA_SOAL[id];
    peta[soal.bagian] = s.jawaban[id]?.pilihan === soal.kunci;
  }
  return peta;
}

export const batasWaktu = (d: DataNalar, s: SesiUjian) =>
  s.mulaiPada + (s.durasiMenit + (s.ke === 1 ? (d.tambahanMenit[s.ujianId] ?? 0) : 0)) * 60_000;

/** Catatan yang belum diputuskan guru. */
export const catatanMenunggu = (d: DataNalar) =>
  d.ujian.filter((u) => u.kumpulPada && u.catatan.length > 0 && !u.tinjauan);

/** Siswa yang disarankan mendapat ulangan kedua, berdasarkan ulangan atau verifikasi lisan. */
export function calonPerbaikan(d: DataNalar, ujianId: string, tugasId: string) {
  return d.siswa.flatMap((s) => {
    if (cariPerbaikan(d, s.id, ujianId)) return [];
    const sesi = cariSesi(d, s.id, ujianId, 1);
    if (!sesi?.kumpulPada) return [];
    const hasil = hasilUjian(sesi);
    const lemah = (Object.keys(hasil) as Bagian[]).filter((b) => !hasil[b]);
    const v = cariVerifikasi(d, s.id, tugasId);
    const perluLisan = v && v.hasil !== "memahami";
    return lemah.length || perluLisan ? [{ siswa: s, lemah, hasil, verifikasi: v }] : [];
  });
}

/* ---------- Tindakan ---------- */

const idBaru = () => Math.random().toString(36).slice(2, 10);

function catatAktivitas(d: DataNalar, tindakan: string, pelaku = GURU_DEMO) {
  d.aktivitas.unshift({ id: idBaru(), pelaku, tindakan, pada: Date.now() });
}

function denganJejak(siswaId: string, tugasId: string, f: (j: Jejak) => void) {
  ubah((d) => {
    let j = cariJejak(d, siswaId, tugasId);
    if (!j) {
      j = jejakKosong(siswaId, tugasId);
      d.jejak.push(j);
    }
    f(j);
  });
}

function denganSesi(id: string, f: (s: SesiUjian, d: DataNalar) => void) {
  ubah((d) => {
    const s = d.ujian.find((u) => u.id === id);
    if (s) f(s, d);
  });
}

function acak<T>(daftar: T[]): T[] {
  const a = [...daftar];
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}

function tutupKepergian(s: SesiUjian) {
  if (!s.tinggalSejak) return null;
  if (Date.now() - s.tinggalSejak < 800) {
    s.tinggalSejak = undefined; // Perpindahan sesaat oleh browser, bukan oleh siswa.
    return null;
  }
  const durasiDetik = Math.max(1, Math.round((Date.now() - s.tinggalSejak) / 1000));
  s.catatan.push({ id: idBaru(), jenis: "halaman", pada: s.tinggalSejak, durasiDetik, nomorSoal: s.indeks + 1 });
  s.tinggalSejak = undefined;
  return durasiDetik;
}

export const aksi = {
  ulangiDemo() {
    data = buatDataAwal();
    tersimpan = repo.simpan(data);
    kabari();
  },
  aturPanduan(tertutup: boolean) {
    ubah((d) => {
      d.panduanTertutup = tertutup;
    });
  },

  /* Ruang Belajar */
  simpanDraf(siswaId: string, tugasId: string, isi: Partial<Jawaban>) {
    denganJejak(siswaId, tugasId, (j) => {
      if (!j.awal) Object.assign(j.draf, isi);
    });
  },
  kunciJawaban(siswaId: string, tugasId: string) {
    if (!ambil().sesiKelasTerbuka) return;
    denganJejak(siswaId, tugasId, (j) => {
      if (j.awal) return; // Jawaban awal tidak pernah bisa ditimpa.
      j.awal = { ...j.draf };
      j.terkunciPada = Date.now();
    });
  },
  tambahPertanyaan(siswaId: string, tugasId: string, p: Pick<Putaran, "aspek" | "pertanyaan" | "sumber">) {
    denganJejak(siswaId, tugasId, (j) => {
      const menunggu = j.putaran.some((x) => !x.ditanggapiPada);
      if (!j.awal || menunggu || j.putaran.length >= MAKS_PUTARAN) return;
      j.putaran.push({ ...p, tanggapan: "" });
    });
  },
  simpanDrafTanggapan(siswaId: string, tugasId: string, teks: string) {
    denganJejak(siswaId, tugasId, (j) => {
      j.drafTanggapan = teks;
    });
  },
  kirimTanggapan(siswaId: string, tugasId: string) {
    denganJejak(siswaId, tugasId, (j) => {
      const p = j.putaran.find((x) => !x.ditanggapiPada);
      if (!p || !j.drafTanggapan.trim()) return;
      p.tanggapan = j.drafTanggapan.trim();
      p.ditanggapiPada = Date.now();
      j.drafTanggapan = "";
    });
  },
  simpanDrafRevisi(siswaId: string, tugasId: string, isi: Partial<Jawaban>, alasan?: string) {
    denganJejak(siswaId, tugasId, (j) => {
      if (!j.awal || j.revisi) return;
      j.drafRevisi = { ...(j.drafRevisi ?? j.awal), ...isi };
      if (alasan !== undefined) j.drafAlasan = alasan;
    });
  },
  simpanRevisi(siswaId: string, tugasId: string) {
    denganJejak(siswaId, tugasId, (j) => {
      if (!j.awal || j.revisi || !j.drafAlasan.trim()) return;
      j.revisi = { ...(j.drafRevisi ?? j.awal) };
      j.alasanRevisi = j.drafAlasan.trim();
      j.selesaiPada = Date.now();
    });
  },

  /* Mode Ujian */
  mulaiUjian(siswaId: string, ujianId: string, ke: 1 | 2) {
    ubah((d) => {
      if (cariSesi(d, siswaId, ujianId, ke)) return;
      const perbaikan = cariPerbaikan(d, siswaId, ujianId);
      if (ke === 2 && !perbaikan) return;
      const soal = ke === 1 ? SOAL_PERTAMA : soalKedua(ujianId, perbaikan!.lemah);
      d.ujian.push({
        id: `${siswaId}:${ujianId}:${ke}`,
        siswaId,
        ujianId,
        ke,
        urutan: acak(soal.map((s) => s.id)),
        indeks: 0,
        jawaban: {},
        ragu: [],
        mulaiPada: Date.now(),
        durasiMenit: ke === 1 ? cariUjian(ujianId)!.durasiMenit : soal.length * MENIT_PER_SOAL_KEDUA,
        catatan: [],
        penjelasan: "",
      });
    });
  },
  jawabSoal(id: string, soalId: string, isi: { pilihan?: number; alasan?: string }) {
    denganSesi(id, (s) => {
      if (s.kumpulPada) return;
      s.jawaban[soalId] = { ...(s.jawaban[soalId] ?? { alasan: "" }), ...isi };
    });
  },
  keSoal(id: string, indeks: number) {
    denganSesi(id, (s) => {
      s.indeks = Math.min(Math.max(indeks, 0), s.urutan.length - 1);
    });
  },
  tandaiRagu(id: string, soalId: string) {
    denganSesi(id, (s) => {
      s.ragu = s.ragu.includes(soalId) ? s.ragu.filter((x) => x !== soalId) : [...s.ragu, soalId];
    });
  },
  mulaiTinggal(id: string) {
    denganSesi(id, (s) => {
      if (!s.kumpulPada) s.tinggalSejak ??= Date.now();
    });
  },
  /** Mengembalikan lama kepergian dalam detik, atau null bila tidak ada. */
  selesaiTinggal(id: string): number | null {
    let lama: number | null = null;
    if (!ambil().ujian.find((u) => u.id === id)?.tinggalSejak) return null;
    denganSesi(id, (s) => {
      if (!s.kumpulPada) lama = tutupKepergian(s);
    });
    return lama;
  },
  catatKejadian(id: string, jenis: JenisCatatan) {
    denganSesi(id, (s) => {
      if (!s.kumpulPada) s.catatan.push({ id: idBaru(), jenis, pada: Date.now(), nomorSoal: s.indeks + 1 });
    });
  },
  kumpulkanUjian(id: string, waktuHabis = false) {
    denganSesi(id, (s, d) => {
      if (s.kumpulPada) return;
      tutupKepergian(s);
      s.kumpulPada = Date.now();
      s.waktuHabis = waktuHabis;
      if (s.ke === 2) {
        const p = cariPerbaikan(d, s.siswaId, s.ujianId);
        if (p) {
          p.hasilKedua = hasilUjian(s);
          p.selesaiPada = s.kumpulPada;
        }
      }
    });
  },
  simpanPenjelasan(id: string, teks: string, kirim: boolean) {
    denganSesi(id, (s) => {
      s.penjelasan = teks;
      if (kirim) s.penjelasanPada = Date.now();
    });
  },

  /* Boleh memperbaiki */
  simpanLatihan(siswaId: string, ujianId: string, bagian: Bagian, teks: string) {
    ubah((d) => {
      const p = cariPerbaikan(d, siswaId, ujianId);
      if (p) p.latihan[bagian] = teks;
    });
  },
  selesaikanLatihan(siswaId: string, ujianId: string) {
    ubah((d) => {
      const p = cariPerbaikan(d, siswaId, ujianId);
      if (p) p.latihanSelesai = true;
    });
  },

  /* Guru. Setiap tindakan petugas ikut tercatat. */
  aturSesiKelas(terbuka: boolean) {
    ubah((d) => {
      if (d.sesiKelasTerbuka === terbuka) return;
      d.sesiKelasTerbuka = terbuka;
      catatAktivitas(d, `${terbuka ? "Membuka" : "Menutup"} sesi kelas XI-3`);
    });
  },
  tambahWaktu(ujianId: string, menit: number, alasan: string) {
    ubah((d) => {
      d.tambahanMenit[ujianId] = (d.tambahanMenit[ujianId] ?? 0) + menit;
      catatAktivitas(d, `Menambah waktu ulangan ${menit} menit untuk seluruh kelas. Alasan: ${alasan}`);
    });
  },
  tinjauCatatan(id: string, keputusan: KeputusanCatatan) {
    denganSesi(id, (s, d) => {
      const lama = s.tinjauan?.keputusan;
      if (lama === keputusan) return;
      s.tinjauan = { keputusan, pada: Date.now() };
      const nama = cariSiswa(d, s.siswaId)?.nama;
      catatAktivitas(
        d,
        lama
          ? `Mengubah keputusan catatan ${nama} dari “${NAMA_KEPUTUSAN[lama]}” menjadi “${NAMA_KEPUTUSAN[keputusan]}”`
          : `Meninjau catatan ${nama}: “${NAMA_KEPUTUSAN[keputusan]}”`,
      );
    });
  },
  simpanVerifikasi(
    siswaId: string,
    tugasId: string,
    isi: { tingkat: Tingkat; pertanyaan: string; hasil: HasilVerifikasi; catatan: string },
  ) {
    ubah((d) => {
      const lama = cariVerifikasi(d, siswaId, tugasId);
      const nama = cariSiswa(d, siswaId)?.nama;
      const v = { siswaId, tugasId, ...isi, pada: Date.now() };
      d.verifikasi = [...d.verifikasi.filter((x) => x !== lama), v];
      if (!lama) catatAktivitas(d, `Menyelesaikan verifikasi lisan ${nama}: “${NAMA_HASIL[isi.hasil]}”`);
      else if (lama.hasil !== isi.hasil)
        catatAktivitas(d, `Mengubah hasil verifikasi lisan ${nama} dari “${NAMA_HASIL[lama.hasil]}” menjadi “${NAMA_HASIL[isi.hasil]}”`);
    });
  },
  bukaPerbaikan(siswaId: string, ujianId: string, lemah: Bagian[]) {
    ubah((d) => {
      const sesi = cariSesi(d, siswaId, ujianId, 1);
      if (!sesi || !lemah.length || cariPerbaikan(d, siswaId, ujianId)) return;
      const p: Perbaikan = {
        siswaId,
        ujianId,
        lemah,
        dibukaPada: Date.now(),
        latihan: {},
        latihanSelesai: false,
        hasilPertama: hasilUjian(sesi),
      };
      d.perbaikan.push(p);
      catatAktivitas(d, `Membuka ulangan kedua untuk ${cariSiswa(d, siswaId)?.nama}`);
    });
  },
};

export const NAMA_KEPUTUSAN: Record<KeputusanCatatan, string> = {
  "tidak-masalah": "Tidak masalah",
  "perlu-bicara": "Perlu bicara dengan siswa",
};

export const NAMA_HASIL: Record<HasilVerifikasi, string> = {
  memahami: "Memahami",
  sebagian: "Memahami sebagian",
  pendampingan: "Perlu pendampingan",
};
