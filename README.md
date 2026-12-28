# NALAR

Purwarupa web asesmen untuk SMA. Siswa menjawab dulu dengan pikirannya sendiri, ditantang oleh pertanyaan AI, merevisi, lalu menjelaskannya langsung kepada guru.

Tiga aturannya: **Pikir dulu**, **Buktikan**, **Boleh memperbaiki**.

Tim: Muhammad Fajri Al-Khafizi dan Faiq Muhammad Saputra, UIN Walisongo Semarang. Status: purwarupa, belum diuji di sekolah. Semua siswa, kelas, dan jawaban adalah data contoh fiktif.

## Menjalankan

Perlu Node.js 20.9 atau lebih baru.

```powershell
npm install
```

```powershell
npm run dev
```

Buka http://localhost:3000. Tidak perlu login, basis data, atau kunci API.

| Perintah | Kegunaan |
|---|---|
| `npm run build` lalu `npm run start` | Menjalankan versi produksi. Pakai ini saat presentasi luring |
| `npm run periksa` | Pemeriksaan tipe, lint, dan build |
| `npm run test` | Uji alur lengkap di 390 dan 1440 px. Perlu Google Chrome dan `npm run build` lebih dulu |
| `npm run layar` | Membuat ulang gambar di `/screenshots`. Perlu server yang sedang berjalan |

## Mengisi `.env` (opsional)

Tanpa kunci, NALAR memakai bank pertanyaan lokal dan menandainya dengan keterangan "Pertanyaan contoh". Untuk memakai AI sungguhan:

1. Salin `.env.example` menjadi `.env.local`.
2. Isi tiga baris ini, lalu jalankan ulang server.

| Nama | Isi |
|---|---|
| `AI_PROVIDER` | `anthropic`, `openai`, atau `gemini` |
| `AI_MODEL` | Nama model dari penyedia itu |
| `AI_API_KEY` | Kunci API. Hanya dibaca di server |

Jangan memakai awalan `NEXT_PUBLIC_`, dan jangan mengirim `.env.local` ke GitHub (sudah diabaikan lewat `.gitignore`).

Contohnya memakai `claude-opus-5-6`, yang mensyaratkan penyimpanan data 30 hari di pihak Anthropic. `claude-haiku-5-5` lebih murah dan bisa dipilih bila biaya menjadi pertimbangan.

