import type { Metadata } from "next";
import { Dasbor } from "@/components/guru/dasbor";

export const metadata: Metadata = { title: "Dasbor Guru" };

export default function Halaman() {
  return <Dasbor />;
}
