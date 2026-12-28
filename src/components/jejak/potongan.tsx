import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import type { Jawaban } from "@/lib/tipe";
import { cn } from "@/lib/cn";

export const BAGIAN = [
  { kunci: "klaim", label: "Klaim" },
  { kunci: "alasan", label: "Alasan" },
  { kunci: "bukti", label: "Bukti" },
] as const;

export function IsiJawaban({
  jawaban,
  render,
  rapat,
}: {
  jawaban: Jawaban;
  render?: (kunci: keyof Jawaban, teks: string) => ReactNode;
  rapat?: boolean;
}) {
  return (
    <dl className={rapat ? "space-y-2" : "space-y-4"}>
      {BAGIAN.map(({ kunci, label }) => (
        <div key={kunci}>
          <dt className="text-[0.9375rem] font-semibold text-tinta-2">{label}</dt>
          <dd className={cn("whitespace-pre-line break-words", rapat ? "leading-snug" : "text-jawaban")}>
            {jawaban[kunci].trim()
              ? render
                ? render(kunci, jawaban[kunci])
                : jawaban[kunci]
              : <span className="text-tinta-2">Belum diisi</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TandaTerkunci({ waktu }: { waktu?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-biru-tua">
      <Lock className="gerak-kunci size-4" strokeWidth={2.5} aria-hidden="true" />
      Terkunci{waktu ? ` ${waktu}` : ""}
    </span>
  );
}

export const NAMA_ASPEK = {
  bukti: "bukti",
  alasan: "alasan",
  dampak: "dampak",
  sudut_pandang: "sudut pandang lain",
} as const;

export function PertanyaanAI({
  nomor,
  pertanyaan,
  aspek,
  contoh,
  besar,
}: {
  nomor: number;
  pertanyaan: string;
  aspek: keyof typeof NAMA_ASPEK;
  contoh?: boolean;
  besar?: boolean;
}) {
  return (
    <div>
      <p className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-tinta-2">
        <span className="font-semibold text-biru-tua">Pertanyaan {nomor} dari 2</span>
        <span>tentang {NAMA_ASPEK[aspek]}</span>
        {contoh && <span className="rounded-sm border border-garis px-1.5 text-sm">Pertanyaan contoh</span>}
      </p>
      <p className={cn("mt-1 font-semibold", besar ? "text-xl leading-snug sm:text-2xl" : "text-jawaban leading-snug")}>
        {pertanyaan}
      </p>
    </div>
  );
}
