import { Lock, MessageCircleQuestionMark, PencilLine } from "lucide-react";
import Image from "next/image";
import { GarisJejak, TitikJejak } from "@/components/jejak/garis-jejak";
import { PertanyaanAI, TandaTerkunci } from "@/components/jejak/potongan";
import { TombolTautan } from "@/components/ui/tombol";
import { CONTOH_AWAL, CONTOH_REVISI, CONTOH_TANYA } from "@/lib/contoh";
import foto from "../../../public/images/hero-menulis-di-kelas.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="wadah grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-6 lg:pt-10">
          <h1 className="text-[clamp(2.6rem,1.5rem+4.4vw,4.5rem)] lg:text-[clamp(3.7rem,5.4vw,4.9rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            Nilai 95.
            <span className="relative block w-fit whitespace-nowrap pb-4">
              Paham berapa?
              <GarisTigaTitik />
            </span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-tinta-2 sm:text-xl sm:leading-relaxed">
            NALAR merekam cara siswa SMA sampai pada jawabannya, lalu guru memastikannya lewat tanya
            jawab singkat.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TombolTautan href="/siswa" ukuran="besar">Coba sebagai siswa</TombolTautan>
            <TombolTautan href="/guru" ukuran="besar" rupa="kedua">Coba sebagai guru</TombolTautan>
          </div>
          <p className="mt-4 text-tinta-2">Purwarupa. Tanpa login, sekitar 5 menit.</p>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[16/10] lg:-mr-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:aspect-auto lg:h-[34rem] lg:rounded-r-none">
            <Image
              src={foto}
              alt="Pelajar menulis di atas kertas di ruang kelas"
              fill
              preload
              fetchPriority="high"
              quality={60}
              placeholder="blur"
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[60%_30%]"
            />
          </div>
          <PotonganRuangBelajar />
        </div>
      </div>
    </section>
  );
}

/** Garis jejak yang menjadi garis bawah judul: tiga titik untuk tiga aturan. */
function GarisTigaTitik() {
  return (
    <span aria-hidden="true" className="absolute inset-x-1 bottom-0 flex items-center">
      <i className="size-3 shrink-0 rounded-full bg-biru" />
      <i className="h-[3px] flex-1 bg-biru" />
      <i className="size-3 shrink-0 rounded-full bg-kuning" />
      <i className="h-[3px] flex-1 bg-kuning" />
      <i className="size-3 shrink-0 rounded-full bg-hijau" />
    </span>
  );
}

/** Memakai komponen yang sama dengan Ruang Belajar, dengan jawaban contoh. */
function PotonganRuangBelajar() {
  return (
    <figure className="relative z-10 mx-3 -mt-16 rounded-lg border border-garis bg-kertas shadow-[0_18px_40px_-18px_rgb(20_33_61/0.35)] sm:mx-8 lg:absolute lg:-bottom-14 lg:-left-4 lg:mx-0 lg:mt-0 lg:w-[29rem]">
      <figcaption className="flex items-center justify-between gap-3 border-b border-garis px-5 py-2.5 text-[0.9375rem]">
        <span className="font-bold">Ruang Belajar</span>
        <span className="text-tinta-2">Jawaban contoh</span>
      </figcaption>
      <GarisJejak className="px-5 py-5">
        <TitikJejak aturan={1} ikon={Lock} rapat>
          <div className="flex flex-wrap items-center justify-between gap-x-3">
            <p className="font-semibold">Jawaban awal</p>
            <TandaTerkunci />
          </div>
          <p className="leading-snug">{CONTOH_AWAL.klaim}</p>
        </TitikJejak>
        <TitikJejak aturan={1} ikon={MessageCircleQuestionMark} rapat>
          <PertanyaanAI nomor={1} aspek="alasan" pertanyaan={CONTOH_TANYA[0].pertanyaan} />
        </TitikJejak>
        <TitikJejak aturan={1} ikon={PencilLine} terakhir>
          <p className="font-semibold">Revisi siswa</p>
          <p className="leading-snug">{CONTOH_REVISI.klaim}</p>
        </TitikJejak>
      </GarisJejak>
    </figure>
  );
}
