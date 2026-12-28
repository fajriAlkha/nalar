"use client";

import { Check, RotateCcw } from "lucide-react";
import { Checkbox } from "radix-ui";
import { useState } from "react";
import { DialogIsian } from "@/components/ui/dialog-isian";
import { Memuat } from "@/components/ui/keadaan";
import { Tombol } from "@/components/ui/tombol";
import { Perbandingan } from "@/components/ujian/perbandingan";
import { NAMA_BAGIAN, URUTAN_BAGIAN } from "@/lib/data/soal";
import { TUGAS_AKTIF, UJIAN_AKTIF, cariUjian } from "@/lib/data/tugas";
import type { Bagian, Perbaikan } from "@/lib/tipe";
import { NAMA_HASIL, aksi, calonPerbaikan, cariSiswa, useData } from "@/lib/toko";
import { formatWaktu } from "@/lib/waktu";

const daftarBagian = (b: Bagian[]) => b.map((x) => NAMA_BAGIAN[x].toLowerCase()).join(" dan ");

export function HalamanPerbaikan() {
  const d = useData();
  if (!d) return <Memuat />;
  const calon = calonPerbaikan(d, UJIAN_AKTIF, TUGAS_AKTIF);
  const berjalan = d.perbaikan.filter((p) => !p.selesaiPada).sort((a, b) => b.dibukaPada - a.dibukaPada);
  const selesai = d.perbaikan.filter((p) => p.selesaiPada).sort((a, b) => b.selesaiPada! - a.selesaiPada!);
  const nama = (p: Perbaikan) => cariSiswa(d, p.siswaId)!.nama;
  const judul = (id: string) => cariUjian(id)!.judul.replace("Ulangan: ", "");

  return (
    <div className="wadah py-6 sm:py-8">
      <h1 className="text-3xl font-bold">Boleh memperbaiki</h1>
      <p className="mt-2 max-w-2xl text-lg text-tinta-2">
        Ulangan kedua hanya berisi bagian yang belum kuat, dengan soal yang berbeda. Siswa berlatih singkat lebih dulu.
      </p>

      <section aria-labelledby="calon" className="mt-8">
        <h2 id="calon" className="text-xl font-bold">Disarankan mendapat ulangan kedua</h2>
        <p className="text-tinta-2">Berdasarkan ulangan {judul(UJIAN_AKTIF)} dan hasil verifikasi lisan. Bapak/Ibu yang memutuskan.</p>
        {calon.length ? (
          <ul className="mt-3 border-t border-garis-kuat">
            {calon.map(({ siswa, lemah, verifikasi }) => (
              <li key={siswa.id} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-garis py-4">
                <div className="min-w-0">
                  <p className="text-lg font-bold">{siswa.nama}</p>
                  <p>
                    {lemah.length ? `Belum kuat pada ${daftarBagian(lemah)}` : "Semua bagian ulangan sudah kuat"}
                    {verifikasi && verifikasi.hasil !== "memahami" && (
                      <span className="text-tinta-2">. Verifikasi lisan: {NAMA_HASIL[verifikasi.hasil].toLowerCase()}</span>
                    )}
                  </p>
                </div>
                <BukaUlangan siswaId={siswa.id} nama={siswa.nama} lemah={lemah} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 flex items-center gap-2 border-y border-garis py-4">
            <Check className="size-5" strokeWidth={3} aria-hidden="true" /> Tidak ada yang menunggu dibukakan.
          </p>
        )}
      </section>

      <section aria-labelledby="berjalan" className="mt-12">
        <h2 id="berjalan" className="text-xl font-bold">Sudah dibuka, menunggu siswa</h2>
        {berjalan.length ? (
          <ul className="mt-3 border-t border-garis-kuat">
            {berjalan.map((p) => (
              <li key={`${p.siswaId}:${p.ujianId}`} className="grid gap-x-8 gap-y-1 border-b border-garis py-3.5 md:grid-cols-[14rem_1fr_auto]">
                <span className="font-bold">{nama(p)}</span>
                <span>{judul(p.ujianId)}: {daftarBagian(p.lemah)}</span>
                <span className="text-tinta-2">{p.latihanSelesai ? "Latihan selesai" : `Dibuka ${formatWaktu(p.dibukaPada)}`}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-tinta-2">Tidak ada ulangan kedua yang sedang berjalan.</p>
        )}
      </section>

      <section aria-labelledby="selesai" className="mt-12">
        <h2 id="selesai" className="text-xl font-bold">Hasil pertama dan kedua</h2>
        {selesai.length ? (
          <ul className="mt-4 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {selesai.map((p) => (
              <li key={`${p.siswaId}:${p.ujianId}`} className="min-w-0">
                <h3 className="text-lg font-bold">{nama(p)}</h3>
                <p className="mb-2 text-tinta-2">Ulangan {judul(p.ujianId)}</p>
                <Perbandingan p={p} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-tinta-2">Perbandingan muncul setelah siswa menyelesaikan ulangan kedua.</p>
        )}
      </section>
    </div>
  );
}

function BukaUlangan({ siswaId, nama, lemah }: { siswaId: string; nama: string; lemah: Bagian[] }) {
  const [buka, aturBuka] = useState(false);
  const [pilihan, aturPilihan] = useState<Bagian[]>(lemah);
  return (
    <DialogIsian
      pemicu={<Tombol><RotateCcw className="size-4.5" aria-hidden="true" /> Buka ulangan kedua<span className="sr-only"> untuk {nama}</span></Tombol>}
      buka={buka}
      saatBuka={(v) => {
        aturBuka(v);
        if (v) aturPilihan(lemah);
      }}
      judul={`Buka ulangan kedua untuk ${nama}?`}
      keterangan="Siswa berlatih pada bagian yang dipilih, lalu mengerjakan soal baru. Hasil pertama tetap tersimpan."
      teksKirim="Buka ulangan kedua"
      bisaKirim={pilihan.length > 0}
      saatKirim={() => aksi.bukaPerbaikan(siswaId, UJIAN_AKTIF, URUTAN_BAGIAN.filter((b) => pilihan.includes(b)))}
    >
      <fieldset>
        <legend className="font-semibold">Bagian yang diulang</legend>
        <div className="mt-1 divide-y divide-garis">
          {URUTAN_BAGIAN.map((b) => (
            <label key={b} htmlFor={`${siswaId}-${b}`} className="flex min-h-11 items-center gap-3">
              <Checkbox.Root
                id={`${siswaId}-${b}`}
                checked={pilihan.includes(b)}
                onCheckedChange={(v) => aturPilihan((p) => (v ? [...p, b] : p.filter((x) => x !== b)))}
                className="grid size-6 shrink-0 place-items-center rounded-sm border-2 border-garis-kuat bg-kertas data-[state=checked]:border-aksi data-[state=checked]:bg-aksi"
              >
                <Checkbox.Indicator><Check className="size-4 text-white" strokeWidth={3.5} aria-hidden="true" /></Checkbox.Indicator>
              </Checkbox.Root>
              <span className="flex-1">{NAMA_BAGIAN[b]}</span>
              {lemah.includes(b) && <span className="text-[0.9375rem] text-tinta-2">Belum kuat</span>}
            </label>
          ))}
        </div>
        {!pilihan.length && <p role="alert" className="mt-2 text-galat">Pilih sedikitnya satu bagian.</p>}
      </fieldset>
    </DialogIsian>
  );
}
