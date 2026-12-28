import type { Bagian, Soal } from "../tipe";

export const NAMA_BAGIAN: Record<Bagian, string> = {
  klaim: "Menyusun klaim",
  alasan: "Memberi alasan",
  bukti: "Memilih bukti",
  dampak: "Melihat dampak",
  sudut_pandang: "Menimbang sudut pandang lain",
};

export const URUTAN_BAGIAN: Bagian[] = ["klaim", "alasan", "bukti", "dampak", "sudut_pandang"];

const s = (
  id: string,
  bagian: Bagian,
  konteks: string,
  tanya: string,
  pilihan: string[],
  kunci: number,
  contohAlasan: string,
  contohPilihan = kunci,
): Soal => ({ id, bagian, konteks, tanya, pilihan, kunci, contohAlasan, contohPilihan });

const PERTAMA: Soal[] = [
  s("a-klaim", "klaim",
    "Dina menulis: “Semua siswa pasti lebih paham jika belajar malam hari.”",
    "Mana perbaikan klaim yang paling bisa dipertanggungjawabkan?",
    [
      "Semua siswa sebaiknya belajar malam hari supaya lebih paham.",
      "Belajar malam hari selalu lebih baik daripada belajar pagi hari.",
      "Sebagian siswa mungkin lebih fokus pada malam hari, tergantung kebiasaannya.",
      "Siswa yang tidak belajar malam hari akan tertinggal pelajaran.",
    ], 2,
    "Kata “semua” dan “pasti” sulit dibuktikan. Klaim yang memberi batas lebih jujur karena kebiasaan orang berbeda."),
  s("a-alasan", "alasan",
    "Sebuah sekolah ingin kantin berhenti menjual minuman kemasan karena “banyak sekolah lain juga begitu”.",
    "Mengapa alasan itu masih lemah?",
    [
      "Mengikuti sekolah lain belum menjelaskan manfaatnya bagi sekolah ini.",
      "Alasan itu ditulis terlalu pendek untuk sebuah usulan sekolah.",
      "Keputusan yang diambil sekolah lain biasanya keliru.",
      "Minuman kemasan disukai banyak siswa di kantin.",
    ], 0,
    "Alasannya hanya ikut-ikutan. Belum ada penjelasan apa masalah di sekolah ini dan mengapa larangan itu membantu."),
  s("a-bukti", "bukti",
    "Raka menyatakan bahwa sungai di desanya makin kotor.",
    "Bukti mana yang paling kuat untuk mendukung pernyataan itu?",
    [
      "Pendapat teman sebangku yang sesekali lewat di dekat sungai itu.",
      "Foto dan catatan warna air di titik yang sama setiap minggu selama dua bulan.",
      "Unggahan tanpa tanggal tentang sungai di kota lain yang mirip keadaannya.",
      "Kesan Raka ketika melewati sungai itu satu kali sepulang sekolah.",
    ], 1,
    "Kata “makin” butuh perbandingan dari waktu ke waktu. Catatan di titik yang sama bisa menunjukkan perubahannya."),
  s("a-dampak", "dampak",
    "Pemerintah kota berencana menutup jalan di depan sekolah untuk kendaraan bermotor pada jam masuk.",
    "Pertanyaan mana yang paling membantu menilai dampaknya secara adil?",
    [
      "Apakah kota lain sudah pernah menutup jalan di depan sekolahnya?",
      "Apakah siswa senang jika jalan di depan sekolah menjadi sepi?",
      "Berapa kali pemerintah kota membahas rencana penutupan jalan itu?",
      "Siapa yang melewati jalan itu setiap pagi, dan apa pilihan mereka jika ditutup?",
    ], 3,
    "Siswa adalah orang yang paling sering memakai jalan itu, jadi perasaan mereka penting untuk ditanyakan.", 1),
  s("a-sudut", "sudut_pandang",
    "Kelasmu sepakat bahwa tugas kelompok lebih baik daripada tugas individu.",
    "Tanggapan mana yang paling baik untuk menguji kesepakatan itu?",
    [
      "Kelas sebelah juga sepakat, jadi kesimpulan kita sudah tepat.",
      "Tugas kelompok membuat suasana kelas lebih ramai dan menyenangkan.",
      "Bagaimana dengan teman yang bekerja sepulang sekolah dan sulit berkumpul?",
      "Mayoritas sudah setuju, jadi tidak perlu dibahas lebih lama.",
    ], 2,
    "Pertanyaan itu menghadirkan orang yang keadaannya berbeda, sehingga kita tahu apakah kesepakatan tetap berlaku."),
];

