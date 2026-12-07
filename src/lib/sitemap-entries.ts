import { activityPageCount, activityPagePath, articleEntries, baseArticleList } from "@/lib/activity-pagination";
import { activities } from "@/lib/data/activities";
import {
  BRAND_INDEX_PATH,
  brandSlug,
  collectionPageCount,
  collectionPagePath,
  collections,
} from "@/lib/data/collections";
import { products } from "@/lib/data/products";
import { absoluteUrl } from "@/lib/seo";
import { productPath } from "@/lib/seo-product";
import { navItems } from "@/lib/site";

/**
 * SUMBER TUNGGAL ISI SITEMAP
 * ==========================
 *
 * Dipakai dua keluaran yang isinya SAMA persis:
 *   - /sitemap.xml            (app/sitemap.ts) - satu file berisi semua URL,
 *                             yang sudah dikirim ke Search Console.
 *   - /sitemaps/index.xml     (app/sitemaps/[file]/route.ts) - sitemap index
 *                             yang memecah URL yang sama per segmen, HANYA untuk
 *                             pemantauan: laporan Pengindeksan di Search Console
 *                             bisa difilter per sitemap yang dikirim, sehingga
 *                             terlihat segmen mana (mis. produk brand tertentu
 *                             atau halaman paginasi) yang tertinggal.
 *
 * URL boleh muncul di lebih dari satu sitemap; Google menggabungkannya.
 *
 * Isi: hanya URL canonical yang layak indeks dan menjawab HTTP 200. Koleksi
 * tipis (noindex) dan URL ber-parameter tidak dicantumkan. `lastModified`
 * hanya untuk artikel (tanggal terbit) - lihat catatan di app/sitemap.ts.
 */
export type SitemapEntry = { url: string; lastModified?: Date };

export type SitemapSegment = {
  /** Nama file di /sitemaps/<id>.xml */
  id: string;
  label: string;
  entries: SitemapEntry[];
};

const entry = (path: string, lastModified?: Date): SitemapEntry =>
  lastModified ? { url: absoluteUrl(path), lastModified } : { url: absoluteUrl(path) };

function buildSegments(): SitemapSegment[] {
  const pages = [...navItems.map((item) => entry(item.href)), entry(BRAND_INDEX_PATH)];

  const indexable = collections.filter((collection) => collection.indexable);
  const landing = indexable.map((collection) => entry(collection.path));
  const pagination = indexable.flatMap((collection) =>
    Array.from({ length: Math.max(0, collectionPageCount(collection) - 1) }, (_, index) =>
      entry(collectionPagePath(collection, index + 2)),
    ),
  );

  // Des 2026: halaman 2 dst. daftar tulisan /activity/halaman/n (canonical sendiri).
  const activityPages = activityPageCount(baseArticleList(articleEntries(activities)).length);
  const activityPagination = Array.from({ length: Math.max(0, activityPages - 1) }, (_, index) =>
    entry(activityPagePath(index + 2)),
  );

  const byBrand = new Map<string, { label: string; entries: SitemapEntry[] }>();
  for (const product of products) {
    const id = brandSlug(product.brand);
    const group = byBrand.get(id) ?? { label: product.brand, entries: [] };
    group.entries.push(entry(productPath(product)));
    byBrand.set(id, group);
  }

  // Tanggal terbit dipakai sebagai lastModified agar lebih akurat daripada tanggal build.
  const articles = activities.map((activity) =>
    entry(`/activity/${activity.slug}`, new Date(`${activity.date}T00:00:00+07:00`)),
  );

  return [
    { id: "halaman", label: "Halaman utama", entries: pages },
    { id: "landing", label: "Landing kategori, jenis, brand (halaman 1)", entries: landing },
    { id: "paginasi", label: "Halaman paginasi koleksi & daftar tulisan", entries: [...pagination, ...activityPagination] },
    ...[...byBrand.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([id, group]) => ({ id: `produk-${id}`, label: `Produk ${group.label}`, entries: group.entries })),
    { id: "artikel", label: "Artikel Activity", entries: articles },
  ];
}

let cache: SitemapSegment[] | null = null;

/** Segmen sitemap, dihitung sekali per proses build. */
export function sitemapSegments(): SitemapSegment[] {
  cache ??= buildSegments();
  return cache;
}

/** Semua URL sitemap tanpa duplikat, urutan: halaman, landing, paginasi, produk, artikel. */
export function allSitemapEntries(): SitemapEntry[] {
  const seen = new Set<string>();
  return sitemapSegments()
    .flatMap((segment) => segment.entries)
    .filter((item) => (seen.has(item.url) ? false : (seen.add(item.url), true)));
}
