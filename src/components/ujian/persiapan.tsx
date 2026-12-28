"use client";

import { ArrowRight } from "lucide-react";
import { Checkbox } from "radix-ui";
import { Check } from "lucide-react";
import { useId, useState } from "react";
import { Tombol } from "@/components/ui/tombol";
import { aksi } from "@/lib/toko";

/** Layar persiapan. Semua yang dicatat dijelaskan sebelum ujian dimulai. */
export function Persiapan({
  siswaId,
  ujianId,
  ke,
  judul,
  jumlahSoal,
  menit,
}: {
  siswaId: string;
  ujianId: string;
  ke: 1 | 2;
  judul: string;
  jumlahSoal: number;
  menit: number;
}) {
  const [paham, aturPaham] = useState(false);
  const [ingatkan, aturIngatkan] = useState(false);
  const id = useId();

  const mulai = () => {
    if (!paham) return aturIngatkan(true);
    // Harus dipanggil langsung dari klik. Bila ditolak browser, ujian tetap berjalan.
    document.documentElement.requestFullscreen?.().catch(() => {});
    aksi.mulaiUjian(siswaId, ujianId, ke);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold">{judul}</h1>
      <p className="mt-2 text-lg text-tinta-2">
        {jumlahSoal} soal, {menit} menit, tanpa AI. Waktu baru berjalan setelah kamu menekan tombol mulai.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
        <section>
          <h2 className="text-xl font-bold">Aturan</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-tinta-2">
            <li>Kerjakan sendiri. AI tidak tersedia selama ulangan.</li>
            <li>Setiap soal meminta pilihan dan alasanmu.</li>
            <li>Urutan soal diacak, jadi berbeda dengan temanmu.</li>
            <li>Kamu bisa menandai soal yang ragu dan kembali lagi.</li>
            <li>Jawaban tersimpan otomatis dan terkumpul sendiri saat waktu habis.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-bold">Yang dicatat</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-tinta-2">
            <li>Saat kamu meninggalkan halaman ini, dan berapa lama</li>
            <li>Saat layar penuh ditutup</li>
            <li>Saat teks ditempel ke jawaban</li>
          </ul>
          <p className="mt-4">
            Catatan tidak mengurangi nilaimu secara otomatis. Kamu bisa memberi penjelasan, dan gurumu yang memutuskan. Tidak ada
            kamera atau perekam suara.
          </p>
        </section>
      </div>

      <div className="mt-8 border-t border-garis pt-6">
        <div className="flex items-start gap-3">
          <Checkbox.Root
            id={id}
            checked={paham}
            onCheckedChange={(v) => {
              aturPaham(v === true);
              aturIngatkan(false);
            }}
            aria-describedby={ingatkan ? `${id}-g` : undefined}
            className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-sm border-2 border-garis-kuat bg-kertas data-[state=checked]:border-aksi data-[state=checked]:bg-aksi"
          >
            <Checkbox.Indicator><Check className="size-4 text-white" strokeWidth={3.5} /></Checkbox.Indicator>
          </Checkbox.Root>
          <label htmlFor={id} className="text-lg">Aku paham aturan dan apa saja yang dicatat.</label>
        </div>
        {ingatkan && <p id={`${id}-g`} role="alert" className="mt-2 font-semibold text-galat">Centang dulu bahwa kamu sudah paham aturannya.</p>}
        <Tombol ukuran="besar" className="mt-5 w-full sm:w-auto" onClick={mulai}>
          Mulai {ke === 1 ? "ulangan" : "ulangan kedua"} <ArrowRight className="size-5" aria-hidden="true" />
        </Tombol>
        <p className="mt-3 text-tinta-2">Layar akan menjadi penuh jika browsermu mendukung.</p>
      </div>
    </div>
  );
}
