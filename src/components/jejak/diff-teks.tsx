import { bandingkan } from "@/lib/diff";

/**
 * sisi "awal": menampilkan kata yang kemudian dihapus.
 * sisi "revisi": menampilkan kata yang ditambahkan.
 */
export function DiffTeks({ awal, revisi, sisi }: { awal: string; revisi: string; sisi: "awal" | "revisi" }) {
  const potongan = bandingkan(awal, revisi).filter((p) => p.jenis !== (sisi === "awal" ? "tambah" : "hapus"));
  if (!potongan.length) return <span className="text-tinta-2">Belum diisi</span>;
  return potongan.map((p, i) => (
    <span key={i}>
      {i > 0 && " "}
      {p.jenis === "sama" && (sisi === "awal" ? p.lama : p.teks)}
      {p.jenis === "hapus" && (
        <del className="text-tinta-2 decoration-tinta-2 decoration-2">
          <span className="sr-only">(dihapus) </span>
          {p.teks}
        </del>
      )}
      {p.jenis === "tambah" && (
        <ins className="rounded-sm bg-biru-muda box-decoration-clone px-0.5 font-semibold text-biru-tua decoration-biru decoration-2 underline-offset-4">
          <span className="sr-only">(ditambah) </span>
          {p.teks}
        </ins>
      )}
    </span>
  ));
}

export function KeteranganDiff() {
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-tinta-2">
      <span><del className="decoration-2">dicoret</del> = dihapus siswa</span>
      <span>
        <ins className="rounded-sm bg-biru-muda px-0.5 font-semibold text-biru-tua decoration-biru decoration-2 underline-offset-4">digarisbawahi</ins>{" "}
        = ditambahkan siswa
      </span>
    </p>
  );
}
