import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RuangBelajar } from "@/components/belajar/ruang-belajar";
import { TUGAS, cariTugas } from "@/lib/data/tugas";

export const metadata: Metadata = { title: "Ruang Belajar" };
export const dynamicParams = false;
export const generateStaticParams = () => TUGAS.map(({ id }) => ({ id }));

export default async function Halaman({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!cariTugas(id)) notFound();
  return <RuangBelajar tugasId={id} />;
}
