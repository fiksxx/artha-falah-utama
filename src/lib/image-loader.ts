/**
 * LOADER GAMBAR LOKAL (Desember 2026) - pengganti Image Optimization Vercel.
 *
 * Sebelumnya setiap kombinasi gambar x lebar x format (AVIF/WebP) diproses
 * oleh endpoint /_next/image di Vercel. Dengan ±2.400 foto produk, 7 lebar
 * layar + 4 lebar ikon, dan 2 format, crawler saja sudah cukup untuk
 * menghabiskan kuota "Image Optimization - Transformations".
 *
 * Kini varian WebP dibuat SEBELUM build oleh scripts/optimize-images.mjs
 * (Sharp) ke public/_img/, dan loader ini hanya memilih varian yang sudah
 * ada - tidak ada transformasi di Vercel sama sekali. next/image tetap
 * dipakai seperti biasa: srcset/sizes, lazy loading, priority, width/height
 * & fill (pencegah layout shift) tidak berubah.
 *
 * Aturan (lihat src/lib/image-profiles.json):
 *   /images/products/product-01.png, lebar diminta 500
 *     -> /_img/images/products/product-01.png.w640.webp
 * Varian terkecil yang >= lebar diminta; bila diminta lebih lebar dari varian
 * terbesar, varian terbesar yang dipakai. SVG/GIF, URL eksternal, dan data URL
 * dikembalikan apa adanya.
 *
 * PENTING: nama varian harus sama persis dengan yang dibuat skrip
 * (fungsi variantPath di scripts/optimize-images.mjs).
 */
import config from "./image-profiles.json";

type ImageLoaderProps = { src: string; width: number; quality?: number };

const RASTER = /\.(png|jpe?g|webp)$/i;

export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith("/") || src.startsWith("//") || !RASTER.test(src)) return src;
  const profile = config.profiles.find((p) => src.startsWith(p.match));
  if (!profile) return src;
  const widths = profile.widths;
  const chosen = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return `/${config.outputDir}${src}.w${chosen}.webp`;
}
