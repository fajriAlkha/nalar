const jam = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" });
const tanggal = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });

export const formatJam = (ms: number) => jam.format(ms);

export function formatWaktu(ms: number) {
  const hariIni = new Date().toDateString() === new Date(ms).toDateString();
  return hariIni ? `hari ini ${jam.format(ms)}` : `${tanggal.format(ms)}, ${jam.format(ms)}`;
}

export function formatDurasi(detik: number) {
  if (detik < 60) return `${detik} detik`;
  const m = Math.floor(detik / 60);
  const d = detik % 60;
  return d ? `${m} menit ${d} detik` : `${m} menit`;
}

export function formatHitung(detik: number) {
  const d = Math.max(0, Math.floor(detik));
  return `${String(Math.floor(d / 60)).padStart(2, "0")}.${String(d % 60).padStart(2, "0")}`;
}
