"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Tombol demo yang melayang di kanan bawah beranda. Disembunyikan di bagian
 * ajakan akhir dan kaki halaman, karena di sana sudah ada tombol yang sama.
 */
export function TombolDemo() {
  const [diAkhir, setDiAkhir] = useState(false);

  useEffect(() => {
    const ajakan = document.getElementById("ajakan");
    if (!ajakan) return;
    const pengamat = new IntersectionObserver(
      ([e]) => setDiAkhir(e.isIntersecting),
      // Batas atas sangat jauh: tetap dianggap sampai walau halaman melompat melewati ajakan.
      { rootMargin: "100000px 0px -10% 0px" },
    );
    pengamat.observe(ajakan);
    return () => pengamat.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-5 right-4 z-40 transition-[opacity,translate,visibility] duration-300 sm:bottom-8 sm:right-8",
        diAkhir && "invisible translate-y-6 opacity-0",
      )}
    >
      <Link
        href="/demo"
        className="tombol-demo relative inline-flex min-h-14 items-center gap-2.5 rounded-full border-2 border-white bg-aksi px-6 text-lg font-bold text-white shadow-[0_14px_30px_-8px_rgb(20_33_61/0.55)] transition-colors hover:bg-aksi-2 focus-visible:rounded-full"
      >
        Buka demo
        <ArrowRight aria-hidden="true" className="tombol-demo-panah size-5" strokeWidth={2.5} />
      </Link>
    </div>
  );
}
