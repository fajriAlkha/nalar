"use client";

import { useId, type ClipboardEventHandler } from "react";
import { cn } from "@/lib/cn";

const MAKS = 800;

export function IsianTeks({
  label,
  petunjuk,
  nilai,
  ubah,
  nonaktif,
  wajib,
  besar = true,
  saatTempel,
  labelTersembunyi,
}: {
  label: string;
  petunjuk?: string;
  nilai: string;
  ubah: (v: string) => void;
  nonaktif?: boolean;
  wajib?: boolean;
  besar?: boolean;
  saatTempel?: ClipboardEventHandler<HTMLTextAreaElement>;
  labelTersembunyi?: boolean;
}) {
  const id = useId();
  const hampir = nilai.length > MAKS - 100;
  return (
    <div>
      <label htmlFor={id} className={cn("font-semibold", labelTersembunyi && "sr-only")}>
        {label}
      </label>
      {petunjuk && (
        <p id={`${id}-p`} className="text-tinta-2">
          {petunjuk}
        </p>
      )}
      <textarea
        id={id}
        rows={2}
        maxLength={MAKS}
        value={nilai}
        disabled={nonaktif}
        required={wajib}
        aria-describedby={petunjuk ? `${id}-p` : undefined}
        onChange={(e) => ubah(e.target.value)}
        onPaste={saatTempel}
        className={cn("isian mt-1 block leading-normal disabled:bg-latar disabled:text-tinta-2", besar && "text-[1.0625rem]")}
      />
      {hampir && (
        <p className="mt-1 text-[0.9375rem] text-tinta-2">
          {nilai.length} dari {MAKS} huruf
        </p>
      )}
    </div>
  );
}
