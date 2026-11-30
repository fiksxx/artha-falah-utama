/**
 * AUDIT KONTEN PRODUK  -  npm run seo:content -- [--gsc data.json] [--out docs/seo]
 * ================================================================================
 *
 * Menghasilkan (dari lib/data/products.ts, tanpa jaringan):
 *   <out>/PRODUCT-CONTENT-AUDIT.csv   satu baris per produk: skor 0-100, jumlah
 *                                      kata, baris spesifikasi, kemiripan maks.,
 *                                      kekurangan, ukuran seri.
 *   <out>/CONTENT-ENRICHMENT-QUEUE.csv antrean perbaikan berprioritas.
 *   ringkasan di stdout (JSON).
 *
 * --gsc: hasil `npm run seo:gsc -- import ...` (opsional). Bila ada, tayangan
 * 90 hari per URL ikut menaikkan prioritas antrean: halaman yang sudah dilihat
 * Google di hasil penelusuran diperbaiki lebih dulu.
 *
 * Rumus prioritas antrean (didokumentasikan di docs/seo/ADVANCED-SEO-AUDIT.md):
 *   antrean   = skor < 70, deskripsi hampir sama di luar seri, atau sudah punya tayangan
 *   prioritas = (100 - skor) + 10 * log2(1 + tayangan_90h) + 15 bila produk
 *               tunggal (bukan seri) dengan deskripsi hampir sama
 * Model internal untuk mengurutkan pekerjaan, bukan prediksi ranking.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { getSeriesSiblings } from "@/lib/data/product-series";
import { products } from "@/lib/data/products";
import { productPath } from "@/lib/seo-product";
import { siteConfig } from "@/lib/site";

import { descriptionText, findNearDuplicates, scoreProduct } from "./lib/content.mts";
import { toCsv } from "./lib/xlsx.mts";

const arg = (name: string, fallback = "") => {
  const index = process.argv.indexOf(`--${name}`);
  return index > -1 && process.argv[index + 1] ? process.argv[index + 1]! : fallback;
};
const OUT = arg("out", "docs/seo");
const GSC = arg("gsc");

/* Seri: id produk -> id seri (produk pertama dalam seri). */
const seriesOf = new Map<string, string>();
const seriesSize = new Map<string, number>();
for (const product of products) {
  const siblings = getSeriesSiblings(product);
  const root = [product.id, ...siblings.map((item) => item.id)].sort()[0]!;
  seriesOf.set(product.id, root);
  seriesSize.set(product.id, siblings.length + 1);
}

const pairs = findNearDuplicates(
  products.map((product) => ({ id: product.id, text: descriptionText(product), seriesKey: seriesOf.get(product.id)! })),
  0.5,
);
const maxSimilarity = new Map<string, { value: number; with: string; sameSeries: boolean }>();
for (const pair of pairs) {
  for (const [self, other] of [[pair.a, pair.b], [pair.b, pair.a]] as const) {
    const current = maxSimilarity.get(self);
    if (!current || pair.similarity > current.value) {
      maxSimilarity.set(self, { value: pair.similarity, with: other, sameSeries: pair.sameSeries });
    }
  }
}

/* Tayangan per path dari impor GSC (host www & apex digabung). */
const impressions = new Map<string, { impressions: number; clicks: number; position: number | null }>();
if (GSC && existsSync(GSC)) {
  const data = JSON.parse(readFileSync(GSC, "utf8")) as {
    performance?: { pages?: { page: string; clicks: number; impressions: number; position: number | null }[] };
  };
  for (const row of data.performance?.pages ?? []) {
    const path = new URL(row.page).pathname.replace(/\/$/, "") || "/";
    const current = impressions.get(path);
    impressions.set(path, {
      impressions: (current?.impressions ?? 0) + row.impressions,
      clicks: (current?.clicks ?? 0) + row.clicks,
      position: current?.position ?? row.position,
    });
  }
}

const byId = new Map(products.map((product) => [product.id, product]));
const audit = products.map((product) => {
  const similar = maxSimilarity.get(product.id);
  const score = scoreProduct(product, similar?.value ?? 0);
  const path = productPath(product);
  const gsc = impressions.get(path);
  const size = seriesSize.get(product.id)!;
  const singleDuplicate = (similar?.value ?? 0) >= 0.8 && !similar?.sameSeries;
  const priority = Math.round(
    100 - score.score + 10 * Math.log2(1 + (gsc?.impressions ?? 0)) + (singleDuplicate ? 15 : 0),
  );
  return { product, path, score, similar, gsc, size, singleDuplicate, priority };
});

