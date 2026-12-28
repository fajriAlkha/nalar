"use client";

import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { KeteranganDiff } from "@/components/jejak/diff-teks";
import { PertanyaanAI } from "@/components/jejak/potongan";
import { Keadaan, Memuat } from "@/components/ui/keadaan";
import { TombolTautan } from "@/components/ui/tombol";
import { DaftarCatatan } from "@/components/ujian/catatan";
import { alasanGiliran } from "@/lib/data/siswa";
import { TUGAS_AKTIF, UJIAN_AKTIF, cariTugas, cariUjian } from "@/lib/data/tugas";
import { statusSiswa } from "@/lib/status-siswa";
import { NAMA_HASIL, NAMA_KEPUTUSAN, cariJejak, cariSesi, cariSiswa, useData } from "@/lib/toko";
import { BandingJawaban } from "./banding-jawaban";

export function HalamanSiswa({ siswaId }: { siswaId: string }) {
  const d = useData();
  if (!d) return <Memuat />;
  const s = cariSiswa(d, siswaId)!;
  const jejak = cariJejak(d, siswaId, TUGAS_AKTIF);
  const { siap, verifikasi, teks } = statusSiswa(d, siswaId);
  const sesi = cariSesi(d, siswaId, UJIAN_AKTIF, 1);
  const giliran = d.giliran.includes(siswaId);
  const i = d.siswa.indexOf(s);
  const putaran = jejak?.putaran.filter((p) => p.ditanggapiPada) ?? [];

  return (
    <div className="wadah py-6 sm:py-8">
      <nav aria-label="Pindah siswa" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link href="/guru" className="inline-flex min-h-10 items-center gap-1.5 font-semibold underline-offset-4 hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> Dasbor
        </Link>
        <div className="flex gap-6">
          {i > 0 && <TautanSiswa id={d.siswa[i - 1].id} nama={d.siswa[i - 1].nama} arah="sebelum" />}
          {i < d.siswa.length - 1 && <TautanSiswa id={d.siswa[i + 1].id} nama={d.siswa[i + 1].nama} arah="sesudah" />}
        </div>
      </nav>

      <h1 className="mt-3 text-3xl font-bold">{s.nama}</h1>
      <p className="mt-1 text-lg text-tinta-2">{cariTugas(TUGAS_AKTIF)!.soal}</p>

      <div className="mt-6 grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_19rem]">
        <div className="min-w-0">
          {jejak?.awal ? (
            <>
              <section aria-label="Perbandingan jawaban" className="rounded-lg border border-garis bg-kertas px-4 py-4 sm:px-6">
                <BandingJawaban jejak={jejak} />
                {jejak.revisi && <div className="border-t border-garis pt-3"><KeteranganDiff /></div>}
              </section>
              {jejak.alasanRevisi && (
                <section className="mt-8">
                  <h2 className="text-xl font-bold">Alasan siswa mengubah jawabannya</h2>
                  <blockquote className="mt-2 max-w-3xl border-l-4 border-garis pl-4 text-jawaban">{jejak.alasanRevisi}</blockquote>
                </section>
              )}
              <section className="mt-8">
                <h2 className="text-xl font-bold">Pertanyaan AI dan tanggapan siswa</h2>
                {putaran.length ? (
                  <ol className="mt-3 grid gap-x-10 gap-y-6 md:grid-cols-2">
                    {putaran.map((p, n) => (
                      <li key={n}>
                        <PertanyaanAI nomor={n + 1} pertanyaan={p.pertanyaan} aspek={p.aspek} contoh={p.sumber === "contoh"} />
                        <p className="mt-2"><span className="font-semibold">Tanggapan siswa:</span> {p.tanggapan}</p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-1 text-tinta-2">Siswa belum menanggapi pertanyaan.</p>
                )}
              </section>
            </>
          ) : (
            <Keadaan ikon={Lock} judul="Jawaban awal belum dikunci">
              <p>Draf siswa tidak ditampilkan supaya siswa bebas berpikir dulu. Halaman ini terisi sendiri setelah jawabannya dikunci.</p>
            </Keadaan>
          )}
        </div>

        <aside aria-label="Ringkasan siswa" className="space-y-7">
          <Bagian judul="Jejak tugas ini"><p>{teks}</p></Bagian>
          <Bagian judul="Verifikasi lisan">
            {verifikasi ? (
              <>
                <p className="font-semibold">{NAMA_HASIL[verifikasi.hasil]}</p>
                <p className="mt-1 text-tinta-2">Ditanya: {verifikasi.pertanyaan}</p>
                {verifikasi.catatan && <p className="mt-1">Catatan guru: {verifikasi.catatan}</p>}
                <Link href={`/guru/verifikasi?siswa=${siswaId}`} className="mt-2 inline-block font-semibold underline underline-offset-4">
                  Ubah hasil
                </Link>
              </>
            ) : (
              <>
                <p>{giliran ? "Mendapat giliran untuk tugas ini." : "Tidak mendapat giliran untuk tugas ini."}</p>
                <p className="text-tinta-2">{alasanGiliran(s)}.</p>
                {siap && (
                  <TombolTautan href={`/guru/verifikasi?siswa=${siswaId}`} rupa={giliran ? "utama" : "kedua"} className="mt-3">
                    Tanya siswa ini
                  </TombolTautan>
                )}
              </>
            )}
          </Bagian>
          <Bagian judul={cariUjian(UJIAN_AKTIF)!.judul}>
            {!sesi?.kumpulPada ? (
              <p className="text-tinta-2">{sesi ? "Sedang dikerjakan." : "Belum ada hasil di data contoh."}</p>
            ) : sesi.catatan.length ? (
              <>
                <DaftarCatatan catatan={sesi.catatan} />
                <p>{sesi.tinjauan ? `Keputusan guru: ${NAMA_KEPUTUSAN[sesi.tinjauan.keputusan]}` : "Menunggu keputusan guru."}</p>
                <Link href="/guru/catatan" className="mt-1 inline-block font-semibold underline underline-offset-4">Buka catatan ujian</Link>
              </>
            ) : (
              <p>Terkumpul tanpa catatan kejadian.</p>
            )}
          </Bagian>
        </aside>
      </div>
    </div>
  );
}

function Bagian({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="border-t border-garis-kuat pt-3">
      <h2 className="mb-1 text-lg font-bold">{judul}</h2>
      {children}
    </section>
  );
}

function TautanSiswa({ id, nama, arah }: { id: string; nama: string; arah: "sebelum" | "sesudah" }) {
  return (
    <Link href={`/guru/siswa/${id}`} className="inline-flex min-h-10 items-center gap-1.5 text-tinta-2 underline-offset-4 hover:text-tinta hover:underline">
      {arah === "sebelum" && <ArrowLeft className="size-4" aria-hidden="true" />}
      <span className="sr-only">Siswa {arah}nya: </span>
      <span className="max-sm:hidden">{nama}</span>
      <span className="sm:hidden" aria-hidden="true">{arah === "sebelum" ? "Sebelumnya" : "Berikutnya"}</span>
      {arah === "sesudah" && <ArrowRight className="size-4" aria-hidden="true" />}
    </Link>
  );
}
