import { cn } from "@/lib/cn";

/** Huruf N yang dibentuk oleh garis jejak: tiga titik, tiga aturan. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-extrabold tracking-tight", className)}>
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" aria-hidden="true">
        <path d="M4 20V4l16 16V4" fill="none" stroke="#14213D" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="4" cy="4" r="3.2" fill="#1F6FD6" />
        <circle cx="12" cy="12" r="3.2" fill="#E5A800" />
        <circle cx="20" cy="20" r="3.2" fill="#1F8A5B" />
      </svg>
      <span className="text-xl">NALAR</span>
    </span>
  );
}
