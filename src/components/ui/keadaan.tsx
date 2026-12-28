import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function Memuat() {
  return (
    <div className="wadah py-8" role="status">
      <span className="sr-only">Memuat data demo</span>
      <div aria-hidden="true" className="max-w-3xl animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded-md bg-garis" />
        <div className="h-5 w-1/2 rounded-md bg-garis" />
        <div className="mt-8 h-40 rounded-md bg-garis" />
      </div>
    </div>
  );
}

/** Keadaan kosong, terkunci, atau tidak ditemukan. Selalu memberi cara melanjutkan. */
export function Keadaan({
  ikon: Ikon,
  judul,
  children,
  tindakan,
}: {
  ikon: LucideIcon;
  judul: string;
  children: ReactNode;
  tindakan?: ReactNode;
}) {
  return (
    <div className="max-w-xl py-6">
      <Ikon className="size-8 text-tinta-2" aria-hidden="true" />
      <h2 className="mt-3 text-2xl font-bold">{judul}</h2>
      <div className="mt-2 space-y-2 text-lg text-tinta-2">{children}</div>
      {tindakan && <div className="mt-6 flex flex-wrap gap-3">{tindakan}</div>}
    </div>
  );
}
