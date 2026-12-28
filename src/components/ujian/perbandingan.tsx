import { ArrowRight, Check, CircleDashed } from "lucide-react";
import { NAMA_BAGIAN, URUTAN_BAGIAN } from "@/lib/data/soal";
import type { Perbaikan } from "@/lib/tipe";
import { cn } from "@/lib/cn";

function Tanda({ kuat }: { kuat: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap", kuat ? "font-semibold" : "text-tinta-2")}>
      {kuat ? <Check className="size-4.5" strokeWidth={3} aria-hidden="true" /> : <CircleDashed className="size-4.5" aria-hidden="true" />}
      {kuat ? "Kuat" : "Belum kuat"}
    </span>
  );
}

/** Hasil pertama dan kedua, per bagian. Tidak ada angka gabungan atau peringkat. */
export function Perbandingan({ p }: { p: Perbaikan }) {
  return (
    <table className="w-full max-w-2xl border-collapse text-left">
      <thead>
        <tr className="border-b border-garis-kuat text-[0.9375rem] text-tinta-2">
          <th scope="col" className="py-2 pl-1.5 pr-2 sm:pl-2 sm:pr-3 font-semibold">Bagian</th>
          <th scope="col" className="py-2 pr-2 font-semibold sm:pr-3">Pertama</th>
          <th scope="col" className="py-2 font-semibold">Kedua</th>
        </tr>
      </thead>
      <tbody>
        {URUTAN_BAGIAN.map((b) => {
          const awal = p.hasilPertama[b] ?? false;
          const kedua = p.hasilKedua?.[b];
          const naik = !awal && kedua;
          return (
            <tr key={b} className={cn("border-b border-garis", naik && "bg-hijau-muda")}>
              <th scope="row" className="py-2.5 pl-1.5 pr-2 sm:pl-2 sm:pr-3 font-normal">{NAMA_BAGIAN[b]}</th>
              <td className="py-2.5 pr-2 sm:pr-3"><Tanda kuat={awal} /></td>
              <td className="py-2.5 sm:pr-2">
                {kedua === undefined ? (
                  <span className="text-tinta-2">{p.lemah.includes(b) ? "Belum dikerjakan" : "Tidak diulang"}</span>
                ) : (
                  <span className={cn("inline-flex items-center gap-1.5", naik && "text-hijau-tua")}>
                    {naik && <ArrowRight className="size-4 max-sm:hidden" aria-hidden="true" />}
                    <Tanda kuat={kedua} />
                  </span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
