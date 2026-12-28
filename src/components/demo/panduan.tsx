"use client";

import { ArrowRight, Compass, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TombolTautan } from "@/components/ui/tombol";
import { langkahDemo } from "@/lib/panduan";
import { aksi, useData } from "@/lib/toko";

/** Petunjuk satu baris di bawah kepala halaman, jadi tidak pernah menutupi isi. */
export function PanduanDemo({ peran }: { peran: "siswa" | "guru" }) {
  const d = useData();
  const jalur = usePathname();
  if (!d || d.panduanTertutup) return null;

  const langkah = langkahDemo(d, peran);
  const i = langkah.findIndex((l) => !l.selesai);
  const berikut = langkah[i];

  return (
    <aside aria-label="Panduan demo" className="border-b border-garis bg-kertas">
      <div className="wadah flex items-start gap-3 py-2.5 sm:items-center">
        <Compass className="mt-0.5 size-5 shrink-0 text-tinta-2 sm:mt-0" aria-hidden="true" />
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-1.5">
          {berikut ? (
            <>
              <p>
                <span className="font-semibold">Panduan {i + 1} dari {langkah.length}.</span> {berikut.teks}
              </p>
              {jalur !== berikut.href && (
                <Link href={berikut.href} className="inline-flex items-center gap-1 font-semibold underline underline-offset-4">
                  Buka <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </>
          ) : peran === "siswa" ? (
            <>
              <p><span className="font-semibold">Alur siswa selesai.</span> Hasil kerjamu sudah masuk ke Dasbor Guru.</p>
              <TombolTautan href="/guru" ukuran="kecil">Lihat dari sisi guru</TombolTautan>
            </>
          ) : (
            <p><span className="font-semibold">Alur guru selesai.</span> Terima kasih sudah mencoba NALAR.</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => aksi.aturPanduan(true)}
          className="-my-1.5 grid size-10 shrink-0 place-items-center rounded-md hover:bg-latar"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Tutup panduan demo</span>
        </button>
      </div>
    </aside>
  );
}
