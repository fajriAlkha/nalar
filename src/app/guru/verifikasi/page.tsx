import type { Metadata } from "next";
import { Suspense } from "react";
import { HalamanVerifikasi } from "@/components/guru/verifikasi";
import { Memuat } from "@/components/ui/keadaan";

export const metadata: Metadata = { title: "Verifikasi lisan" };

export default function Halaman() {
  return (
    <Suspense fallback={<Memuat />}>
      <HalamanVerifikasi />
    </Suspense>
  );
}
