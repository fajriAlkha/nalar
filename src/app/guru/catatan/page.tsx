import type { Metadata } from "next";
import { HalamanCatatan } from "@/components/guru/catatan-ujian";

export const metadata: Metadata = { title: "Catatan ujian" };

export default function Halaman() {
  return <HalamanCatatan />;
}
