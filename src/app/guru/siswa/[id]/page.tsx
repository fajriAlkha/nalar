import type { Metadata } from "next";
import { HalamanSiswa } from "@/components/guru/halaman-siswa";
import { buatSiswa } from "@/lib/data/siswa";

export const metadata: Metadata = { title: "Jejak siswa" };
export const dynamicParams = false;
export const generateStaticParams = () => buatSiswa().map(({ id }) => ({ id }));

export default async function Halaman({ params }: { params: Promise<{ id: string }> }) {
  return <HalamanSiswa siswaId={(await params).id} />;
}
