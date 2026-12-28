"use client";

import { ArrowRight, Mic, NotebookPen, RotateCcw, Timer } from "lucide-react";
import Link from "next/link";
import { GarisJejak, TitikJejak, WARNA_ATURAN, type Aturan } from "@/components/jejak/garis-jejak";
import { Memuat } from "@/components/ui/keadaan";
import { TombolTautan } from "@/components/ui/tombol";
import { SISWA_DEMO } from "@/lib/data/siswa";
import { TUGAS_AKTIF, UJIAN_AKTIF, cariTugas, cariUjian } from "@/lib/data/tugas";
import type { DataNalar } from "@/lib/tipe";
import {
  NAMA_HASIL, cariJejak, cariPerbaikan, cariSesi, cariVerifikasi, langkahBelajar, useData,
} from "@/lib/toko";

const STATUS_LANGKAH = ["", "Belum dikunci", "Menunggu tanggapanmu", "Menunggu revisimu", "Selesai"];

function berikutnya(d: DataNalar): { aturan: Aturan; judul: string; isi: string; tombol: string; href: string } {
  const tugas = cariTugas(TUGAS_AKTIF)!;
  const langkah = langkahBelajar(cariJejak(d, SISWA_DEMO, TUGAS_AKTIF));
  const href = `/siswa/tugas/${TUGAS_AKTIF}`;
  if (langkah === 1)
    return {
      aturan: 1,
      judul: tugas.soal,
      isi: d.sesiKelasTerbuka
        ? "Sesi kelas sedang terbuka. Jawab dengan pikiranmu sendiri dulu, AI baru bertanya setelah jawabanmu terkunci."
        : "Sesi kelas belum dibuka guru. Kamu bisa membaca soalnya dulu.",
      tombol: d.sesiKelasTerbuka ? "Mulai menjawab" : "Baca soal",
      href,
    };
  if (langkah === 2)
    return { aturan: 1, judul: "Jawabanmu sedang ditantang", isi: "Tanggapi pertanyaan AI dengan kata-katamu sendiri. Paling banyak dua pertanyaan.", tombol: "Lanjut menanggapi", href };
  if (langkah === 3)
    return { aturan: 1, judul: "Saatnya merevisi jawabanmu", isi: "Perbaiki bagian yang menurutmu perlu, lalu jelaskan apa yang berubah.", tombol: "Lanjut merevisi", href };

  const sesi = cariSesi(d, SISWA_DEMO, UJIAN_AKTIF, 1);
  const ujian = cariUjian(UJIAN_AKTIF)!;
  if (!sesi?.kumpulPada)
    return {
      aturan: 2,
      judul: ujian.judul,
      isi: `Lima soal, ${ujian.durasiMenit} menit, tanpa AI. Aturannya dijelaskan sebelum kamu mulai.`,
      tombol: sesi ? "Lanjutkan ulangan" : "Lihat aturan ulangan",
      href: `/siswa/ujian/${UJIAN_AKTIF}`,
    };
  if (sesi.catatan.length && !sesi.penjelasanPada)
    return { aturan: 2, judul: "Jelaskan catatan ulanganmu", isi: "Ada kejadian yang tercatat saat ulangan. Gurumu akan membaca penjelasanmu sebelum memutuskan.", tombol: "Tulis penjelasan", href: `/siswa/ujian/${UJIAN_AKTIF}` };
  const p = cariPerbaikan(d, SISWA_DEMO, UJIAN_AKTIF) ?? cariPerbaikan(d, SISWA_DEMO, "teks-argumentasi");
  const terbuka = [cariPerbaikan(d, SISWA_DEMO, "teks-argumentasi"), cariPerbaikan(d, SISWA_DEMO, UJIAN_AKTIF)].find(
    (x) => x && !x.selesaiPada,
  );
  if (terbuka)
    return {
      aturan: 3,
      judul: "Kamu boleh memperbaiki",
      isi: `${terbuka.lemah.length} bagian dari ${cariUjian(terbuka.ujianId)!.judul} masih bisa dikuatkan. Berlatih sebentar, lalu ikuti ulangan kedua.`,
      tombol: "Mulai memperbaiki",
      href: `/siswa/perbaiki/${terbuka.ujianId}`,
    };
  return {
    aturan: 3,
    judul: "Semua sudah selesai",
    isi: p?.selesaiPada ? "Kamu sudah menyelesaikan tugas, ulangan, dan perbaikan." : "Kamu sudah menyelesaikan tugas dan ulangan.",
    tombol: "Lihat dari sisi guru",
    href: "/guru",
  };
}

