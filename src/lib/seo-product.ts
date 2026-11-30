import { getProductCategoryTrail } from "@/lib/data/category-pages";
import { products } from "@/lib/data/products";
import { META_DESCRIPTION_MAX, TITLE_BRAND, absoluteUrl, truncateAtWord } from "@/lib/seo";
import { catalogNumberAliases } from "@/lib/catalog-number";
import { PRODUCT_TITLE_PILOT } from "@/lib/seo-pilot";
import { compactText } from "@/lib/utils";
import type { Product } from "@/types";

/**
 * SEO HALAMAN DETAIL PRODUK (hanya server / build)
 * ===============================================
 *
 * Title, meta description, dan JSON-LD Product dihasilkan otomatis dari data
 * produk, jadi produk baru langsung mendapat metadata unik tanpa disunting
 * satu per satu. Tidak ada teks yang dikarang: semua berasal dari field
 * name/brand/model/description/kategori yang sudah ada.
 */

/** Path halaman detail produk. Satu-satunya tempat pola URL produk ditulis. */
export const productPath = (product: Pick<Product, "slug">) => `/artha-labs/${product.slug}`;

/**
 * Batas panjang judul (tanpa akhiran " | Artha Labs", 13 karakter) untuk
 * menambah kata "Jual": 57 + 13 = 70 karakter, kira-kira batas tampilan judul
 * di hasil pencarian. Judul yang sudah lebih panjang tidak ditambah apa pun.
 */
const TITLE_SOFT_MAX = 57;

/**
 * Model "sederhana": satu kode tanpa spasi, garis miring, atau kurung
 * (mis. "DMS5-280", "1.06007"). Model majemuk ("A / B / C", "TopPette (Cat. No. ...)")
 * tidak ditempel ke judul agar judul tidak panjang dan berulang.
 */
const SIMPLE_MODEL = /^[A-Za-z0-9][A-Za-z0-9.\-]{1,22}$/;

/**
 * Judul SEO produk (tanpa akhiran brand situs - ditempel title.template).
 *
 * - Nama produk dipakai apa adanya (sudah memuat brand; tidak ditulis dua kali).
 * - Model sederhana ditambahkan bila belum ada di nama.
 * - Diawali "Jual " bila totalnya tetap ≤ 57 karakter; nama panjang tidak
 *   dipotong agar model/pembeda penting tetap utuh.
 */
export function productTitle(product: Pick<Product, "name" | "model"> & { slug?: string }): string {
  // Pilot metadata (lib/seo-pilot.ts) - hanya beberapa produk, terdokumentasi.
  const pilot = product.slug ? PRODUCT_TITLE_PILOT[product.slug] : undefined;
  if (pilot) return pilot;

  let base = product.name.replace(/\s+/g, " ").trim();
  const model = product.model.trim();

  if (model && SIMPLE_MODEL.test(model) && !compactText(base).includes(compactText(model))) {
    base = `${base} ${model}`;
  }

  const withVerb = `Jual ${base}`;
  return withVerb.length <= TITLE_SOFT_MAX ? withVerb : base;
}

/** Ajakan di akhir meta description produk (pilihan pemilik, Tahap 5C). */
const QUOTE_CTA = `Minta penawaran di ${TITLE_BRAND}.`;

/** Ruang untuk ringkasan deskripsi sebelum ajakan penawaran. */
const SUMMARY_ROOM = META_DESCRIPTION_MAX - QUOTE_CTA.length - 1;

/** Ringkasan paragraf pertama, dipendekkan di batas kata dan diakhiri tanda baca. */
function summarize(text: string) {
  const summary = truncateAtWord(text, SUMMARY_ROOM);
  return /[.!?…]$/.test(summary) ? summary : `${summary}.`;
}

/**
 * Produk yang ringkasan deskripsinya kembar dengan produk lain - baik karena
 * paragraf pertamanya sama persis, maupun karena dua paragraf berbeda menjadi
 * sama setelah dipendekkan. Produk seperti ini diberi awalan nama agar meta
 * description tetap unik. Dihitung sekali saat modul dimuat.
 */
const collidingSummaries = (() => {
  const counts = new Map<string, number>();
  products.forEach((product) => {
    const intro = product.description?.[0]?.trim();
    if (!intro) return;
    const summary = summarize(intro);
    counts.set(summary, (counts.get(summary) ?? 0) + 1);
  });
  return new Set([...counts.entries()].filter(([, count]) => count > 1).map(([summary]) => summary));
})();

/**
 * Meta description produk: paragraf pertama deskripsi (teks yang sama dengan
 * yang tampil di halaman dan di JSON-LD), dipendekkan di batas kata, lalu
 * ditutup ajakan minta penawaran. Totalnya ≤ META_DESCRIPTION_MAX.
 * Produk tanpa deskripsi memakai kalimat faktual dari nama, model, dan jenis.
 */
export function productMetaDescription(product: Product): string {
  const intro = product.description?.[0]?.trim();

  if (!intro) {
    const model = product.model.trim() ? `, model ${product.model.trim()}` : "";
    return truncateAtWord(
      `${product.name}${model}. ${product.productType} untuk kebutuhan laboratorium. ${QUOTE_CTA}`,
      META_DESCRIPTION_MAX,
    );
  }

  const summary = summarize(intro);
  const unique = collidingSummaries.has(summary) ? summarize(`${product.name}: ${intro}`) : summary;
  return `${unique} ${QUOTE_CTA}`;
}

/** Jalur kategori untuk JSON-LD: sama dengan yang tampil di breadcrumb. */
export function productCategoryPath(product: Product): string {
  return [getProductCategoryTrail(product).category?.label ?? product.category, product.subcategory]
    .filter(Boolean)
    .join(" > ");
}

/**
 * JSON-LD Product - hanya field yang datanya benar-benar tersedia.
 *
 * SENGAJA TANPA `offers`, `review`, `aggregateRating`, `sku`, `gtin`:
 * - Harga publik belum ada (lib/pricing.ts); Offer berisi harga placeholder
 *   melanggar pedoman structured data Google.
 * - Ulasan/rating nyata belum ada.
 * - Kolom `model` umumnya bukan SKU/MPN tunggal (sering berisi beberapa model).
 *   PENGECUALIAN: reagen MERCK yang `model`-nya tepat satu nomor katalog
 *   (pola 1.xxxxx) - nilai itu adalah nomor part pabrikan, jadi dipakai
 *   sebagai `mpn`.
 * Akibatnya halaman produk TIDAK memenuhi syarat rich result Product snippet /
 * merchant listing (Search Console dapat melaporkannya sebagai "perlu
 * perbaikan"). Itu konsekuensi yang disengaja: akurasi lebih penting daripada
 * memaksakan rich result. Bila nanti ada harga publik yang valid, Offer dapat
 * ditambahkan di sini - satu tempat untuk semua produk.
 */
export function productJsonLd(product: Product) {
  const url = absoluteUrl(productPath(product));
  const description = product.description?.[0]?.trim();
  const model = product.model.trim();

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    ...(model ? { model } : {}),
    ...(catalogNumberAliases(product).length > 0 ? { mpn: model } : {}),
    category: productCategoryPath(product),
    ...(description ? { description } : {}),
    image: absoluteUrl(product.image),
    brand: { "@type": "Brand", name: product.brand },
    url,
  };
}
