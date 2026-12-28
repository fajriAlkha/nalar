"use client";

import { Dialog } from "radix-ui";
import type { FormEvent, ReactNode } from "react";
import { Tombol } from "./tombol";

/** Dialog berisi isian singkat. */
export function DialogIsian({
  pemicu,
  buka,
  saatBuka,
  judul,
  keterangan,
  children,
  teksKirim,
  bisaKirim,
  saatKirim,
}: {
  pemicu: ReactNode;
  buka: boolean;
  saatBuka: (v: boolean) => void;
  judul: string;
  keterangan: ReactNode;
  children: ReactNode;
  teksKirim: string;
  bisaKirim: boolean;
  saatKirim: () => void;
}) {
  const kirim = (e: FormEvent) => {
    e.preventDefault();
    if (!bisaKirim) return;
    saatKirim();
    saatBuka(false);
  };
  return (
    <Dialog.Root open={buka} onOpenChange={saatBuka}>
      <Dialog.Trigger asChild>{pemicu}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-tinta/50" />
        <Dialog.Content className="gerak-muncul fixed inset-x-4 top-[max(1rem,12dvh)] z-50 mx-auto max-h-[85dvh] max-w-lg overflow-y-auto rounded-lg bg-kertas p-6 shadow-xl">
          <Dialog.Title className="text-xl font-bold">{judul}</Dialog.Title>
          <Dialog.Description className="mt-2 text-tinta-2">{keterangan}</Dialog.Description>
          <form onSubmit={kirim} className="mt-5">
            {children}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Dialog.Close asChild><Tombol rupa="kedua">Batal</Tombol></Dialog.Close>
              <Tombol type="submit" disabled={!bisaKirim}>{teksKirim}</Tombol>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
