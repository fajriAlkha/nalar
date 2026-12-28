import type { Jawaban } from "./tipe";

/** Satu jawaban contoh (fiktif) yang dipakai di beranda dan tombol "Isi dengan contoh". */
export const SOAL_PLASTIK =
  "Apakah larangan kantong plastik adalah solusi terbaik bagi sampah di kotamu?";

export const CONTOH_AWAL: Jawaban = {
  klaim: "Larangan kantong plastik adalah solusi terbaik untuk sampah di kotaku.",
  alasan: "Kantong plastik sulit terurai dan paling sering dipakai orang.",
  bukti: "Di pasar dekat rumah, hampir semua pedagang memberi kantong plastik.",
};

export const CONTOH_TANYA = [
  {
    aspek: "alasan" as const,
    pertanyaan: "Kamu menulis “solusi terbaik”. Terbaik dibandingkan dengan cara apa saja?",
    tanggapan:
      "Aku belum membandingkannya. Setelah kupikir, sampah di pasar juga banyak berupa sisa sayur, dan itu tidak selesai dengan larangan plastik.",
  },
  {
    aspek: "dampak" as const,
    pertanyaan: "Jika pedagang di pasar itu tidak boleh memberi kantong plastik, siapa yang paling kesulitan?",
    tanggapan:
      "Pedagang kecil, karena kantong kain lebih mahal. Pembeli yang datang tanpa rencana juga repot.",
  },
];

export const CONTOH_REVISI: Jawaban = {
  klaim:
    "Larangan kantong plastik membantu mengurangi sampah di kotaku, tetapi belum cukup jika berdiri sendiri.",
  alasan:
    "Kantong plastik sulit terurai dan paling sering dipakai orang, tetapi pedagang kecil perlu pengganti yang murah dan sisa sayur tetap harus diolah.",
  bukti:
    "Di pasar dekat rumah, hampir semua pedagang memberi kantong plastik. Tumpukan sampah sorenya juga berisi banyak sisa sayur.",
};

export const CONTOH_ALASAN_REVISI =
  "Aku mengganti kata “terbaik” karena belum membandingkan dengan cara lain. Aku juga menambahkan nasib pedagang kecil dan sampah sayur.";

/** Tanggapan contoh menurut aspek, agar tetap cocok walau pertanyaannya dibuat AI. */
export const CONTOH_TANGGAPAN = {
  alasan: CONTOH_TANYA[0].tanggapan,
  dampak: CONTOH_TANYA[1].tanggapan,
  bukti:
    "Aku melihatnya hampir setiap sore di pasar dekat rumah. Di minimarket sudah berbeda karena kantongnya harus dibeli.",
  sudut_pandang:
    "Pedagang kecil mungkin keberatan karena kantong kain lebih mahal. Menurutku mereka perlu pengganti yang murah.",
};
