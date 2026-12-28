"use client";

import { ArrowLeft, ArrowRight, Check, Flag, Info, Maximize, Timer } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { IsianTeks } from "@/components/ui/isian";
import { Konfirmasi } from "@/components/ui/konfirmasi";
import { Tombol } from "@/components/ui/tombol";
import { cn } from "@/lib/cn";
import { SEMUA_SOAL } from "@/lib/data/soal";
import { cariUjian } from "@/lib/data/tugas";
import type { SesiUjian } from "@/lib/tipe";
import { aksi } from "@/lib/toko";
import { formatHitung } from "@/lib/waktu";
import { pemberitahuan } from "./catatan";

function keluarLayarPenuh() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}

export function RuangUjian({ sesi, batas }: { sesi: SesiUjian; batas: number }) {
  const [sekarang, aturSekarang] = useState(() => Date.now());
  const [kabar, aturKabar] = useState<string | null>(null);
  const [penuh, aturPenuh] = useState(true);
  const judulSoal = useRef<HTMLHeadingElement>(null);
  const { id, urutan, indeks } = sesi;

  const kumpulkan = useCallback(
    (habis = false) => {
      aksi.kumpulkanUjian(id, habis);
      keluarLayarPenuh();
      window.scrollTo({ top: 0 });
    },
    [id],
  );

  // Penghitung waktu. Memakai jam, bukan hitungan, sehingga tetap tepat setelah dimuat ulang.
  useEffect(() => {
    const cek = () => {
      const kini = Date.now();
      aturSekarang(kini);
      if (kini >= batas) kumpulkan(true);
    };
    const t = window.setInterval(cek, 1000);
    return () => window.clearInterval(t);
  }, [batas, kumpulkan]);

  // Kejadian yang dicatat: meninggalkan halaman dan menutup layar penuh.
  useEffect(() => {
    const kembali = () => {
      const detik = aksi.selesaiTinggal(id);
      if (detik) aturKabar(pemberitahuan("halaman", detik));
    };
    const saatTampak = () => (document.hidden ? aksi.mulaiTinggal(id) : kembali());
    const saatLayar = () => {
      const ada = !!document.fullscreenElement;
      aturPenuh(ada);
      if (!ada) {
        aksi.catatKejadian(id, "layar-penuh");
        aturKabar(pemberitahuan("layar-penuh"));
      }
    };
    const awal = window.setTimeout(() => {
      kembali();
      aturPenuh(!!document.fullscreenElement);
    }, 600);
    document.addEventListener("visibilitychange", saatTampak);
    document.addEventListener("fullscreenchange", saatLayar);
    return () => {
      window.clearTimeout(awal);
      document.removeEventListener("visibilitychange", saatTampak);
      document.removeEventListener("fullscreenchange", saatLayar);
      aksi.mulaiTinggal(id); // Berpindah ke halaman lain di dalam web juga dihitung.
    };
  }, [id]);

  const soal = SEMUA_SOAL[urutan[indeks]];
  const jawab = sesi.jawaban[soal.id];
  const sisa = Math.max(0, Math.ceil((batas - sekarang) / 1000));
  const ragu = sesi.ragu.includes(soal.id);
  const terjawab = (x: string) => sesi.jawaban[x]?.pilihan !== undefined && !!sesi.jawaban[x]?.alasan.trim();
  const kosong = urutan.filter((x) => !terjawab(x)).length;
  const terakhir = indeks === urutan.length - 1;

  const pindah = (ke: number) => {
    aksi.keSoal(id, ke);
    judulSoal.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  };

  const tombolKumpul = (utama: boolean) => (
    <Konfirmasi
      pemicu={<Tombol rupa={utama ? "utama" : "kedua"}>Kumpulkan</Tombol>}
      judul="Kumpulkan ulangan sekarang?"
      teksYa="Ya, kumpulkan"
      teksBatal="Kembali mengerjakan"
      saatYa={() => kumpulkan()}
    >
      <p>Setelah dikumpulkan, jawabanmu <strong>tidak bisa diubah</strong>.</p>
      {kosong > 0 && <p>Masih ada {kosong} soal yang pilihan atau alasannya kosong.</p>}
      {sesi.ragu.length > 0 && <p>Kamu menandai ragu pada {sesi.ragu.length} soal.</p>}
    </Konfirmasi>
  );

  return (
    <div className="min-h-dvh bg-latar">
      <header className="sticky top-0 z-20 border-b border-garis bg-kertas">
        <div className="wadah flex min-h-16 flex-wrap items-center gap-x-5 gap-y-1 py-2">
          <p className="rounded-sm border-2 border-kuning bg-kuning-muda px-2.5 py-0.5 font-bold text-kuning-tua">Tanpa AI</p>
          <p className="hidden font-semibold md:block">{cariUjian(sesi.ujianId)!.judul}{sesi.ke === 2 && " (kedua)"}</p>
          <p role="timer" aria-label="Sisa waktu" className="ml-auto flex items-center gap-2 text-xl font-bold tabular-nums">
            <Timer className="size-5" aria-hidden="true" />
            <span className="max-sm:sr-only text-base font-semibold">Sisa waktu</span>
            {formatHitung(sisa)}
          </p>
          {tombolKumpul(false)}
        </div>
      </header>

      <div role="status">
        {(sisa <= 300 && sisa > 290) && <p className="sr-only">Sisa waktu lima menit.</p>}
        {kabar && (
          <div className="gerak-muncul border-b border-kuning bg-kuning-muda">
            <div className="wadah flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
              <Info className="size-5 shrink-0" aria-hidden="true" />
              <p className="min-w-60 flex-1 text-lg font-semibold">{kabar}</p>
              <div className="flex gap-2">
                {!penuh && document.fullscreenEnabled && (
                  <Tombol
                    rupa="kedua"
                    ukuran="kecil"
                    onClick={() => document.documentElement.requestFullscreen().then(() => aturKabar(null)).catch(() => {})}
                  >
                    <Maximize className="size-4" aria-hidden="true" /> Layar penuh
                  </Tombol>
                )}
                <Tombol rupa="kedua" ukuran="kecil" onClick={() => aturKabar(null)}>Mengerti</Tombol>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="wadah max-w-4xl! py-4">
        <nav aria-label="Nomor soal">
          <ol className="flex flex-wrap gap-2">
            {urutan.map((x, i) => (
              <li key={x}>
                <button
                  type="button"
                  onClick={() => pindah(i)}
                  aria-current={i === indeks ? "true" : undefined}
                  aria-label={`Soal ${i + 1}${terjawab(x) ? ", terjawab" : ", belum lengkap"}${sesi.ragu.includes(x) ? ", ditandai ragu" : ""}`}
                  className={cn(
                    "relative grid size-11 place-items-center rounded-md border font-bold",
                    i === indeks ? "border-aksi bg-aksi text-white" : terjawab(x) ? "border-tinta bg-kertas" : "border-garis-kuat border-dashed bg-kertas text-tinta-2",
                  )}
                >
                  {i + 1}
                  {sesi.ragu.includes(x) ? (
                    <Flag className="absolute -right-1.5 -top-1.5 size-4.5 rounded-full border border-tinta bg-kertas p-0.5 text-tinta" aria-hidden="true" />
                  ) : (
                    terjawab(x) && <Check className="absolute -right-1.5 -top-1.5 size-4.5 rounded-full bg-tinta p-0.5 text-white" strokeWidth={4} aria-hidden="true" />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <h1 ref={judulSoal} tabIndex={-1} className="mt-3 text-base font-semibold tracking-normal text-tinta-2 outline-none">
          Soal {indeks + 1} dari {urutan.length}
        </h1>
        <p className="mt-1 text-lg">{soal.konteks}</p>
        <fieldset className="mt-3">
          <legend className="text-xl font-bold leading-snug">{soal.tanya}</legend>
          <div className="mt-3 space-y-2">
            {soal.pilihan.map((p, i) => (
              <label
                key={i}
                className="flex cursor-pointer items-start gap-3 rounded-md border border-garis-kuat bg-kertas px-4 py-2.5 text-[1.0625rem] leading-snug has-checked:border-aksi has-checked:shadow-[inset_0_0_0_1px_var(--color-aksi)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-aksi-2"
              >
                <input
                  type="radio"
                  name={soal.id}
                  checked={jawab?.pilihan === i}
                  onChange={() => aksi.jawabSoal(id, soal.id, { pilihan: i })}
                  className="mt-0.5 size-5 shrink-0 accent-aksi outline-none"
                />
                {p}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-3">
          <IsianTeks
            label="Tulis alasanmu dalam satu atau dua kalimat"
            nilai={jawab?.alasan ?? ""}
            ubah={(v) => aksi.jawabSoal(id, soal.id, { alasan: v })}
            saatTempel={() => {
              aksi.catatKejadian(id, "tempel");
              aturKabar(pemberitahuan("tempel"));
            }}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-tinta-2">
          <button
            type="button"
            aria-pressed={ragu}
            onClick={() => aksi.tandaiRagu(id, soal.id)}
            className="inline-flex min-h-10 items-center gap-2 font-semibold text-tinta underline decoration-garis-kuat underline-offset-4 hover:decoration-tinta"
          >
            <Flag className={cn("size-4.5", ragu && "fill-tinta")} aria-hidden="true" />
            {ragu ? "Hapus tanda ragu" : "Tandai ragu"}
          </button>
          <button
            type="button"
            onClick={() => aksi.jawabSoal(id, soal.id, { pilihan: soal.contohPilihan, alasan: soal.contohAlasan })}
            className="min-h-10 font-semibold text-tinta underline decoration-garis-kuat underline-offset-4 hover:decoration-tinta"
          >
            Isi dengan contoh
          </button>
          <span className="flex items-center gap-1.5"><Check className="size-4" aria-hidden="true" /> Tersimpan otomatis</span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-garis pt-5">
          <Tombol rupa="kedua" disabled={indeks === 0} onClick={() => pindah(indeks - 1)}>
            <ArrowLeft className="size-5" aria-hidden="true" /> Sebelumnya
          </Tombol>
          {terakhir ? tombolKumpul(true) : (
            <Tombol onClick={() => pindah(indeks + 1)}>
              Berikutnya <ArrowRight className="size-5" aria-hidden="true" />
            </Tombol>
          )}
        </div>
      </div>
    </div>
  );
}
