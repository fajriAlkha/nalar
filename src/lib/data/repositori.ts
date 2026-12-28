import type { DataNalar } from "../tipe";
import { VERSI_DATA, buatDataAwal } from "./awal";

/**
 * Satu-satunya pintu ke penyimpanan. Untuk memakai basis data sungguhan,
 * buat implementasi lain dari antarmuka ini.
 */
export interface Repositori {
  muat(): DataNalar;
  /** Mengembalikan false bila data tidak bisa disimpan. */
  simpan(data: DataNalar): boolean;
  /** Dipanggil saat data berubah dari tab lain. */
  langganan(saatBerubah: (data: DataNalar) => void): () => void;
}

const KUNCI = "nalar-demo";

function baca(mentah: string | null): DataNalar | null {
  if (!mentah) return null;
  try {
    const data = JSON.parse(mentah) as DataNalar;
    return data?.versi === VERSI_DATA && Array.isArray(data.jejak) ? data : null;
  } catch {
    return null;
  }
}

export const repositoriBrowser: Repositori = {
  muat() {
    let tersimpan: DataNalar | null = null;
    try {
      tersimpan = baca(window.localStorage.getItem(KUNCI));
    } catch {
      // Penyimpanan diblokir: demo tetap berjalan dari memori.
    }
    return tersimpan ?? buatDataAwal();
  },
  simpan(data) {
    try {
      window.localStorage.setItem(KUNCI, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  },
  langganan(saatBerubah) {
    const dengar = (e: StorageEvent) => {
      if (e.key !== KUNCI) return;
      const data = baca(e.newValue);
      if (data) saatBerubah(data);
    };
    window.addEventListener("storage", dengar);
    return () => window.removeEventListener("storage", dengar);
  },
};
