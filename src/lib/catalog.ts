import { productCategories } from "@/lib/data/categories";
import { publicPrice } from "@/lib/pricing";
import { expandSearchQuery } from "@/lib/search-synonyms";
import { compactText, normalizeText } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

/**
 * LOGIKA KATALOG YANG AMAN DIPAKAI DI BROWSER
 * ===========================================
 *
 * CATATAN PERFORMA: file ini sengaja TIDAK mengimpor lib/data/products.ts.
 * Filter & pencarian di halaman kategori (CollectionCatalog) berjalan di
 * browser; bila ia mengimpor data produk, seluruh produk beserta spesifikasi
 * & informasi tambahannya (MB-an JavaScript) ikut diunduh di setiap halaman.
 *
 * Sebagai gantinya, katalog memakai indeks ringan (/data/katalog.json) yang
 * hanya berisi kolom untuk kartu produk, filter, dan pencarian. Indeks itu
 * dibuat saat build oleh src/app/data/katalog.json/route.ts dari
 * lib/data/catalog-index.ts.
 */

/** Lokasi indeks katalog (JSON statis, dibuat saat build). */
export const CATALOG_INDEX_URL = "/data/katalog.json";

/* ==========================================================================
   URL KATALOG BERFILTER
   ========================================================================== */

/**
 * Tujuan bawaan tautan "katalog" (Desember 2026, revisi 4 Des).
 *
 * Tidak ada lagi katalog gabungan seluruh produk: setiap kategori memiliki
 * halaman sendiri (lib/data/collections.ts). Tautan umum "lihat katalog"
 * menuju kategori utama Alat Laboratorium. URL lama /artha-labs dialihkan
 * permanen di src/middleware.ts.
 */
export const CATALOG_PATH = "/alat-laboratorium";

/**
 * Parameter URL FILTER di halaman kategori, mis.
 * /alat-laboratorium?brand=dlab-scientific&jenis=magnetic-stirrer&ketersediaan=pre-order
 *
 * Kategori BUKAN parameter: kategori = halaman (URL berbeda). URL ber-parameter
 * tetap ber-canonical ke halaman kategorinya, tidak ditautkan sebagai <a>, dan
 * tidak masuk sitemap - jadi tidak menghasilkan halaman duplikat yang terindeks.
 */
export const CATALOG_PARAM = {
  /** Slug brand, boleh lebih dari satu: ?brand=biobase,infitek */
  brand: "brand",
  /** Slug jenis produk (productType), boleh lebih dari satu. */
  type: "jenis",
  /** Slug ketersediaan, satu nilai: ?ketersediaan=pre-order */
  availability: "ketersediaan",
  /** Urutan selain bawaan: ?urut=nama-asc */
  sort: "urut",
  /** Kata kunci pencarian di dalam kategori: ?q=centrifuge */
  query: "q",
} as const;

/** Cakupan produk sebuah halaman koleksi (lihat Collection.scope). */
export type CollectionScope = {
  /** Nilai `category` di data produk, mis. "Alat Lab". */
  category?: ProductCategory;
  /** Nama subkategori persis seperti di data produk. */
  subcategory?: string;
  /** Daftar `productType` (koleksi jenis produk terkurasi). */
  productTypes?: string[];
  /** Nama brand (koleksi brand). */
  brand?: string;
};

/** true bila produk termasuk cakupan koleksi. */
export function inScope(
  item: Pick<CatalogItem, "category" | "subcategory" | "productType" | "brand">,
  scope: CollectionScope,
) {
  if (scope.category && item.category !== scope.category) return false;
  if (scope.subcategory && item.subcategory !== scope.subcategory) return false;
  if (scope.productTypes && !scope.productTypes.includes(item.productType)) return false;
  if (scope.brand && item.brand !== scope.brand) return false;
  return true;
}

/**
 * Tautan ke halaman kategori/subkategori (bukan lagi katalog gabungan).
 * Brand ikut sebagai filter (?brand=) bila ada kategori; brand saja menuju
 * halaman brand. Tanpa argumen: kategori utama Alat Laboratorium.
 */
