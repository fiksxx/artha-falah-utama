import type { Product } from "@/types";

/**
 * CATATAN PERFORMA: file ini sengaja TIDAK mengimpor lib/data/products.ts.
 * File ini dipakai formulir kontak (client component); mengimpor katalog di sini
 * membuat halaman Contact Us ikut mengunduh seluruh data 884 produk (±2 MB).
 * Nama produk untuk isian otomatis diambil dari /data/nama-produk.json
 * (lihat PRODUCT_NAMES_URL) hanya ketika dibutuhkan.
 */

/** Nama query parameter alur Request for Quotation (dipakai link & form). */
export const QUOTE_PARAMS = { product: "product", category: "category" } as const;

/** Anchor formulir kontak - dipakai agar user langsung melihat form setelah redirect. */
export const CONTACT_FORM_ANCHOR = "contact-form";

/**
 * Lokasi JSON statis berisi nama & kategori setiap produk (dibuat saat build oleh
 * src/app/data/nama-produk.json/route.ts). Diunduh formulir kontak hanya bila
 * halaman dibuka dengan parameter ?product=.
 */
export const PRODUCT_NAMES_URL = "/data/nama-produk.json";

/** Isi /data/nama-produk.json: slug produk -> nama & kategori. */
export type ProductNameMap = Record<string, { name: string; category: string }>;

/**
 * Link "Minta penawaran" untuk satu produk.
 * Satu logic untuk semua produk (10, 50, atau 100 produk tetap sama).
 */
export function quoteHref(product: Pick<Product, "slug" | "category">) {
  const params = new URLSearchParams({
    [QUOTE_PARAMS.product]: product.slug,
    [QUOTE_PARAMS.category]: product.category,
  });

  return `/contact?${params.toString()}#${CONTACT_FORM_ANCHOR}`;
}

/**
 * Pesan WhatsApp permintaan penawaran untuk satu produk.
 *
 * Hanya field yang terisi yang dicantumkan (tidak ada "undefined"/baris kosong)
 * dan TIDAK ada harga - harga diberikan lewat penawaran. `productUrl` harus
 * URL absolut halaman produk (canonical).
 */
export function whatsappQuoteMessage({
  name,
  brand,
  model,
  productUrl,
}: {
  name: string;
  brand?: string;
  model?: string;
  productUrl: string;
}) {
  const clean = (value?: string) => (value ?? "").replace(/\s+/g, " ").trim();
  const lines = [
    "Halo Artha Labs, saya ingin meminta informasi dan penawaran harga untuk produk berikut:",
    "",
    `Nama Produk: ${clean(name)}`,
    ...(clean(brand) ? [`Brand: ${clean(brand)}`] : []),
    ...(clean(model) ? [`Model: ${clean(model)}`] : []),
    `Link Produk: ${productUrl}`,
    "",
    "Mohon informasi ketersediaan dan penawaran harganya. Terima kasih.",
  ];
  return lines.join("\n");
}

/** Pesan awal tombol WhatsApp mengambang (semua halaman selain detail produk). */
export const WHATSAPP_GENERAL_MESSAGE =
  "Halo Arthalabs, saya ingin menanyakan informasi produk laboratorium.";

/**
 * Pesan awal tombol WhatsApp mengambang di halaman detail produk: nama, brand,
 * model, dan tautan produk sesuai data katalog. Field kosong tidak dicantumkan;
 * tanpa harga.
 */
export function whatsappInquiryMessage({
  name,
  brand,
  model,
  productUrl,
}: {
  name: string;
  brand?: string;
  model?: string;
  productUrl: string;
}) {
  const clean = (value?: string) => (value ?? "").replace(/\s+/g, " ").trim();
  return [
    "Halo Arthalabs, saya ingin menanyakan informasi produk berikut:",
    "",
    `Nama Produk: ${clean(name)}`,
    ...(clean(brand) ? [`Brand: ${clean(brand)}`] : []),
    ...(clean(model) ? [`Model: ${clean(model)}`] : []),
    `Link Produk: ${productUrl}`,
  ].join("\n");
}

/** Tautan wa.me dengan pesan penawaran yang sudah terisi (URL-encoded). */
export function whatsappQuoteHref(whatsappNumber: string, message: string) {
  const number = whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Susun subjek & pesan default permintaan penawaran. */
export function buildQuotePrefill(productName: string, category?: string) {
  return {
    subject: category
      ? `Permintaan Penawaran — ${category}`
      : "Permintaan Penawaran",
    message: `Berikan saya penawaran terkait produk ${productName}`,
  };
}

export type QuoteRequest = {
  productName: string;
  category?: string;
  subject: string;
  message: string;
  /** true bila slug cocok dengan produk yang ada di katalog. */
  matched: boolean;
};

/** Ubah slug jadi label terbaca bila produk tidak ditemukan di katalog. */
const humanize = (slug: string) =>
  slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

/**
 * Baca parameter URL menjadi data prefill form.
 * Mengembalikan null bila tidak ada parameter produk, sehingga Contact Us tetap
 * bekerja normal (form kosong) saat dibuka tanpa parameter.
 *
 * `productNames` = isi /data/nama-produk.json. Bila tidak tersedia (belum/gagal
 * diunduh) atau slug tidak dikenal, nama produk dibentuk dari slug.
 */
export function resolveQuoteRequest(
  productParam?: string | null,
  categoryParam?: string | null,
  productNames?: ProductNameMap | null,
): QuoteRequest | null {
  const rawProduct = (productParam ?? "").trim().slice(0, 120);
  if (!rawProduct) return null;

  const key = rawProduct.toLowerCase();
  // hasOwn: slug seperti "constructor" tidak boleh terbaca dari prototype objek.
  const product =
    productNames && Object.prototype.hasOwnProperty.call(productNames, key)
      ? productNames[key]
      : undefined;
  const productName = product ? product.name : humanize(rawProduct);
  const category =
    product?.category ?? ((categoryParam ?? "").trim().slice(0, 60) || undefined);

  return {
    productName,
    category,
    matched: Boolean(product),
    ...buildQuotePrefill(productName, category),
  };
}
