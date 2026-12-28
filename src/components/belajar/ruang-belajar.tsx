"use client";

import { ArrowRight, Check, DoorClosed, Lock, LoaderCircle, MessageCircleQuestionMark, PencilLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DiffTeks, KeteranganDiff } from "@/components/jejak/diff-teks";
import { GarisJejak, TitikJejak } from "@/components/jejak/garis-jejak";
import { LANGKAH_BELAJAR, PenunjukLangkah } from "@/components/jejak/langkah";
import { BAGIAN, IsiJawaban, PertanyaanAI, TandaTerkunci } from "@/components/jejak/potongan";
import { IsianTeks } from "@/components/ui/isian";
import { Memuat } from "@/components/ui/keadaan";
import { Konfirmasi } from "@/components/ui/konfirmasi";
import { Tombol, TombolTautan } from "@/components/ui/tombol";
import { CONTOH_ALASAN_REVISI, CONTOH_AWAL, CONTOH_REVISI, CONTOH_TANGGAPAN } from "@/lib/contoh";
import { SISWA_DEMO } from "@/lib/data/siswa";
import { UJIAN_AKTIF, cariTugas, type Tugas } from "@/lib/data/tugas";
import { mintaPertanyaan } from "@/lib/tanya";
import type { Jawaban, Jejak } from "@/lib/tipe";
import { MAKS_PUTARAN, aksi, cariJejak, langkahBelajar, useData } from "@/lib/toko";
import { formatJam } from "@/lib/waktu";
import { jejakKosong } from "@/lib/data/jejak-contoh";

const PETUNJUK: Record<keyof Jawaban, string> = {
  klaim: "Apa pendapatmu, dalam satu kalimat?",
  alasan: "Mengapa kamu berpendapat begitu?",
  bukti: "Apa yang pernah kamu lihat, alami, atau baca?",
};

export function RuangBelajar({ tugasId }: { tugasId: string }) {
  const d = useData();
  const jejak = d ? (cariJejak(d, SISWA_DEMO, tugasId) ?? jejakKosong(SISWA_DEMO, tugasId)) : null;
  const langkah = langkahBelajar(jejak ?? undefined);
  const judul = useRef<HTMLHeadingElement>(null);
  const sebelum = useRef<number | null>(null);
  const siap = !!d;

  // Saat langkah berganti, kembali ke atas dan pindahkan fokus ke soal.
  useEffect(() => {
    if (!siap) return;
    if (sebelum.current !== null && sebelum.current !== langkah) {
      window.scrollTo({ top: 0 });
      judul.current?.focus({ preventScroll: true });
    }
    sebelum.current = langkah;
  }, [langkah, siap]);

  if (!d || !jejak) return <Memuat />;
  const tugas = cariTugas(tugasId)!;

  return (
    <div className="wadah py-5">
      <PenunjukLangkah nama="Langkah Ruang Belajar" langkah={LANGKAH_BELAJAR} sekarang={langkah} />
      <h1 ref={judul} tabIndex={-1} className="mt-5 max-w-4xl text-2xl font-bold outline-none">{tugas.soal}</h1>
      <div className="mt-5">
        {langkah === 1 && <JawabDulu jejak={jejak} sesiTerbuka={d.sesiKelasTerbuka} />}
        {langkah === 2 && <Ditantang jejak={jejak} tugas={tugas} />}
        {langkah === 3 && <Revisi jejak={jejak} />}
        {langkah === 4 && <JejakBerpikir jejak={jejak} />}
      </div>
    </div>
  );
}

function AturanAI({ terbuka }: { terbuka: boolean }) {
  return (
    <p className="flex items-start gap-2 text-tinta-2">
      {terbuka ? (
        <>
          <MessageCircleQuestionMark className="mt-1 size-4 shrink-0" aria-hidden="true" />
          Aturan AI: hanya bertanya, tidak memberi jawaban atau nilai.
        </>
      ) : (
        <>
          <Lock className="mt-1 size-4 shrink-0" aria-hidden="true" />
          AI terbuka setelah jawabanmu terkunci.
        </>
      )}
    </p>
  );
}

function Tersimpan() {
  return (
    <p className="flex items-center gap-1.5 text-tinta-2">
      <Check className="size-4" aria-hidden="true" /> Tersimpan otomatis
    </p>
  );
}