export function catalogHref({
  categorySlug,
  subcategorySlug,
  brandSlug,
}: { categorySlug?: string; subcategorySlug?: string; brandSlug?: string } = {}) {
  if (!categorySlug) return brandSlug ? `/brand/${brandSlug}` : CATALOG_PATH;
  const path = subcategorySlug ? `/${categorySlug}/${subcategorySlug}` : `/${categorySlug}`;
  return brandSlug ? `${path}?${CATALOG_PARAM.brand}=${encodeURIComponent(brandSlug)}` : path;
}

/**
 * Satu produk di indeks katalog: kolom yang dipakai kartu produk, filter, dan
 * urutan katalog. `searchText` = kata kunci + deskripsi produk (hanya untuk
 * pencarian); tidak diisi untuk kartu awal yang dirender di server.
 */
export type CatalogItem = Pick<
  Product,
  | "id"
  | "slug"
  | "name"
  | "brand"
  | "category"
  | "subcategory"
  | "productType"
  | "applications"
  | "model"
  | "availability"
  | "featured"
  | "image"
  | "imageAlt"
> & {
  /**
   * Harga publik yang valid saja (lihat lib/pricing.ts). Tidak diisi untuk
   * produk berbasis penawaran, sehingga angka placeholder tidak pernah ikut
   * terkirim ke browser.
   */
  price?: number;
  searchText?: string;
};

/**
 * Pilihan filter sebuah halaman kategori - dihitung di server dari produk
 * halaman itu saja (lihat collectionFacets di lib/data/collections.ts).
 */
export type CatalogFacets = {
  brands: string[];
  types: string[];
  availabilities: string[];
  /**
   * true bila minimal satu produk punya harga publik. Selama false, pilihan
   * urut "Harga terendah/tertinggi" disembunyikan karena tidak bermakna.
   */
  hasPublicPrices: boolean;
};

/** Urutkan teks mengikuti aturan alfabet Indonesia. */
export const sortID = (values: string[]) => [...values].sort((a, b) => a.localeCompare(b, "id"));

/* ==========================================================================
   URUTAN KATALOG
   ========================================================================== */

/**
 * Pengacak angka yang dapat diulang (mulberry32).
 * "Seeded" artinya: seed yang sama SELALU menghasilkan urutan yang sama.
 * Inilah yang membuat katalog terlihat acak, tetapi tidak berpindah-pindah
 * saat pengguna memfilter, mencari, atau menekan "Tampilkan lebih banyak".
 */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Urutan katalog: acak, TETAPI produk teratas selalu mewakili kategori utama
 * secara berurutan - Reagen lalu Alat Lab.
 *
 * Wakil tiap kategori diambil dari produk `featured: true` lebih dahulu; bila
 * tidak ada yang ditandai, produk mana pun dari kategori itu dipakai. Jadi
 * Anda bisa mengatur "produk andalan" hanya dengan satu field di data.
 *
 * Dipakai di server (kartu awal) DAN di browser (setelah indeks dimuat), jadi
 * seed yang sama selalu menghasilkan urutan yang sama di keduanya.
 */
export function orderCatalog<T extends Pick<Product, "id" | "category" | "featured">>(
  seed: number,
  source: readonly T[],
  categoryOrder: readonly ProductCategory[] = productCategories,
): T[] {
  const shuffled = [...source];
  const random = mulberry32(seed);

  // Fisher-Yates: distribusi acak yang merata
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const a = shuffled[i] as T;
    const b = shuffled[j] as T;
    shuffled[i] = b;
    shuffled[j] = a;
  }

  const lead: T[] = [];
  categoryOrder.forEach((category) => {
    const inCategory = shuffled.filter((product) => product.category === category);
    const pick = inCategory.find((product) => product.featured) ?? inCategory[0];
    if (pick) lead.push(pick);
  });

  const leadIds = new Set(lead.map((product) => product.id));
  return [...lead, ...shuffled.filter((product) => !leadIds.has(product.id))];
}

/* ==========================================================================
   PENCARIAN & FILTER
   ========================================================================== */

/**
 * Teks tambahan khusus pencarian: kata kunci + paragraf deskripsi.
 * undefined bila produk tidak punya keduanya.
 */
