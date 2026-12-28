"use client";

import { Check, CircleDashed, Lock, MessageCircleQuestionMark, Mic, PencilLine, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { GarisJejak, TitikJejak, WARNA_ATURAN, type Aturan } from "@/components/jejak/garis-jejak";
import { PertanyaanAI, TandaTerkunci } from "@/components/jejak/potongan";
import { cn } from "@/lib/cn";
import { CONTOH_ALASAN_REVISI, CONTOH_AWAL, CONTOH_REVISI, CONTOH_TANYA } from "@/lib/contoh";
import { bandingkan } from "@/lib/diff";

const LANGKAH: { aturan: Aturan; ikon: typeof Lock; judul: string; isi: string }[] = [
  {
    aturan: 1,
    ikon: Lock,
    judul: "Siswa menjawab sendiri, lalu mengunci",
    isi: "AI belum terbuka. Jawaban awal tersimpan apa adanya dan tidak bisa diubah lagi.",
  },
  {
    aturan: 1,
    ikon: MessageCircleQuestionMark,
    judul: "AI hanya bertanya",
    isi: "Paling banyak dua pertanyaan, tentang bagian yang paling lemah. AI tidak memberi jawaban dan tidak menulis ulang.",
  },
  {
    aturan: 1,
    ikon: PencilLine,
    judul: "Siswa merevisi dan menjelaskan perubahannya",
    isi: "Guru bisa melihat kata yang dihapus, kata yang ditambahkan, dan alasannya.",
  },
  {
    aturan: 2,
    ikon: Mic,
    judul: "Guru bertanya langsung",
    isi: "Untuk setiap tugas, delapan siswa mendapat giliran sekitar empat menit. Yang belum pernah ditanya didahulukan.",
  },
  {
    aturan: 3,
    ikon: RotateCcw,
    judul: "Bagian yang lemah boleh diulang",
    isi: "Siswa berlatih sebentar, lalu mengerjakan soal baru hanya untuk bagian itu. Hasil pertama tetap tersimpan.",
  },
];

/** Satu jawaban contoh mengikuti lima langkah. Di layar lebar, jawabannya berubah saat halaman digulir. */
export function PerjalananJawaban() {
  const [aktif, aturAktif] = useState(0);
  const wadah = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pengamat = new IntersectionObserver(
      (entri) => {
        for (const e of entri) if (e.isIntersecting) aturAktif(Number((e.target as HTMLElement).dataset.langkah));
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    wadah.current?.querySelectorAll("[data-langkah]").forEach((el) => pengamat.observe(el));
    return () => pengamat.disconnect();
  }, []);

  return (
    <div ref={wadah} className="grid gap-x-16 lg:grid-cols-[1fr_1.15fr]">
      <GarisJejak>
        {LANGKAH.map((l, i) => {
          const baru = i === 0 || LANGKAH[i - 1].aturan !== l.aturan;
          const w = WARNA_ATURAN[l.aturan];
          return (
            <TitikJejak key={l.judul} aturan={l.aturan} ikon={l.ikon} terakhir={i === LANGKAH.length - 1}>
              <div data-langkah={i} className={cn(i < LANGKAH.length - 1 && "lg:min-h-[52vh]", i === LANGKAH.length - 1 && "lg:min-h-[25rem]")}>
                {baru && (
                  <h3 className="mb-4 text-2xl font-extrabold sm:text-3xl">
                    Aturan {l.aturan}: <span className={w.teks}>{w.nama}</span>
                  </h3>
                )}
                <h4 className={cn("text-xl font-bold leading-snug", !baru && "pt-0.5")}>{l.judul}</h4>
                <p className="mt-1.5 max-w-md text-lg text-tinta-2">{l.isi}</p>
                <div className="mt-4 lg:hidden"><Lembar langkah={i} /></div>
              </div>
            </TitikJejak>
          );
        })}
      </GarisJejak>
      <div className="hidden lg:block">
        <div className="sticky top-[14vh]"><Lembar key={aktif} langkah={aktif} besar /></div>
      </div>
    </div>
  );
}

const JUDUL = ["Jawaban awal", "Jawaban awal, ditantang", "Revisi siswa", "Revisi, dijelaskan langsung", "Ulangan pertama dan kedua"];

function Lembar({ langkah, besar }: { langkah: number; besar?: boolean }) {
  const w = WARNA_ATURAN[LANGKAH[langkah].aturan];
  const teks = cn("leading-relaxed", besar ? "text-2xl" : "text-lg");
  return (
    <figure className={cn("rounded-lg border bg-kertas", w.garis, besar ? "gerak-muncul min-h-[22rem] p-8" : "p-4")}>
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span className="font-bold">{JUDUL[langkah]}</span>
        {langkah < 2 ? <TandaTerkunci /> : <span className="text-[0.9375rem] text-tinta-2">Jawaban contoh</span>}
      </figcaption>
      {langkah === 0 && <p className={teks}>{CONTOH_AWAL.klaim}</p>}
      {langkah === 1 && (
        <>
          <p className={teks}>
            Larangan kantong plastik adalah{" "}
            <mark className="rounded-sm bg-kuning-muda px-1 font-semibold text-tinta">solusi terbaik</mark> untuk sampah di kotaku.
          </p>
          <Kutipan garis={w.garis}>
            <PertanyaanAI nomor={1} aspek="alasan" pertanyaan={CONTOH_TANYA[0].pertanyaan} />
          </Kutipan>
        </>
      )}
      {langkah === 2 && (
        <>
          <p className={teks}><SemuaPerubahan /></p>
          <Kutipan garis={w.garis}>
            <p className="font-semibold">Apa yang kamu ubah, dan mengapa?</p>
            <p className="mt-1">{CONTOH_ALASAN_REVISI}</p>
          </Kutipan>
        </>
      )}
      {langkah === 3 && (
        <>
          <p className={teks}>{CONTOH_REVISI.klaim}</p>
          <Kutipan garis={w.garis}>
            <p className="text-[0.9375rem] font-semibold text-kuning-tua">Pertanyaan guru</p>
            <p className="mt-1 text-lg font-semibold leading-snug">
              Kamu menambahkan “belum cukup jika berdiri sendiri”. Apa yang membuatmu menambahkannya?
            </p>
          </Kutipan>
          <p className="mt-5">
            <span className="text-tinta-2">Catatan guru:</span> <span className="font-semibold">Memahami sebagian</span>
          </p>
        </>
      )}
      {langkah === 4 && (
        <>
          <dl className={cn("divide-y divide-garis border-y border-garis", besar && "text-xl")}>
            {[
              { nama: "Memilih bukti", kuat: true },
              { nama: "Melihat dampak", kuat: false },
            ].map(({ nama, kuat }) => (
              <div key={nama} className="py-3">
                <dt className="font-semibold">{nama}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 text-tinta-2">
                    <CircleDashed className="size-5" aria-hidden="true" /> Pertama: belum kuat
                  </span>
                  <span className={cn("inline-flex items-center gap-1.5 font-semibold", kuat ? "text-hijau-tua" : "text-tinta-2")}>
                    {kuat ? <Check className="size-5" strokeWidth={3} aria-hidden="true" /> : <CircleDashed className="size-5" aria-hidden="true" />}
                    Kedua: {kuat ? "kuat" : "belum kuat"}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-tinta-2">Guru melihat bagian mana yang sudah menguat dan mana yang masih perlu dibantu.</p>
        </>
      )}
    </figure>
  );
}

const Kutipan = ({ garis, children }: { garis: string; children: ReactNode }) => (
  <div className={cn("mt-6 border-l-[3px] pl-4", garis)}>{children}</div>
);

function SemuaPerubahan() {
  return bandingkan(CONTOH_AWAL.klaim, CONTOH_REVISI.klaim).map((p, i) => (
    <span key={i}>
      {i > 0 && " "}
      {p.jenis === "sama" ? p.teks : p.jenis === "hapus" ? (
        <del className="text-tinta-2 decoration-2">{p.teks}</del>
      ) : (
        <ins className="rounded-sm bg-biru-muda box-decoration-clone px-0.5 font-semibold text-biru-tua decoration-biru decoration-2 underline-offset-4">{p.teks}</ins>
      )}
    </span>
  ));
}
