import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Aturan = 1 | 2 | 3;

export const WARNA_ATURAN = {
  1: { nama: "Pikir dulu", titik: "bg-biru border-biru text-white", tepi: "border-biru text-biru-tua", garis: "border-biru", muda: "bg-biru-muda", teks: "text-biru-tua" },
  2: { nama: "Buktikan", titik: "bg-kuning border-kuning text-tinta", tepi: "border-kuning text-kuning-tua", garis: "border-kuning", muda: "bg-kuning-muda", teks: "text-kuning-tua" },
  3: { nama: "Boleh memperbaiki", titik: "bg-hijau border-hijau text-white", tepi: "border-hijau text-hijau-tua", garis: "border-hijau", muda: "bg-hijau-muda", teks: "text-hijau-tua" },
} as const;

/** Garis khas NALAR. Garis penuh = sudah dilalui, putus-putus = belum. */
export function GarisJejak({ children, className }: { children: ReactNode; className?: string }) {
  return <ol className={cn("relative", className)}>{children}</ol>;
}

export function TitikJejak({
  aturan,
  ikon: Ikon,
  selesai = true,
  terakhir = false,
  lanjutSelesai = true,
  rapat = false,
  children,
}: {
  aturan: Aturan;
  ikon: LucideIcon;
  selesai?: boolean;
  terakhir?: boolean;
  /** Apakah garis menuju titik berikutnya sudah dilalui. */
  lanjutSelesai?: boolean;
  rapat?: boolean;
  children: ReactNode;
}) {
  const w = WARNA_ATURAN[aturan];
  return (
    <li className={cn("relative pl-12", !terakhir && (rapat ? "pb-4" : "pb-8"))}>
      {!terakhir && (
        <span
          aria-hidden="true"
          className={cn(
            "gerak-tumbuh absolute bottom-0 left-[0.9375rem] top-8 border-l-[3px]",
            w.garis,
            !lanjutSelesai && "border-dashed opacity-60",
          )}
        />
      )}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-0 top-0 grid size-8 place-items-center rounded-full border-2",
          selesai ? w.titik : cn("bg-kertas", w.tepi, "border-dashed"),
        )}
      >
        <Ikon className="size-4" strokeWidth={2.4} />
      </span>
      {children}
    </li>
  );
}
