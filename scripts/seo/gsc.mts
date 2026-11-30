/**
 * GOOGLE SEARCH CONSOLE INTELLIGENCE  -  npm run seo:gsc -- <perintah> [opsi]
 * =========================================================================
 *
 * READ-ONLY. Tidak pernah submit sitemap, request indexing, atau mengubah
 * properti. Panduan kredensial: docs/seo/GSC-API-SETUP.md.
 *
 * PERINTAH
 *   import       Ekspor XLSX dari UI GSC -> JSON ternormalisasi (tanpa API).
 *                  --performance F.xlsx --coverage F.xlsx --crawl F.xlsx
 *                  --out docs/seo/data/gsc-export-YYYY-MM-DD.json
 *   baseline     JSON impor/API -> docs/seo/SEO-PERFORMANCE-BASELINE.json
 *                  --from <json impor> [--api-28 F.json --api-90 F.json] --out F
 *   performance  Search Analytics API (28/90 hari, data final) -> .seo-cache/
 *                  --days 28|90 [--end YYYY-MM-DD]
 *   sitemaps     Daftar sitemap & status pemrosesan -> .seo-cache/sitemaps.json
 *   inspect      URL Inspection API dengan antrean prioritas, kuota harian,
 *                checkpoint & resume (aman dihentikan Ctrl+C lalu diulang).
 *                  --limit 200 --budget 1800 --max-age 30 --recheck 14
 *                  [--urls file.txt] [--from docs/seo/data/gsc-export-*.json]
 *   inventory    Gabungan semua bukti -> seo-inventory.csv/.json/.md
 *                  --crawl <seo-crawl.json | laporan indexing .csv>
 *                  --from <json impor> [--examples "Alasan=file.csv" ...]
 *                  [--performance .seo-cache/performance-90d-*.json] --out seo-inventory
 *
 * ENV: GSC_SITE_URL (default sc-domain:arthalabs.id), GSC_SERVICE_ACCOUNT_FILE
 * atau GSC_OAUTH_CLIENT_ID/SECRET/REFRESH_TOKEN, GSC_MIN_INTERVAL_MS (default 1000).
 * Status yang tidak punya bukti selalu UNKNOWN / INDEXABLE_BUT_STATUS_UNKNOWN.
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { activities } from "@/lib/data/activities";
import { BRAND_INDEX_PATH, collectionPageCount, collectionPagePath, collections } from "@/lib/data/collections";
import { getSeriesSiblings } from "@/lib/data/product-series";
import { products } from "@/lib/data/products";
import { productPath } from "@/lib/seo-product";
import { navItems, siteConfig } from "@/lib/site";

import { descriptionText, findNearDuplicates, scoreProduct } from "./lib/content.mts";
import { createGscClient, GscError, type InspectionResult } from "./lib/gsc-client.mts";
import {
  type CrawlFact,
  classifyCoverageReason,
  classifyCrawl,
  classifyInspection,
  type Evidence,
  importCoverage,
  importCrawlStats,
  importPerformance,
  inspectionQueue,
  opportunityScore,
  pageType,
  quotaDay,
  segmentQuery,
  STATUSES,
} from "./lib/gsc-core.mts";
import { readCsv, readXlsx, toCsv } from "./lib/xlsx.mts";

// Variabel GSC_* boleh ditulis di .env.local (tidak ikut ter-commit). Nilainya
// hanya dibaca proses ini dan tidak pernah dicetak.
for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) {
    try {
      process.loadEnvFile(file);
    } catch {
      /* format tidak terbaca: abaikan, pakai environment terminal */
    }
    break;
  }
}

const argv = process.argv.slice(2);
const command = argv[0] ?? "help";
const arg = (name: string, fallback = "") => {
  const index = argv.indexOf(`--${name}`);
  return index > -1 && argv[index + 1] && !argv[index + 1]!.startsWith("--") ? argv[index + 1]! : fallback;
};
const args = (name: string) => argv.flatMap((value, index) => (value === `--${name}` && argv[index + 1] ? [argv[index + 1]!] : []));

