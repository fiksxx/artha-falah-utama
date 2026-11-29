import type { MetadataRoute } from "next";

import { activities } from "@/lib/data/activities";
import {
  BRAND_INDEX_PATH,
  collectionPageCount,
  collectionPagePath,
  collections,
} from "@/lib/data/collections";
import { products } from "@/lib/data/products";
import { absoluteUrl } from "@/lib/seo";
import { productPath } from "@/lib/seo-product";
import { navItems } from "@/lib/site";

/**
 * SITEMAP OTOMATIS (/sitemap.xml)
 * ===============================
 *
 * Hanya URL canonical yang layak diindeks dan menjawab HTTP 200:
 *   1. Halaman utama dari `navItems` (+ daftar brand /brand).
 *   2. Landing page koleksi yang `indexable` (kategori, subkategori, jenis
 *      produk, brand) BESERTA halaman paginasinya (/halaman/2, /3, ...). Setiap
 *      halaman paginasi berisi produk berbeda dan canonical ke dirinya sendiri,
 *      jadi layak indeks dan ikut dicantumkan agar halaman dalam cepat
 *      ditemukan. Koleksi tipis (< MIN_INDEXABLE_PRODUCTS, ber-noindex) tidak
 *      dicantumkan.
 *   3. Seluruh halaman detail produk.
 *   4. Seluruh tulisan Activity.
 *
 * TIDAK dicantumkan: URL ber-parameter (?kategori=, ?brand=, pencarian,
 * urutan), redirect, 404, /api, /data/*.json.
 *
 * `lastModified` hanya untuk tulisan (tanggal terbit). Produk & koleksi tidak
 * punya tanggal perubahan yang tercatat; mengisinya dengan waktu build membuat
 * seluruh URL tampak berubah di setiap deploy, jadi dikosongkan. `priority` dan
 * `changeFrequency` tidak dipakai Google untuk peringkat, jadi tidak diisi.
 *
 * SKALA: satu file sitemap memuat maks. 50.000 URL / 50 MB. Katalog saat ini
 * ±3.200 URL. Bila mendekati 40.000, pecah dengan `generateSitemaps()`
 * (lihat docs/seo/SEO-GUIDE.md).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const add = (path: string, lastModified?: Date) => {
    const url = absoluteUrl(path);
    if (seen.has(url)) return;
    seen.add(url);
    entries.push(lastModified ? { url, lastModified } : { url });
  };

  navItems.forEach((item) => add(item.href));
  add(BRAND_INDEX_PATH);

  collections
    .filter((collection) => collection.indexable)
    .forEach((collection) => {
      for (let page = 1; page <= collectionPageCount(collection); page += 1) {
        add(collectionPagePath(collection, page));
      }
    });

  products.forEach((product) => add(productPath(product)));

  // Tanggal terbit dipakai sebagai lastModified agar lebih akurat daripada tanggal build.
  activities.forEach((activity) =>
    add(`/activity/${activity.slug}`, new Date(`${activity.date}T00:00:00+07:00`)),
  );

  return entries;
}
