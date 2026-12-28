"use client";

import { AlertDialog } from "radix-ui";
import type { ReactNode } from "react";
import { gayaTombol } from "./tombol";

/** Dialog untuk tindakan yang tidak bisa dibatalkan. Isinya menjelaskan akibatnya. */
export function Konfirmasi({
  pemicu,
  buka,
  saatBuka,
  judul,
  children,
  teksYa,
  teksBatal = "Batal",
  saatYa,
}: {
  pemicu?: ReactNode;
  buka?: boolean;
  saatBuka?: (v: boolean) => void;
  judul: string;
  children: ReactNode;
  teksYa: string;
  teksBatal?: string;
  saatYa: () => void;
}) {
  return (
    <AlertDialog.Root open={buka} onOpenChange={saatBuka}>
      {pemicu && <AlertDialog.Trigger asChild>{pemicu}</AlertDialog.Trigger>}
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-tinta/50" />
        <AlertDialog.Content className="gerak-muncul fixed inset-x-4 top-[max(1rem,12dvh)] z-50 mx-auto max-h-[85dvh] max-w-lg overflow-y-auto rounded-lg bg-kertas p-6 shadow-xl">
          <AlertDialog.Title className="text-xl font-bold">{judul}</AlertDialog.Title>
          <AlertDialog.Description asChild>
            <div className="mt-3 space-y-2">{children}</div>
          </AlertDialog.Description>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <AlertDialog.Cancel className={gayaTombol("kedua")}>{teksBatal}</AlertDialog.Cancel>
            <AlertDialog.Action className={gayaTombol("utama")} onClick={saatYa}>
              {teksYa}
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
