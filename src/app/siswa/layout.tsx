import type { Metadata } from "next";
import { KepalaDemo } from "@/components/demo/kepala";

export const metadata: Metadata = { title: "Sisi siswa" };

export default function TataLetakSiswa({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-latar">
      <KepalaDemo peran="siswa" />
      <main id="isi" className="flex-1">{children}</main>
    </div>
  );
}