/* Langkah 1 */
function JawabDulu({ jejak, sesiTerbuka }: { jejak: Jejak; sesiTerbuka: boolean }) {
  const { siswaId, tugasId, draf } = jejak;
  const siap = !!draf.klaim.trim() && !!draf.alasan.trim();
  const adaIsi = BAGIAN.some(({ kunci }) => draf[kunci].trim());

  return (
    <div className="max-w-3xl">
      <AturanAI terbuka={false} />
      {!sesiTerbuka && (
        <p role="status" className="mt-4 flex items-start gap-3 border-l-4 border-garis-kuat bg-kertas p-4">
          <DoorClosed className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span>
            <strong>Sesi kelas belum dibuka.</strong> Jawaban awal ditulis saat pelajaran bersama guru. Halaman ini terbuka
            sendiri begitu guru membuka sesi. Tulisanmu yang sudah ada tetap tersimpan.
          </span>
        </p>
      )}
      <div className="mt-5 space-y-5">
        {BAGIAN.map(({ kunci, label }) => (
          <IsianTeks
            key={kunci}
            label={label}
            petunjuk={PETUNJUK[kunci]}
            nilai={draf[kunci]}
            nonaktif={!sesiTerbuka}
            wajib={kunci !== "bukti"}
            ubah={(v) => aksi.simpanDraf(siswaId, tugasId, { [kunci]: v })}
          />
        ))}
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Konfirmasi
          pemicu={
            <Tombol disabled={!siap || !sesiTerbuka} ukuran="besar">
              <Lock className="size-5" aria-hidden="true" /> Kunci jawaban
            </Tombol>
          }
          judul="Kunci jawaban awalmu?"
          teksYa="Ya, kunci jawaban"
          teksBatal="Periksa lagi"
          saatYa={() => aksi.kunciJawaban(siswaId, tugasId)}
        >
          <p>Setelah terkunci, jawaban awal <strong>tidak bisa diubah</strong>. Gurumu bisa membacanya.</p>
          <p>AI lalu mengajukan paling banyak dua pertanyaan. Kamu tetap bisa menulis revisi sesudahnya.</p>
          {!draf.bukti.trim() && <p>Bagian bukti masih kosong. Kamu boleh melanjutkan, atau mengisinya dulu.</p>}
        </Konfirmasi>
        <Tombol rupa="kedua" ukuran="besar" disabled={!sesiTerbuka} onClick={() => aksi.simpanDraf(siswaId, tugasId, CONTOH_AWAL)}>
          Isi dengan contoh
        </Tombol>
        {adaIsi && <Tersimpan />}
      </div>
      {!siap && sesiTerbuka && <p className="mt-3 text-tinta-2">Isi klaim dan alasan dulu untuk mengunci jawaban.</p>}
    </div>
  );
}

function PutaranSebelumnya({ jejak, terakhir }: { jejak: Jejak; terakhir?: boolean }) {
  const selesai = jejak.putaran.filter((p) => p.ditanggapiPada);
  return (
    <GarisJejak>
      <TitikJejak aturan={1} ikon={Lock} rapat terakhir={!selesai.length && terakhir} lanjutSelesai={!!selesai.length}>
        <div className="flex flex-wrap justify-between gap-x-3">
          <h2 className="text-lg font-bold">Jawaban awalmu</h2>
          <TandaTerkunci waktu={formatJam(jejak.terkunciPada!)} />
        </div>
        <div className="mt-2"><IsiJawaban jawaban={jejak.awal!} rapat /></div>
      </TitikJejak>
      {selesai.map((p, i) => (
        <TitikJejak key={i} aturan={1} ikon={MessageCircleQuestionMark} rapat terakhir={terakhir && i === selesai.length - 1} lanjutSelesai={i < selesai.length - 1}>
          <PertanyaanAI nomor={i + 1} aspek={p.aspek} pertanyaan={p.pertanyaan} contoh={p.sumber === "contoh"} />
          <p className="mt-1 leading-snug"><span className="font-semibold">Tanggapanmu:</span> {p.tanggapan}</p>
        </TitikJejak>
      ))}
    </GarisJejak>
  );
}

/* Langkah 2 */
const sedangMeminta = new Set<string>();

