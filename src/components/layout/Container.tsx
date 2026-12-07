import type { ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** "default" untuk konten umum, "narrow" untuk teks panjang (45-75 karakter/baris). */
  width?: "default" | "narrow" | "wide" | "full";
};

/**
 * Lebar maksimum konten (Desember 2026 - tata letak fluid).
 *
 * Sebelumnya konten terkunci di 1152-1280 px sehingga layar lebar menyisakan
 * ruang kosong besar di kiri-kanan. Kini batasnya lebih longgar dan padding
 * tepinya fluid (--gutter di globals.css), jadi konten memanfaatkan ruang
 * layar secara proporsional di setiap ukuran. Kenyamanan membaca paragraf
 * panjang tetap dijaga oleh batas lebar teks di masing-masing komponen
 * (mis. max-w-content = 72ch), bukan oleh container.
 *
 *   narrow  : 52rem  (≈832 px) - halaman yang isinya teks panjang
 *   default : 88rem  (≈1408 px)
 *   wide    : 100rem (≈1600 px) - navbar, header, footer
 *   full    : 120rem (≈1920 px) - katalog produk (Des 2026): grid memakai
 *             hampir seluruh lebar layar desktop lebar, kartu tetap proporsional
 *             karena jumlah kolom bertambah (bukan kartu yang melebar).
 */
const widths = {
  narrow: "max-w-[52rem]",
  default: "max-w-[88rem]",
  wide: "max-w-[100rem]",
  full: "max-w-[120rem]",
} as const;

export function Container({ children, className, as: Tag = "div", width = "default" }: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full px-[var(--gutter)]", widths[width], className)}>
      {children}
    </Tag>
  );
}