Untuk Gemini, buat kunci di [Google AI Studio](https://aistudio.google.com/api-keys), lalu isi `AI_PROVIDER=gemini` dan `AI_MODEL=gemini-3.5-flash-lite`. Model ini cepat dan punya paket gratis. `gemini-helium` lebih pintar, tetapi saat dicoba pada 28 Desember 2026 servernya penuh dan tidak membalas dalam 7 detik. Pada paket gratis, Google memakai isi percakapan untuk mengembangkan produknya, jadi jangan masukkan data siswa sungguhan.

Jika AI gagal, membalas di luar aturan, atau terlalu lama (batas 8 detik), pertanyaan contoh langsung dipakai. Demo tidak berhenti.

## Memasang ke Vercel

1. Unggah folder ini ke repositori GitHub.
2. Di Vercel, pilih **Add New > Project**, lalu impor repositorinya. Pengaturan Next.js terdeteksi sendiri.
3. Bila memakai AI, isi tiga variabel di atas pada **Settings > Environment Variables**, lalu deploy ulang.
4. Pasang batas pengeluaran di akun penyedia AI, karena tautannya terbuka untuk umum. Route AI membatasi 20 permintaan per 10 menit per pengunjung, tetapi hitungannya disimpan di memori tiap server, jadi bukan pengaman biaya yang mutlak.

## Naskah demo 5 menit

**Persiapan.** Buka `/demo`, klik Menu > **Ulangi demo** dari sisi siswa atau guru bila pernah dipakai. Siapkan satu tab saja.

| Waktu | Yang dilakukan | Yang dikatakan |
|---|---|---|
| 0.00 | Beranda. Berhenti sebentar di judul | "Nilai 95. Paham berapa? Nilai menunjukkan hasil, tetapi tidak menunjukkan cara siswa sampai ke sana." |
| 0.25 | Gulir ke "Satu jawaban melewati tiga aturan" | "Kami mengikuti satu jawaban, dari pendapat pertama sampai siswa bisa menjelaskannya." |
| 0.50 | **Coba sebagai siswa** > Mulai menjawab > **Isi dengan contoh** > **Kunci jawaban** | "Aturan pertama, pikir dulu. AI belum terbuka sebelum jawaban ini terkunci." |
| 1.20 | Tanggapi dua pertanyaan dengan **Isi dengan contoh** | "AI hanya bertanya. Ia tidak menjawab, tidak menulis ulang, dan tidak menilai." |
| 1.50 | Revisi > **Isi dengan contoh** > **Simpan revisi**. Tunjuk kata yang dicoret dan digarisbawahi | "Ini jejak berpikirnya. Kata 'terbaik' hilang karena siswa sadar belum membandingkannya." |
| 2.20 | **Lanjut ke ulangan** > centang > **Mulai ulangan**. Pindah tab beberapa detik, lalu kembali | "Ulangan berjalan tanpa AI. Pindah halaman dicatat, tetapi siswa boleh menjelaskan." |
| 2.50 | Isi kelima soal dengan contoh > **Kumpulkan** > kirim penjelasan | "Tidak ada pengurangan nilai otomatis." |
| 3.20 | **Lihat dari sisi guru** | "Guru langsung melihat apa yang perlu dilakukan. Alya ada di giliran karena belum pernah ditanya." |
| 3.40 | **Tanya siswa ini** > ganti tingkat pertanyaan > pilih **Memahami sebagian** > **Simpan dan lanjut** | "Aturan kedua, buktikan. Pertanyaannya disusun dari perubahan jawaban siswa, dan guru yang menilai." |
| 4.10 | **Catatan ujian** > baca penjelasan Alya > **Tidak masalah** | "Sistem hanya mencatat kejadian. Yang memutuskan tetap guru, dan keputusannya ikut tercatat." |
| 4.30 | **Perbaikan** > **Buka ulangan kedua** > tunjuk perbandingan hasil | "Aturan ketiga, boleh memperbaiki. Hanya bagian yang belum kuat, dengan soal baru." |
| 4.50 | Kembali ke beranda, bagian "Yang tidak kami lakukan" | "Tanpa kamera, tanpa cap otomatis, tanpa nilai dari AI." |

Bila waktunya sempit, lewati ulangan. Dasbor guru sudah berisi tiga catatan contoh.

## Keterbatasan

- **Web tidak dapat mendeteksi ponsel kedua**, orang lain di ruangan, atau catatan kertas. Karena itu NALAR mengandalkan tanya jawab lisan, bukan pengawasan.
- Catatan perpindahan halaman bergantung pada browser. Siswa yang paham teknis bisa mengakalinya. Safari di iPhone tidak mendukung layar penuh, dan ujian tetap bisa berjalan di sana.
- Data hanya tersimpan di satu browser. Siswa dan guru di perangkat berbeda belum terhubung, dan belum ada akun atau hak akses.
- Kunci jawaban soal ada di kode browser. Untuk ujian sungguhan, pemeriksaannya harus dipindah ke server.
- Bank pertanyaan lokal memilih pertanyaan dari pola kata, jadi tidak benar-benar memahami jawaban.
- Hasil ulangan per bagian dihitung dari satu soal pilihan. Alasan tertulis dibaca guru dan tidak diperiksa sistem.
- Manfaatnya bagi pemahaman siswa belum diuji. Angka di beranda menggambarkan masalah, bukan hasil NALAR.

## Isi folder

- `src/lib/data/repositori.ts`: satu-satunya tempat yang membaca dan menulis data. Ganti berkas ini bila kelak memakai basis data.
- `src/app/api/tanya`: route AI. `src/lib/bank-pertanyaan.ts`: bank pertanyaan dan pemeriksa balasan AI.
- `docs/RENCANA.md`: peta halaman, model data, dan token desain. `CREDITS.md`: foto, huruf, dan sumber data.
- `screenshots/`: gambar untuk esai, 1280 x 720 dengan skala 2x.
