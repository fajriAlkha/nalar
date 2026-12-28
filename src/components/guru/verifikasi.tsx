"use client";

import { Check, Lock, Pause, Play, RefreshCw, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { RadioGroup } from "radix-ui";
import { useEffect, useState } from "react";
import { Keadaan, Memuat } from "@/components/ui/keadaan";
import { Tombol, TombolTautan } from "@/components/ui/tombol";
import { IsianTeks } from "@/components/ui/isian";
import { pertanyaanLisan } from "@/lib/bank-lisan";
import { cn } from "@/lib/cn";
import { alasanGiliran } from "@/lib/data/siswa";
import { TUGAS_AKTIF } from "@/lib/data/tugas";
import { antreanGiliran, statusGiliran, statusSiswa } from "@/lib/status-siswa";
import type { HasilVerifikasi, Jejak, Tingkat } from "@/lib/tipe";
import { NAMA_HASIL, aksi, cariJejak, cariSiswa, cariVerifikasi, useData } from "@/lib/toko";
import { formatHitung } from "@/lib/waktu";
import { BandingJawaban } from "./banding-jawaban";

const TINGKAT: { nilai: Tingkat; teks: string }[] = [
  { nilai: "dasar", teks: "Dasar" },
  { nilai: "sedang", teks: "Sedang" },
  { nilai: "lanjut", teks: "Lanjut" },
];
const HASIL: { nilai: HasilVerifikasi; ket: string }[] = [
  { nilai: "memahami", ket: "Bisa menjelaskan dengan kata-katanya sendiri" },
  { nilai: "sebagian", ket: "Ada bagian yang belum bisa dijelaskan" },
  { nilai: "pendampingan", ket: "Perlu dibantu sebelum lanjut" },
];
const MENIT = 4;

export function HalamanVerifikasi() {
  const d = useData();
  const router = useRouter();
  const diminta = useSearchParams().get("siswa");
  if (!d) return <Memuat />;

  const antrean = antreanGiliran(d);
  const belum = antrean.filter((id) => !statusSiswa(d, id).verifikasi);
  const siap = belum.filter((id) => statusSiswa(d, id).siap);
  const siswaId = diminta && cariSiswa(d, diminta) ? diminta : siap[0];
  const ke = (id?: string) => router.replace(id ? `/guru/verifikasi?siswa=${id}` : "/guru/verifikasi", { scroll: true });
  const berikut = (dari: string) => {
    const i = siap.indexOf(dari);
    return [...siap.slice(i + 1), ...siap.slice(0, Math.max(i, 0))][0];
  };
  const jejak = siswaId ? cariJejak(d, siswaId, TUGAS_AKTIF) : undefined;

  return (
    <div className="wadah grid gap-x-12 gap-y-10 py-6 sm:py-8 lg:grid-cols-[1fr_17rem]">
      <div className="min-w-0">
        {!siswaId ? (
          <Keadaan
            ikon={belum.length ? Lock : Check}
            judul={belum.length ? "Belum ada siswa yang siap ditanya" : "Semua giliran sudah selesai"}
            tindakan={<TombolTautan href={belum.length ? "/guru" : "/guru/perbaikan"}>{belum.length ? "Kembali ke dasbor" : "Lanjut ke perbaikan"}</TombolTautan>}
          >
            <p>
              {belum.length
                ? `${belum.map((id) => cariSiswa(d, id)!.nama).join(", ")} belum melengkapi jejaknya. Siswa muncul di sini setelah revisinya disimpan.`
                : "Hasilnya tersimpan di halaman tiap siswa. Giliran berikutnya dipilih saat ada tugas baru."}
            </p>
          </Keadaan>
        ) : !jejak?.revisi ? (
          <Keadaan
            ikon={Lock}
            judul={`${cariSiswa(d, siswaId)!.nama} belum siap ditanya`}
            tindakan={siap[0] ? <Tombol onClick={() => ke(siap[0])}>Lanjut ke {cariSiswa(d, siap[0])!.nama}</Tombol> : <TombolTautan href="/guru">Kembali ke dasbor</TombolTautan>}
          >
            <p>Pertanyaan lisan disusun dari jawaban awal dan revisi. Siswa ini belum menyimpan revisinya.</p>
          </Keadaan>
        ) : (
          <TanyaSiswa
            key={siswaId}
            siswaId={siswaId}
            nama={cariSiswa(d, siswaId)!.nama}
            alasan={d.giliran.includes(siswaId) ? alasanGiliran(cariSiswa(d, siswaId)!) : "Dipilih guru, di luar giliran"}
            jejak={jejak}
            lama={cariVerifikasi(d, siswaId, TUGAS_AKTIF)}
            adaBerikut={!!berikut(siswaId)}
            lanjut={() => ke(berikut(siswaId))}
          />
        )}
      </div>

      <nav aria-label="Giliran verifikasi lisan">
        <h2 className="text-lg font-bold">Giliran</h2>
        <p className="text-tinta-2">{antrean.length - belum.length} dari {antrean.length} selesai</p>
        <ol className="mt-2 divide-y divide-garis border-y border-garis">
          {antrean.map((id) => (
            <li key={id}>
              <Link
                href={`/guru/verifikasi?siswa=${id}`}
                replace
                aria-current={id === siswaId ? "true" : undefined}
                className={cn(
                  "flex min-h-12 items-center justify-between gap-3 border-l-[3px] px-3 py-1.5 leading-snug",
                  id === siswaId ? "border-aksi bg-kertas" : "border-transparent hover:bg-kertas",
                )}
              >
                <span>
                  <span className="block font-semibold">{cariSiswa(d, id)!.nama}</span>
                  <span className="block text-[0.9375rem] text-tinta-2">{statusGiliran(d, id)}</span>
                </span>
                {statusSiswa(d, id).verifikasi && <Check className="size-4.5 shrink-0" strokeWidth={3} aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

function TanyaSiswa({
  siswaId,
  nama,
  alasan,
  jejak,
  lama,
  adaBerikut,
  lanjut,
}: {
  siswaId: string;
  nama: string;
  alasan: string;
  jejak: Jejak;
  lama?: { tingkat: Tingkat; pertanyaan: string; hasil: HasilVerifikasi; catatan: string };
  adaBerikut: boolean;
  lanjut: () => void;
}) {
  const [tingkat, aturTingkat] = useState<Tingkat>(lama?.tingkat ?? "sedang");
  const [nomor, aturNomor] = useState(() => (lama ? Math.max(0, pertanyaanLisan(jejak, lama.tingkat).indexOf(lama.pertanyaan)) : 0));
  const [hasil, aturHasil] = useState<HasilVerifikasi | "">(lama?.hasil ?? "");
  const [catatan, aturCatatan] = useState(lama?.catatan ?? "");
  const daftar = pertanyaanLisan(jejak, tingkat);
  const pertanyaan = daftar[nomor % daftar.length];
  const panggilan = nama.startsWith("I ") || nama.startsWith("Dewa Ayu") ? nama : nama.split(" ")[0];

  const simpan = () => {
    if (!hasil) return;
    aksi.simpanVerifikasi(siswaId, TUGAS_AKTIF, { tingkat, pertanyaan, hasil, catatan: catatan.trim() });
    lanjut();
  };

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div>
          <h1 className="text-3xl font-bold">{nama}</h1>
          <p className="mt-1 text-tinta-2">{alasan}</p>
        </div>
        <Pengingat />
      </div>

      <section aria-labelledby="tanya" className="mt-5 rounded-lg border border-garis bg-kertas p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="tanya" className="font-semibold tracking-normal">Tanyakan kepada {panggilan}</h2>
          <RadioGroup.Root
            value={tingkat}
            onValueChange={(v) => {
              aturTingkat(v as Tingkat);
              aturNomor(0);
            }}
            aria-label="Tingkat pertanyaan"
            className="flex rounded-md border border-garis-kuat"
          >
            {TINGKAT.map(({ nilai, teks }) => (
              <RadioGroup.Item
                key={nilai}
                value={nilai}
                className="min-h-11 cursor-pointer border-r border-garis-kuat px-4 font-semibold first:rounded-l-[5px] last:rounded-r-[5px] last:border-r-0 hover:bg-latar data-[state=checked]:bg-aksi data-[state=checked]:text-white"
              >
                {teks}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </div>
        <p aria-live="polite" className="mt-5 text-2xl font-bold leading-snug tracking-[-0.01em] sm:text-[2rem]">{pertanyaan}</p>
        <Tombol rupa="kedua" className="mt-5" onClick={() => aturNomor((n) => n + 1)}>
          <RefreshCw className="size-4.5" aria-hidden="true" /> Ganti pertanyaan
        </Tombol>
      </section>

      <details className="group mt-4 rounded-lg border border-garis bg-kertas">
        <summary className="flex min-h-12 cursor-pointer items-center px-5 font-semibold sm:px-7">
          <span className="underline underline-offset-4 group-open:hidden">Lihat jawaban awal dan revisi {panggilan}</span>
          <span className="hidden underline underline-offset-4 group-open:inline">Tutup jawaban {panggilan}</span>
        </summary>
        <div className="px-5 pb-4 sm:px-7"><BandingJawaban jejak={jejak} rapat /></div>
      </details>

      <h2 id="hasil" className="mt-8 text-xl font-bold">Bagaimana penjelasan {panggilan}?</h2>
      <RadioGroup.Root
        value={hasil}
        onValueChange={(v) => aturHasil(v as HasilVerifikasi)}
        aria-labelledby="hasil"
        className="mt-3 grid gap-3 md:grid-cols-3"
      >
        {HASIL.map(({ nilai, ket }) => (
          <RadioGroup.Item
            key={nilai}
            value={nilai}
            className="flex min-h-16 cursor-pointer items-start gap-3 rounded-md border border-garis-kuat bg-kertas p-4 text-left hover:border-tinta data-[state=checked]:border-aksi data-[state=checked]:ring-2 data-[state=checked]:ring-aksi"
          >
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-garis-kuat">
              <RadioGroup.Indicator className="size-2.5 rounded-full bg-aksi" />
            </span>
            <span>
              <span className="block text-lg font-bold leading-snug">{NAMA_HASIL[nilai]}</span>
              <span className="block leading-snug text-tinta-2">{ket}</span>
            </span>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>

      <div className="mt-5"><IsianTeks label="Catatan singkat (boleh kosong)" nilai={catatan} ubah={aturCatatan} /></div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Tombol ukuran="besar" disabled={!hasil} onClick={simpan}>
          {adaBerikut ? "Simpan dan lanjut" : "Simpan"}
        </Tombol>
        {adaBerikut && !lama && <Tombol ukuran="besar" rupa="kedua" onClick={lanjut}>Lewati dulu</Tombol>}
        {!hasil && <p className="text-tinta-2">Pilih salah satu hasil untuk menyimpan.</p>}
      </div>
    </>
  );
}

/** Pengingat empat menit. Tidak memotong percakapan dan tidak ikut disimpan. */
function Pengingat() {
  const [detik, aturDetik] = useState(0);
  const [jalan, aturJalan] = useState(false);
  useEffect(() => {
    if (!jalan) return;
    const t = setInterval(() => aturDetik((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [jalan]);
  const sisa = MENIT * 60 - detik;
  return (
    <div role="group" aria-label="Pengingat waktu 4 menit" className="flex items-center gap-2">
      <p className="text-right leading-tight">
        <span className="block text-2xl font-bold tabular-nums">{sisa >= 0 ? formatHitung(sisa) : `+${formatHitung(-sisa)}`}</span>
        <span className="block text-[0.9375rem] text-tinta-2">{sisa >= 0 ? "Hanya pengingat" : "Boleh diteruskan"}</span>
      </p>
      <Tombol rupa="kedua" onClick={() => aturJalan(!jalan)}>
        {jalan ? <Pause className="size-4.5" aria-hidden="true" /> : <Play className="size-4.5" aria-hidden="true" />}
        {jalan ? "Jeda" : detik ? "Lanjut" : "Mulai"}
      </Tombol>
      {detik > 0 && !jalan && (
        <Tombol rupa="kedua" onClick={() => aturDetik(0)}>
          <RotateCcw className="size-4.5" aria-hidden="true" /><span className="sr-only">Ulangi pengingat waktu</span>
        </Tombol>
      )}
    </div>
  );
}
