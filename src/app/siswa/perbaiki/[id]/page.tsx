import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HalamanPerbaiki } from "@/components/ujian/halaman-perbaiki";
import { UJIAN, cariUjian } from "@/lib/data/tugas";

export const metadata: Metadata = { title: "Boleh memperbaiki" };
export const dynamicParams = false;
export const generateStaticParams = () => UJIAN.map(({ id }) => ({ id }));

export default async function Halaman({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!cariUjian(id)) notFound();
  return <HalamanPerbaiki ujianId={id} />;
}