function Ditantang({ jejak, tugas }: { jejak: Jejak; tugas: Tugas }) {
  const { siswaId, tugasId } = jejak;
  const selesai = jejak.putaran.filter((p) => p.ditanggapiPada);
  const aktif = jejak.putaran.find((p) => !p.ditanggapiPada);
  const nomor = selesai.length + 1;
  const pertanyaan = useRef<HTMLDivElement>(null);
  const [galat, aturGalat] = useState(false);

  useEffect(() => {
    if (aktif) return;
    const kunci = `${tugasId}:${jejak.terkunciPada}:${nomor}`;
    if (sedangMeminta.has(kunci)) return;
    sedangMeminta.add(kunci);
    mintaPertanyaan({
      soal: tugas.soal,
      jawaban: jejak.awal!,
      putaran: selesai.map(({ aspek, pertanyaan, tanggapan }) => ({ aspek, pertanyaan, tanggapan })),
    })
      .then((h) => aksi.tambahPertanyaan(siswaId, tugasId, h))
      .finally(() => sedangMeminta.delete(kunci));
  });

  const kirim = () => {
    if (!jejak.drafTanggapan.trim()) return aturGalat(true);
    aturGalat(false);
    aksi.kirimTanggapan(siswaId, tugasId);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
      <section aria-label="Jejakmu sejauh ini" className="max-lg:order-2">
        <PutaranSebelumnya jejak={jejak} terakhir />
      </section>
      <section aria-label="Pertanyaan AI" className="self-start rounded-lg border border-garis bg-kertas p-5 sm:p-6">
        <div ref={pertanyaan} aria-live="polite">
          {aktif ? (
            <div className="gerak-muncul" key={nomor}>
              <PertanyaanAI nomor={nomor} aspek={aktif.aspek} pertanyaan={aktif.pertanyaan} contoh={aktif.sumber === "contoh"} besar />
            </div>
          ) : (
            <p className="flex min-h-24 items-center gap-3 text-lg text-tinta-2">
              <LoaderCircle className="size-6 animate-spin" aria-hidden="true" />
              Membaca jawabanmu dan menyiapkan pertanyaan {nomor} dari {MAKS_PUTARAN}. Paling lama 8 detik.
            </p>
          )}
        </div>
        <div className="mt-5">
          <IsianTeks
            label="Tanggapanmu"
            petunjuk="Tidak ada jawaban benar atau salah di sini. Tulis yang kamu pikirkan."
            nilai={jejak.drafTanggapan}
            nonaktif={!aktif}
            ubah={(v) => {
              aturGalat(false);
              aksi.simpanDrafTanggapan(siswaId, tugasId, v);
            }}
          />
          {galat && <p role="alert" className="mt-2 font-semibold text-galat">Tulis tanggapanmu dulu, satu kalimat pun cukup.</p>}
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Tombol disabled={!aktif} onClick={kirim}>Kirim tanggapan</Tombol>
          <Tombol
            rupa="kedua"
            disabled={!aktif}
            onClick={() => {
              aturGalat(false);
              aksi.simpanDrafTanggapan(siswaId, tugasId, CONTOH_TANGGAPAN[aktif!.aspek]);
            }}
          >
            Isi dengan contoh
          </Tombol>
        </div>
        <div className="mt-5 border-t border-garis pt-4"><AturanAI terbuka /></div>
      </section>
    </div>
  );
}

