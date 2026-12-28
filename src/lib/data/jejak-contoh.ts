import type { Aspek, Jawaban, Jejak } from "../tipe";
import { SISWA_DEMO, idDari } from "./siswa";

type T = [Aspek, string, string];
interface Bahan {
  nama: string;
  awal: [string, string, string];
  revisi: [string, string, string];
  tanya: T[];
  alasan: string;
}

const j = ([klaim, alasan, bukti]: [string, string, string]): Jawaban => ({ klaim, alasan, bukti });

/** Jawaban fiktif untuk soal kantong plastik. Tujuh pertama ada di giliran verifikasi lisan. */
const BAHAN: Bahan[] = [
  {
    nama: "Nabila Azzahra",
    awal: [
      "Aku setuju, larangan kantong plastik pasti menyelesaikan masalah sampah.",
      "Kalau dilarang, orang tidak akan memakai plastik lagi.",
      "Di minimarket dekat rumah sudah tidak ada kantong plastik.",
    ],
    tanya: [
      ["bukti", "Kamu menyebut minimarket. Apa yang kamu lihat di warung dan pasar di sekitarnya?", "Di warung dan pasar masih banyak plastik. Jadi larangan itu baru berjalan di minimarket."],
      ["alasan", "Kamu menulis “tidak akan memakai plastik lagi”. Apa yang bisa membuat orang tetap memakainya?", "Orang membeli kantong sampah plastik sendiri karena sebelumnya memakai kantong belanja bekas."],
    ],
    revisi: [
      "Larangan kantong plastik hanya menyelesaikan sebagian masalah sampah, terutama jika baru berjalan di minimarket.",
      "Kalau dilarang di minimarket saja, orang masih mendapat plastik dari warung dan membeli kantong sampah plastik.",
      "Di minimarket dekat rumah sudah tidak ada kantong plastik, tetapi di warung sebelahnya masih diberikan gratis.",
    ],
    alasan: "Aku menghapus kata “pasti” karena setelah kuingat lagi, warung di sebelah minimarket masih memberi plastik.",
  },
  {
    nama: "Daniel Sihombing",
    awal: [
      "Tidak, larangan kantong plastik bukan solusi terbaik.",
      "Sampah plastik terbesar berasal dari kemasan makanan.",
      "Aku sering melihat bungkus mi dan botol di selokan.",
    ],
    tanya: [
      ["dampak", "Jika bungkus makanan yang diutamakan, siapa yang harus berubah lebih dulu: pembeli, penjual, atau pabrik?", "Pabrik, karena penjual dan pembeli hanya memakai kemasan yang sudah ada."],
      ["bukti", "Kamu melihat bungkus mi dan botol di selokan. Seberapa sering, dan di selokan mana saja?", "Hampir setiap hujan, di selokan depan sekolah dan dekat terminal."],
    ],
    revisi: [
      "Larangan kantong plastik bukan solusi terbaik jika kemasan makanan dari pabrik tidak ikut diatur.",
      "Kemasan makanan lebih sering kulihat menyumbat selokan, dan pembeli tidak punya pilihan kemasan lain.",
      "Setiap hujan aku melihat bungkus mi dan botol di selokan depan sekolah dan dekat terminal.",
    ],
    alasan: "Aku mengganti “terbesar” karena tidak punya datanya. Aku hanya bisa bilang apa yang sering kulihat.",
  },
  {
    nama: "Maria Goreti Bere",
    awal: [
      "Larangan itu baik, tetapi harus ada penggantinya.",
      "Mama-mama di pasar perlu tempat untuk membungkus dagangan.",
      "Dulu nenekku membungkus dengan daun.",
    ],
    tanya: [
      ["sudut_pandang", "Kamu menyebut daun sebagai pengganti. Bagaimana pendapat penjual ikan atau penjual kuah tentang itu?", "Untuk ikan basah dan kuah, daun tidak cukup. Mereka perlu wadah yang bisa dibawa pembeli."],
      ["dampak", "Jika pembeli diminta membawa wadah sendiri, siapa yang mungkin kesulitan?", "Orang yang mampir ke pasar sepulang kerja, karena mereka tidak bersiap dari rumah."],
    ],
    revisi: [
      "Larangan itu baik jika penggantinya disesuaikan dengan jenis dagangan.",
      "Mama-mama di pasar bisa memakai daun untuk sayur dan kue, tetapi penjual ikan perlu wadah yang dipinjamkan.",
      "Dulu nenekku membungkus kue dengan daun, sedangkan ikan dibawa pembeli dalam ember kecil.",
    ],
    alasan: "Aku menambahkan jenis dagangan karena ternyata daun tidak cocok untuk semua penjual.",
  },
  {
    nama: "Bagas Prasetyo",
    awal: [
      "Setuju, karena semua sampah di kotaku itu plastik.",
      "Plastik tidak bisa terurai.",
      "Aku pernah menonton videonya.",
    ],
    tanya: [
      ["bukti", "Kamu menulis “semua sampah di kotaku itu plastik”. Apa isi tempat sampah di rumahmu hari ini?", "Ada sisa nasi, kulit buah, dan plastik. Jadi tidak semuanya plastik."],
      ["alasan", "Kamu menulis plastik tidak bisa terurai. Dari mana kamu tahu, dan apa maksudnya dengan “tidak bisa”?", "Dari video. Mungkin maksudnya butuh waktu sangat lama, bukan tidak bisa sama sekali."],
    ],
    revisi: [
      "Aku setuju larangan itu membantu, walaupun sampah di kotaku bukan hanya plastik.",
      "Plastik membutuhkan waktu sangat lama untuk terurai.",
      "Di tempat sampah rumahku hari ini ada sisa nasi, kulit buah, dan beberapa plastik.",
    ],
    alasan: "Aku mengecek tempat sampah di rumah dan ternyata kata “semua” tidak benar.",
  },
  {
    nama: "Elisabet Mandacan",
    awal: [
      "Solusi terbaik adalah mengurangi sampah dari rumah, bukan melarang.",
      "Larangan membuat orang terpaksa, bukan sadar.",
      "Di rumahku kami memilah sampah.",
    ],
    tanya: [
      ["sudut_pandang", "Kamu menulis larangan membuat orang terpaksa. Adakah kebiasaan baik di sekitarmu yang awalnya karena aturan?", "Memakai helm. Awalnya karena takut ditilang, sekarang banyak yang terbiasa."],
      ["bukti", "Keluargamu memilah sampah. Apa yang terjadi setelah sampah itu diangkut petugas?", "Aku baru tahu dari petugasnya, sampah itu dicampur lagi di truk."],
    ],
    revisi: [
      "Mengurangi sampah dari rumah perlu didukung aturan dan pengangkutan yang terpisah.",
      "Aturan bisa memulai kebiasaan, seperti memakai helm, tetapi orang juga perlu melihat hasil usahanya.",
      "Di rumahku kami memilah sampah, tetapi petugas mencampurnya lagi di truk.",
    ],
    alasan: "Contoh helm membuatku melihat bahwa aturan dan kesadaran bisa saling membantu.",
  },
  {
    nama: "Ilham Ramadhan",
    awal: [
      "Setuju, larangan kantong plastik adalah solusi terbaik.",
      "Karena plastik merusak lingkungan.",
      "",
    ],
    tanya: [
      ["bukti", "Kamu menulis “plastik merusak lingkungan”. Apa yang pernah kamu lihat sendiri di kotamu?", "Sungai di belakang pasar banyak plastiknya."],
      ["alasan", "Apa yang membuatmu yakin larangan lebih baik daripada menambah tempat sampah di pasar itu?", "Aku belum yakin. Mungkin keduanya perlu."],
    ],
    revisi: [
      "Setuju, larangan kantong plastik adalah salah satu solusi yang baik.",
      "Karena plastik merusak lingkungan dan menyumbat sungai.",
      "Sungai di belakang pasar banyak kantong plastiknya.",
    ],
    alasan: "Aku menambahkan bukti yang tadinya kosong.",
  },
  {
    nama: "Wahyu Hidayatullah",
    awal: [
      "Larangan kantong plastik tidak adil untuk pedagang kecil.",
      "Mereka harus membeli kantong yang lebih mahal.",
      "Ibuku berjualan gorengan dan memakai plastik setiap hari.",
    ],
    tanya: [
      ["sudut_pandang", "Bagaimana tanggapanmu jika tetangga ibumu berkata sampah plastik itu menyumbat selokan mereka?", "Keluhannya benar. Kalau selokan banjir, ibuku juga tidak bisa berjualan."],
      ["alasan", "Kamu menyebut kantong yang lebih mahal. Apa yang bisa membuat biayanya tidak ditanggung pedagang saja?", "Pembeli membawa wadah sendiri, atau harga plastiknya dibayar pembeli."],
    ],
    revisi: [
      "Larangan kantong plastik bisa adil untuk pedagang kecil jika biayanya ditanggung bersama.",
      "Pedagang seperti ibuku terbebani jika harus membeli kantong mahal sendirian, padahal selokan yang tersumbat merugikan semua orang.",
      "Ibuku berjualan gorengan dan memakai plastik setiap hari. Saat selokan banjir, ibuku tidak bisa berjualan.",
    ],
    alasan: "Aku tetap membela pedagang, tetapi sekarang aku melihat pedagang juga rugi kalau sampahnya dibiarkan.",
  },
  {
    nama: "Aditya Nugroho",
    awal: ["Larangan itu cukup baik untuk kotaku.", "Orang jadi membawa tas sendiri.", "Keluargaku sekarang membawa tas belanja."],
    tanya: [["bukti", "Keluargamu membawa tas belanja. Apakah tetanggamu juga begitu?", "Sebagian. Yang lain masih membeli plastik di kasir."]],
    revisi: ["Larangan itu cukup baik untuk kotaku, tetapi belum mengubah kebiasaan semua keluarga.", "Sebagian orang jadi membawa tas sendiri, sebagian lagi tetap membeli plastik.", "Keluargaku membawa tas belanja, sedangkan beberapa tetangga masih membeli plastik di kasir."],
    alasan: "Aku membandingkan dengan tetangga, bukan hanya keluargaku.",
  },
  {
    nama: "Anisa Fitriani",
    awal: ["Tidak setuju jika tanpa sosialisasi.", "Banyak orang belum tahu aturannya.", "Bibiku kaget saat tidak diberi plastik."],
    tanya: [["dampak", "Selain bibimu, siapa lagi yang mungkin terlambat tahu tentang aturan itu?", "Pedagang keliling, karena mereka jarang ikut rapat warga."]],
    revisi: ["Aku setuju jika aturannya diumumkan lebih dulu, terutama kepada pedagang keliling.", "Banyak orang belum tahu aturannya, dan pedagang keliling jarang ikut rapat warga.", "Bibiku kaget saat tidak diberi plastik."],
    alasan: "Aku mengubah dari menolak menjadi setuju dengan syarat.",
  },
  {
    nama: "Citra Maharani",
    awal: ["Solusi terbaik adalah bank sampah.", "Warga mendapat uang dari sampah.", "Di RW sebelah ada bank sampah."],
    tanya: [["alasan", "Kamu menulis warga mendapat uang. Apakah kantong plastik tipis juga diterima di bank sampah itu?", "Setelah kutanya, yang diterima hanya botol dan kardus."]],
    revisi: ["Bank sampah perlu dijalankan bersama larangan kantong plastik.", "Warga mendapat uang dari botol dan kardus, tetapi kantong tipis tidak diterima.", "Di RW sebelah, bank sampah hanya menerima botol dan kardus."],
    alasan: "Bank sampah ternyata tidak menyelesaikan kantong tipis.",
  },
  {
    nama: "Dewa Ayu Pramesti",
    awal: ["Setuju, karena desa adat kami sudah melakukannya.", "Aturan adat lebih dipatuhi.", "Di pura, orang membawa sesajen tanpa plastik."],
    tanya: [["sudut_pandang", "Bagaimana jika aturan itu diterapkan di kota yang tidak punya aturan adat?", "Mungkin perlu tokoh lain yang dihormati, misalnya ketua RT."]],
    revisi: ["Setuju, asalkan aturannya didukung tokoh yang dipercaya warga.", "Di desa kami aturan adat dipatuhi. Di kota, peran itu bisa diambil ketua RT.", "Di pura, orang membawa sesajen tanpa plastik."],
    alasan: "Contoh desaku belum tentu cocok untuk kota, jadi aku menambahkan syarat.",
  },
  {
    nama: "Farhan Maulana",
    awal: ["Larangan harus disertai denda.", "Tanpa denda orang tidak takut.", "Orang masih membuang sampah di tanah kosong."],
    tanya: [["dampak", "Jika ada denda, siapa yang paling berat membayarnya?", "Pedagang kecil dan warga yang penghasilannya sedikit."]],
    revisi: ["Larangan perlu disertai teguran dulu, lalu denda yang disesuaikan.", "Tanpa akibat, orang mengabaikannya, tetapi denda yang sama berat tidak adil bagi pedagang kecil.", "Orang masih membuang sampah di tanah kosong walaupun ada papan larangan."],
    alasan: "Aku mempertimbangkan orang yang sulit membayar denda.",
  },
  {
    nama: "Hana Salsabila",
    awal: ["Larangan plastik solusi yang paling mudah.", "Tinggal tidak dijual.", "Toko buku langgananku sudah memakai kertas."],
    tanya: [["alasan", "Kamu menulis “paling mudah”. Mudah untuk siapa?", "Untuk toko besar. Untuk warung mungkin tidak."]],
    revisi: ["Larangan plastik mudah dimulai dari toko besar.", "Toko besar bisa mengganti kantong dengan cepat, sedangkan warung perlu waktu.", "Toko buku langgananku sudah memakai kantong kertas."],
    alasan: "Aku menjelaskan mudah untuk siapa.",
  },
  {
    nama: "Indah Puspitasari",
    awal: ["Bukan solusi terbaik karena orang akan memakai kertas.", "Kertas juga dari pohon.", "Aku membaca bungkus makanan dari kertas."],
    tanya: [["sudut_pandang", "Selain kertas, apa lagi yang bisa dipakai orang berkali-kali?", "Tas kain, tetapi harus dipakai lama supaya berguna."]],
    revisi: ["Larangan bukan solusi terbaik jika orang hanya berpindah ke kantong sekali pakai lain.", "Kertas juga dari pohon. Yang lebih penting adalah memakai tas yang sama berkali-kali.", "Di rumah ada tas kain yang sudah kami pakai sejak aku SMP."],
    alasan: "Masalahnya bukan hanya plastik, tetapi kebiasaan sekali pakai.",
  },
  {
    nama: "Lalu Rizki Hidayat",
    awal: ["Setuju demi wisata pantai.", "Turis tidak suka pantai kotor.", "Pantai dekat rumah sering dibersihkan."],
    tanya: [["bukti", "Saat pantai dibersihkan, sampah apa saja yang paling sering kamu temukan?", "Sedotan, gelas plastik, dan kantong."]],
    revisi: ["Setuju, dan larangannya perlu mencakup sedotan serta gelas plastik.", "Pantai yang bersih penting untuk warga dan wisata.", "Saat ikut bersih-bersih pantai, aku paling sering menemukan sedotan, gelas plastik, dan kantong."],
    alasan: "Aku menambah jenis sampah yang benar-benar kutemukan.",
  },
  {
    nama: "Naufal Hakim",
    awal: ["Tidak perlu dilarang, cukup didaur ulang.", "Daur ulang membuat plastik berguna.", "Pamanku mengumpulkan botol bekas."],
    tanya: [["bukti", "Pamanmu mengumpulkan botol. Apakah ia juga mengumpulkan kantong plastik?", "Tidak, karena kantong kotor tidak laku."]],
    revisi: ["Daur ulang cocok untuk botol, tetapi kantong plastik perlu dikurangi.", "Daur ulang membuat botol berguna, sedangkan kantong yang kotor tidak laku.", "Pamanku mengumpulkan botol bekas dan menolak kantong plastik."],
    alasan: "Aku bertanya kepada pamanku dan jawabannya berbeda dari dugaanku.",
  },
  {
    nama: "Salma Nurhaliza",
    awal: ["Setuju dengan larangan itu.", "Supaya kota bersih.", "Kotaku sering banjir."],
    tanya: [["alasan", "Bagaimana kamu menghubungkan kantong plastik dengan banjir di kotamu?", "Selokan tersumbat, tetapi selokannya juga memang dangkal."]],
    revisi: ["Setuju dengan larangan itu sebagai bagian dari penanganan banjir.", "Kantong plastik menyumbat selokan, tetapi selokan yang dangkal juga perlu diperbaiki.", "Kotaku sering banjir dan selokan di jalanku penuh sampah."],
    alasan: "Aku menjelaskan hubungan antara plastik dan banjir.",
  },
  {
    nama: "Yohanes Wenda",
    awal: ["Larangan bagus untuk kota, belum tentu untuk kampung.", "Di kampung barang dibawa jauh.", "Di tempat kami orang memakai noken."],
    tanya: [["sudut_pandang", "Kamu menyebut noken. Apa yang bisa dipelajari orang kota dari kebiasaan itu?", "Satu tas dipakai bertahun-tahun dan dibawa ke mana saja."]],
    revisi: ["Larangan bagus untuk kota jika orang terbiasa membawa satu tas yang tahan lama.", "Kebiasaan membawa tas sendiri lebih penting daripada larangannya.", "Di tempat kami orang memakai noken bertahun-tahun."],
    alasan: "Pertanyaannya membuatku sadar bahwa kampungku punya contoh yang baik.",
  },
];