export function BerandaSiswa() {
  const d = useData();
  if (!d) return <Memuat />;

  const n = berikutnya(d);
  const w = WARNA_ATURAN[n.aturan];
  const jejak = cariJejak(d, SISWA_DEMO, TUGAS_AKTIF);
  const langkah = langkahBelajar(jejak);
  const v = cariVerifikasi(d, SISWA_DEMO, TUGAS_AKTIF);
  const sesi = cariSesi(d, SISWA_DEMO, UJIAN_AKTIF, 1);
  const giliran = d.giliran.includes(SISWA_DEMO);

  return (
    <div className="wadah py-8 sm:py-10">
      <h1 className="text-3xl font-bold">Halo, Alya</h1>

      <section aria-labelledby="berikut" className="mt-6 grid overflow-hidden rounded-lg border border-garis bg-kertas lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="p-5 sm:p-8">
          <p className="flex items-center gap-2">
            <span className={`size-3 rounded-full border-2 ${w.titik}`} aria-hidden="true" />
            <span className="font-semibold">Aturan {n.aturan}: {w.nama}</span>
          </p>
          <h2 id="berikut" className="mt-3 max-w-3xl text-2xl font-bold sm:text-[1.75rem]">{n.judul}</h2>
          <p className="mt-2 max-w-2xl text-lg text-tinta-2">{n.isi}</p>
        </div>
        <div className="px-5 pb-5 sm:px-8 sm:pb-8 lg:pl-0">
          <TombolTautan href={n.href} ukuran="besar" className="w-full lg:w-auto">
            {n.tombol} <ArrowRight className="size-5" aria-hidden="true" />
          </TombolTautan>
        </div>
      </section>

      <section aria-labelledby="daftar" className="mt-12 max-w-3xl">
        <h2 id="daftar" className="text-xl font-bold">Tugas dan ulanganmu</h2>
        <GarisJejak className="mt-5">
          <TitikJejak aturan={1} ikon={NotebookPen} selesai={langkah > 1} lanjutSelesai={langkah === 4}>
            <Baris judul="Larangan kantong plastik" ket="Tugas Ruang Belajar" status={STATUS_LANGKAH[langkah]} href={`/siswa/tugas/${TUGAS_AKTIF}`} />
            <Baris judul="Jam masuk sekolah" ket="Tugas minggu lalu" status="Selesai" href="/siswa/tugas/jam-masuk-sekolah" />
          </TitikJejak>
          <TitikJejak aturan={2} ikon={Mic} selesai={!!v} lanjutSelesai={!!v}>
            <Baris
              judul="Verifikasi lisan"
              ket={
                v
                  ? v.hasil === "memahami"
                    ? "Gurumu sudah berbicara denganmu."
                    : "Gurumu sudah berbicara denganmu dan akan membantumu menguatkan bagian yang belum mantap."
                  : giliran
                    ? "Kamu mendapat giliran untuk tugas ini. Guru akan bertanya langsung selama sekitar 4 menit."
                    : "Belum giliranmu untuk tugas ini."
              }
              status={v ? NAMA_HASIL[v.hasil] : giliran ? "Giliranmu" : "Belum giliran"}
            />
          </TitikJejak>
          <TitikJejak aturan={2} ikon={Timer} selesai={!!sesi?.kumpulPada} lanjutSelesai={!!sesi?.kumpulPada}>
            <Baris
              judul={cariUjian(UJIAN_AKTIF)!.judul}
              ket={`Tanpa AI, ${cariUjian(UJIAN_AKTIF)!.durasiMenit} menit`}
              status={!sesi ? "Terbuka" : !sesi.kumpulPada ? "Sedang berjalan" : "Terkumpul"}
              href={`/siswa/ujian/${UJIAN_AKTIF}`}
            />
          </TitikJejak>
          <TitikJejak aturan={3} ikon={RotateCcw} terakhir selesai={d.perbaikan.some((p) => p.siswaId === SISWA_DEMO && p.selesaiPada)}>
            {d.perbaikan.filter((p) => p.siswaId === SISWA_DEMO).map((p) => (
              <Baris
                key={p.ujianId}
                judul={`Ulangan kedua: ${cariUjian(p.ujianId)!.judul.replace("Ulangan: ", "")}`}
                ket={p.selesaiPada ? "Gurumu bisa melihat perkembanganmu." : `${p.lemah.length} bagian bisa dikuatkan`}
                status={p.selesaiPada ? "Selesai" : "Terbuka"}
                href={`/siswa/perbaiki/${p.ujianId}`}
              />
            ))}
          </TitikJejak>
        </GarisJejak>
      </section>
    </div>
  );
}

function Baris({ judul, ket, status, href }: { judul: string; ket: string; status: string; href?: string }) {
  const isi = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold group-hover:underline group-hover:underline-offset-4">{judul}</span>
        <span className="block text-tinta-2">{ket}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2 font-semibold">
        {status}
        {href && <ArrowRight className="size-4" aria-hidden="true" />}
      </span>
    </>
  );
  const gaya = "flex flex-wrap items-start justify-between gap-x-6 gap-y-1 border-b border-garis pb-4 first:pt-0.5 [&:not(:first-child)]:pt-4 last:border-0 last:pb-0";
  return href ? <Link href={href} className={`group ${gaya}`}>{isi}</Link> : <div className={gaya}>{isi}</div>;
}
