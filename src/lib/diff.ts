export interface PotonganDiff {
  jenis: "sama" | "hapus" | "tambah";
  teks: string;
  /** Untuk potongan "sama": tulisan persis di versi lama, termasuk tanda bacanya. */
  lama: string;
}

const normal = (k: string) => k.toLowerCase().replace(/[.,;:!?“”"]/g, "");

/** Perbedaan per kata dengan subsekuens bersama terpanjang. */
export function bandingkan(lama: string, baru: string): PotonganDiff[] {
  const a = lama.split(/\s+/).filter(Boolean);
  const b = baru.split(/\s+/).filter(Boolean);
  const t = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let k = b.length - 1; k >= 0; k--)
      t[i][k] = normal(a[i]) === normal(b[k]) ? t[i + 1][k + 1] + 1 : Math.max(t[i + 1][k], t[i][k + 1]);

  const hasil: PotonganDiff[] = [];
  const tambah = (jenis: PotonganDiff["jenis"], kata: string, lama = kata) => {
    const akhir = hasil[hasil.length - 1];
    if (akhir?.jenis === jenis) {
      akhir.teks += ` ${kata}`;
      akhir.lama += ` ${lama}`;
    } else hasil.push({ jenis, teks: kata, lama });
  };
  let i = 0;
  let k = 0;
  while (i < a.length || k < b.length) {
    if (i < a.length && k < b.length && normal(a[i]) === normal(b[k])) {
      tambah("sama", b[k], a[i]);
      i++;
      k++;
    } else if (i < a.length && (k >= b.length || t[i + 1][k] >= t[i][k + 1])) {
      tambah("hapus", a[i++]);
    } else {
      tambah("tambah", b[k++]);
    }
  }
  return hasil;
}
