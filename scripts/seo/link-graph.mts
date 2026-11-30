/**
 * MODEL TAUTAN INTERNAL & "INTERNAL PAGERANK"  -  npm run seo:links [-- --gsc data.json]
 * =====================================================================================
 *
 * MODEL INTERNAL, BUKAN DATA GOOGLE. Graf tautan disusun dari data situs
 * (aturan yang sama dengan komponen halaman), lalu dihitung PageRank klasik
 * (damping 0,85, 60 iterasi). Angkanya hanya untuk membandingkan seberapa
 * "menonjol" sebuah URL di struktur tautan situs ini - bukan PageRank Google,
 * bukan prediksi ranking. Untuk jumlah tautan masuk yang DIUKUR dari HTML live,
 * pakai `npm run seo:crawl` (kolom inlinks).
 *
 * Tepi (edge) yang dimodelkan:
 *   - semua halaman -> navigasi header/footer (navItems)
 *   - beranda -> landing kategori, jenis produk, brand (bagian beranda)
 *   - /brand -> semua brand; /artha-labs -> 24 produk awal + kategori/subkategori
 *   - landing halaman n -> 24 produknya, nomor paginasi yang tampil, chip turunan,
 *     breadcrumb
 *   - produk -> breadcrumb (kategori, subkategori), brand, jenis, seri, produk
 *     terkait, panduan terkait
 *   - artikel -> /activity, artikel terkait, blok produk katalog
 * Diabaikan (pendekatan): tautan di dalam isi artikel, carousel beranda.
 */
import { writeFileSync } from "node:fs";

import { activities } from "@/lib/data/activities";
import { getArticleCatalogBlock, getGuidesForProduct } from "@/lib/data/article-catalog-links";
import { getInitialCatalogItems } from "@/lib/data/catalog-index";
import {
  BRAND_INDEX_PATH,
  brandCollectionPath,
  categoryCollectionPath,
  collectionPageCount,
  collectionPageItems,
  collectionPagePath,
  collections,
  refinementsOf,
  typeCollectionForProduct,
} from "@/lib/data/collections";
import { getSeriesSiblings } from "@/lib/data/product-series";
import { getRelatedProducts, products } from "@/lib/data/products";
import { productPath } from "@/lib/seo-product";
import { navItems } from "@/lib/site";

const arg = (name: string, fallback = "") => {
  const index = process.argv.indexOf(`--${name}`);
  return index > -1 && process.argv[index + 1] ? process.argv[index + 1]! : fallback;
};

const edges = new Map<string, Set<string>>();
const link = (from: string, to: string) => {
  if (from === to) return;
  (edges.get(from) ?? edges.set(from, new Set()).get(from)!).add(to);
};
const nav = navItems.map((item) => item.href);
const page = (path: string) => {
  edges.has(path) || edges.set(path, new Set());
  nav.forEach((href) => link(path, href));
};

/** Nomor halaman yang tampil (sama dengan components/ui/Pagination.tsx). */
function visiblePages(current: number, count: number) {
  const set = new Set([1, count]);
  for (let n = current - 2; n <= current + 2; n += 1) if (n >= 1 && n <= count) set.add(n);
  if (count > 20) {
    const step = 10 * Math.ceil(count / 60);
    for (let n = step; n < count; n += step) set.add(n);
  }
  return [...set];
}

nav.forEach(page);
page(BRAND_INDEX_PATH);
const indexable = collections.filter((item) => item.indexable);
indexable.filter((item) => item.kind !== "subcategory").forEach((item) => link("/", item.path));
indexable.filter((item) => item.kind === "brand").forEach((item) => link(BRAND_INDEX_PATH, item.path));
getInitialCatalogItems().forEach((item) => link("/artha-labs", `/artha-labs/${item.slug}`));
indexable.filter((item) => item.kind === "category" || item.kind === "subcategory").forEach((item) => link("/artha-labs", item.path));

for (const collection of collections) {
  const count = collectionPageCount(collection);
  for (let n = 1; n <= count; n += 1) {
    const path = collectionPagePath(collection, n);
    page(path);
    collectionPageItems(collection, n).forEach((product) => link(path, productPath(product)));
    visiblePages(n, count).forEach((target) => link(path, collectionPagePath(collection, target)));
    refinementsOf(collection).forEach((child) => link(path, child.path));
    if (collection.kind === "brand") link(path, BRAND_INDEX_PATH); // breadcrumb
    if (collection.category && collection.kind !== "category") link(path, categoryCollectionPath(collection.category.slug));
  }
}

