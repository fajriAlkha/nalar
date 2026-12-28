"use client";

import { ArrowRight, DoorClosed } from "lucide-react";
import { useState } from "react";
import { PenunjukLangkah } from "@/components/jejak/langkah";
import { IsianTeks } from "@/components/ui/isian";
import { Keadaan, Memuat } from "@/components/ui/keadaan";
import { Tombol, TombolTautan } from "@/components/ui/tombol";
import { SISWA_DEMO } from "@/lib/data/siswa";
import { LATIHAN, NAMA_BAGIAN } from "@/lib/data/soal";
import { MENIT_PER_SOAL_KEDUA, cariUjian } from "@/lib/data/tugas";
import type { Perbaikan } from "@/lib/tipe";
import { aksi, batasWaktu, cariPerbaikan, cariSesi, useData } from "@/lib/toko";
import { Persiapan } from "./persiapan";
import { Perbandingan } from "./perbandingan";
import { RuangUjian } from "./ruang-ujian";
import { CatatanDanPenjelasan } from "./setelah-ujian";

const LANGKAH = ["Lihat", "Berlatih", "Ulangan kedua", "Hasil"];

export function HalamanPerbaiki({ ujianId }: { ujianId: string }) {
  const d = useData();
  const [berlatih, aturBerlatih] = useState(false);
  if (!d) return <Memuat />;

  const p = cariPerbaikan(d, SISWA_DEMO, ujianId);
  const sesi = cariSesi(d, SISWA_DEMO, ujianId, 2);
  const nama = cariUjian(ujianId)!.judul.replace("Ulangan: ", "");

  if (!p)
    return (
      <div className="wadah py-8">
        <Keadaan ikon={DoorClosed} judul="Ulangan kedua belum dibuka" tindakan={<TombolTautan href="/siswa">Kembali ke beranda siswa</TombolTautan>}>
          <p>Gurumu membuka ulangan kedua setelah melihat hasil ulangan dan verifikasi lisan. Halaman ini akan terbuka sendiri.</p>
        </Keadaan>
      </div>
    );
  if (sesi && !sesi.kumpulPada) return <RuangUjian sesi={sesi} batas={batasWaktu(d, sesi)} />;

  const adaLatihan = p.lemah.some((b) => p.latihan[b]?.trim());
  const langkah = sesi ? 4 : p.latihanSelesai ? 3 : berlatih || adaLatihan ? 2 : 1;

  return (
    <div className="wadah py-5">
      <PenunjukLangkah nama="Langkah memperbaiki" langkah={LANGKAH} sekarang={langkah} warna="hijau" />
      <div className="mt-7">
        {langkah === 1 && (
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold">Kamu boleh memperbaiki</h1>
            <p className="mt-2 text-lg text-tinta-2">
              Pada ulangan {nama}, ada {p.lemah.length} bagian yang masih bisa dikuatkan. Bagian lainnya sudah kuat.
            </p>
            <ul className="mt-6 divide-y divide-garis border-y border-garis">
              {p.lemah.map((b) => (
                <li key={b} className="py-4">
                  <h2 className="text-lg font-bold">{NAMA_BAGIAN[b]}</h2>
                  <p className="mt-1">{LATIHAN[b].penjelasan}</p>
                </li>
              ))}
            </ul>
            <Tombol ukuran="besar" className="mt-6 w-full sm:w-auto" onClick={() => { aturBerlatih(true); window.scrollTo({ top: 0 }); }}>
              Mulai berlatih <ArrowRight className="size-5" aria-hidden="true" />
            </Tombol>
          </div>
        )}
        {langkah === 2 && <Berlatih p={p} />}
        {langkah === 3 && (
          <Persiapan siswaId={SISWA_DEMO} ujianId={ujianId} ke={2} judul={`Ulangan kedua: ${nama}`} jumlahSoal={p.lemah.length} menit={p.lemah.length * MENIT_PER_SOAL_KEDUA} />
        )}
        {langkah === 4 && sesi && (
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold">Terima kasih sudah mencoba lagi</h1>
            <p className="mt-2 text-lg text-tinta-2">
              {p.lemah.every((b) => p.hasilKedua?.[b])
                ? "Bagian yang kamu latih sekarang sudah kuat. Gurumu juga bisa melihat perkembangan ini."
                : "Sebagian masih perlu waktu, dan itu wajar. Gurumu bisa melihat perkembangan ini dan akan membantumu."}
            </p>
            <div className="mt-6"><Perbandingan p={p} /></div>
            {sesi.catatan.length > 0 && (
              <section className="mt-8">
                <h2 className="mb-2 text-xl font-bold">Catatan selama ulangan kedua</h2>
                <CatatanDanPenjelasan sesi={sesi} />
              </section>
            )}
            <TombolTautan href="/siswa" className="mt-8">Kembali ke beranda siswa</TombolTautan>
          </div>
        )}
      </div>
    </div>
  );
}

function Berlatih({ p }: { p: Perbaikan }) {
  const [galat, aturGalat] = useState(false);
  const siap = p.lemah.every((b) => p.latihan[b]?.trim());
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold">Latihan singkat</h1>
      <p className="mt-2 text-lg text-tinta-2">Tidak dinilai. Setelah menulis, periksa sendiri dengan dua pertanyaan di bawahnya.</p>
      <div className="mt-7 space-y-9">
        {p.lemah.map((b) => {
          const l = LATIHAN[b];
          return (
            <section key={b} aria-label={NAMA_BAGIAN[b]}>
              <h2 className="text-xl font-bold">{NAMA_BAGIAN[b]}</h2>
              <p className="mt-1 text-lg">{l.tugas}</p>
              <div className="mt-3">
                <IsianTeks label="Jawaban latihanmu" nilai={p.latihan[b] ?? ""} ubah={(v) => { aturGalat(false); aksi.simpanLatihan(p.siswaId, p.ujianId, b, v); }} />
              </div>
              <div className="mt-3 border-l-4 border-hijau pl-4">
                <p className="font-semibold">Periksa sendiri</p>
                <ul className="list-disc pl-5">{l.periksa.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </section>
          );
        })}
      </div>
      {galat && <p role="alert" className="mt-5 font-semibold text-galat">Isi semua latihan dulu. Jawaban pendek pun boleh.</p>}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Tombol
          ukuran="besar"
          onClick={() => {
            if (!siap) return aturGalat(true);
            aksi.selesaikanLatihan(p.siswaId, p.ujianId);
            window.scrollTo({ top: 0 });
          }}
        >
          Lanjut ke ulangan kedua
        </Tombol>
        <Tombol rupa="kedua" ukuran="besar" onClick={() => { aturGalat(false); p.lemah.forEach((b) => aksi.simpanLatihan(p.siswaId, p.ujianId, b, LATIHAN[b].contoh)); }}>
          Isi dengan contoh
        </Tombol>
      </div>
    </div>
  );
}