const SITE_URL = process.env.GSC_SITE_URL || "sc-domain:arthalabs.id";
const ORIGIN = siteConfig.url.replace(/\/$/, "");
const CACHE = ".seo-cache";
const CHECKPOINT = arg("checkpoint", `${CACHE}/gsc-inspection.json`);

const readJson = <T,>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T;
/** Tulis atomik: file sementara lalu rename, agar checkpoint tidak rusak saat dihentikan. */
function writeJson(path: string, data: unknown) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(`${path}.tmp`, JSON.stringify(data, null, 2));
  renameSync(`${path}.tmp`, path);
}
const isoDate = (date: Date) => date.toISOString().slice(0, 10);
const daysAgo = (days: number, from = new Date()) => new Date(from.getTime() - days * 86_400_000);
const pathOf = (url: string) => {
  try {
    return new URL(url).pathname.replace(/\/$/, "") || "/";
  } catch {
    return url;
  }
};

/* ================================================== INVENTARIS DARI DATA */

type SiteUrl = { url: string; path: string; type: string; expectNoindex: boolean; productId?: string };

function siteInventory(): SiteUrl[] {
  const list: SiteUrl[] = [];
  const add = (path: string, type: string, expectNoindex = false, productId?: string) =>
    list.push({ url: ORIGIN + (path === "/" ? "/" : path), path, type, expectNoindex, productId });
  navItems.forEach((item) => add(item.href, item.href === "/" ? "beranda" : "halaman"));
  add(BRAND_INDEX_PATH, "daftar-brand");
  collections.forEach((collection) => {
    for (let page = 1; page <= collectionPageCount(collection); page += 1) {
      add(collectionPagePath(collection, page), page === 1 ? collection.kind : `${collection.kind}-paginasi`, !collection.indexable);
    }
  });
  products.forEach((product) => add(productPath(product), "produk", false, product.id));
  activities.forEach((activity) => add(`/activity/${activity.slug}`, "artikel"));
  return list;
}

function contentScores() {
  const seriesOf = new Map<string, string>();
  products.forEach((product) => {
    seriesOf.set(product.id, [product.id, ...getSeriesSiblings(product).map((item) => item.id)].sort()[0]!);
  });
  const pairs = findNearDuplicates(
    products.map((product) => ({ id: product.id, text: descriptionText(product), seriesKey: seriesOf.get(product.id)! })),
  );
  const max = new Map<string, number>();
  pairs.forEach((pair) => {
    max.set(pair.a, Math.max(max.get(pair.a) ?? 0, pair.similarity));
    max.set(pair.b, Math.max(max.get(pair.b) ?? 0, pair.similarity));
  });
  return new Map(products.map((product) => [product.id, scoreProduct(product, max.get(product.id) ?? 0).score]));
}

/* ============================================================== PERINTAH */

type ImportFile = {
  importedAt: string;
  siteUrl: string;
  performance?: ReturnType<typeof importPerformance>;
  coverage?: ReturnType<typeof importCoverage>;
  crawl?: ReturnType<typeof importCrawlStats>;
};

function runImport() {
  const result: ImportFile = { importedAt: new Date().toISOString(), siteUrl: SITE_URL };
  const performance = arg("performance");
  const coverage = arg("coverage");
  const crawl = arg("crawl");
  if (!performance && !coverage && !crawl) throw new Error("Beri minimal satu: --performance, --coverage, --crawl (file .xlsx ekspor GSC).");
  if (performance) result.performance = importPerformance(performance);
  if (coverage) result.coverage = importCoverage(coverage);
  if (crawl) result.crawl = importCrawlStats(crawl);
  const out = arg("out", `docs/seo/data/gsc-export-${isoDate(new Date())}.json`);
  writeJson(out, result);
  console.log(`Ditulis: ${out}`);
  console.log(
    JSON.stringify(
      {
        performance: result.performance && {
          pages: result.performance.pages.length,
          queries: result.performance.queries.length,
          repairedPositionCells: result.performance.repairedPositionCells,
        },
        coverage: result.coverage?.latest,
        crawlRequests: result.crawl?.totalRequests,
      },
      null,
      2,
    ),
  );
}

function sumRows<T extends { clicks: number; impressions: number }>(rows: T[]) {
  const clicks = rows.reduce((sum, row) => sum + row.clicks, 0);
  const impressions = rows.reduce((sum, row) => sum + row.impressions, 0);
  return { clicks, impressions, ctr: impressions ? Math.round((clicks / impressions) * 10_000) / 10_000 : null };
}

