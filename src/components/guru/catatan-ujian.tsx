"use client";

import { Check, ClipboardCheck, MessagesSquare, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DialogIsian } from "@/components/ui/dialog-isian";
import { IsianTeks } from "@/components/ui/isian";
import { Keadaan, Memuat } from "@/components/ui/keadaan";
import { Tombol } from "@/components/ui/tombol";
import { DaftarCatatan } from "@/components/ujian/catatan";
import { UJIAN_AKTIF, cariUjian } from "@/lib/data/tugas";
import type { DataNalar, KeputusanCatatan, SesiUjian } from "@/lib/tipe";
import { NAMA_KEPUTUSAN, aksi, cariSiswa, catatanMenunggu, useData } from "@/lib/toko";
import { formatWaktu } from "@/lib/waktu";

export function HalamanCatatan() {
  const d = useData();
  if (!d) return <Memuat />;
  // Urutan tetap selama sesi, jadi kartu tidak melompat setelah guru memutuskan.
  const lama = (u: SesiUjian) => Number(!!u.tinjauan && u.tinjauan.pada <= d.dibuatPada);
  const daftar = d.ujian
    .filter((u) => u.kumpulPada && u.catatan.length)
    .sort((a, b) => lama(a) - lama(b) || b.kumpulPada! - a.kumpulPada!);
  const menunggu = catatanMenunggu(d).length;

  return (
    <div className="wadah py-6 sm:py-8">
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold">Catatan ujian</h1>
          <p className="mt-2 text-lg text-tinta-2">
            Catatan hanya menunjukkan kejadian, bukan kesimpulan. Nilai siswa tidak berubah karena catatan ini.
          </p>
          <p role="status" className="mt-2 font-semibold">
            {menunggu ? `${menunggu} menunggu keputusan Bapak/Ibu` : "Semua catatan sudah ditinjau"}
          </p>
        </div>
        <TambahWaktu d={d} />
      </div>
      {daftar.length ? (
        <ul className="mt-8 border-t border-garis-kuat">
          {daftar.map((u) => <Kejadian key={u.id} d={d} u={u} />)}
        </ul>
      ) : (
        <Keadaan ikon={ClipboardCheck} judul="Belum ada catatan"><p>Kejadian saat ulangan akan muncul di sini setelah siswa mengumpulkan jawabannya.</p></Keadaan>
      )}
    </div>
  );
}

function Kejadian({ d, u }: { d: DataNalar; u: SesiUjian }) {
  const [ubah, aturUbah] = useState(false);
  const nama = cariSiswa(d, u.siswaId)!.nama;
  const putuskan = (k: KeputusanCatatan) => {
    aksi.tinjauCatatan(u.id, k);
    aturUbah(false);
  };
  return (
    <li className="grid gap-x-10 gap-y-4 border-b border-garis py-6 lg:grid-cols-[1fr_1.15fr_15rem]">
      <div>
        <h2 className="text-xl font-bold">
          <Link href={`/guru/siswa/${u.siswaId}`} className="underline-offset-4 hover:underline">{nama}</Link>
        </h2>
        <p className="text-tinta-2">{cariUjian(u.ujianId)!.judul.replace("Ulangan: ", "Ulangan ")}{u.ke === 2 && ", kedua"}</p>
        <DaftarCatatan catatan={u.catatan} />
      </div>
      <div>
        <h3 className="font-semibold tracking-normal">Penjelasan siswa</h3>
        {u.penjelasanPada ? (
          <blockquote className="mt-1 border-l-4 border-garis pl-4 text-jawaban">{u.penjelasan}</blockquote>
        ) : (
          <p className="mt-1 text-tinta-2">Siswa belum memberi penjelasan. Bapak/Ibu bisa menunggu atau menanyakannya langsung.</p>
        )}
      </div>
      <div>
        {u.tinjauan && !ubah ? (
          <div className="gerak-muncul">
            <p className="flex items-start gap-2 font-bold">
              {u.tinjauan.keputusan === "tidak-masalah" ? (
                <Check className="mt-0.5 size-5 shrink-0" strokeWidth={3} aria-hidden="true" />
              ) : (
                <MessagesSquare className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              )}
              {NAMA_KEPUTUSAN[u.tinjauan.keputusan]}
            </p>
            <p className="mt-1 text-tinta-2">Diputuskan {formatWaktu(u.tinjauan.pada)}</p>
            <button type="button" onClick={() => aturUbah(true)} className="mt-1 min-h-10 font-semibold underline underline-offset-4">
              Ubah keputusan<span className="sr-only"> untuk {nama}</span>
            </button>
          </div>
        ) : (
          <div role="group" aria-label={`Keputusan untuk ${nama}`} className="flex flex-col gap-2.5">
            <Tombol rupa="kedua" onClick={() => putuskan("tidak-masalah")}>Tidak masalah</Tombol>
            <Tombol rupa="kedua" onClick={() => putuskan("perlu-bicara")}>Perlu bicara dengan siswa</Tombol>
            {ubah && <p className="text-[0.9375rem] text-tinta-2">Perubahan keputusan ikut dicatat di aktivitas petugas.</p>}
          </div>
        )}
      </div>
    </li>
  );
}

function TambahWaktu({ d }: { d: DataNalar }) {
  const [buka, aturBuka] = useState(false);
  const [alasan, aturAlasan] = useState("");
  const tambahan = d.tambahanMenit[UJIAN_AKTIF] ?? 0;
  return (
    <div className="sm:text-right">
      <DialogIsian
        pemicu={<Tombol rupa="kedua"><Plus className="size-4.5" aria-hidden="true" /> Tambah waktu 5 menit</Tombol>}
        buka={buka}
        saatBuka={aturBuka}
        judul="Tambah waktu 5 menit?"
        keterangan={`Berlaku untuk seluruh kelas pada ${cariUjian(UJIAN_AKTIF)!.judul}. Nama petugas, waktu, dan alasannya dicatat.`}
        teksKirim="Tambah 5 menit"
        bisaKirim={alasan.trim().length > 2}
        saatKirim={() => {
          aksi.tambahWaktu(UJIAN_AKTIF, 5, alasan.trim());
          aturAlasan("");
        }}
      >
        <IsianTeks label="Alasan" petunjuk="Contoh: listrik sempat padam" nilai={alasan} ubah={aturAlasan} wajib />
      </DialogIsian>
      <p role="status" className="mt-1.5 text-tinta-2">
        {tambahan ? `Sudah ditambah ${tambahan} menit` : `Durasi ulangan ${cariUjian(UJIAN_AKTIF)!.durasiMenit} menit`}
      </p>
    </div>
  );
}
