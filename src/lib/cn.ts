export function cn(...kelas: (string | false | null | undefined)[]) {
  return kelas.filter(Boolean).join(" ");
}