function action(row: (typeof audit)[number]) {
  const actions: string[] = [];
  const missing = row.score.missing;
  if (missing.some((item) => item.startsWith("deskripsi <"))) {
    actions.push("Tulis deskripsi dari datasheet/brosur resmi: fungsi, prinsip kerja, aplikasi, keunggulan terukur");
  }
  if (missing.some((item) => item.includes("spesifikasi"))) {
    actions.push("Lengkapi tabel spesifikasi dari datasheet resmi (jangan menebak angka)");
  }
  if (row.singleDuplicate) {
    actions.push(`Bedakan dari ${byId.get(row.similar!.with)?.name ?? row.similar!.with}: deskripsi hampir sama padahal bukan satu seri`);
  } else if ((row.similar?.value ?? 0) >= 0.8 && row.size > 1) {
    actions.push("Seri: pembeda otomatis lewat tabel perbandingan seri; tambah 1 paragraf penggunaan khas varian bila ada datanya");
  }
  if (missing.includes("tanpa brosur/datasheet")) actions.push("Unggah brosur/datasheet resmi bila diizinkan brand");
  if (missing.includes("alt gambar generik")) actions.push("Perbaiki alt gambar: nama + model");
  return actions.join(" | ");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(
  `${OUT}/PRODUCT-CONTENT-AUDIT.csv`,
  toCsv([
    ["url", "product_id", "name", "brand", "subcategory", "product_type", "model", "score", "description_words", "spec_rows", "max_similarity", "most_similar_product", "same_series", "series_size", "impressions_90d", "clicks_90d", "missing"],
    ...audit.map((row) => [
      `${siteConfig.url}${row.path}`, row.product.id, row.product.name, row.product.brand, row.product.subcategory,
      row.product.productType, row.product.model, row.score.score, row.score.descriptionWords, row.score.specRows,
      (row.similar?.value ?? 0).toFixed(2), row.similar ? byId.get(row.similar.with)?.slug ?? "" : "",
      row.similar ? (row.similar.sameSeries ? "ya" : "tidak") : "", row.size, row.gsc?.impressions ?? 0,
      row.gsc?.clicks ?? 0, row.score.missing.join("; "),
    ]),
  ]),
);

const queue = audit
  .filter((row) => row.score.score < 70 || row.singleDuplicate || (row.gsc?.impressions ?? 0) > 0)
  .sort((a, b) => b.priority - a.priority);
writeFileSync(
  `${OUT}/CONTENT-ENRICHMENT-QUEUE.csv`,
  toCsv([
    ["rank", "priority", "url", "name", "brand", "score", "impressions_90d", "action", "data_source_required", "status"],
    ...queue.map((row, index) => [
      index + 1, row.priority, `${siteConfig.url}${row.path}`, row.product.name, row.product.brand, row.score.score,
      row.gsc?.impressions ?? 0, action(row), "Datasheet/brosur/website resmi brand atau dokumen distributor", "TODO",
    ]),
  ]),
);

const bucket = (min: number, max: number) => audit.filter((row) => row.score.score >= min && row.score.score < max).length;
const summary = {
  products: products.length,
  scoreDistribution: { "0-39": bucket(0, 40), "40-59": bucket(40, 60), "60-79": bucket(60, 80), "80-100": bucket(80, 101) },
  averageScore: Math.round(audit.reduce((sum, row) => sum + row.score.score, 0) / audit.length),
  medianDescriptionWords: [...audit].sort((a, b) => a.score.descriptionWords - b.score.descriptionWords)[Math.floor(audit.length / 2)]!.score.descriptionWords,
  descriptionUnder60Words: audit.filter((row) => row.score.descriptionWords < 60).length,
  specUnder4Rows: audit.filter((row) => row.score.specRows < 4).length,
  nearDuplicatePairs: { total: pairs.length, ge08: pairs.filter((pair) => pair.similarity >= 0.8).length, ge08SameSeries: pairs.filter((pair) => pair.similarity >= 0.8 && pair.sameSeries).length },
  productsWithNearDuplicate08: audit.filter((row) => (row.similar?.value ?? 0) >= 0.8).length,
  singleProductDuplicates: audit.filter((row) => row.singleDuplicate).length,
  productsInSeries: audit.filter((row) => row.size > 1).length,
  withoutBrochure: audit.filter((row) => row.score.missing.includes("tanpa brosur/datasheet")).length,
  queueLength: queue.length,
  byBrand: Object.fromEntries(
    [...new Set(products.map((product) => product.brand))].map((brand) => {
      const rows = audit.filter((row) => row.product.brand === brand);
      return [brand, { products: rows.length, avgScore: Math.round(rows.reduce((s, r) => s + r.score.score, 0) / rows.length), avgWords: Math.round(rows.reduce((s, r) => s + r.score.descriptionWords, 0) / rows.length) }];
    }),
  ),
};
console.log(JSON.stringify(summary, null, 2));
