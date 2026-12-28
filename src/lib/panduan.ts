import { SISWA_DEMO } from "./data/siswa";
import { TUGAS_AKTIF, UJIAN_AKTIF } from "./data/tugas";
import { cariJejak, cariPerbaikan, cariSesi, cariVerifikasi, langkahBelajar } from "./toko";
import type { DataNalar } from "./tipe";

export interface LangkahDemo {
  teks: string;
  href: string;
  selesai: boolean;
}

export function langkahDemo(d: DataNalar, peran: "siswa" | "guru"): LangkahDemo[] {
  const jejak = cariJejak(d, SISWA_DEMO, TUGAS_AKTIF);
  const langkah = langkahBelajar(jejak);
  const sesi = cariSesi(d, SISWA_DEMO, UJIAN_AKTIF, 1);
  if (peran === "siswa") {
    const tugas = `/siswa/tugas/${TUGAS_AKTIF}`;
    return [
      { teks: "Isi jawaban awal, lalu kunci.", href: tugas, selesai: langkah > 1 },
      { teks: "Tanggapi dua pertanyaan dari AI.", href: tugas, selesai: langkah > 2 },
      { teks: "Perbaiki jawabanmu dan jelaskan perubahannya.", href: tugas, selesai: langkah > 3 },
      {
        teks: "Kerjakan ulangan tanpa AI. Coba pindah tab sebentar untuk melihat apa yang dicatat.",
        href: `/siswa/ujian/${UJIAN_AKTIF}`,
        selesai: !!sesi?.kumpulPada,
      },
    ];
  }
  const catatanAlya = sesi?.kumpulPada && sesi.catatan.length > 0;
  return [
    {
      teks: "Verifikasi satu siswa secara lisan. Pilih pertanyaan, lalu catat hasilnya.",
      href: "/guru/verifikasi",
      selesai: d.verifikasi.some((v) => v.tugasId === TUGAS_AKTIF) || !!cariVerifikasi(d, SISWA_DEMO, TUGAS_AKTIF),
    },
    {
      teks: "Tinjau catatan ujian dan ambil keputusan.",
      href: "/guru/catatan",
      selesai: catatanAlya
        ? !!sesi.tinjauan
        : d.ujian.some((u) => u.tinjauan && u.tinjauan.pada > d.dibuatPada),
    },
    {
      teks: "Buka ulangan kedua untuk siswa yang belum kuat.",
      href: "/guru/perbaikan",
      selesai: d.perbaikan.some((p) => p.dibukaPada > d.dibuatPada) || !!cariPerbaikan(d, SISWA_DEMO, UJIAN_AKTIF),
    },
  ];
}
