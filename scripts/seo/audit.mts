/**
 * VALIDATOR SEO ARTHA LABS  -  npm run seo:audit
 * ==============================================
 *
 * Memeriksa data katalog, metadata, landing page, sitemap, dan redirect
 * SEBELUM deploy. Hanya MEMBACA - tidak pernah mengubah atau menghapus data.
 *
 * Tingkat temuan:
 *   CRITICAL  rute/URL rusak (slug ganda, sitemap berisi URL salah, redirect loop)
 *   ERROR     data yang membuat SEO keliru (judul/deskripsi kembar, referensi tak valid)
 *   WARNING   perlu ditinjau (deskripsi > 160 karakter, harga placeholder, koleksi tipis)
 *   INFO      catatan statistik
 *   PASS      pemeriksaan tanpa temuan
 *
 * Kode keluar: 1 bila ada CRITICAL/ERROR, 0 bila tidak. Warning tidak
 * menggagalkan apa pun. Opsi: --json <file> untuk menyimpan laporan JSON.
 *
 * Butuh Node.js >= 22.18 (menjalankan TypeScript tanpa build).
 */
import { existsSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import sitemap from "@/app/sitemap";
import { linkedArticleSlugs } from "@/lib/data/article-catalog-links";
import { activities } from "@/lib/data/activities";
import { brands } from "@/lib/data/brands";
import { categoryPages } from "@/lib/data/category-pages";
import { categoryTree } from "@/lib/data/categories";
import {
  MIN_INDEXABLE_PRODUCTS,
  TYPE_COLLECTIONS,
  collectionPageCount,
  collectionPagePath,
  collections,
} from "@/lib/data/collections";
import { products } from "@/lib/data/products";
import { publicPrice } from "@/lib/pricing";
import { META_DESCRIPTION_MAX, TITLE_BRAND } from "@/lib/seo";
import { productMetaDescription, productPath, productTitle } from "@/lib/seo-product";
import { navItems, siteConfig } from "@/lib/site";

type Severity = "CRITICAL" | "ERROR" | "WARNING" | "INFO" | "PASS" | "NOT TESTED";
type Finding = { severity: Severity; check: string; message: string; samples?: string[] };

const findings: Finding[] = [];
const add = (severity: Severity, check: string, message: string, samples: string[] = []) =>
  findings.push({ severity, check, message, samples: samples.slice(0, 10) });

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const PUBLIC_DIR = resolve(ROOT, "public");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dupes = <T,>(values: T[]) => {
  const seen = new Map<T, number>();
  values.forEach((value) => seen.set(value, (seen.get(value) ?? 0) + 1));
  return [...seen.entries()].filter(([, count]) => count > 1).map(([value]) => value);
};

/* ---------------------------------------------------------------- PRODUK */

const ids = products.map((p) => p.id);
const slugs = products.map((p) => p.slug);
const brandIds = new Set(brands.map((b) => b.id));
const validSubcats = new Map(
  Object.entries(categoryTree).flatMap(([category, subs]) => subs.map((sub) => [sub, category] as const)),
);

if (dupes(ids).length) add("CRITICAL", "product.id", "ID produk ganda", dupes(ids));
if (dupes(slugs).length) add("CRITICAL", "product.slug", "Slug produk ganda (dua produk satu URL)", dupes(slugs));
const badSlugs = products.filter((p) => !SLUG_PATTERN.test(p.slug)).map((p) => `${p.id}: "${p.slug}"`);
if (badSlugs.length) add("CRITICAL", "product.slug", "Slug kosong/tidak valid", badSlugs);

const noName = products.filter((p) => !p.name?.trim()).map((p) => p.id);
if (noName.length) add("ERROR", "product.name", "Produk tanpa nama", noName);
const badBrand = products.filter((p) => !brandIds.has(p.brandId)).map((p) => `${p.slug} (${p.brandId})`);
if (badBrand.length) add("ERROR", "product.brand", "brandId tidak ada di lib/data/brands.ts", badBrand);
const badSub = products
  .filter((p) => validSubcats.get(p.subcategory) !== p.category)
  .map((p) => `${p.slug}: ${p.category} / ${p.subcategory}`);
if (badSub.length) add("ERROR", "product.subcategory", "Subkategori tidak cocok dengan kategori induk", badSub);

const noImage = products.filter((p) => !p.image?.trim()).map((p) => p.slug);
if (noImage.length) add("ERROR", "product.image", "Produk tanpa gambar", noImage);
if (existsSync(PUBLIC_DIR)) {
  const missing = products
    .filter((p) => p.image?.startsWith("/") && !existsSync(resolve(PUBLIC_DIR, `.${p.image}`)))
    .map((p) => `${p.slug}: ${p.image}`);
  if (missing.length) add("ERROR", "product.image", `${missing.length} file gambar produk tidak ditemukan di /public`, missing);
  const missingDocs = products
    .flatMap((p) => [p.brochureUrl, ...(p.documents ?? []).map((d) => d.url)].filter(Boolean).map((url) => [p.slug, url as string]))
    .filter(([, url]) => url.startsWith("/") && !existsSync(resolve(PUBLIC_DIR, `.${decodeURI(url)}`)))
    .map(([slug, url]) => `${slug}: ${url}`);
  if (missingDocs.length) add("ERROR", "product.documents", `${missingDocs.length} brosur/dokumen tidak ditemukan di /public`, missingDocs);
} else {
  add("NOT TESTED", "product.image", "Folder /public tidak ditemukan - file gambar tidak diperiksa");
  add("NOT TESTED", "product.documents", "Folder /public tidak ditemukan - file brosur/dokumen tidak diperiksa");
}

const placeholder = products.filter((p) => p.price !== null && publicPrice(p.price) === null).map((p) => `${p.slug}: ${p.price}`);
if (placeholder.length)
  add("WARNING", "product.price", `${placeholder.length} produk berharga placeholder (0/1). Gunakan null (DEFAULT_PRICE) atau harga asli`, placeholder);
const priced = products.filter((p) => publicPrice(p.price) !== null).length;
add("INFO", "product.price", `${priced} dari ${products.length} produk punya harga publik; sisanya "Harga berdasarkan penawaran"`);

const noModel = products.filter((p) => !p.model?.trim()).map((p) => p.slug);
if (noModel.length) add("INFO", "product.model", "Produk tanpa model", noModel);
const noDesc = products.filter((p) => !p.description?.length).map((p) => p.slug);
if (noDesc.length) add("WARNING", "product.description", "Produk tanpa deskripsi (meta description memakai kalimat cadangan)", noDesc);
const noAlt = products.filter((p) => !p.imageAlt?.trim()).map((p) => p.slug);
if (noAlt.length) add("WARNING", "product.imageAlt", "Produk tanpa teks alternatif gambar", noAlt);

const relatedBad = products
  .flatMap((p) => (p.relatedProductIds ?? []).filter((id) => !ids.includes(id)).map((id) => `${p.slug} -> ${id}`));
if (relatedBad.length) add("ERROR", "product.related", "relatedProductIds menunjuk produk yang tidak ada", relatedBad);

/* -------------------------------------------------------------- METADATA */

const titles = products.map((p) => productTitle(p));
const descs = products.map((p) => productMetaDescription(p));
if (dupes(titles).length) add("ERROR", "meta.title", "Judul produk kembar", dupes(titles));
if (dupes(descs).length) add("ERROR", "meta.description", "Meta description produk kembar", dupes(descs));
const longDesc = descs.filter((d) => d.length > META_DESCRIPTION_MAX);
if (longDesc.length) add("WARNING", "meta.description", `Meta description > ${META_DESCRIPTION_MAX} karakter`, longDesc);
const longTitles = titles.filter((t) => `${t} | ${TITLE_BRAND}`.length > 70).length;
add("INFO", "meta.title", `${longTitles} judul produk > 70 karakter (nama produk panjang tidak dipotong agar model tetap utuh)`);

/* ------------------------------------------------------------- KOLEKSI */

for (const seed of TYPE_COLLECTIONS) {
  const unknown = seed.productTypes.filter(
    (type) => !products.some((p) => p.category === seed.category && p.productType === type),
  );
  if (unknown.length) add("ERROR", "collection.type", `"${seed.slug}": productType tidak ditemukan di data (salah ketik?)`, unknown);
  if (validSubcats.has(seed.slug as never) || categoryPages.some((c) => c.subcategories.some((s) => s.slug === seed.slug)))
    add("CRITICAL", "collection.type", `Slug jenis "${seed.slug}" bentrok dengan slug subkategori`);
}
const collectionTitles = collections.map((c) => c.title);
if (dupes(collectionTitles).length) add("ERROR", "collection.title", "Judul landing page kembar", dupes(collectionTitles));
const thin = collections.filter((c) => !c.indexable).map((c) => `${c.path} (${c.products.length} produk)`);
if (thin.length)
  add("WARNING", "collection.thin", `Koleksi < ${MIN_INDEXABLE_PRODUCTS} produk diberi noindex & tidak masuk sitemap`, thin);
const longCollectionDesc = collections.filter((c) => c.description.length > META_DESCRIPTION_MAX).map((c) => c.path);
if (longCollectionDesc.length) add("WARNING", "collection.description", "Meta description koleksi > 160", longCollectionDesc);
const reachable = new Set(collections.filter((c) => c.indexable && c.kind === "category").flatMap((c) => c.products.map((p) => p.id)));
const orphans = products.filter((p) => !reachable.has(p.id)).map((p) => p.slug);
if (orphans.length) add("ERROR", "links.orphan", "Produk tidak tercantum di landing page kategori mana pun (tidak dapat dirayapi lewat paginasi)", orphans);
const pageTotal = collections.reduce((sum, c) => sum + collectionPageCount(c), 0);
add("INFO", "collection", `${collections.length} landing page koleksi, ${pageTotal} halaman termasuk paginasi`);

/* ------------------------------------------------------------- SITEMAP */

const sitemapEntries = sitemap();
const sitemapUrls = sitemapEntries.map((entry) => entry.url);
const known = new Set<string>([
  ...navItems.map((n) => n.href),
  "/brand",
  ...collections.filter((c) => c.indexable).flatMap((c) => Array.from({ length: collectionPageCount(c) }, (_, i) => collectionPagePath(c, i + 1))),
  ...products.map((p) => productPath(p)),
  ...activities.map((a) => `/activity/${a.slug}`),
]);
const base = siteConfig.url.replace(/\/$/, "");
if (!/^https:\/\//.test(base)) add("CRITICAL", "sitemap", `siteConfig.url bukan https: ${base}`);
if (/localhost|127\.0\.0\.1|vercel\.app|staging/.test(base)) add("CRITICAL", "sitemap", `siteConfig.url bukan domain production: ${base}`);
if (dupes(sitemapUrls).length) add("CRITICAL", "sitemap", "URL ganda di sitemap", dupes(sitemapUrls));
const foreign = sitemapUrls.filter((url) => !url.startsWith(base));
if (foreign.length) add("CRITICAL", "sitemap", "URL di luar domain canonical", foreign);
const withQuery = sitemapUrls.filter((url) => /[?#]/.test(url));
if (withQuery.length) add("CRITICAL", "sitemap", "URL ber-parameter/fragmen di sitemap", withQuery);
const unknownUrls = sitemapUrls.filter((url) => !known.has(url.slice(base.length) || "/"));
if (unknownUrls.length) add("CRITICAL", "sitemap", "URL sitemap tidak cocok dengan rute yang ada / indexable", unknownUrls);
// Setiap URL indexable (termasuk paginasi) harus ada di sitemap.
const missingFromSitemap = [...known].filter((path) => !sitemapUrls.includes(path === "/" ? base : `${base}${path}`));
if (missingFromSitemap.length) add("ERROR", "sitemap", "URL layak indeks belum ada di sitemap", missingFromSitemap);
const noindexInSitemap = collections.filter((c) => !c.indexable).map((c) => c.path).filter((path) => sitemapUrls.includes(`${base}${path}`));
if (noindexInSitemap.length) add("CRITICAL", "sitemap", "URL noindex ada di sitemap", noindexInSitemap);
const badDates = sitemapEntries.filter((e) => e.lastModified && Number.isNaN(new Date(e.lastModified).getTime())).map((e) => e.url);
if (badDates.length) add("ERROR", "sitemap", "lastModified tidak valid", badDates);
if (sitemapUrls.length > 45000) add("WARNING", "sitemap", `Sitemap ${sitemapUrls.length} URL: pecah dengan generateSitemaps() sebelum 50.000`);
add("INFO", "sitemap", `${sitemapUrls.length} URL di sitemap`);

/* ------------------------------------------------------------ REDIRECT */

try {
  const config = (await import(pathToFileURL(resolve(ROOT, "next.config.mjs")).href)).default;
  const rules: Array<{ source: string; destination: string; permanent: boolean }> = (await config.redirects?.()) ?? [];
  const staticRules = rules.filter((r) => !r.source.includes(":"));
  const sources = new Set(staticRules.map((r) => r.source));
  const chains = staticRules.filter((r) => sources.has(r.destination)).map((r) => `${r.source} -> ${r.destination}`);
  if (chains.length) add("CRITICAL", "redirect", "Rantai/loop redirect", chains);
  const toHome = rules.filter((r) => r.destination === "/").map((r) => r.source);
  if (toHome.length) add("WARNING", "redirect", "Redirect ke beranda (hindari kecuali benar-benar setara)", toHome);
  const temporary = rules.filter((r) => !r.permanent).map((r) => r.source);
  if (temporary.length) add("WARNING", "redirect", "Redirect sementara (302/307)", temporary);
  const inSitemap = staticRules.filter((r) => sitemapUrls.includes(`${base}${r.source}`)).map((r) => r.source);
  if (inSitemap.length) add("CRITICAL", "redirect", "URL yang dialihkan tercantum di sitemap", inSitemap);
  // Redirect kategori lama harus mendarat di landing page yang ada.
  for (const page of categoryPages) {
    for (const sub of page.subcategories) {
      const target = `/${page.slug}/${sub.slug}`;
      if (!collections.some((c) => c.path === target)) add("ERROR", "redirect", `Tujuan redirect kategori lama tidak ada: ${target}`);
    }
  }
  add("INFO", "redirect", `${rules.length} aturan redirect diperiksa`);
} catch (error) {
  add("WARNING", "redirect", `next.config.mjs tidak dapat dibaca: ${(error as Error).message}`);
}

/* -------------------------------------------------------------- ARTIKEL */

const articleSlugs = new Set(activities.map((a) => a.slug));
const deadArticleLinks = linkedArticleSlugs.filter((slug) => !articleSlugs.has(slug));
if (deadArticleLinks.length) add("ERROR", "article.links", "Pasangan artikel->katalog menunjuk artikel yang tidak ada", deadArticleLinks);
if (dupes(activities.map((a) => a.slug)).length) add("CRITICAL", "article.slug", "Slug artikel ganda", dupes(activities.map((a) => a.slug)));
const articleNoMeta = activities.filter((a) => !a.excerpt?.trim()).map((a) => a.slug);
if (articleNoMeta.length) add("ERROR", "article.meta", "Artikel tanpa ringkasan (meta description)", articleNoMeta);

/* --------------------------------------------------------------- LAPORAN */

// Pemeriksaan yang tidak menghasilkan temuan apa pun dicatat sebagai PASS.
const CHECKS: Record<string, string> = {
  "product.id": "ID produk unik",
  "product.slug": "Slug produk unik & valid",
  "product.name": "Nama produk terisi",
  "product.brand": "Brand produk valid",
  "product.subcategory": "Subkategori cocok dengan kategori",
  "product.image": "Gambar produk",
  "product.documents": "Brosur & dokumen ada di /public",
  "product.related": "Referensi produk terkait valid",
  "meta.title": "Judul produk unik",
  "meta.description": "Meta description produk unik & ≤ 160",
  "collection.type": "Jenis produk terkurasi valid",
  "collection.title": "Judul landing page unik",
  "links.orphan": "Setiap produk tercantum di landing page kategori",
  "sitemap": "Isi sitemap",
  "redirect": "Redirect",
  "article.links": "Tautan artikel -> katalog",
  "article.slug": "Slug artikel unik",
  "article.meta": "Ringkasan artikel terisi",
};
Object.entries(CHECKS).forEach(([check, label]) => {
  if (!findings.some((f) => f.check === check && f.severity !== "INFO")) add("PASS", check, label);
  // (NOT TESTED juga mencegah PASS - lihat kondisi di atas.)
});

const order: Severity[] = ["CRITICAL", "ERROR", "WARNING", "NOT TESTED", "INFO", "PASS"];
const counts = Object.fromEntries(order.map((s) => [s, findings.filter((f) => f.severity === s).length]));

console.log("\nAudit SEO Artha Labs");
console.log("====================");
console.log(`Produk ${products.length} | Brand berproduk ${new Set(products.map((p) => p.brandId)).size}/${brands.length} | Kategori ${categoryPages.length} | Subkategori ${categoryPages.reduce((n, c) => n + c.subcategories.length, 0)} | Artikel ${activities.length}\n`);
for (const severity of order) {
  for (const finding of findings.filter((f) => f.severity === severity)) {
    console.log(`[${severity}] ${finding.check}: ${finding.message}`);
    finding.samples?.forEach((sample) => console.log(`    - ${sample}`));
  }
}
console.log(`\nRingkasan: ${order.map((s) => `${s} ${counts[s]}`).join(" | ")}`);

const jsonIndex = process.argv.indexOf("--json");
if (jsonIndex > -1 && process.argv[jsonIndex + 1]) {
  writeFileSync(process.argv[jsonIndex + 1], JSON.stringify({ generatedAt: new Date().toISOString(), counts, findings }, null, 2));
  console.log(`Laporan JSON: ${process.argv[jsonIndex + 1]}`);
}

process.exitCode = counts.CRITICAL + counts.ERROR > 0 ? 1 : 0;
