import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Rupa = "utama" | "kedua" | "polos";
type Ukuran = "biasa" | "besar" | "kecil";

export function gayaTombol(rupa: Rupa = "utama", ukuran: Ukuran = "biasa", tambahan?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors text-center",
    "disabled:cursor-not-allowed",
    ukuran === "besar" && "min-h-13 px-6 py-3 text-lg",
    ukuran === "biasa" && "min-h-11 px-4.5 py-2.5",
    ukuran === "kecil" && "min-h-10 px-3 py-1.5 text-[0.9375rem]",
    rupa === "utama" &&
      "bg-aksi text-white hover:bg-aksi-2 disabled:bg-garis disabled:text-tinta-2",
    rupa === "kedua" &&
      "border border-garis-kuat bg-kertas text-tinta hover:border-tinta hover:bg-latar disabled:text-tinta-2 disabled:border-garis",
    rupa === "polos" && "text-tinta underline decoration-garis-kuat underline-offset-4 hover:decoration-tinta",
    tambahan,
  );
}

type PropsTombol = ComponentProps<"button"> & { rupa?: Rupa; ukuran?: Ukuran };

export function Tombol({ rupa, ukuran, className, type = "button", ...sisa }: PropsTombol) {
  return <button type={type} className={gayaTombol(rupa, ukuran, className)} {...sisa} />;
}

type PropsTautan = ComponentProps<typeof Link> & { rupa?: Rupa; ukuran?: Ukuran };

export function TombolTautan({ rupa, ukuran, className, ...sisa }: PropsTautan) {
  return <Link className={gayaTombol(rupa, ukuran, className)} {...sisa} />;
}
