import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "NALAR: asesmen berbasis jejak berpikir", template: "%s | NALAR" },
  description:
    "Purwarupa asesmen untuk SMA. Siswa berpikir dulu, membuktikan pemahamannya secara lisan, dan boleh memperbaiki.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#isi"
          className="sr-only z-50 rounded-md bg-aksi px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Lewati ke isi
        </a>
        {children}
      </body>
    </html>
  );
}
