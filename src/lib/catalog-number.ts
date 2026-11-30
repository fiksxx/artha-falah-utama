import type { Product } from "@/types";

/**
 * Penulisan lain nomor katalog. Saat ini hanya MERCK: nomor katalog "1.00030"
 * umum juga ditulis "100030" (tanpa titik) oleh pembeli dan penjual, dan kueri
 * seperti itu tercatat di Search Console. Nilai asli di data tidak diubah;
 * alias hanya ditampilkan berdampingan.
 */
const MERCK_CATALOG_NUMBER = /^\d\.\d{5}$/;

export function catalogNumberAliases(product: Pick<Product, "brand" | "model">): string[] {
  const model = product.model.trim();
  if (product.brand !== "MERCK" || !MERCK_CATALOG_NUMBER.test(model)) return [];
  return [model.replace(".", "")];
}
