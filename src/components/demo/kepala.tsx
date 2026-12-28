"use client";

import { Compass, Menu, RotateCcw, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DropdownMenu } from "radix-ui";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { Konfirmasi } from "@/components/ui/konfirmasi";
import { cn } from "@/lib/cn";
import { SISWA_DEMO } from "@/lib/data/siswa";
import { aksi, useData, usePenyimpananAktif } from "@/lib/toko";
import { PanduanDemo } from "./panduan";

const NAV_GURU = [
  { href: "/guru", teks: "Dasbor" },
  { href: "/guru/verifikasi", teks: "Verifikasi", sisa: " lisan" },
  { href: "/guru/catatan", teks: "Catatan", sisa: " ujian" },
  { href: "/guru/perbaikan", teks: "Perbaikan" },
];

const itemMenu =
  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md px-3 outline-none data-[highlighted]:bg-latar";

export function KepalaDemo({ peran }: { peran: "siswa" | "guru" }) {
  const d = useData();
  const jalur = usePathname();
  const router = useRouter();
  const penyimpanan = usePenyimpananAktif();
  const [konfirmasi, aturKonfirmasi] = useState(false);

  // Mode Ujian memakai kepala halamannya sendiri yang lebih tenang.
  const sedangUjian =
    peran === "siswa" &&
    /^\/siswa\/(ujian|perbaiki)/.test(jalur) &&
    d?.ujian.some((u) => u.siswaId === SISWA_DEMO && !u.kumpulPada && jalur.endsWith(u.ujianId));
  if (sedangUjian) return null;

  return (
    <>
      <header className="border-b border-garis bg-kertas">
        <div className="wadah flex h-14 items-center gap-x-6">
          <Link href={`/${peran}`} aria-label={`NALAR, beranda ${peran}`} className="shrink-0"><Logo /></Link>
          {peran === "guru" && (
            <nav aria-label="Menu guru" className="hidden h-full gap-1 lg:flex">
              <NavGuru jalur={jalur} />
            </nav>
          )}
          <p className="ml-auto hidden text-tinta-2 sm:block">
            {peran === "siswa" ? "Alya Rahmadani, XI-3" : "Ibu Ratna, XI-3"}
            <span className="mx-2" aria-hidden="true">·</span>data contoh fiktif
          </p>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger className="inline-flex min-h-10 items-center gap-2 rounded-md border border-garis-kuat px-3 font-semibold hover:bg-latar max-sm:ml-auto">
              <Menu className="size-4.5" aria-hidden="true" />
              Menu
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content align="end" sideOffset={6} className="z-40 w-64 rounded-lg border border-garis bg-kertas p-1.5 shadow-lg">
                <DropdownMenu.Item asChild className={itemMenu}>
                  <Link href={peran === "siswa" ? "/guru" : "/siswa"}>
                    <UserRound className="size-4.5" aria-hidden="true" />
                    {peran === "siswa" ? "Pindah ke sisi guru" : "Pindah ke sisi siswa"}
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className={itemMenu} onSelect={() => aksi.aturPanduan(!d?.panduanTertutup)}>
                  <Compass className="size-4.5" aria-hidden="true" />
                  {d?.panduanTertutup ? "Tampilkan panduan demo" : "Tutup panduan demo"}
                </DropdownMenu.Item>
                <DropdownMenu.Item className={itemMenu} onSelect={() => aturKonfirmasi(true)}>
                  <RotateCcw className="size-4.5" aria-hidden="true" />
                  Ulangi demo
                </DropdownMenu.Item>
                <p className="border-t border-garis px-3 pb-1 pt-2 text-[0.9375rem] text-tinta-2">
                  Semua siswa, kelas, dan jawaban adalah data contoh fiktif.
                </p>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
        {peran === "guru" && (
          <nav aria-label="Menu guru" className="overflow-x-auto border-t border-garis lg:hidden">
            <div className="wadah flex h-12 w-max sm:gap-1"><NavGuru jalur={jalur} /></div>
          </nav>
        )}
      </header>
      {!penyimpanan && (
        <p role="status" className="border-b border-garis bg-kertas">
          <span className="wadah block py-2.5">
            Browser ini tidak mengizinkan penyimpanan. Demo tetap berjalan, tetapi isianmu hilang jika halaman dimuat ulang.
          </span>
        </p>
      )}
      <PanduanDemo peran={peran} />
      <Konfirmasi
        buka={konfirmasi}
        saatBuka={aturKonfirmasi}
        judul="Ulangi demo dari awal?"
        teksYa="Ya, ulangi demo"
        saatYa={() => {
          aksi.ulangiDemo();
          router.push("/demo");
        }}
      >
        <p>Semua jawaban, catatan, dan keputusan yang dibuat di browser ini akan dihapus dan diganti data awal.</p>
        <p>Pengunjung lain tidak terpengaruh.</p>
      </Konfirmasi>
    </>
  );
}

function NavGuru({ jalur }: { jalur: string }) {
  return NAV_GURU.map(({ href, teks, sisa }) => {
    const aktif = href === "/guru" ? jalur === "/guru" || jalur.startsWith("/guru/siswa") : jalur.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={aktif ? "page" : undefined}
        className={cn(
          "flex items-center whitespace-nowrap border-b-[3px] px-3 pt-[3px]",
          aktif ? "border-aksi font-bold" : "border-transparent text-tinta-2 hover:text-tinta",
        )}
      >
        {teks}
        {sisa && <span className="whitespace-pre max-sm:sr-only">{sisa}</span>}
      </Link>
    );
  });
}
