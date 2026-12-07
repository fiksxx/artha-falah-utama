/**
 * PAGINASI HALAMAN AKTIVITAS (Desember 2026)
 * ==========================================
 *
 * Fungsi murni (tanpa data artikel) - dipakai server (route, sitemap) dan
 * browser (ActivityGrid), sehingga perhitungan halaman selalu sama.
 *
 * URL
 *   /activity              -> tab "Semua", halaman 1 (+ tulisan sorotan)
 *   /activity/halaman/2..N -> tab "Semua", halaman 2..N (dirender statis,
 *                             canonical = URL itu sendiri, ada di sitemap)
 *   /activity/halaman/1    -> 308 ke /activity (aturan umum di next.config.mjs)
 *   /activity?kategori=panduan&halaman=2 -> tampilan berfilter di browser
 *                             (canonical tetap /activity, tidak di sitemap),
 *                             sama seperti filter di katalog produk.
 *
 * Tab "Semua": tulisan sorotan tampil sendiri di atas halaman 1 dan TIDAK
 * dihitung di grid, jadi tidak ada tulisan yang tampil dua kali dan tidak ada
 * yang terlewat di antara halaman.
 */

export const ACTIVITY_PATH = "/activity";

/**
 * Jumlah tulisan per halaman. 12 (bukan 9): grid kartu artikel berisi
 * 1/2/3/4 kolom tergantung lebar layar, dan 12 habis dibagi semuanya, jadi
 * setiap baris selalu penuh. Dengan 9, baris terakhir di 4 kolom dan 2 kolom
 * tersisa satu kartu.
 */
export const ACTIVITY_PAGE_SIZE = 12;

/** URL halaman ke-n tab "Semua" (halaman 1 = /activity). */
export function activityPagePath(page: number) {
  return page <= 1 ? ACTIVITY_PATH : `${ACTIVITY_PATH}/halaman/${page}`;
}

/** Jumlah halaman untuk sejumlah tulisan (minimal 1). */
export function activityPageCount(itemCount: number) {
  return Math.max(1, Math.ceil(itemCount / ACTIVITY_PAGE_SIZE));
}

/** Potongan daftar untuk halaman ke-n (n dimulai dari 1). */
export function activityPageSlice<T>(items: readonly T[], page: number): T[] {
  const start = (page - 1) * ACTIVITY_PAGE_SIZE;
  return items.slice(start, start + ACTIVITY_PAGE_SIZE);
}

type Listable = { id: string; featured?: boolean; visit?: unknown };

/** Tulisan (artikel & panduan) = semua entri Activity kecuali kunjungan. */
export function articleEntries<T extends Listable>(entries: readonly T[]): T[] {
  return entries.filter((entry) => !entry.visit);
}

/** Tulisan sorotan: bertanda `featured`, atau yang terbaru bila tidak ada. */
export function featuredArticle<T extends Listable>(articles: readonly T[]): T | undefined {
  return articles.find((article) => article.featured) ?? articles[0];
}

/** Daftar grid tab "Semua": seluruh tulisan tanpa tulisan sorotan. */
export function baseArticleList<T extends Listable>(articles: readonly T[]): T[] {
  const featured = featuredArticle(articles);
  return featured ? articles.filter((article) => article.id !== featured.id) : [...articles];
}

/** Angka halaman dari segmen URL ("2" -> 2). Selain bilangan bulat >= 1 -> null. */
export function parseActivityPage(value: string | null | undefined): number | null {
  if (!value || !/^\d{1,4}$/.test(value)) return null;
  const page = Number(value);
  return page >= 1 ? page : null;
}