for (const product of products) {
  const path = productPath(product);
  page(path);
  link(path, "/artha-labs");
  const sub = collections.find((item) => item.kind === "subcategory" && item.products.includes(product));
  if (sub?.category) link(path, categoryCollectionPath(sub.category.slug));
  if (sub) link(path, sub.path);
  link(path, brandCollectionPath(product.brand));
  const type = typeCollectionForProduct(product);
  if (type) link(path, type.path);
  getSeriesSiblings(product).forEach((item) => link(path, productPath(item)));
  getRelatedProducts(product).forEach((item) => link(path, productPath(item)));
  getGuidesForProduct(product).forEach((guide) => link(path, `/activity/${guide.slug}`));
}

for (const activity of activities) {
  const path = `/activity/${activity.slug}`;
  page(path);
  link("/activity", path);
  (activity.relatedIds ?? []).forEach((id) => {
    const related = activities.find((item) => item.id === id);
    if (related) link(path, `/activity/${related.slug}`);
  });
  const block = getArticleCatalogBlock(activity.slug);
  block?.products.forEach((product) => link(path, productPath(product)));
}

/* -------------------------------------------------------------- PAGERANK */
const nodes = [...edges.keys()].filter((path) => path !== "");
const index = new Map(nodes.map((path, i) => [path, i]));
const out = nodes.map((path) => [...edges.get(path)!].filter((to) => index.has(to)).map((to) => index.get(to)!));
const inlinks = new Array(nodes.length).fill(0);
out.forEach((targets) => targets.forEach((t) => (inlinks[t] += 1)));
let rank = new Array(nodes.length).fill(1 / nodes.length);
for (let iteration = 0; iteration < 60; iteration += 1) {
  const next = new Array(nodes.length).fill((1 - 0.85) / nodes.length);
  let dangling = 0;
  out.forEach((targets, i) => {
    if (targets.length === 0) dangling += rank[i];
    else targets.forEach((t) => (next[t] += (0.85 * rank[i]) / targets.length));
  });
  rank = next.map((value) => value + (0.85 * dangling) / nodes.length);
}
// Skala 0-100 relatif terhadap URL tertinggi agar mudah dibaca.
const max = Math.max(...rank);
const typeOf = (path: string) =>
  path === "/" ? "beranda" : path.startsWith("/artha-labs/") ? "produk" : path.startsWith("/activity/") ? "artikel"
    : /\/halaman\/\d+$/.test(path) ? "paginasi" : nav.includes(path) || path === BRAND_INDEX_PATH ? "halaman" : "landing";

const impressions = new Map<string, number>();
if (arg("gsc")) {
  const data = JSON.parse((await import("node:fs")).readFileSync(arg("gsc"), "utf8"));
  for (const row of data.performance?.pages ?? []) {
    const path = new URL(row.page).pathname.replace(/\/$/, "") || "/";
    impressions.set(path, (impressions.get(path) ?? 0) + row.impressions);
  }
}
const rows = nodes.map((path, i) => ({ path, type: typeOf(path), inlinks: inlinks[i], score: Math.round((rank[i] / max) * 10_000) / 100, impressions: impressions.get(path) ?? 0 }));
const outFile = arg("out", "seo-link-graph.csv");
writeFileSync(outFile, ["path,type,model_inlinks,model_internal_pagerank_0_100,gsc_impressions", ...rows.map((r) => `${r.path},${r.type},${r.inlinks},${r.score},${r.impressions}`)].join("\n") + "\n");

const quantile = (values: number[], q: number) => [...values].sort((a, b) => a - b)[Math.floor(q * (values.length - 1))];
const summary: Record<string, unknown> = { nodes: nodes.length, edges: out.reduce((sum, t) => sum + t.length, 0) };
for (const type of ["beranda", "halaman", "landing", "paginasi", "produk", "artikel"]) {
  const items = rows.filter((row) => row.type === type);
  summary[type] = { urls: items.length, inlinksMedian: quantile(items.map((r) => r.inlinks), 0.5), scoreP10: quantile(items.map((r) => r.score), 0.1), scoreMedian: quantile(items.map((r) => r.score), 0.5), scoreP90: quantile(items.map((r) => r.score), 0.9) };
}
const productRows = rows.filter((row) => row.type === "produk");
const seen = productRows.filter((row) => row.impressions > 0);
summary.productsWithImpressions = { count: seen.length, scoreMedian: quantile(seen.map((r) => r.score), 0.5) };
summary.productsWithoutImpressions = { count: productRows.length - seen.length, scoreMedian: quantile(productRows.filter((r) => r.impressions === 0).map((r) => r.score), 0.5) };
console.log(JSON.stringify(summary, null, 2));
console.log(`Ditulis: ${outFile}`);
