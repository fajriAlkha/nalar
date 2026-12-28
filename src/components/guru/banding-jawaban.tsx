import { DiffTeks } from "@/components/jejak/diff-teks";
import { BAGIAN, TandaTerkunci } from "@/components/jejak/potongan";
import { cn } from "@/lib/cn";
import type { Jejak } from "@/lib/tipe";
import { formatJam } from "@/lib/waktu";

/** Jawaban awal dan revisi berdampingan. Bagian yang sama sejajar, jadi mudah dibandingkan. */
export function BandingJawaban({ jejak, rapat }: { jejak: Jejak; rapat?: boolean }) {
  const { awal, revisi } = jejak;
  if (!awal) return null;
  const sel = cn("break-words", rapat ? "leading-[1.45]" : "text-jawaban");
  const kolom = rapat ? "gap-x-5 md:grid-cols-[3.5rem_1fr_1fr]" : "gap-x-8 md:grid-cols-2";
  const kepala = "flex flex-wrap items-center justify-between gap-x-3";
  return (
    <div>
      <div className={cn("hidden border-b border-garis-kuat md:grid", kolom, rapat ? "pb-1" : "pb-2")}>
        {rapat && <span aria-hidden="true" />}
        <p className={kepala}>
          <span className="font-bold">Jawaban awal</span>
          <TandaTerkunci waktu={jejak.terkunciPada ? formatJam(jejak.terkunciPada) : undefined} />
        </p>
        <p className={kepala}>
          <span className="font-bold">Revisi siswa</span>
          <span className="text-[0.9375rem] text-tinta-2">{jejak.selesaiPada ? formatJam(jejak.selesaiPada) : "Belum ada"}</span>
        </p>
      </div>
      <div className="divide-y divide-garis">
        {BAGIAN.map(({ kunci, label }) => (
          <section key={kunci} aria-label={label} className={cn("grid gap-y-1", kolom, rapat ? "py-1.5" : "py-4")}>
            <h3 className={cn("text-[0.9375rem] font-semibold leading-[1.55] tracking-normal text-tinta-2", !rapat && "md:col-span-2")}>{label}</h3>
              <p className={sel}>
                <span className="mr-1.5 font-semibold md:sr-only">Awal:</span>
                {revisi ? <DiffTeks awal={awal[kunci]} revisi={revisi[kunci]} sisi="awal" /> : awal[kunci]}
              </p>
              <p className={sel}>
                <span className="mr-1.5 font-semibold md:sr-only">Revisi:</span>
                {revisi ? (
                  <DiffTeks awal={awal[kunci]} revisi={revisi[kunci]} sisi="revisi" />
                ) : (
                  <span className="text-tinta-2">Belum direvisi</span>
                )}
              </p>
          </section>
        ))}
      </div>
    </div>
  );
}