/* Langkah 3 */
function Revisi({ jejak }: { jejak: Jejak }) {
  const { siswaId, tugasId } = jejak;
  const isi = jejak.drafRevisi ?? jejak.awal!;
  const [galat, aturGalat] = useState(false);
  const berubah = BAGIAN.some(({ kunci }) => isi[kunci].trim() !== jejak.awal![kunci].trim());

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
      <section aria-label="Jejakmu sejauh ini"><PutaranSebelumnya jejak={jejak} terakhir /></section>
      <section aria-labelledby="revisi" className="self-start rounded-lg border border-garis bg-kertas p-5">
        <h2 id="revisi" className="text-xl font-bold">Revisi jawabanmu</h2>
        <div className="mt-1"><AturanAI terbuka /></div>
        <div className="mt-3 space-y-3">
          {BAGIAN.map(({ kunci, label }) => (
            <IsianTeks key={kunci} label={label} nilai={isi[kunci]} ubah={(v) => aksi.simpanDrafRevisi(siswaId, tugasId, { [kunci]: v })} />
          ))}
          <IsianTeks
            label="Apa yang kamu ubah, dan mengapa?"
            nilai={jejak.drafAlasan}
            wajib
            ubah={(v) => {
              aturGalat(false);
              aksi.simpanDrafRevisi(siswaId, tugasId, {}, v);
            }}
          />
          {galat && <p role="alert" className="font-semibold text-galat">Jelaskan dulu apa yang kamu ubah dan alasannya.</p>}
          {!berubah && <p className="text-tinta-2">Kamu belum mengubah jawaban. Itu boleh, asalkan kamu menjelaskan mengapa tetap pada pendapatmu.</p>}
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Tombol
            onClick={() => {
              if (!jejak.drafAlasan.trim()) return aturGalat(true);
              aksi.simpanRevisi(siswaId, tugasId);
            }}
          >
            Simpan revisi
          </Tombol>
          <Tombol rupa="kedua" onClick={() => { aturGalat(false); aksi.simpanDrafRevisi(siswaId, tugasId, CONTOH_REVISI, CONTOH_ALASAN_REVISI); }}>
            Isi dengan contoh
          </Tombol>
          <Tersimpan />
        </div>
      </section>
    </div>
  );
}

/* Langkah 4 */
function JejakBerpikir({ jejak }: { jejak: Jejak }) {
  const { awal, revisi, putaran } = jejak;
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="jejak" className="max-w-3xl">
        <h2 id="jejak" className="sr-only">Garis waktu jejak berpikirmu</h2>
        <GarisJejak>
          <TitikJejak aturan={1} ikon={Lock}>
            <div className="flex flex-wrap justify-between gap-x-3">
              <h3 className="text-lg font-bold">Jawaban awal</h3>
              <TandaTerkunci waktu={formatJam(jejak.terkunciPada!)} />
            </div>
            <div className="mt-2"><IsiJawaban jawaban={awal!} render={(k) => <DiffTeks awal={awal![k]} revisi={revisi![k]} sisi="awal" />} /></div>
          </TitikJejak>
          {putaran.map((p, i) => (
            <TitikJejak key={i} aturan={1} ikon={MessageCircleQuestionMark}>
              <PertanyaanAI nomor={i + 1} aspek={p.aspek} pertanyaan={p.pertanyaan} contoh={p.sumber === "contoh"} />
              <p className="mt-2 text-jawaban"><span className="font-semibold">Tanggapanmu:</span> {p.tanggapan}</p>
            </TitikJejak>
          ))}
          <TitikJejak aturan={1} ikon={PencilLine} terakhir>
            <div className="flex flex-wrap justify-between gap-x-3">
              <h3 className="text-lg font-bold">Revisi</h3>
              <span className="text-tinta-2">{formatJam(jejak.selesaiPada!)}</span>
            </div>
            <div className="mt-2">
              <IsiJawaban
                jawaban={{ ...revisi!, bukti: revisi!.bukti || " " }}
                render={(k) => <DiffTeks awal={awal![k]} revisi={revisi![k]} sisi="revisi" />}
              />
            </div>
            <div className="mt-4 border-l-4 border-garis pl-4">
              <p className="text-[0.9375rem] font-semibold text-tinta-2">Apa yang kamu ubah, dan mengapa?</p>
              <p className="text-jawaban">{jejak.alasanRevisi}</p>
            </div>
          </TitikJejak>
        </GarisJejak>
      </section>
      <aside className="space-y-5 self-start lg:sticky lg:top-6">
        <div>
          <h2 className="text-xl font-bold">Jejak berpikirmu tersimpan</h2>
          <p className="mt-2 text-lg">Gurumu mungkin akan menanyakan bagian ini. Kamu hanya perlu menjelaskan dengan kata-katamu sendiri.</p>
        </div>
        <KeteranganDiff />
        <TombolTautan href={jejak.tugasId === "kantong-plastik" ? `/siswa/ujian/${UJIAN_AKTIF}` : "/siswa"} className="w-full">
          {jejak.tugasId === "kantong-plastik" ? "Lanjut ke ulangan" : "Kembali ke beranda"}
          <ArrowRight className="size-5" aria-hidden="true" />
        </TombolTautan>
      </aside>
    </div>
  );
}
