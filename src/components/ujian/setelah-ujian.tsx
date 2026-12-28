"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { IsianTeks } from "@/components/ui/isian";
import { Tombol, TombolTautan } from "@/components/ui/tombol";
import type { SesiUjian } from "@/lib/tipe";
import { NAMA_KEPUTUSAN, aksi } from "@/lib/toko";
import { formatJam } from "@/lib/waktu";
import { DaftarCatatan } from "./catatan";

export function CatatanDanPenjelasan({ sesi }: { sesi: SesiUjian }) {
  const [galat, aturGalat] = useState(false);
  const terkirim = !!sesi.penjelasanPada;

  if (!sesi.catatan.length)
    return <p className="text-lg text-tinta-2">Tidak ada kejadian yang tercatat, jadi tidak ada yang perlu dijelaskan.</p>;

  return (
    <div className="max-w-2xl">
      <DaftarCatatan catatan={sesi.catatan} />
      {sesi.tinjauan ? (
        <p className="mt-4 text-lg"><strong>Keputusan guru:</strong> {NAMA_KEPUTUSAN[sesi.tinjauan.keputusan]}</p>
      ) : (
        <p className="mt-3 text-tinta-2">Catatan ini tidak mengurangi nilaimu. Gurumu membaca penjelasanmu sebelum memutuskan.</p>
      )}
      {terkirim ? (
        <div className="mt-5 border-l-4 border-garis pl-4">
          <p className="flex items-center gap-1.5 font-semibold"><Check className="size-4.5" aria-hidden="true" /> Penjelasanmu sudah terkirim</p>
          <p className="mt-1 text-jawaban">{sesi.penjelasan}</p>
        </div>
      ) : (
        <div className="mt-5">
          <IsianTeks
            label="Penjelasanmu"
            petunjuk="Ceritakan apa yang terjadi. Boleh singkat."
            nilai={sesi.penjelasan}
            ubah={(v) => {
              aturGalat(false);
              aksi.simpanPenjelasan(sesi.id, v, false);
            }}
          />
          {galat && <p role="alert" className="mt-2 font-semibold text-galat">Tulis penjelasanmu dulu.</p>}
          <div className="mt-3 flex flex-wrap gap-3">
            <Tombol onClick={() => (sesi.penjelasan.trim() ? aksi.simpanPenjelasan(sesi.id, sesi.penjelasan.trim(), true) : aturGalat(true))}>
              Kirim penjelasan
            </Tombol>
            <Tombol rupa="kedua" onClick={() => aksi.simpanPenjelasan(sesi.id, "Ada notifikasi yang terbuka tanpa sengaja, lalu aku langsung kembali ke halaman ulangan.", false)}>
              Isi dengan contoh
            </Tombol>
          </div>
        </div>
      )}
    </div>
  );
}

export function SetelahUjian({ sesi }: { sesi: SesiUjian }) {
  const beres = !sesi.catatan.length || !!sesi.penjelasanPada;
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold">Ulanganmu sudah terkumpul</h1>
      <p className="mt-2 text-lg text-tinta-2">
        {sesi.waktuHabis && "Waktu habis, jadi jawabanmu terkumpul sendiri. "}
        Terkumpul pukul {formatJam(sesi.kumpulPada!)}. Gurumu yang memeriksa hasilnya.
      </p>
      <section aria-labelledby="catatan" className="mt-8">
        <h2 id="catatan" className="mb-2 text-xl font-bold">Catatan selama ulangan</h2>
        <CatatanDanPenjelasan sesi={sesi} />
      </section>
      <div className="mt-10 flex flex-col gap-3 border-t border-garis pt-6 sm:flex-row">
        <TombolTautan href="/guru" rupa={beres ? "utama" : "kedua"}>
          Lihat dari sisi guru <ArrowRight className="size-5" aria-hidden="true" />
        </TombolTautan>
        <TombolTautan href="/siswa" rupa="kedua">Kembali ke beranda siswa</TombolTautan>
      </div>
    </div>
  );
}
