import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Kaki } from "@/components/beranda/kaki";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/cn";
import fotoSiswa from "../../../public/images/diskusi-pelajar-sma.jpg";
import fotoGuru from "../../../public/images/guru-dan-siswa.jpg";

export const metadata: Metadata = { title: "Pilih peran" };

export default function PilihPeran() {
  return (
    <>
      <header className="wadah flex items-center justify-between py-4">
        <Link href="/" aria-label="NALAR, beranda"><Logo /></Link>
        <p className="text-tinta-2 max-sm:hidden">Data contoh fiktif, tersimpan hanya di browser ini</p>
      </header>
      <main id="isi" className="wadah flex-1 pb-16 pt-4 sm:pt-8">
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">Mau mulai dari mana?</h1>
        <p className="mt-3 max-w-2xl text-lg text-tinta-2">
          Sebaiknya mulai sebagai siswa. Jawabanmu akan langsung muncul di dasbor guru.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Peran
            href="/siswa"
            judul="Sebagai siswa"
            waktu="Sekitar 3 menit, disarankan lebih dulu"
            foto={fotoSiswa}
            alt="Pelajar SMA berdiskusi sambil membaca buku di teras sekolah"
            posisi="object-[60%_45%]"
            langkah={["Menjawab satu soal, lalu menguncinya", "Menanggapi dua pertanyaan AI dan merevisi", "Mengerjakan ulangan singkat tanpa AI"]}
            tombol="Mulai sebagai siswa"
            utama
          />
          <Peran
            href="/guru"
            judul="Sebagai guru"
            waktu="Sekitar 2 menit"
            foto={fotoGuru}
            alt="Guru menunjuk bahan belajar sambil duduk bersama murid"
            posisi="object-[50%_25%]"
            langkah={["Membandingkan jawaban awal dan revisi", "Mencatat hasil tanya jawab lisan", "Meninjau catatan ujian dan membuka perbaikan"]}
            tombol="Mulai sebagai guru"
          />
        </div>
      </main>
      <Kaki />
    </>
  );
}

function Peran({
  href, judul, waktu, foto, alt, posisi, langkah, tombol, utama,
}: {
  href: string; judul: string; waktu: string; foto: StaticImageData; alt: string; posisi: string; langkah: string[]; tombol: string; utama?: boolean;
}) {
  return (
    <Link href={href} className="group flex flex-col overflow-hidden rounded-lg border border-garis-kuat bg-kertas hover:border-tinta">
      <span className="relative block h-48 sm:h-64">
        <Image src={foto} alt={alt} fill preload={utama} quality={60} placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className={cn("object-cover", posisi)} />
      </span>
      <span className="flex flex-1 flex-col p-5 sm:p-7">
        <span className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">{judul}</span>
        <span className="mt-1 text-tinta-2">{waktu}</span>
        <span className="mb-6 mt-4 block space-y-1.5 text-lg leading-snug">
          {langkah.map((l, i) => (
            <span key={l} className="flex gap-3"><span className="w-4 shrink-0 font-bold tabular-nums">{i + 1}</span>{l}</span>
          ))}
        </span>
        <span
          className={cn(
            "mt-auto inline-flex min-h-13 items-center justify-center gap-2 rounded-md px-6 text-lg font-semibold sm:self-start",
            utama ? "bg-aksi text-white group-hover:bg-aksi-2" : "border border-garis-kuat group-hover:bg-latar",
          )}
        >
          {tombol} <ArrowRight className="size-5" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
