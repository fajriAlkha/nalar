import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { PerjalananJawaban } from "@/components/beranda/perjalanan-jawaban";
import { TombolTautan } from "@/components/ui/tombol";
import layarGuru from "../../../public/images/layar-guru.png";
import layarSiswa from "../../../public/images/layar-siswa.png";
import fotoKelas from "../../../public/images/ruang-kelas-pagi.jpg";
import fotoTangan from "../../../public/images/tangan-menulis.jpg";

const FAKTA = [
  {
    angka: "51%",
    teks: "51% sekolah responden masih menemukan praktik menyontek saat ujian.",
    sumber: "KPK, SPI Pendidikan 2026",
    url: "https://www.kpk.go.id/id/ruang-informasi/berita/hasil-spi-pendidikan-2026-nilai-indeks-meningkat-kpk-petakan-ruang-perbaikan-integritas-pendidikan",
  },
  {
    angka: "53%",
    teks: "53% siswa Indonesia usia 15 tahun memakai chatbot AI untuk belajar sedikitnya sekali seminggu, sementara 27% mencapai kemampuan membaca Level 2 atau lebih.",
    sumber: "OECD, PISA 2025",
    url: "https://www.oecd.org/en/publications/pisa-2025-results-volume-i-country-notes_2d4ff9ea-en/indonesia_9c880f8a-en.html",
  },
  {
    angka: "50%",
    teks: "Rata-rata rapor berbobot paling sedikit 50% dalam SNBP 2027.",
    sumber: "Medcom",
    url: "https://www.medcom.id/pendidikan/news-pendidikan/1bVznX1b-snbp-2027-dibuka-2-februari-simak-jadwal-lengkap-dan-komponen-nilai",
  },
];

const judul = "text-3xl font-extrabold tracking-[-0.025em] sm:text-[2.75rem] sm:leading-[1.1]";