const KOSONG: Jawaban = { klaim: "", alasan: "", bukti: "" };

export function jejakKosong(siswaId: string, tugasId: string): Jejak {
  return { siswaId, tugasId, draf: { ...KOSONG }, putaran: [], drafTanggapan: "", drafAlasan: "" };
}

export function buatJejakAwal(tugasId: string, mulai: number): Jejak[] {
  const menit = 60_000;
  const daftar: Jejak[] = BAHAN.map((b, i) => {
    const kunci = mulai + (6 + (i % 7)) * menit;
    return {
      ...jejakKosong(idDari(b.nama), tugasId),
      draf: j(b.awal),
      awal: j(b.awal),
      terkunciPada: kunci,
      putaran: b.tanya.map(([aspek, pertanyaan, tanggapan], n) => ({
        aspek,
        pertanyaan,
        tanggapan,
        sumber: "contoh" as const,
        ditanggapiPada: kunci + (n + 1) * 3 * menit,
      })),
      revisi: j(b.revisi),
      alasanRevisi: b.alasan,
      selesaiPada: kunci + 12 * menit,
    };
  });

  const lama = mulai - 7 * 24 * 60 * menit;
  daftar.push({
    ...jejakKosong(SISWA_DEMO, "jam-masuk-sekolah"),
    awal: {
      klaim: "Sekolah harus masuk lebih siang.",
      alasan: "Siswa masih mengantuk pada pagi hari.",
      bukti: "Teman-temanku sering menguap saat jam pertama.",
    },
    draf: { ...KOSONG },
    terkunciPada: lama + 8 * menit,
    putaran: [
      {
        aspek: "dampak",
        pertanyaan: "Jika sekolah masuk lebih siang, siapa yang jadwalnya ikut berubah selain siswa?",
        tanggapan: "Orang tua yang mengantar sebelum bekerja, dan siswa yang ikut kegiatan sore.",
        sumber: "contoh",
        ditanggapiPada: lama + 12 * menit,
      },
      {
        aspek: "bukti",
        pertanyaan: "Teman-temanmu sering menguap. Selain jam masuk, apa lagi yang bisa membuat mereka mengantuk?",
        tanggapan: "Tidur terlalu malam karena ponsel. Aku juga begitu.",
        sumber: "contoh",
        ditanggapiPada: lama + 16 * menit,
      },
    ],
    revisi: {
      klaim: "Sekolah boleh mencoba masuk lebih siang, tetapi jam tidur siswa juga perlu dibahas.",
      alasan: "Siswa masih mengantuk pada pagi hari, dan sebagian penyebabnya adalah tidur terlalu malam.",
      bukti: "Teman-temanku sering menguap saat jam pertama. Beberapa mengaku tidur setelah tengah malam.",
    },
    alasanRevisi: "Aku menambahkan penyebab lain karena jam masuk bukan satu-satunya alasan kami mengantuk.",
    selesaiPada: lama + 24 * menit,
  });
  return daftar;
}