const KEDUA_MENILAI: Soal[] = [
  s("b-klaim", "klaim",
    "Bima menulis: “Ponsel adalah satu-satunya penyebab siswa sulit fokus.”",
    "Mana perbaikan klaim yang paling tepat?",
    [
      "Ponsel dapat mengganggu fokus sebagian siswa, bersama penyebab lain seperti kurang tidur.",
      "Ponsel selalu membuat setiap siswa sulit fokus di kelas.",
      "Siswa yang memakai ponsel tidak mungkin bisa fokus belajar.",
      "Semua penyebab sulit fokus berasal dari pemakaian ponsel.",
    ], 0,
    "Kata “satu-satunya” menutup kemungkinan penyebab lain. Klaim yang baru mengakui ada penyebab lain."),
  s("b-alasan", "alasan",
    "OSIS mengusulkan hari tanpa kendaraan bermotor dengan alasan “supaya sekolah kita terkenal”.",
    "Alasan mana yang lebih kuat untuk usulan itu?",
    [
      "Supaya sekolah kita lebih dikenal daripada sekolah lain di kota ini.",
      "Karena acara seperti itu sedang banyak dibicarakan orang.",
      "Karena pengurus OSIS tahun lalu juga pernah mengusulkannya.",
      "Karena gerbang sekolah macet setiap pagi dan membahayakan pejalan kaki.",
    ], 3,
    "Alasan itu berhubungan langsung dengan masalah yang ingin diselesaikan, yaitu macet dan keselamatan."),
  s("b-bukti", "bukti",
    "Sari menyatakan bahwa kebun sekolah membuat siswa lebih sering makan sayur.",
    "Bukti mana yang paling mendukung pernyataannya?",
    [
      "Kebun sekolah terlihat lebih hijau daripada tahun lalu.",
      "Catatan bekal siswa sebelum dan sesudah kebun sekolah dibuat.",
      "Guru biologi menyukai kegiatan berkebun di sekolah.",
      "Banyak artikel menyebut sayur baik untuk kesehatan.",
    ], 1,
    "Pernyataannya tentang perubahan kebiasaan, jadi perlu data sebelum dan sesudah."),
  s("b-dampak", "dampak",
    "Sekolah akan mengganti semua buku cetak dengan buku digital mulai semester depan.",
    "Siapa yang paling perlu ditanya lebih dulu agar dampaknya terlihat?",
    [
      "Siswa yang sudah terbiasa membaca lewat tablet di rumah.",
      "Penerbit yang membuat buku digital untuk sekolah.",
      "Siswa yang tidak punya perangkat atau internet di rumah.",
      "Sekolah lain yang belum memakai buku digital.",
    ], 2,
    "Mereka yang paling mungkin dirugikan, jadi dampaknya harus diketahui sebelum keputusan diambil."),
  s("b-sudut", "sudut_pandang",
    "Kamu yakin perpustakaan sebaiknya buka sampai malam.",
    "Langkah mana yang paling baik untuk menguji keyakinanmu?",
    [
      "Menanyakan pendapat penjaga perpustakaan yang harus pulang malam.",
      "Mengumpulkan teman yang sudah setuju dengan usulanmu.",
      "Menulis usulan dengan kalimat yang lebih meyakinkan.",
      "Mencari perpustakaan lain yang buka sampai malam.",
    ], 0,
    "Penjaga perpustakaan melihat akibat yang mungkin tidak kupikirkan, jadi pendapatnya bisa menguji usulanku."),
];

const KEDUA_ARGUMENTASI: Soal[] = [
  s("c-klaim", "klaim",
    "Tio menulis: “Olahraga pagi pasti membuat semua orang lebih pintar.”",
    "Mana perbaikan klaim yang paling tepat?",
    [
      "Olahraga pagi membuat orang lebih pintar daripada olahraga sore.",
      "Olahraga pagi dapat membantu sebagian orang merasa lebih siap belajar.",
      "Semua orang harus berolahraga pagi agar lebih pintar.",
      "Orang yang tidak berolahraga pagi sulit menjadi pintar.",
    ], 1,
    "Klaim itu memberi batas dan tidak menjanjikan hal yang sulit dibuktikan."),
  s("c-alasan", "alasan",
    "Seorang siswa meminta jam istirahat ditambah karena “istirahat itu enak”.",
    "Alasan mana yang lebih bisa dipertimbangkan sekolah?",
    [
      "Istirahat adalah waktu yang paling ditunggu siswa.",
      "Sekolah lain punya jam istirahat yang lebih lama.",
      "Antrean kantin panjang sehingga sebagian siswa belum sempat makan.",
      "Pelajaran terasa lebih lama daripada istirahat.",
    ], 2,
    "Alasan itu menunjukkan masalah nyata yang bisa dicek dan diselesaikan sekolah."),
  s("c-bukti", "bukti",
    "Lala menyatakan bahwa lampu jalan baru membuat gang di dekat sekolah lebih aman.",
    "Bukti mana yang paling mendukung pernyataan itu?",
    [
      "Lampu jalan yang baru lebih terang dan bentuknya lebih bagus.",
      "Ketua RT merasa senang karena lampu sudah dipasang.",
      "Gang lain yang belum punya lampu terlihat gelap pada malam hari.",
      "Laporan kejadian di gang itu sebelum dan sesudah lampu dipasang.",
    ], 3,
    "Lebih aman berarti ada perubahan. Laporan sebelum dan sesudah bisa menunjukkan perubahan itu."),
  s("c-dampak", "dampak",
    "Kantin sekolah akan menaikkan harga agar bisa memakai bahan makanan lokal.",
    "Pertanyaan mana yang paling membantu melihat dampaknya?",
    [
      "Siapa yang uang sakunya tidak cukup jika harga naik?",
      "Apakah bahan makanan lokal lebih segar?",
      "Kapan kantin mulai memakai bahan makanan lokal?",
      "Berapa banyak menu yang dijual di kantin?",
    ], 0,
    "Pertanyaan itu mencari siapa yang paling terkena akibat kenaikan harga."),
  s("c-sudut", "sudut_pandang",
    "Kamu menulis bahwa semua tugas sebaiknya dikumpulkan secara daring.",
    "Keberatan mana yang paling penting kamu tanggapi?",
    [
      "Sebagian guru lebih suka warna kertas daripada layar.",
      "Beberapa teman harus berbagi satu ponsel dengan keluarganya.",
      "Mengumpulkan tugas di kertas sudah dilakukan sejak dulu.",
      "Nama berkas tugas kadang terlalu panjang.",
    ], 1,
    "Keberatan itu datang dari orang yang benar-benar akan kesulitan, jadi usulanku harus menjawabnya."),
];

