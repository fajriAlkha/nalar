import type { Metadata } from "next";
import { HalamanUjian } from "@/components/ujian/halaman-ujian";
import { UJIAN_AKTIF, cariUjian } from "@/lib/data/tugas";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Mode Ujian" };
export const dynamicParams = false;
export const generateStaticParams = () => [{ id: UJIAN_AKTIF }];

export default async function Halaman({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!cariUjian(id)) notFound();
  return <HalamanUjian ujianId={id} />;
}
