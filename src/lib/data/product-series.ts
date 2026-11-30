import { products } from "@/lib/data/products";
import type { Product } from "@/types";

/**
 * PRODUK SATU SERI (Tahap S6)
 * ===========================
 *
 * Mengelompokkan produk yang merupakan model/varian dari seri yang sama, untuk
 * blok "Model lain dalam seri ini" di halaman detail produk.
 *
 * Aturannya sengaja ketat agar produk yang tidak berkerabat tidak ikut
 * tergabung. Dua produk dianggap satu seri bila KEEMPAT hal ini sama:
 *   - brand,
 *   - subkategori,
 *   - jenis produk (`productType`),
 *   - nama produk setelah semua angka diabaikan
 *     (mis. "... Pipette 10-100 µL" dan "... Pipette 100-1000 µL").
 *
 * Kelompok dihitung otomatis dari lib/data/products.ts; tidak ada daftar manual.
 * Produk baru yang memenuhi aturan otomatis ikut tertaut.
 */
function seriesKey(product: Product): string {
  const name = product.name
    .replace(/\d+(?:[.,]\d+)*/g, "#")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

  return [product.brandId, product.subcategory, product.productType, name].join("|");
}

const seriesByKey = new Map<string, Product[]>();
for (const product of products) {
  const key = seriesKey(product);
  const group = seriesByKey.get(key);
  if (group) group.push(product);
  else seriesByKey.set(key, [product]);
}

/** Model lain dalam seri yang sama (tanpa produk itu sendiri), urutan data katalog. */
export function getSeriesSiblings(product: Product): Product[] {
  const group = seriesByKey.get(seriesKey(product)) ?? [];
  return group.length > 1 ? group.filter((item) => item.id !== product.id) : [];
}

/**
 * TABEL PERBANDINGAN SERI
 * =======================
 *
 * Produk satu seri sering hanya berbeda di beberapa angka (volume, kapasitas,
 * rentang). Tabel ini menampilkan PERBEDAAN itu di setiap halaman anggota seri,
 * sehingga tiap halaman punya informasi pembeda yang nyata dan pengunjung
 * langsung melihat varian mana yang sesuai.
 *
 * Kolom diambil OTOMATIS dari tabel spesifikasi yang sudah ada (tidak ada data
 * baru): label spesifikasi yang dimiliki SEMUA anggota seri, nilainya berbeda
 * antaranggota, dan cukup ringkas untuk sel tabel (<= 60 karakter). Maks. 3
 * kolom, mengikuti urutan spesifikasi produk yang sedang dibuka. Bila tidak ada
 * kolom yang memenuhi syarat, halaman tetap menampilkan daftar model biasa.
 */
const MAX_COMPARISON_COLUMNS = 3;
const MAX_CELL_LENGTH = 60;

export type SeriesComparison = {
  columns: string[];
  rows: { product: Product; current: boolean; values: string[] }[];
};

export function getSeriesComparison(product: Product): SeriesComparison | null {
  const siblings = getSeriesSiblings(product);
  if (siblings.length === 0) return null;

  const group = seriesByKey.get(seriesKey(product)) ?? [];
  const valueOf = (item: Product, label: string) =>
    item.specifications?.find((spec) => spec.label === label)?.value.trim();

  const columns = (product.specifications ?? [])
    .map((spec) => spec.label)
    .filter((label, index, labels) => labels.indexOf(label) === index)
    .filter((label) => {
      const values = group.map((item) => valueOf(item, label));
      if (values.some((value) => !value || value.length > MAX_CELL_LENGTH)) return false;
      return new Set(values).size > 1;
    })
    .slice(0, MAX_COMPARISON_COLUMNS);

  if (columns.length === 0) return null;

  return {
    columns,
    rows: group.map((item) => ({
      product: item,
      current: item.id === product.id,
      values: columns.map((label) => valueOf(item, label) ?? ""),
    })),
  };
}