function weightedPosition(rows: { impressions: number; position: number | null }[]) {
  const valid = rows.filter((row) => row.position !== null && row.impressions > 0);
  const weight = valid.reduce((sum, row) => sum + row.impressions, 0);
  return weight ? Math.round((valid.reduce((sum, row) => sum + row.position! * row.impressions, 0) / weight) * 100) / 100 : null;
}

function runBaseline() {
  const data = readJson<ImportFile>(arg("from"));
  const perf = data.performance;
  const window = (days: number) => {
    const rows = perf?.daily.filter((row) => row.impressions > 0 || row.clicks > 0) ?? [];
    const last = perf?.daily.at(-1)?.date;
    if (!last) return null;
    const start = isoDate(daysAgo(days - 1, new Date(`${last}T00:00:00Z`)));
    const inRange = (perf?.daily ?? []).filter((row) => row.date >= start && row.date <= last);
    return { start, end: last, days: inRange.length, ...sumRows(inRange), activeDays: rows.filter((row) => row.date >= start).length };
  };

  const segment = <T extends { clicks: number; impressions: number; position: number | null }>(rows: T[], key: (row: T) => string) => {
    const groups = new Map<string, T[]>();
    rows.forEach((row) => groups.set(key(row), [...(groups.get(key(row)) ?? []), row]));
    return Object.fromEntries(
      [...groups].map(([name, items]) => [name, { rows: items.length, ...sumRows(items), position: weightedPosition(items) }]),
    );
  };
  const queries = perf?.queries ?? [];
  const pages = perf?.pages ?? [];

  const baseline = {
    $schema: "Baseline performa organik Artha Labs. Angka dari ekspor GSC; jangan diedit manual - jalankan ulang `npm run seo:gsc -- baseline`.",
    generatedAt: new Date().toISOString(),
    property: data.siteUrl,
    source: {
      performance: perf?.file ?? null,
      coverage: data.coverage?.file ?? null,
      crawl: data.crawl?.file ?? null,
      filters: perf?.filters ?? null,
      caveats: [
        "Ekspor UI GSC memuat maks. 1.000 baris per tabel dan menyembunyikan kueri anonim; total tabel kueri < total grafik.",
        "Baris posisi yang berubah menjadi tanggal (format d.m) dipulihkan sebagai hari.bulan; presisi 2 desimal bisa hilang (5.10 -> 5.1).",
        "Rasio di tabel crawl (respons, jenis file, tujuan, Googlebot) adalah basis poin; estimasi jumlah = rasio x total permintaan host.",
        "Core Web Vitals: GSC melaporkan tidak ada data penggunaan (CrUX) 90 hari terakhir - LCP/INP/CLS lapangan belum bisa diukur.",
      ],
    },
    performance: perf && {
      range: { start: perf.daily[0]?.date, end: perf.daily.at(-1)?.date },
      total90d: { ...sumRows(perf.daily), position: weightedPosition(perf.daily) },
      last28d: window(28),
      previous28d: (() => {
        const last = perf.daily.at(-1)?.date;
        if (!last) return null;
        const end = isoDate(daysAgo(28, new Date(`${last}T00:00:00Z`)));
        const start = isoDate(daysAgo(55, new Date(`${last}T00:00:00Z`)));
        return { start, end, ...sumRows(perf.daily.filter((row) => row.date >= start && row.date <= end)) };
      })(),
      monthly: segment(
        perf.daily.map((row) => ({ ...row, position: row.position })),
        (row) => row.date.slice(0, 7),
      ),
      tableRows: { queries: queries.length, pages: pages.length },
      tableTotals: { queries: sumRows(queries), pages: sumRows(pages) },
      queriesBySegment: {
        arthalabsBranded: segment(queries, (row) => (segmentQuery(row.query).brandedArthalabs ? "branded" : "non-branded")),
        manufacturer: segment(queries, (row) => segmentQuery(row.query).manufacturer ?? "tanpa-brand-pabrikan"),
        intent: segment(queries, (row) => segmentQuery(row.query).intent),
        script: segment(queries, (row) => segmentQuery(row.query).script),
      },
      pagesBySegment: {
        type: segment(pages, (row) => pageType(row.page).type),
        host: segment(pages, (row) => pageType(row.page).host),
      },
      countries: perf.countries.slice(0, 10),
      devices: perf.devices,
      searchAppearance: perf.searchAppearance,
      topQueries: [...queries].sort((a, b) => b.impressions - a.impressions).slice(0, 25),
      topPages: [...pages].sort((a, b) => b.impressions - a.impressions).slice(0, 25),
      opportunities: [...pages]
        .map((row) => ({ page: row.page, impressions: row.impressions, clicks: row.clicks, ctr: row.ctr, position: row.position, score: opportunityScore(row) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 25),
    },
    indexing: data.coverage && {
      latest: data.coverage.latest,
      sitemapFilter: data.coverage.metadata,
      trend: data.coverage.daily.filter((row) => row.indexed !== null).filter((_, index, all) => index % 7 === 0 || index === all.length - 1),
      peakIndexed: data.coverage.daily.reduce((max, row) => Math.max(max, row.indexed ?? 0), 0),
      reasons: data.coverage.critical,
    },
    crawl: data.crawl && {
      totalRequests: data.crawl.totalRequests,
      activeDays: data.crawl.activeDays,
      avgResponseMs: data.crawl.avgResponseMs,
      hosts: data.crawl.hosts,
      responses: data.crawl.responses,
      fileTypes: data.crawl.fileTypes,
      purposes: data.crawl.purposes,
      googlebotTypes: data.crawl.googlebotTypes,
    },
    targets: {
      note: "Target proses, bukan janji hasil. Diukur ulang hari ke-28/60/90 setelah deploy.",
      coreWebVitals: { lcpMs: 2500, inpMs: 200, cls: 0.1, source: "web.dev/vitals - ambang 'baik' persentil ke-75" },
      indexing: "Rasio terindeks/diketahui naik dari baseline; antrean P0 seluruhnya INDEXED atau punya alasan tercatat.",
    },
  };
  const out = arg("out", "docs/seo/SEO-PERFORMANCE-BASELINE.json");
  writeJson(out, baseline);
  console.log(`Ditulis: ${out}`);
}

const client = () =>
  createGscClient({
    siteUrl: SITE_URL,
    minIntervalMs: Number(process.env.GSC_MIN_INTERVAL_MS ?? 1000),
    log: (message) => console.log(message),
    ...(process.env.GSC_API_BASE
      ? { apiBase: { inspection: process.env.GSC_API_BASE, webmasters: process.env.GSC_API_BASE, token: `${process.env.GSC_API_BASE}/token` } }
      : {}),
  });

async function runPerformance() {
  const days = Number(arg("days", "28"));
  // Data GSC final tertunda ~2-3 hari.
  const end = arg("end", isoDate(daysAgo(3)));
  const start = isoDate(daysAgo(days - 1, new Date(`${end}T00:00:00Z`)));
  const gsc = client();
  const result: Record<string, unknown> = { siteUrl: SITE_URL, startDate: start, endDate: end, fetchedAt: new Date().toISOString() };
  for (const dimensions of [["date"], ["page"], ["query"], ["page", "query"], ["country"], ["device"], ["searchAppearance"]]) {
    result[dimensions.join("_")] = await gsc.searchAnalytics({ startDate: start, endDate: end, dimensions });
    console.log(`  ${dimensions.join("+")}: ${(result[dimensions.join("_")] as unknown[]).length} baris`);
  }
  const out = `${CACHE}/performance-${days}d-${end}.json`;
  writeJson(out, result);
  console.log(`Ditulis: ${out} (${gsc.requestCount} permintaan API)`);
}

async function runSitemaps() {
  const result = await client().sitemaps();
  writeJson(`${CACHE}/sitemaps.json`, { fetchedAt: new Date().toISOString(), ...result });
  for (const sitemap of result.sitemap ?? []) {
    const content = sitemap.contents?.map((item) => `${item.type}: dikirim ${item.submitted ?? "?"}`).join(", ");
    console.log(`${sitemap.path}\n  diunduh ${sitemap.lastDownloaded ?? "-"} · pending ${sitemap.isPending ?? false} · error ${sitemap.errors ?? 0} · warning ${sitemap.warnings ?? 0} · ${content ?? ""}`);
  }
}

type Checkpoint = {
  siteUrl: string;
  quota: Record<string, number>;
  results: Record<string, { inspectedAt: string; status: string; result: InspectionResult["indexStatusResult"]; link?: string }>;
};

const loadCheckpoint = (): Checkpoint =>
  existsSync(CHECKPOINT) ? readJson<Checkpoint>(CHECKPOINT) : { siteUrl: SITE_URL, quota: {}, results: {} };

function impressionsByPath(file: string) {
  const map = new Map<string, number>();
  if (!file || !existsSync(file)) return map;
  const data = readJson<ImportFile>(file);
  data.performance?.pages.forEach((row) => map.set(pathOf(row.page), (map.get(pathOf(row.page)) ?? 0) + row.impressions));
  return map;
}

async function runInspect() {
  const limit = Number(arg("limit", "200"));
  const budget = Math.min(Number(arg("budget", "1800")), 2000);
  const checkpoint = loadCheckpoint();
  const today = quotaDay();
  const used = checkpoint.quota[today] ?? 0;
  if (used >= budget) {
    console.log(`Kuota hari ini (${today}, waktu Pasifik) sudah dipakai ${used}/${budget}. Lanjutkan besok.`);
    return;
  }

  const inventory = siteInventory().filter((item) => !item.expectNoindex);
  const byUrl = new Map(inventory.map((item) => [item.url, item]));
  const urlsFile = arg("urls");
  const targets = urlsFile
    ? readFileSync(urlsFile, "utf8").split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
    : inventory.map((item) => item.url);
  const impressions = impressionsByPath(arg("from"));
  const scores = contentScores();
  const queue = inspectionQueue(
    targets.map((url) => {
      const item = byUrl.get(url);
      const last = checkpoint.results[url];
      return {
        url,
        type: item?.type ?? "lainnya",
        impressions: impressions.get(pathOf(url)) ?? 0,
        contentScore: item?.productId ? scores.get(item.productId) : undefined,
        last: last ? { inspectedAt: last.inspectedAt, status: last.status as Evidence["status"] } : undefined,
      };
    }),
    new Date(),
    Number(arg("max-age", "30")),
    Number(arg("recheck", "14")),
  ).slice(0, Math.min(limit, budget - used));

  console.log(`Antrean: ${queue.length} URL (kuota terpakai hari ini ${used}/${budget}). Ctrl+C aman - hasil tersimpan per URL.`);
  const gsc = client();
  let done = 0;
  for (const item of queue) {
    try {
      const { inspectionResult } = await gsc.inspect(item.url);
      const evidence = classifyInspection(inspectionResult, item.url, false);
      checkpoint.results[item.url] = {
        inspectedAt: new Date().toISOString(),
        status: evidence.status,
        result: inspectionResult.indexStatusResult,
        link: inspectionResult.inspectionResultLink,
      };
      done += 1;
      console.log(`  [${done}/${queue.length}] ${evidence.status.padEnd(28)} ${item.url}`);
    } catch (error) {
      if (error instanceof GscError && (error.reason === "DAILY_QUOTA" || error.status === 429)) {
        console.log(`Kuota habis (${error.message}). Berhenti; jalankan lagi setelah reset kuota.`);
        checkpoint.quota[today] = budget;
        writeJson(CHECKPOINT, checkpoint);
        break;
      }
      if (error instanceof GscError && (error.status === 401 || error.status === 403 || error.reason === "NO_CREDENTIALS")) {
        writeJson(CHECKPOINT, checkpoint);
        throw error;
      }
      console.log(`  GAGAL ${item.url}: ${(error as Error).message}`);
    }
    checkpoint.quota[today] = (checkpoint.quota[today] ?? 0) + 1;
    writeJson(CHECKPOINT, checkpoint);
  }
  console.log(`Selesai: ${done} diperiksa. Checkpoint: ${CHECKPOINT}`);
}

function loadCrawl(file: string) {
  const facts = new Map<string, CrawlFact>();
  if (!file) return facts;
  // URL varian (garis miring akhir, /halaman/1) jatuh ke path yang sama setelah
  // dinormalisasi; jangan sampai baris redirect-nya menimpa fakta URL kanonis.
  const put = (url: string, fact: CrawlFact) => {
    const key = pathOf(url);
    if (/^redirect/i.test(String(fact.status))) fact = { ...fact, status: 301 };
    const current = facts.get(key);
    if (current && Number(current.status) === 200 && Number(fact.status) !== 200) return;
    facts.set(key, fact);
  };
  if (file.endsWith(".json")) {
    const data = readJson<{ rows: { url: string; status: number | string; canonical: string; robots: string; inSitemap: boolean; inlinks: number }[] }>(file);
    data.rows.forEach((row) => put(row.url.startsWith("http") ? row.url : ORIGIN + row.url, row));
    return facts;
  }
  // Laporan per URL docs/seo/laporan/indexing-*.csv
  const [header = [], ...rows] = readCsv(file);
  const col = (name: string) => header.findIndex((cell) => String(cell).replace(/^﻿/, "") === name);
  const [u, s, c, r, sm, il] = ["url", "http_status_live", "canonical_live", "robots_live", "di_sitemap_live", "tautan_internal_masuk_live"].map(col);
  rows.forEach((row) => {
    if (!row[u!]) return;
    put(String(row[u!]), {
      status: String(row[s!] ?? ""),
      canonical: String(row[c!] ?? ""),
      robots: String(row[r!] ?? ""),
      inSitemap: String(row[sm!]) === "ya",
      inlinks: Number(row[il!] ?? 0),
    });
  });
  return facts;
}

function loadExamples() {
  const map = new Map<string, Evidence>();
  for (const spec of args("examples")) {
    const [reason, file] = spec.includes("=") ? [spec.slice(0, spec.indexOf("=")), spec.slice(spec.indexOf("=") + 1)] : ["", spec];
    const rows = file!.endsWith(".xlsx") ? readXlsx(file!).sheets.find((item) => /tabel|table/i.test(item.name))?.rows ?? readXlsx(file!).sheets[0]!.rows : readCsv(file!);
    const status = classifyCoverageReason(reason!);
    rows.forEach((row) => {
      const url = String(row[0] ?? "");
      if (!url.startsWith("http")) return;
      map.set(pathOf(url), { status, source: "gsc-examples", confidence: "high", detail: `${reason}${row[1] ? ` · crawl terakhir ${row[1]}` : ""}` });
    });
  }
  return map;
}

/** Halaman inti: beranda, halaman utama, landing kategori/subkategori/jenis/brand halaman 1, artikel. */
const CORE_TYPES = ["beranda", "halaman", "daftar-brand", "category", "brand", "subcategory", "type", "artikel"];

function runInventory() {
  const crawl = loadCrawl(arg("crawl"));
  const examples = loadExamples();
  const checkpoint = loadCheckpoint();
  const imported = arg("from") && existsSync(arg("from")) ? readJson<ImportFile>(arg("from")) : null;
  const performance = new Map<string, { clicks: number; impressions: number; ctr: number | null; position: number | null; hosts: Set<string> }>();
  imported?.performance?.pages.forEach((row) => {
    const key = pathOf(row.page);
    const current = performance.get(key) ?? { clicks: 0, impressions: 0, ctr: null, position: null, hosts: new Set<string>() };
    current.clicks += row.clicks;
    current.position = current.impressions + row.impressions > 0 && row.position !== null
      ? ((current.position ?? 0) * current.impressions + row.position * row.impressions) / (current.impressions + row.impressions)
      : current.position;
    current.impressions += row.impressions;
    current.ctr = current.impressions ? current.clicks / current.impressions : null;
    current.hosts.add(new URL(row.page).host);
    performance.set(key, current);
  });
  const perfRange = imported?.performance ? `${imported.performance.daily[0]?.date}..${imported.performance.daily.at(-1)?.date}` : "";
  const scores = contentScores();
  const inspections = new Map(Object.entries(checkpoint.results).map(([url, value]) => [pathOf(url), value]));

  const rows = siteInventory().map((item) => {
    const fact = crawl.get(item.path);
    const perf = performance.get(item.path);
    const inspection = inspections.get(item.path);
    const contentScore = item.productId ? scores.get(item.productId) : undefined;

    // Urutan bukti: crawl live yang menentukan (redirect/error/noindex/canonical)
    // > URL Inspection > contoh URL ekspor GSC > tayangan Performance > crawl 200.
    let evidence: Evidence =
      (fact && classifyCrawl(fact, item.url, item.expectNoindex)) ??
      (inspection
        ? classifyInspection({ indexStatusResult: inspection.result }, item.url, item.expectNoindex)
        : examples.get(item.path) ??
          (perf && perf.impressions > 0
            ? { status: "INDEXED", source: "performance", confidence: "medium", detail: `${perf.impressions} tayangan ${perfRange} (pernah terindeks; status kini perlu inspeksi)` }
            : fact
              ? { status: "INDEXABLE_BUT_STATUS_UNKNOWN", source: "crawl", confidence: "low", detail: `HTTP ${fact.status}, canonical sendiri, belum ada data GSC per URL` }
              : { status: "UNKNOWN", source: "none", confidence: "low", detail: "Tidak ada data crawl maupun GSC" }));
    if (item.expectNoindex && evidence.status === "INDEXABLE_BUT_STATUS_UNKNOWN") {
      evidence = { ...evidence, status: "INTENTIONALLY_NOINDEX", detail: "Koleksi tipis (noindex disengaja)" };
    }

    const opportunity = perf ? opportunityScore(perf, contentScore) : 0;
    const priority =
      ["HTTP_ERROR", "BLOCKED", "CANONICAL_MISMATCH"].includes(evidence.status) || (evidence.status === "NOT_INDEXED" && !item.expectNoindex)
        ? "P0"
        : ["CRAWLED_NOT_INDEXED", "DISCOVERED_NOT_INDEXED"].includes(evidence.status) && (CORE_TYPES.includes(item.type) || opportunity > 0)
          ? "P0"
          : ["CRAWLED_NOT_INDEXED", "DISCOVERED_NOT_INDEXED", "DUPLICATE"].includes(evidence.status) || opportunity >= 10
            ? "P1"
            : evidence.status === "INDEXED" || evidence.status === "INTENTIONALLY_NOINDEX" || evidence.status === "REDIRECT"
              ? "MONITOR"
              : // Status belum diketahui: urutan inspeksi mengikuti nilai halaman.
                evidence.status === "INDEXABLE_BUT_STATUS_UNKNOWN" && CORE_TYPES.includes(item.type)
                ? "P0"
                : evidence.status === "INDEXABLE_BUT_STATUS_UNKNOWN" && item.type === "produk"
                  ? "P1"
                  : "P2";
    const action = {
      INDEXED: opportunity >= 10 ? "Optimasi title/description & konten (peluang CTR/posisi)" : "Pantau",
      NOT_INDEXED: "Periksa URL Inspection & perbaiki penyebab",
      INDEXABLE_BUT_STATUS_UNKNOWN: "Masukkan ke antrean inspeksi (npm run seo:gsc -- inspect)",
      DISCOVERED_NOT_INDEXED: "Perkuat tautan internal dari halaman terindeks; jangan Request Indexing massal",
      CRAWLED_NOT_INDEXED: "Tingkatkan nilai unik halaman (konten, spesifikasi pembeda); tunggu crawl ulang",
      DUPLICATE: "Periksa canonical pilihan Google; bedakan konten atau terima",
      CANONICAL_MISMATCH: "Samakan canonical, tautan internal, sitemap ke URL kanonis",
      INTENTIONALLY_NOINDEX: "Tidak perlu tindakan (dievaluasi bila produk bertambah)",
      BLOCKED: "Periksa robots.txt / header",
      REDIRECT: "Pastikan tidak ada di sitemap & tautan internal",
      HTTP_ERROR: "Perbaiki status HTTP",
      UNKNOWN: "Jalankan crawl & inspeksi",
    }[evidence.status];

    return {
      url: item.url,
      type: item.type,
      expected: item.expectNoindex ? "noindex" : "index",
      in_sitemap: fact ? (fact.inSitemap ? "ya" : "tidak") : "",
      http_status: fact?.status ?? "",
      inlinks: fact?.inlinks ?? "",
      impressions: perf?.impressions ?? 0,
      clicks: perf?.clicks ?? 0,
      avg_position: perf?.position ? Math.round(perf.position * 10) / 10 : "",
      gsc_hosts: perf ? [...perf.hosts].join(" ") : "",
      content_score: contentScore ?? "",
      status: evidence.status,
      evidence_source: evidence.source,
      confidence: evidence.confidence,
      evidence_detail: evidence.detail,
      opportunity,
      priority,
      action,
    };
  });

  const out = arg("out", "seo-inventory");
  mkdirSync(dirname(`${out}.csv`), { recursive: true });
  writeFileSync(`${out}.csv`, toCsv([Object.keys(rows[0]!), ...rows.map((row) => Object.values(row))]));
  const count = (key: keyof (typeof rows)[number]) =>
    rows.reduce<Record<string, number>>((acc, row) => ({ ...acc, [String(row[key])]: (acc[String(row[key])] ?? 0) + 1 }), {});
  const byStatus = Object.fromEntries(STATUSES.map((status) => [status, rows.filter((row) => row.status === status).length]));
  const summary = {
    generatedAt: new Date().toISOString(),
    urls: rows.length,
    inputs: { crawl: arg("crawl") || null, gscImport: arg("from") || null, inspections: inspections.size, exampleUrls: examples.size },
    byStatus,
    byPriority: count("priority"),
    byEvidence: count("evidence_source"),
    byTypeAndStatus: rows.reduce<Record<string, Record<string, number>>>((acc, row) => {
      acc[row.type] ??= {};
      acc[row.type]![row.status] = (acc[row.type]![row.status] ?? 0) + 1;
      return acc;
    }, {}),
    gscOnlyUrls: [...performance.keys()].filter((path) => !rows.some((row) => pathOf(row.url) === path)),
  };
  writeFileSync(`${out}.json`, JSON.stringify({ summary, rows }, null, 2));
  const md = [
    `# Inventaris URL & status indeks - ${summary.generatedAt.slice(0, 10)}`,
    "",
    `Total URL dari data situs: **${rows.length}**. Bukti: crawl ${summary.inputs.crawl ?? "-"}, impor GSC ${summary.inputs.gscImport ?? "-"}, inspeksi API ${inspections.size} URL, contoh URL ekspor ${examples.size}.`,
    "",
    "| Status | URL |",
    "|---|---:|",
    ...Object.entries(byStatus).map(([status, value]) => `| ${status} | ${value} |`),
    "",
    "| Prioritas | URL |",
    "|---|---:|",
    ...Object.entries(summary.byPriority).map(([priority, value]) => `| ${priority} | ${value} |`),
    "",
    "INDEXED bersumber `performance` = halaman pernah tampil di hasil Google pada rentang ekspor (keyakinan sedang).",
    "INDEXABLE_BUT_STATUS_UNKNOWN = HTTP 200, canonical sendiri, tetapi belum ada data GSC per URL - bukan berarti tidak terindeks.",
    summary.gscOnlyUrls.length ? `\nURL yang ada di data GSC tetapi tidak ada di situs sekarang (${summary.gscOnlyUrls.length}): ${summary.gscOnlyUrls.slice(0, 20).join(", ")}` : "",
  ].join("\n");
  writeFileSync(`${out}.md`, `${md}\n`);
  console.log(JSON.stringify({ byStatus, byPriority: summary.byPriority, byEvidence: summary.byEvidence }, null, 2));
  console.log(`Ditulis: ${out}.csv, ${out}.json, ${out}.md`);
}

/* =================================================================== RUN */

const commands: Record<string, () => unknown> = {
  import: runImport,
  baseline: runBaseline,
  performance: runPerformance,
  sitemaps: runSitemaps,
  inspect: runInspect,
  inventory: runInventory,
};

if (!commands[command]) {
  console.log(readFileSync(new URL(import.meta.url), "utf8").split("*/")[0]);
  process.exit(command === "help" ? 0 : 1);
}
try {
  await commands[command]!();
} catch (error) {
  console.error(`\nGAGAL: ${(error as Error).message}`);
  process.exit(1);
}
