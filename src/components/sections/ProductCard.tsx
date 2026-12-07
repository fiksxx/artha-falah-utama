import Image from "next/image";
import Link from "next/link";

import { publicPrice } from "@/lib/pricing";
import { quoteHref } from "@/lib/quote";
import { cn, formatRupiah } from "@/lib/utils";
import type { Product } from "@/types";

/**
 * Fallback gambar bila src produk kosong atau tidak valid.
 *
 * Warna ditulis sebagai hex karena data URI tidak bisa membaca CSS variable.
 * Nilainya sengaja disamakan dengan token palet: %23EDF3EF = `surface-strong`,
 * %235F6C64 = `ink-subtle`. Bila token itu berubah, ubah juga dua nilai di sini.
 */
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='400' height='300' fill='%23EDF3EF'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%235F6C64' font-family='sans-serif' font-size='14'>Gambar tidak tersedia</text></svg>";

function getSafeImageUrl(src?: string | null): string {
  if (!src || typeof src !== "string") {
    return PLACEHOLDER_IMAGE;
  }

  const clean = src.trim();
  if (!clean) {
    return PLACEHOLDER_IMAGE;
  }

  if (
    clean.startsWith("/") ||
    clean.startsWith("http://") ||
    clean.startsWith("https://") ||
    clean.startsWith("data:")
  ) {
    return clean;
  }

  // Menambahkan slash di awal jika path lokal ditulis tanpa '/' (misal: "images/...")
  return `/${clean}`;
}

/**
 * Kolom produk yang dipakai kartu. Sengaja dipersempit (bukan `Product` penuh)
 * agar katalog bisa memakai indeks ringan tanpa spesifikasi & deskripsi.
 */
export type ProductCardData = Pick<
  Product,
  | "slug"
  | "name"
  | "brand"
  | "model"
  | "category"
  | "subcategory"
  | "availability"
  | "image"
  | "imageAlt"
> & {
  /** Harga publik (opsional). Tanpa harga publik, kartu hanya menampilkan status + CTA. */
  price?: number | null;
};

type ProductCardProps = {
  product: ProductCardData;
  /** Muat gambar lebih awal untuk kartu yang tampil di viewport pertama. */
  eager?: boolean;
  sizes?: string;
  className?: string;
};

/** Warna titik status ketersediaan (status tetap tertulis sebagai teks). */
const AVAILABILITY_DOT: Record<string, string> = {
  Tersedia: "bg-brand-500",
  "Pre-Order": "bg-accent-500",
  Indent: "bg-accent-600",
};

/**
 * Kartu produk katalog - dipakai di halaman kategori, beranda, dan Produk
 * Terkait.
 *
 * Desember 2026 (revisi UI katalog): kartu putih bergaris tipis dengan ubin
 * foto lebih lega, status ketersediaan sebagai label kecil di atas foto, lalu
 * hierarki teks: brand + subkategori (kecil) -> nama produk (maks. 2 baris,
 * tinggi tetap) -> nomor model (mono, 1 baris). Baris penutup: "Lihat detail"
 * dan "Minta penawaran". Tinggi teks dibatasi line-clamp agar kartu yang
 * berdampingan sama tinggi berapa pun panjang nama produknya. Tidak ada
 * spesifikasi teknis di kartu - lengkapnya di halaman detail.
 *
 * Seluruh area kartu bisa diklik menuju halaman detail (overlay `after:` pada
 * judul), sementara "Minta penawaran" tetap link terpisah di atasnya (z-10).
 */
