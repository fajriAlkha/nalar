import type { Metadata } from "next";
import { HalamanPerbaikan } from "@/components/guru/perbaikan";

export const metadata: Metadata = { title: "Perbaikan" };

export default function Halaman() {
  return <HalamanPerbaikan />;
}
