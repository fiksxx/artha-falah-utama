import { formatRupiah } from "@/lib/utils";

/**
 * MODEL HARGA PRODUK
 * ==================
 *
 * Artha Labs bekerja berbasis permintaan penawaran (B2B). Sebagian besar produk
 * belum punya harga publik, jadi `price` di data produk boleh `null`:
 *
 *   price: 1250000  -> harga publik yang valid, tampil "Rp1.250.000"
 *   price: null     -> harga berdasarkan penawaran (tidak ada angka yang tampil)
 *
 * Satu-satunya tempat yang memutuskan apakah sebuah harga boleh ditampilkan.
 * Kartu produk, halaman detail, urutan harga di katalog, structured data, dan
 * analytics semuanya memakai `publicPrice()` di bawah, sehingga angka placeholder
 * tidak pernah lolos ke tampilan, JSON-LD, atau laporan GA4.
 *
 * Pengaman: nilai lama `1` (placeholder "Rp1" sebelum November 2026), `0`,
 * angka negatif, dan NaN diperlakukan sama dengan `null`. Jadi bila suatu saat
 * ada produk baru yang tidak sengaja diberi `price: 1`, website tetap
 * menampilkan "Harga berdasarkan penawaran", bukan "Rp1".
 */

/** Nilai tertinggi yang dianggap placeholder, bukan harga sungguhan. */
const PLACEHOLDER_PRICE_MAX = 1;

/** Label produk tanpa harga publik - dipakai di halaman detail produk. */
export const PRICE_ON_REQUEST_LABEL = "Harga berdasarkan penawaran";

/** Harga publik yang valid, atau `null` bila produk berbasis penawaran. */
export function publicPrice(price: number | null | undefined): number | null {
  if (typeof price !== "number" || !Number.isFinite(price)) return null;
  return price > PLACEHOLDER_PRICE_MAX ? price : null;
}

/** true bila produk punya harga publik yang boleh ditampilkan. */
export function hasPublicPrice(product: { price?: number | null }): boolean {
  return publicPrice(product.price) !== null;
}

/** Teks harga untuk ditampilkan: "Rp1.250.000" atau label penawaran. */
export function priceLabel(price: number | null | undefined): string {
  const value = publicPrice(price);
  return value === null ? PRICE_ON_REQUEST_LABEL : formatRupiah(value);
}
