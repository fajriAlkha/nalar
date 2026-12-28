"use client";

import { Memuat } from "@/components/ui/keadaan";
import { SISWA_DEMO } from "@/lib/data/siswa";
import { SOAL_PERTAMA } from "@/lib/data/soal";
import { cariUjian } from "@/lib/data/tugas";
import { batasWaktu, cariSesi, useData } from "@/lib/toko";
import { Persiapan } from "./persiapan";
import { RuangUjian } from "./ruang-ujian";
import { SetelahUjian } from "./setelah-ujian";

export function HalamanUjian({ ujianId }: { ujianId: string }) {
  const d = useData();
  if (!d) return <Memuat />;
  const sesi = cariSesi(d, SISWA_DEMO, ujianId, 1);
  const ujian = cariUjian(ujianId)!;

  if (sesi && !sesi.kumpulPada) return <RuangUjian sesi={sesi} batas={batasWaktu(d, sesi)} />;
  return (
    <div className="wadah py-8 sm:py-10">
      {sesi ? (
        <SetelahUjian sesi={sesi} />
      ) : (
        <Persiapan siswaId={SISWA_DEMO} ujianId={ujianId} ke={1} judul={ujian.judul} jumlahSoal={SOAL_PERTAMA.length} menit={ujian.durasiMenit + (d.tambahanMenit[ujianId] ?? 0)} />
      )}
    </div>
  );
}
