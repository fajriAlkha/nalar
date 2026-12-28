import { Logo } from "@/components/logo";
import { TombolTautan } from "@/components/ui/tombol";

export default function TidakDitemukan() {
  return (
    <main id="isi" className="wadah flex-1 py-10">
      <Logo />
      <h1 className="mt-16 text-4xl font-extrabold">Halaman ini tidak ada</h1>
      <p className="mt-3 max-w-xl text-lg text-tinta-2">Mungkin tautannya salah ketik. Data demo yang sudah diisi tetap aman.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <TombolTautan href="/demo">Buka demo</TombolTautan>
        <TombolTautan href="/" rupa="kedua">Kembali ke beranda</TombolTautan>
      </div>
    </main>
  );
}
