"use client";

import { ArrowRight, Check, ClipboardCheck, Lock, Mic, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Switch } from "radix-ui";
import { useState } from "react";
import { KeteranganDiff } from "@/components/jejak/diff-teks";
import { WARNA_ATURAN } from "@/components/jejak/garis-jejak";
import { Memuat } from "@/components/ui/keadaan";
import { TombolTautan } from "@/components/ui/tombol";
import { kalimatCatatan } from "@/components/ujian/catatan";
import { cn } from "@/lib/cn";
import { KELAS, alasanGiliran } from "@/lib/data/siswa";
import { TUGAS_AKTIF, UJIAN_AKTIF, cariTugas } from "@/lib/data/tugas";
import { antreanGiliran, statusGiliran, statusSiswa } from "@/lib/status-siswa";
import type { DataNalar } from "@/lib/tipe";
import { NAMA_KEPUTUSAN, aksi, calonPerbaikan, cariJejak, cariSiswa, catatanMenunggu, useData } from "@/lib/toko";
import { formatWaktu } from "@/lib/waktu";
import { BandingJawaban } from "./banding-jawaban";

export function Dasbor() {
  const d = useData();
  const [dipilih, aturDipilih] = useState<string | null>(null);
  if (!d) return <Memuat />;

  const antrean = antreanGiliran(d);
  const terpilih = dipilih ?? antrean.find((id) => !statusSiswa(d, id).verifikasi) ?? antrean[0];

  return (
    <div className="wadah pb-10 pt-2.5">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <h1 className="text-2xl font-bold">Yang perlu dilakukan sekarang</h1>
        <SesiKelas terbuka={d.sesiKelasTerbuka} />
      </div>
      <DaftarTindakan d={d} />
      <div className="mt-4 grid gap-x-7 gap-y-8 lg:grid-cols-[18rem_1fr]">
        <DaftarGiliran d={d} antrean={antrean} terpilih={terpilih} pilih={aturDipilih} />
        <div className="min-w-0 space-y-3 max-lg:space-y-8">
          <Pratinjau d={d} siswaId={terpilih} />
          <CatatanSingkat d={d} />
        </div>
      </div>
      <div className="mt-12 grid gap-x-12 gap-y-12 lg:grid-cols-[2fr_1fr]">
        <DaftarKelas d={d} />
        <AktivitasPetugas d={d} />
      </div>
    </div>
  );
}

function SesiKelas({ terbuka }: { terbuka: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sesi-kelas" className="font-semibold">
        {terbuka ? "Sesi kelas terbuka" : "Buka sesi kelas"}
        <span className="block text-[0.9375rem] font-normal leading-tight text-tinta-2">
          {terbuka ? "Siswa bisa mengunci jawaban" : "Siswa belum bisa mengunci jawaban"}
        </span>
      </label>
      <Switch.Root
        id="sesi-kelas"
        checked={terbuka}
        onCheckedChange={aksi.aturSesiKelas}
        className="relative h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-garis-kuat bg-kertas transition-colors data-[state=checked]:border-aksi data-[state=checked]:bg-aksi"
      >
        <Switch.Thumb className="block size-5 translate-x-1 rounded-full bg-garis-kuat transition-transform data-[state=checked]:translate-x-7 data-[state=checked]:bg-white" />
      </Switch.Root>
    </div>
  );
}

