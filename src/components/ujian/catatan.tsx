import { ClipboardPaste, EyeOff, Minimize2 } from "lucide-react";
import type { Catatan, JenisCatatan } from "@/lib/tipe";
import { formatDurasi, formatJam } from "@/lib/waktu";

const IKON = { halaman: EyeOff, "layar-penuh": Minimize2, tempel: ClipboardPaste };

export function kalimatCatatan(c: Pick<Catatan, "jenis" | "durasiDetik">) {
  if (c.jenis === "halaman") return `Meninggalkan halaman selama ${formatDurasi(c.durasiDetik ?? 1)}`;
  return c.jenis === "layar-penuh" ? "Layar penuh ditutup" : "Teks ditempel ke jawaban";
}

export function pemberitahuan(jenis: JenisCatatan, durasiDetik?: number) {
  const akhir = "Ini dicatat dan bisa kamu jelaskan nanti.";
  if (jenis === "halaman") return `Kamu meninggalkan halaman selama ${formatDurasi(durasiDetik ?? 1)}. ${akhir}`;
  return jenis === "layar-penuh" ? `Layar penuh ditutup. ${akhir}` : `Kamu menempelkan teks ke jawaban. ${akhir}`;
}

export function DaftarCatatan({ catatan }: { catatan: Catatan[] }) {
  return (
    <ul className="divide-y divide-garis">
      {catatan.map((c) => {
        const Ikon = IKON[c.jenis];
        return (
          <li key={c.id} className="flex items-start gap-3 py-2.5">
            <Ikon className="mt-1 size-4.5 shrink-0 text-tinta-2" aria-hidden="true" />
            <span className="flex-1">
              <span className="font-semibold">{kalimatCatatan(c)}</span>
              <span className="block text-tinta-2">Pukul {formatJam(c.pada)}, saat soal {c.nomorSoal}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