export function Masalah() {
  return (
    <section aria-labelledby="masalah" className="bg-latar">
      <div className="wadah grid gap-x-16 gap-y-10 py-16 lg:grid-cols-[1fr_1.35fr] lg:py-24">
        <div className="relative aspect-[3/2] overflow-hidden rounded-lg lg:aspect-auto lg:min-h-[34rem]">
          <Image
            src={fotoKelas}
            alt="Ruang kelas kosong dengan meja kayu dan cahaya pagi dari jendela"
            fill
            quality={60}
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[25%_60%]"
          />
        </div>
        <div className="self-center">
          <h2 id="masalah" className={judul}>Nilai makin menentukan, tetapi cara siswa berpikir jarang terlihat</h2>
          <ul className="mt-8 divide-y divide-garis border-y border-garis">
            {FAKTA.map((f) => (
              <li key={f.url} className="grid gap-x-6 py-5 sm:grid-cols-[7.5rem_1fr]">
                <span aria-hidden="true" className="text-5xl font-extrabold leading-none tracking-tight sm:text-[3.25rem]">{f.angka}</span>
                <div className="max-sm:mt-2">
                  <p className="text-lg leading-snug">{f.teks}</p>
                  <a
                    href={f.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-8 items-center gap-1.5 text-tinta-2 underline underline-offset-4 hover:text-tinta"
                  >
                    {f.sumber} <ExternalLink className="size-4" aria-hidden="true" /><span className="sr-only">(membuka tab baru)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function TigaAturan() {
  return (
    <section aria-labelledby="aturan" className="wadah pb-10 pt-16 lg:pt-28">
      <div className="mb-12 max-w-3xl lg:mb-16">
        <h2 id="aturan" className={judul}>Satu jawaban melewati tiga aturan</h2>
        <p className="mt-4 text-lg text-tinta-2 sm:text-xl">
          Soalnya: apakah larangan kantong plastik adalah solusi terbaik bagi sampah di kotamu? Ikuti bagaimana jawabannya berubah.
        </p>
      </div>
      <PerjalananJawaban />
    </section>
  );
}

export function DuaSisi() {
  return (
    <section aria-label="Untuk siswa dan untuk guru" className="bg-latar">
      <div className="wadah grid gap-x-14 gap-y-14 py-16 lg:grid-cols-[1fr_2.2fr] lg:py-24">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Siswa berlatih mempertahankan pendapatnya</h2>
          <p className="mt-2 text-lg text-tinta-2">AI menantang jawabannya, tetapi kata-katanya tetap milik siswa. Nyaman dikerjakan di ponsel.</p>
          <Image
            src={layarSiswa}
            alt="Ruang Belajar di ponsel: pertanyaan dari AI, kolom tanggapan siswa, dan aturan bahwa AI hanya bertanya"
            sizes="(min-width: 1024px) 24rem, 80vw"
            quality={75}
            className="mx-auto mt-6 h-auto w-full max-w-[22rem] rounded-lg border border-garis-kuat"
          />
        </div>
        <div className="min-w-0">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Guru tahu siapa yang perlu ditanya, dan tentang apa</h2>
          <p className="mt-2 max-w-2xl text-lg text-tinta-2">Jawaban awal dan revisi terlihat berdampingan, jadi satu pertanyaan singkat sudah cukup untuk memastikan.</p>
          <Image
            src={layarGuru}
            alt="Dasbor Guru: daftar delapan siswa giliran verifikasi lisan, perbandingan jawaban awal dan revisi, dan catatan ujian"
            sizes="(min-width: 1024px) 52rem, 100vw"
            quality={75}
            className="mt-6 h-auto w-full rounded-lg border border-garis-kuat"
          />
        </div>
      </div>
    </section>
  );
}

export function Selaras() {
  return (
    <section aria-labelledby="selaras" className="wadah grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[1fr_1.35fr] lg:py-24">
      <h2 id="selaras" className={judul}>Selaras dengan sekolah di Indonesia</h2>
      <dl className="divide-y divide-garis border-y border-garis text-lg">
        {[
          ["Pembelajaran mendalam", "Siswa tidak berhenti di jawaban. Mereka menjelaskan, menguji, lalu memperbaikinya."],
          ["Penilaian formatif", "Ruang Belajar dipakai untuk belajar. Tidak ada angka di sana, hanya pertanyaan dan perbaikan."],
          ["Penilaian sumatif", "Mode Ujian berjalan terpisah, tanpa AI. Keputusan akhirnya tetap di tangan guru."],
        ].map(([nama, isi]) => (
          <div key={nama} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[13rem_1fr]">
            <dt className="font-bold">{nama}</dt>
            <dd className="text-tinta-2">{isi}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function TidakDilakukan() {
  return (
    <section aria-labelledby="tidak" className="bg-aksi text-white">
      <div className="wadah py-16 lg:py-24">
        <h2 id="tidak" className="text-xl font-semibold tracking-normal text-white/85">Yang tidak kami lakukan</h2>
        <ul className="mt-6 divide-y divide-white/25 border-y border-white/25">
          {[
            ["Tidak ada kamera di kelas.", "Tidak ada perekam suara, pembaca wajah, atau skor fokus."],
            ["Tidak ada cap otomatis.", "Kejadian saat ujian hanya dicatat. Siswa boleh menjelaskan, guru yang memutuskan."],
            ["Tidak ada nilai dari AI.", "AI bertanya, lalu berhenti. Ia tidak menjawab dan tidak menilai."],
          ].map(([a, b]) => (
            <li key={a} className="grid items-baseline gap-x-12 gap-y-1 py-5 lg:grid-cols-[1fr_1.1fr]">
              <p className="text-2xl font-extrabold tracking-[-0.02em] sm:text-4xl">{a}</p>
              <p className="text-lg text-white/85">{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AjakanAkhir() {
  return (
    <section aria-labelledby="ajakan" className="wadah grid items-center gap-x-16 gap-y-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
      <div>
        <h2 id="ajakan" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl sm:leading-[1.05]">Coba jawab satu pertanyaan</h2>
        <p className="mt-4 max-w-xl text-lg text-tinta-2 sm:text-xl">
          Mulai sebagai siswa, lalu lihat jawaban yang sama dari meja guru. Tanpa login, sekitar 5 menit.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <TombolTautan href="/siswa" ukuran="besar">Coba sebagai siswa</TombolTautan>
          <TombolTautan href="/guru" ukuran="besar" rupa="kedua">Coba sebagai guru</TombolTautan>
        </div>
      </div>
      <div className="relative aspect-[5/4] overflow-hidden rounded-lg">
        <Image
          src={fotoTangan}
          alt="Tangan menulis dengan pena di buku bergaris"
          fill
          quality={60}
          placeholder="blur"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