export const SEMUA_SOAL: Record<string, Soal> = Object.fromEntries(
  [...PERTAMA, ...KEDUA_MENILAI, ...KEDUA_ARGUMENTASI].map((x) => [x.id, x]),
);

export const SOAL_PERTAMA = PERTAMA;

export function soalKedua(ujianId: string, lemah: Bagian[]): Soal[] {
  const bank = ujianId === "teks-argumentasi" ? KEDUA_ARGUMENTASI : KEDUA_MENILAI;
  return bank.filter((x) => lemah.includes(x.bagian));
}

export interface Latihan {
  penjelasan: string;
  tugas: string;
  periksa: string[];
  contoh: string;
}

export const LATIHAN: Record<Bagian, Latihan> = {
  klaim: {
    penjelasan: "Klaim yang kuat punya batas. Kata seperti “semua” dan “pasti” membuatnya mudah dibantah.",
    tugas: "Ubah klaim ini agar punya batas yang jelas: “Belajar kelompok selalu berhasil.”",
    periksa: ["Apakah klaimmu menyebut untuk siapa atau kapan itu berlaku?", "Apakah masih ada kata yang terlalu mutlak?"],
    contoh: "Belajar kelompok bisa membantu jika setiap anggota punya bagian yang jelas dan waktunya cocok.",
  },
  alasan: {
    penjelasan: "Alasan yang kuat menjelaskan hubungan sebab dan akibat, bukan sekadar mengikuti orang lain.",
    tugas: "Lengkapi kalimat ini: “Sekolah perlu lebih banyak tempat sampah karena ...”",
    periksa: ["Apakah alasanmu menjelaskan masalah yang nyata?", "Apakah orang yang tidak setuju bisa memahami hubungannya?"],
    contoh: "Sekolah perlu lebih banyak tempat sampah karena jarak dari kantin ke tempat sampah jauh, jadi bungkus makanan sering ditinggal di meja.",
  },
  bukti: {
    penjelasan: "Bukti yang kuat bisa dicek orang lain dan cocok dengan klaimnya. Kesan sesaat belum cukup.",
    tugas: "Kamu ingin membuktikan bahwa kantin terlalu ramai saat istirahat pertama. Bukti apa yang akan kamu kumpulkan, dan bagaimana caranya?",
    periksa: ["Apakah orang lain bisa mengecek buktimu?", "Apakah buktimu cukup untuk lebih dari satu hari?"],
    contoh: "Aku akan menghitung panjang antrean setiap lima menit selama istirahat pertama, lalu mengulanginya selama satu minggu.",
  },
  dampak: {
    penjelasan: "Setiap usulan mengenai orang yang berbeda dengan cara yang berbeda. Cari siapa yang paling terkena.",
    tugas: "Sekolah akan melarang siswa membawa motor. Sebutkan dua pihak yang terdampak dan apa yang mereka alami.",
    periksa: ["Apakah ada pihak yang dirugikan dalam jawabanmu?", "Apakah kamu menjelaskan akibatnya, bukan hanya menyebut namanya?"],
    contoh: "Siswa yang rumahnya jauh dari angkutan umum harus berangkat lebih pagi. Warga di sekitar gerbang mendapat jalan yang lebih lengang.",
  },
  sudut_pandang: {
    penjelasan: "Pendapat menjadi lebih kuat setelah diuji dengan keberatan orang yang keadaannya berbeda.",
    tugas: "Kamu setuju seragam sekolah dihapus. Tulis satu keberatan yang masuk akal, lalu tanggapi.",
    periksa: ["Apakah keberatan itu benar-benar mungkin diucapkan seseorang?", "Apakah tanggapanmu menjawab keberatannya, bukan mengabaikannya?"],
    contoh: "Orang tua mungkin khawatir harus membeli baju lebih banyak. Karena itu, aku mengusulkan aturan pakaian sederhana yang sudah dimiliki siswa.",
  },
};
