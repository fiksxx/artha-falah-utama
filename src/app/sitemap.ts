import type { MetadataRoute } from "next";

import { allSitemapEntries } from "@/lib/sitemap-entries";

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
 * Daftar URL-nya dibangun di lib/sitemap-entries.ts - sumber yang sama dengan
 * sitemap per segmen /sitemaps/index.xml (khusus pemantauan Search Console).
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
 * ±3.200 URL.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return allSitemapEntries();
}
