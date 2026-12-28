import { Logo } from "@/components/logo";
import { KREDIT_FOTO } from "@/lib/data/foto";

export function Kaki() {
  return (
    <footer className="border-t border-garis bg-kertas">
      <div className="wadah grid gap-x-12 gap-y-8 py-10 md:grid-cols-[1.1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-tinta-2">
            Purwarupa untuk lomba esai nasional. Belum diuji di sekolah. Semua siswa, kelas, dan jawaban adalah data contoh fiktif.
          </p>
        </div>
        <div>
          <h2 className="font-bold tracking-normal">Tim</h2>
          <p className="mt-1">Muhammad Fajri Al-Khafizi</p>
          <p>Faiq Muhammad Saputra</p>
          <p className="text-tinta-2">UIN Walisongo Semarang</p>
        </div>
        <div>
          <h2 className="font-bold tracking-normal">Foto dari Unsplash</h2>
          <ul className="mt-1 flex flex-wrap gap-x-4">
            {KREDIT_FOTO.map((f) => (
              <li key={f.url}>
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline decoration-garis-kuat underline-offset-4 hover:decoration-tinta">
                  {f.fotografer}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
