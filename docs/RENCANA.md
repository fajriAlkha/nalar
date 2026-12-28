# Rencana purwarupa NALAR

## 1. Peta halaman

| Rute | Layar | Tindakan utama |
|---|---|---|
| `/` | Beranda | Coba sebagai siswa |
| `/demo` | Pilih peran | Mulai sebagai siswa |
| `/siswa` | Beranda siswa | Satu tindakan berikutnya |
| `/siswa/tugas/[id]` | Ruang Belajar: Jawab dulu, Ditantang AI, Revisi, Jejak berpikir | Kunci jawaban / Kirim tanggapan / Simpan revisi |
| `/siswa/ujian/[id]` | Mode Ujian: persiapan, ujian, setelah dikumpulkan | Mulai / Kumpulkan / Simpan penjelasan |
| `/siswa/perbaiki/[id]` | Boleh memperbaiki: bagian lemah, latihan, ulangan kedua | Mulai latihan |
| `/guru` | Dasbor Guru: tindakan, sesi kelas, 8 giliran + pratinjau jejak + catatan | Mulai verifikasi lisan |
| `/guru/siswa/[id]` | Detail siswa: awal dan revisi berdampingan | Verifikasi siswa ini |
| `/guru/verifikasi` | Sesi verifikasi lisan | Simpan dan lanjut |
| `/guru/catatan` | Tinjau catatan ujian, tambah waktu | Tidak masalah / Perlu bicara |
| `/guru/perbaikan` | Buka ulangan kedua, bandingkan hasil | Buka ulangan kedua |
| `/api/tanya` | AI penanya (server) | - |

## 2. Model data

Satu objek `DataNalar` di localStorage, dibungkus antarmuka `Repositori` (`muat`, `simpan`, `langganan`). Kelak cukup mengganti isi repositori dengan basis data.

- `Siswa`: id, nama, giliranTerakhir (tugas terakhir ia diverifikasi, atau kosong), undian
- `Jejak` (siswa x tugas): draf, awal + waktu terkunci, putaran tanya (maks. 2), revisi, alasan revisi
- `SesiUjian` (siswa x ujian x percobaan): urutan soal, jawaban, ragu, catatan kejadian, penjelasan, tinjauan guru
- `Verifikasi`: tingkat, pertanyaan, hasil (memahami / sebagian / pendampingan), catatan guru
- `Perbaikan`: bagian lemah, jawaban latihan, dibuka oleh guru
- `Aktivitas`: pelaku, tindakan, waktu
- Pengaturan: sesi kelas terbuka, tambahan waktu ujian, panduan demo tertutup

Tidak ada nilai angka di `Jejak`. Tidak ada skor, label, atau peringkat siswa di mana pun.

## 3. Token desain

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `tinta` | `#14213D` | Teks utama |
| `tinta-2` | `#47536B` | Teks pendukung |
| `latar` / `kertas` | `#F5F7F9` / `#FFFFFF` | Latar layar kerja / bidang isi |
| `garis` / `garis-kuat` | `#D9DFE8` / `#76829A` | Pemisah / tepi isian |
| `aksi` | `#1B2F5B` | Satu-satunya warna tombol utama |
| `biru` | `#1F6FD6` | Aturan 1, Pikir dulu |
| `kuning` | `#E5A800` (teks `#6F4E00`) | Aturan 2, Buktikan |
| `hijau` | `#1F8A5B` | Aturan 3, Boleh memperbaiki |

- Huruf: Plus Jakarta Sans. Isi 16 px, jawaban siswa 18 px, judul layar 28-32 px, judul hero 48-88 px.
- Sudut 6-10 px. Bagian dipisahkan garis dan jarak, bukan kartu di dalam kartu.
- Elemen khas: **garis jejak**. Garis penuh berarti sudah dilalui, garis putus-putus berarti belum. Tiap titik punya ikon, jadi makna tidak hanya dari warna.
- Tombol utama sengaja biru tua, bukan biru aturan 1, supaya tiga warna aturan tetap murni sebagai penanda posisi.

## 4. Foto (Unsplash, Unsplash License)

| Berkas | Isi | Tempat |
|---|---|---|
| `hero-menulis-di-kelas.jpg` | Pelajar Indonesia menulis di kelas | Hero |
| `ruang-kelas-pagi.jpg` | Ruang kelas kosong kena cahaya pagi | Bagian masalah |
| `diskusi-pelajar-sma.jpg` | Pelajar SMA belajar bersama | Pilih peran (siswa) |
| `guru-dan-siswa.jpg` | Guru berdiskusi dengan murid | Pilih peran (guru) |
| `tangan-menulis.jpg` | Tangan menulis di buku bergaris | Ajakan akhir |

Bagian masalah sengaja memakai kelas kosong. Foto pelajar yang wajahnya terlihat tidak ditaruh di samping data menyontek.
