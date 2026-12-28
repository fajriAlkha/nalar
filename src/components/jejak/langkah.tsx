import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export const LANGKAH_BELAJAR = ["Jawab dulu", "Ditantang AI", "Revisi", "Jejak berpikir"];

export function PenunjukLangkah({
  langkah,
  sekarang,
  warna = "biru",
  nama,
}: {
  langkah: string[];
  sekarang: number;
  warna?: "biru" | "hijau";
  nama: string;
}) {
  const penuh = warna === "biru" ? "border-biru bg-biru text-white" : "border-hijau bg-hijau text-white";
  const garis = warna === "biru" ? "border-biru" : "border-hijau";
  return (
    <nav aria-label={nama}>
      <p className="mb-2 font-semibold sm:hidden">
        Langkah {sekarang} dari {langkah.length}: {langkah[sekarang - 1]}
      </p>
      <ol className="flex items-center">
        {langkah.map((teks, i) => {
          const no = i + 1;
          const selesai = no < sekarang;
          const aktif = no === sekarang;
          return (
            <li
              key={teks}
              aria-current={aktif ? "step" : undefined}
              className={cn("flex items-center", i > 0 && "flex-1")}
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-2 min-w-4 flex-1 border-t-[3px] sm:mx-3",
                    no <= sekarang ? garis : "border-dashed border-garis-kuat/60",
                  )}
                />
              )}
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border-2 text-[0.9375rem] font-bold",
                  selesai || aktif ? penuh : "border-dashed border-garis-kuat bg-kertas text-tinta-2",
                )}
              >
                {selesai ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : no}
              </span>
              <span
                className={cn(
                  "ml-2 whitespace-nowrap max-sm:sr-only",
                  aktif ? "font-bold" : "text-tinta-2",
                )}
              >
                {teks}
                {selesai && <span className="sr-only"> (selesai)</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