export function ProductCard({
  product,
  eager = false,
  // Grid katalog fluid (.grid-cards): 1 kolom di ponsel, 2-3 kolom di tablet,
  // 3-6 kolom di desktop. Ukuran ini mencegah browser mengunduh gambar jauh
  // lebih besar dari kartunya di layar lebar.
  sizes = "(max-width: 480px) 100vw, (max-width: 1024px) 45vw, (max-width: 1600px) 25vw, 18vw",
  className,
}: ProductCardProps) {
  const safeImageSrc = getSafeImageUrl(product.image);
  /** Hanya harga publik yang valid; placeholder (Rp0/Rp1) tidak pernah tampil. */
  const price = publicPrice(product.price);

  return (
    <article
      className={cn(
        "group/card relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card-hover focus-within:border-brand-400 motion-reduce:transform-none",
        className,
      )}
    >
      {/* Ubin foto: produk tampil UTUH (object-contain). mix-blend-multiply
          membuat latar putih foto menyatu dengan ubin. */}
      <div className="relative aspect-[5/4] border-b border-line/70 bg-white">
        <div className="absolute inset-[7%]">
          <Image
            src={safeImageSrc}
            alt={product.imageAlt || product.name || "Gambar produk"}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className="object-contain mix-blend-multiply transition-transform duration-300 ease-smooth group-hover/card:scale-[1.03] motion-reduce:transform-none"
          />
        </div>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-2.5 py-1 text-xs font-medium text-ink-muted">
          <span
            aria-hidden="true"
            className={cn("h-1.5 w-1.5 rounded-full", AVAILABILITY_DOT[product.availability] ?? "bg-ink-subtle")}
          />
          {product.availability}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-3 pt-3.5 sm:px-5 sm:pt-4">
        <p className="flex min-w-0 items-baseline gap-1.5 text-xs">
          <span className="shrink-0 font-semibold uppercase tracking-[0.08em] text-brand-700">{product.brand}</span>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <span className="truncate text-ink-subtle">{product.subcategory}</span>
        </p>

        <h3 className="mt-2 line-clamp-2 min-h-[2.75rem] text-[1rem] font-semibold leading-[1.375rem] text-ink [overflow-wrap:anywhere]">
          {/* Overlay link: membuat seluruh kartu clickable tanpa nested anchor */}
          <Link
            href={`/artha-labs/${product.slug}`}
            title={product.name}
            className="rounded transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover/card:text-brand-700"
          >
            {product.name}
          </Link>
        </h3>
        {/* Nomor model / katalog memakai huruf mono agar mudah dibandingkan */}
        <p className="mt-1.5 truncate font-mono text-[0.8125rem] text-ink-subtle" title={product.model}>
          {product.model}
        </p>

        {/* HARGA - hanya bila produk punya harga publik (lib/pricing.ts). */}
        {price !== null ? <p className="mt-2 text-[0.9375rem] font-semibold text-ink">{formatRupiah(price)}</p> : null}

        <div className="mt-auto pt-3.5">
        {/* Dua aksi dalam satu baris; pada kartu sempit "Minta penawaran" turun
            ke baris berikutnya (setiap aksi tidak pernah terpotong di tengah). */}
        <div className="flex flex-wrap items-center justify-between gap-x-2 border-t border-line/70 pt-2 text-[0.8125rem]">
          <span
            aria-hidden="true"
            className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap font-semibold text-brand-700 transition-colors duration-200 group-hover/card:text-brand-600"
          >
            Lihat detail
            <span className="transition-transform duration-200 ease-smooth group-hover/card:translate-x-0.5 motion-reduce:transform-none">
              &rarr;
            </span>
          </span>
          {/* CTA tetap ada & tetap bisa diklik di atas overlay kartu */}
          <Link
            href={quoteHref(product)}
            // URL formulir ber-parameter (canonical /contact): nofollow agar
            // crawler tidak merayapi ribuan variasi /contact?product=...
            rel="nofollow"
            aria-label={`Minta penawaran untuk ${product.name}`}
            className="relative z-10 -mr-2 inline-flex min-h-[40px] items-center whitespace-nowrap rounded-md px-2 font-medium text-ink-muted transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700"
          >
            Minta penawaran
          </Link>
        </div>
        </div>
      </div>
    </article>
  );
}