export function searchTextOf(product: Pick<Product, "keywords" | "description">) {
  const parts = [...(product.keywords ?? []), ...(product.description ?? [])];
  return parts.length > 0 ? parts.join(" ") : undefined;
}

/** Semua teks produk yang ikut dicari oleh kolom pencarian. */
function haystackOf(item: CatalogItem) {
  return [
    item.name,
    item.model,
    item.brand,
    item.category,
    item.subcategory,
    item.productType,
    ...(item.applications ?? []),
    // Kata kunci + deskripsi lengkap, sehingga istilah teknis di dalam
    // deskripsi tetap bisa dicari.
    ...(item.searchText !== undefined ? [item.searchText] : []),
  ].join(" ");
}

export type CatalogSearchIndex = ReadonlyMap<string, { normalized: string; compact: string }>;

/**
 * Indeks pencarian, dibangun SEKALI setelah indeks katalog dimuat - bukan
 * pada setiap ketikan.
 */
export function buildSearchIndex(items: readonly CatalogItem[]): CatalogSearchIndex {
  return new Map(
    items.map((item) => {
      const haystack = haystackOf(item);
      return [item.id, { normalized: normalizeText(haystack), compact: compactText(haystack) }];
    }),
  );
}

export const catalogSortOptions = [
  { id: "katalog", label: "Urutan bawaan" },
  { id: "nama-asc", label: "Nama A - Z" },
  { id: "nama-desc", label: "Nama Z - A" },
  { id: "harga-asc", label: "Harga terendah" },
  { id: "harga-desc", label: "Harga tertinggi" },
] as const;

export type CatalogSortId = (typeof catalogSortOptions)[number]["id"];

/** Pilihan urutan yang relevan: urut harga hanya bila ada harga publik. */
export function sortOptionsFor(facets: Pick<CatalogFacets, "hasPublicPrices">) {
  return catalogSortOptions.filter(
    (option) => facets.hasPublicPrices || !option.id.startsWith("harga-"),
  );
}

/** Pilihan pengunjung di dalam satu halaman kategori (kategori bukan filter). */
export type CatalogCriteria = {
  query: string;
  brands: string[];
  types: string[];
  availabilities: string[];
  sort: CatalogSortId;
};

/** Saring & urutkan katalog sesuai pilihan pengunjung. */
export function filterCatalog<T extends CatalogItem>(
  catalog: readonly T[],
  criteria: CatalogCriteria,
  searchIndex: CatalogSearchIndex,
): T[] {
  const needle = normalizeText(criteria.query);
  // Kata kunci asli + sinonimnya (mis. "sentrifuge" juga mencari "centrifuge").
  const needles = expandSearchQuery(needle).map((variant) => ({
    normalized: variant,
    compact: compactText(variant),
  }));
  const { brands, types, availabilities, sort } = criteria;

  const result = catalog.filter((product) => {
    if (brands.length > 0 && !brands.includes(product.brand)) return false;
    if (types.length > 0 && !types.includes(product.productType)) return false;
    if (availabilities.length > 0 && !availabilities.includes(product.availability)) return false;

    if (needle === "") return true;

    const indexed = searchIndex.get(product.id);
    if (!indexed) return false;

    return needles.some(
      (variant) => indexed.normalized.includes(variant.normalized) || indexed.compact.includes(variant.compact),
    );
  });

  if (sort === "katalog") return result;

  const sorted = [...result];
  sorted.sort((a, b) => {
    if (sort === "nama-asc") return a.name.localeCompare(b.name, "id");
    if (sort === "nama-desc") return b.name.localeCompare(a.name, "id");

    // Produk tanpa harga publik selalu di akhir, berurutan nama.
    const priceA = publicPrice(a.price);
    const priceB = publicPrice(b.price);
    if (priceA === null || priceB === null) {
      if (priceA === priceB) return a.name.localeCompare(b.name, "id");
      return priceA === null ? 1 : -1;
    }
    return sort === "harga-asc" ? priceA - priceB : priceB - priceA;
  });

  return sorted;
}
