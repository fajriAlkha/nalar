import Link from "next/link";
import { AjakanAkhir, DuaSisi, Masalah, Selaras, TidakDilakukan, TigaAturan } from "@/components/beranda/bagian";
import { Hero } from "@/components/beranda/hero";
import { Kaki } from "@/components/beranda/kaki";
import { TombolDemo } from "@/components/beranda/tombol-demo";
import { Logo } from "@/components/logo";

export default function Beranda() {
  return (
    <>
      <header className="wadah flex items-center py-4">
        <Link href="/" aria-label="NALAR, beranda"><Logo /></Link>
      </header>
      <TombolDemo />
      <main id="isi">
        <Hero />
        <Masalah />
        <TigaAturan />
        <DuaSisi />
        <Selaras />
        <TidakDilakukan />
        <AjakanAkhir />
      </main>
      <Kaki />
    </>
  );
}