function DaftarTindakan({ d }: { d: DataNalar }) {
  const belumVerifikasi = d.giliran.filter((id) => !statusSiswa(d, id).verifikasi);
  const siap = belumVerifikasi.filter((id) => statusSiswa(d, id).siap).length;
  const menunggu = catatanMenunggu(d).length;
  const calon = calonPerbaikan(d, UJIAN_AKTIF, TUGAS_AKTIF).length;
  const tindakan = [
    {
      aturan: 2 as const,
      ikon: Mic,
      href: "/guru/verifikasi",
      judul: belumVerifikasi.length ? `Verifikasi lisan ${belumVerifikasi.length} siswa` : "Verifikasi lisan selesai",
      ket: belumVerifikasi.length ? `${siap} siap ditanya, sekitar 4 menit per siswa` : "Semua giliran sudah ditanya",
      selesai: !belumVerifikasi.length,
    },
    {
      aturan: 2 as const,
      ikon: ClipboardCheck,
      href: "/guru/catatan",
      judul: menunggu ? `Tinjau ${menunggu} catatan ujian` : "Catatan ujian sudah ditinjau",
      ket: menunggu ? "Baca penjelasan siswa, lalu putuskan" : "Tidak ada yang menunggu",
      selesai: !menunggu,
    },
    {
      aturan: 3 as const,
      ikon: RotateCcw,
      href: "/guru/perbaikan",
      judul: calon ? `Buka ulangan kedua untuk ${calon} siswa` : "Ulangan kedua sudah dibuka",
      ket: calon ? "Hanya pada bagian yang belum kuat" : "Lihat perkembangan siswa",
      selesai: !calon,
    },
  ];
  return (
    <ul className="mt-2.5 divide-y divide-garis rounded-lg border border-garis bg-kertas md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
      {tindakan.map(({ aturan, ikon: Ikon, href, judul, ket, selesai }) => (
        <li key={href}>
          <Link href={href} className="group flex h-full items-center gap-3 px-4 py-2 hover:bg-latar">
            <span
              aria-hidden="true"
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-full border-2",
                selesai ? WARNA_ATURAN[aturan].titik : cn("border-dashed", WARNA_ATURAN[aturan].tepi),
              )}
            >
              {selesai ? <Check className="size-4.5" strokeWidth={3} /> : <Ikon className="size-4.5" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold leading-snug group-hover:underline group-hover:underline-offset-4">{judul}</span>
              <span className="block text-[0.9375rem] leading-snug text-tinta-2">{ket}</span>
            </span>
            <ArrowRight className="size-4.5 shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function DaftarGiliran({
  d,
  antrean,
  terpilih,
  pilih,
}: {
  d: DataNalar;
  antrean: string[];
  terpilih: string;
  pilih: (id: string) => void;
}) {
  const semuaBaru = antrean.every((id) => cariSiswa(d, id)!.giliranTerakhir === null);
  const baris = "w-full items-center gap-2 py-2 text-left leading-snug";
  return (
    <section aria-labelledby="giliran">
      <h2 id="giliran" className="text-lg font-bold">Giliran verifikasi lisan</h2>
      <p className="text-[0.9375rem] leading-snug text-tinta-2">
        {antrean.length} dari {d.siswa.length} siswa{semuaBaru && ", semuanya belum pernah mendapat giliran"}
      </p>
      <ul className="mt-2 divide-y divide-garis border-y border-garis">
        {antrean.map((id) => {
          const s = cariSiswa(d, id)!;
          const { siap, verifikasi } = statusSiswa(d, id);
          const isi = (
            <>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span className="font-semibold">{s.nama}</span>
                  <span className="text-[0.9375rem] text-tinta-2">{siap || verifikasi ? statusGiliran(d, id) : "Belum siap"}</span>
                </span>
                {!semuaBaru && <span className="block text-[0.9375rem] text-tinta-2">{alasanGiliran(s)}</span>}
              </span>
              {verifikasi && <Check className="size-4.5 shrink-0" strokeWidth={3} aria-hidden="true" />}
            </>
          );
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={id === terpilih}
                onClick={() => pilih(id)}
                className={cn(baris, "hidden border-l-[3px] px-3 lg:flex", id === terpilih ? "border-aksi bg-kertas" : "border-transparent hover:bg-kertas")}
              >
                {isi}
              </button>
              <Link href={`/guru/siswa/${id}`} className={cn(baris, "flex min-h-12 lg:hidden")}>
                {isi}
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Pratinjau({ d, siswaId }: { d: DataNalar; siswaId: string }) {
  const s = cariSiswa(d, siswaId)!;
  const jejak = cariJejak(d, siswaId, TUGAS_AKTIF);
  const { siap, verifikasi } = statusSiswa(d, siswaId);
  return (
    <section aria-labelledby="pratinjau" aria-live="polite" className="hidden rounded-lg border border-garis bg-kertas px-5 pb-2 pt-3 lg:block">
      <div className="flex items-center justify-between gap-4">
        <div className="shrink-0">
          <h2 id="pratinjau" className="text-lg font-bold">{s.nama}</h2>
          <p className="text-[0.9375rem] leading-snug text-tinta-2">{cariTugas(TUGAS_AKTIF)!.judul}</p>
        </div>
        {jejak?.revisi && <div className="hidden xl:block"><KeteranganDiff /></div>}
        <div className="flex shrink-0 items-center gap-4">
          <Link href={`/guru/siswa/${siswaId}`} className="font-semibold underline underline-offset-4">Jejak lengkap</Link>
          {siap && !verifikasi && (
            <TombolTautan href={`/guru/verifikasi?siswa=${siswaId}`} ukuran="kecil">Tanya siswa ini</TombolTautan>
          )}
        </div>
      </div>
      {jejak?.awal ? (
        <div className="mt-1.5">
          <BandingJawaban jejak={jejak} rapat />
        </div>
      ) : (
        <p className="mt-4 flex items-start gap-3 pb-4 text-lg">
          <Lock className="mt-1 size-5 shrink-0 text-tinta-2" aria-hidden="true" />
          Jawaban awal belum dikunci. Draf siswa tidak ditampilkan supaya siswa bebas berpikir dulu.
        </p>
      )}
    </section>
  );
}

function CatatanSingkat({ d }: { d: DataNalar }) {
  const menunggu = catatanMenunggu(d);
  const semua = d.ujian.filter((u) => u.kumpulPada && u.catatan.length);
  const daftar = (menunggu.length ? menunggu : semua).toSorted((a, b) => b.kumpulPada! - a.kumpulPada!).slice(0, 4);
  return (
    <section aria-labelledby="catatan-ujian">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="catatan-ujian" className="text-lg font-bold">
          Catatan ujian {menunggu.length ? "yang menunggu keputusan" : "sudah ditinjau semua"}
        </h2>
        <Link href="/guru/catatan" className="font-semibold underline underline-offset-4">Tinjau catatan</Link>
      </div>
      <ul className="mt-1 divide-y divide-garis border-y border-garis">
        {daftar.map((u) => (
          <li key={u.id} className="grid gap-x-4 py-1 leading-snug sm:grid-cols-[10rem_1fr_auto]">
            <span className="font-semibold">{cariSiswa(d, u.siswaId)?.nama}</span>
            <span>
              {kalimatCatatan(u.catatan[0])}
              {u.catatan.length > 1 && ` dan ${u.catatan.length - 1} kejadian lain`}
            </span>
            <span className="text-tinta-2">
              {u.tinjauan ? NAMA_KEPUTUSAN[u.tinjauan.keputusan] : u.penjelasanPada ? "Sudah dijelaskan siswa" : "Belum dijelaskan siswa"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DaftarKelas({ d }: { d: DataNalar }) {
  const lengkap = d.siswa.filter((s) => statusSiswa(d, s.id).siap).length;
  return (
    <section aria-labelledby="kelas">
      <h2 id="kelas" className="text-xl font-bold">Kelas {KELAS}</h2>
      <p className="text-tinta-2">
        {lengkap} dari {d.siswa.length} siswa sudah melengkapi jejaknya. Diurutkan menurut abjad, tanpa peringkat.
      </p>
      <ul className="mt-3 gap-x-10 sm:columns-2">
        {d.siswa.map((s) => {
          const st = statusSiswa(d, s.id);
          return (
            <li key={s.id} className="break-inside-avoid border-b border-garis">
              <Link href={`/guru/siswa/${s.id}`} className="group flex min-h-11 items-center justify-between gap-3 py-1.5 leading-snug">
                <span className="font-semibold group-hover:underline group-hover:underline-offset-4">{s.nama}</span>
                <span className="text-right text-[0.9375rem] text-tinta-2">{st.siap ? "Lengkap" : st.langkah === 1 ? "Belum mengunci" : "Sedang berjalan"}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function AktivitasPetugas({ d }: { d: DataNalar }) {
  return (
    <section aria-labelledby="aktivitas">
      <h2 id="aktivitas" className="text-xl font-bold">Aktivitas petugas</h2>
      <p className="text-tinta-2">Tindakan guru dan pengawas ikut dicatat.</p>
      <ol className="mt-3 divide-y divide-garis border-y border-garis">
        {d.aktivitas.slice(0, 8).map((a) => (
          <li key={a.id} className="py-2.5 leading-snug">
            {a.tindakan}
            <span className="mt-0.5 block text-[0.9375rem] text-tinta-2">{a.pelaku}, {formatWaktu(a.pada)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
