/**
 * CRAWLER INDEXING READINESS ARTHA LABS  -  npm run seo:crawl -- [--base URL]
 * ===========================================================================
 *
 * Memeriksa respons HTTP & HTML NYATA dari situs yang sedang berjalan:
 *
 *   npm run seo:crawl                                   # https://arthalabs.id
 *   npm run seo:crawl -- --base http://localhost:3000   # setelah build && start
 *   npm run seo:crawl -- --concurrency 4 --delay 150 --out seo-crawl
 *
 * Sumber URL (bukan angka yang ditulis manual):
 *   1. Inventaris dari data (produk, koleksi + paginasi, artikel, halaman utama)
 *      lewat modul yang sama dengan yang dipakai website.
 *   2. Isi /sitemap.xml situs yang diperiksa.
 *   3. Tautan internal yang ditemukan saat merayapi (BFS dari beranda).
 *   4. Daftar URL lama / non-kanonis yang HARUS dialihkan.
 *
 * Per URL dicatat: status HTTP, redirect, canonical, meta robots, X-Robots-Tag,
 * title, description, H1, JSON-LD, jumlah tautan masuk, masuk sitemap atau tidak,
 * kelayakan indeks, dan temuan. Hasil: <out>.csv (per URL) dan <out>.json.
 *
 * Severity: CRITICAL, ERROR, WARNING, PASS, NOT TESTED. Exit code 1 bila ada
 * CRITICAL/ERROR. Hanya GET; konkurensi & jeda bisa diatur agar tidak
 * membebani server.
 */
import { writeFileSync } from "node:fs";

import { activities } from "@/lib/data/activities";
import { BRAND_INDEX_PATH, collectionPageCount, collectionPagePath, collections } from "@/lib/data/collections";
import { products } from "@/lib/data/products";
import { productPath } from "@/lib/seo-product";
import { navItems, siteConfig } from "@/lib/site";

type Severity = "CRITICAL" | "ERROR" | "WARNING" | "PASS" | "NOT TESTED";
type Expect = "index" | "noindex" | "redirect" | "404" | "unknown";

const arg = (name: string, fallback: string) => {
  const index = process.argv.indexOf(`--${name}`);
  return index > -1 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
};
const BASE = arg("base", siteConfig.url).replace(/\/$/, "");
const CANONICAL_BASE = siteConfig.url.replace(/\/$/, "");
const CONCURRENCY = Number(arg("concurrency", "4"));
const DELAY = Number(arg("delay", "150"));
const OUT = arg("out", "seo-crawl");

/* ---------------------------------------------------------- INVENTARIS */

const expected = new Map<string, { type: string; expect: Expect }>();
const put = (path: string, type: string, expect: Expect) => expected.set(path, { type, expect });

navItems.forEach((item) => put(item.href, item.href === "/" ? "beranda" : "halaman", "index"));
put(BRAND_INDEX_PATH, "daftar-brand", "index");
collections.forEach((collection) => {
  for (let page = 1; page <= collectionPageCount(collection); page += 1) {
    put(collectionPagePath(collection, page), page === 1 ? collection.kind : `${collection.kind}-paginasi`, collection.indexable ? "index" : "noindex");
  }
});
products.forEach((product) => put(productPath(product), "produk", "index"));
activities.forEach((activity) => put(`/activity/${activity.slug}`, "artikel", "index"));

/** URL yang harus dialihkan permanen beserta tujuannya. */
const redirectChecks: Array<[string, string]> = [
  ["/artha-labs/kategori", "/artha-labs"],
  ["/artha-exp", "/artha-labs"],
  ...collections
    .filter((c) => c.kind === "category" || c.kind === "subcategory")
    .map((c): [string, string] => [`/artha-labs/kategori${c.path}`, c.path]),
  ...collections.filter((c) => collectionPageCount(c) > 1).slice(0, 5).map((c): [string, string] => [`${c.path}/halaman/1`, c.path]),
  ["/artha-labs/", "/artha-labs"],
  [`${productPath(products[0]!)}/`, productPath(products[0]!)],
];
redirectChecks.forEach(([from]) => put(from, "redirect-lama", "redirect"));
put("/halaman-yang-tidak-ada-seo-check", "uji-404", "404");
put(`${productPath(products[0]!)}-tidak-ada`, "uji-404", "404");

/* --------------------------------------------------------------- FETCH */

type Row = {
  url: string; type: string; expect: Expect; status: number | string; location: string;
  inSitemap: boolean; canonical: string; robots: string; xRobots: string; title: string;
  description: string; h1: number; jsonLd: string; inlinks: number; indexable: boolean;
  severity: Severity; issues: string[];
};
const rows = new Map<string, Row>();
const inlinks = new Map<string, number>();
const queue: string[] = [];
const seen = new Set<string>();
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const enqueue = (path: string) => { if (!seen.has(path)) { seen.add(path); queue.push(path); } };
const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`, "i"))?.[1] ?? "";
const decode = (value: string) => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function fetchPage(path: string) {
  const meta = expected.get(path) ?? { type: "ditemukan-dari-tautan", expect: "unknown" as Expect };
  const row: Row = { url: path, type: meta.type, expect: meta.expect, status: "", location: "", inSitemap: false, canonical: "", robots: "", xRobots: "", title: "", description: "", h1: 0, jsonLd: "", inlinks: 0, indexable: false, severity: "PASS", issues: [] };
  try {
    const response = await fetch(BASE + path, { redirect: "manual", headers: { "user-agent": "ArthaLabs-SEO-Crawler/1.0" } });
    row.status = response.status;
    row.location = response.headers.get("location") ?? "";
    row.xRobots = response.headers.get("x-robots-tag") ?? "";
    const type = response.headers.get("content-type") ?? "";
    if (response.status === 200 && type.includes("text/html")) {
      const html = await response.text();
      // Seluruh dokumen, bukan hanya <head>: Next.js 15 dapat mengalirkan
      // metadata ke <body> untuk halaman dinamis.
      const head = html;
      const canonicals = [...head.matchAll(/<link[^>]+rel="canonical"[^>]*>/gi)].map((m) => attr(m[0], "href"));
      row.canonical = canonicals.join(" ");
      if (canonicals.length > 1) row.issues.push("canonical lebih dari satu");
      row.robots = [...head.matchAll(/<meta[^>]+name="(?:robots|googlebot)"[^>]*>/gi)].map((m) => attr(m[0], "content")).join(" | ");
      row.title = decode(head.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "");
      row.description = decode(attr(head.match(/<meta[^>]+name="description"[^>]*>/i)?.[0] ?? "", "content"));
      row.h1 = (html.match(/<h1[\s>]/gi) ?? []).length;
      const types: string[] = [];
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try { types.push(String(JSON.parse(m[1]!)["@type"])); } catch { row.issues.push("JSON-LD tidak valid"); }
      }
      row.jsonLd = types.join(",");
      const links = new Set<string>();
      for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
        let url: URL;
        try { url = new URL(decode(m[1]!), BASE + path); } catch { continue; }
        if (url.origin !== new URL(BASE).origin || url.search || /\.[a-z0-9]{2,5}$/i.test(url.pathname)) continue;
        links.add(url.pathname);
      }
      links.forEach((link) => {
        if (link === path) return;
        inlinks.set(link, (inlinks.get(link) ?? 0) + 1);
        enqueue(link);
      });
    }
  } catch (error) {
    row.status = "ERR";
    row.issues.push(`gagal diambil: ${(error as Error).message}`);
  }
  rows.set(path, row);
}

async function worker() {
  while (queue.length) {
    await fetchPage(queue.shift()!);
    await sleep(DELAY);
  }
}

/* ---------------------------------------------------------------- RUN */

const started = Date.now();
const robotsTxt = await (await fetch(`${BASE}/robots.txt`)).text().catch(() => "");
const sitemapResponse = await fetch(`${BASE}/sitemap.xml`);
const sitemapXml = await sitemapResponse.text();
const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);
const sitemapPaths = new Set(sitemapLocs.map((loc) => new URL(loc).pathname || "/"));
const disallow = [...robotsTxt.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1]!);

enqueue("/");
expected.forEach((_, path) => enqueue(path));
sitemapPaths.forEach(enqueue);
while (queue.length) await Promise.all(Array.from({ length: CONCURRENCY }, worker));

/* ---------------------------------------------------- HOST NON-KANONIS */

/**
 * Hanya bila memeriksa domain production: www dan http harus dialihkan
 * permanen ke https://<domain> (diatur di Vercel/DNS, bukan di kode).
 */
const hostChecks: Array<{ url: string; status: number | string; location: string; ok: boolean }> = [];
if (BASE === CANONICAL_BASE) {
  const host = new URL(CANONICAL_BASE).host;
  for (const url of [`https://www.${host}/`, `http://${host}/`, `http://www.${host}/`]) {
    try {
      const response = await fetch(url, { redirect: "manual" });
      const location = response.headers.get("location") ?? "";
      const ok = [301, 308].includes(response.status) && location.startsWith(`https://${host}`);
      hostChecks.push({ url, status: response.status, location, ok });
    } catch (error) {
      hostChecks.push({ url, status: `ERR ${(error as Error).message}`, location: "", ok: false });
    }
  }
}

/* ------------------------------------------------------------ PENILAIAN */

const titleCount = new Map<string, number>();
const descCount = new Map<string, number>();
rows.forEach((row) => {
  if (row.status === 200 && !row.robots.includes("noindex")) {
    titleCount.set(row.title, (titleCount.get(row.title) ?? 0) + 1);
    descCount.set(row.description, (descCount.get(row.description) ?? 0) + 1);
  }
});

const rank: Record<Severity, number> = { "NOT TESTED": 0, PASS: 1, WARNING: 2, ERROR: 3, CRITICAL: 4 };
const raise = (row: Row, severity: Severity, issue: string) => {
  row.issues.push(issue);
  if (rank[severity] > rank[row.severity]) row.severity = severity;
};

rows.forEach((row) => {
  row.inSitemap = sitemapPaths.has(row.url);
  row.inlinks = inlinks.get(row.url) ?? 0;
  const noindex = /noindex/i.test(row.robots) || /noindex/i.test(row.xRobots);
  const blocked = disallow.some((rule) => row.url.startsWith(rule));
  const selfCanonical = row.canonical === CANONICAL_BASE + (row.url === "/" ? "" : row.url);
  row.indexable = row.status === 200 && !noindex && !blocked && selfCanonical;
  if (row.issues.length) row.severity = "ERROR";

  if (row.expect === "redirect") {
    const target = redirectChecks.find(([from]) => from === row.url)?.[1];
    const location = row.location ? new URL(row.location, BASE).pathname : "";
    if (![301, 308].includes(Number(row.status))) raise(row, "ERROR", `diharapkan redirect permanen, dapat ${row.status}`);
    else if (target && location !== target) raise(row, "ERROR", `redirect ke ${location}, diharapkan ${target}`);
    if (location && rows.get(location) && rows.get(location)!.status !== 200) raise(row, "CRITICAL", `tujuan redirect berstatus ${rows.get(location)!.status} (rantai/rusak)`);
    if (row.inSitemap) raise(row, "CRITICAL", "URL redirect ada di sitemap");
    return;
  }
  if (row.expect === "404") {
    if (row.status !== 404) raise(row, "ERROR", `URL tidak ada harus 404 (soft 404?), dapat ${row.status}`);
    return;
  }

  if (row.status === "ERR" || Number(row.status) >= 500) raise(row, "CRITICAL", `server error ${row.status}`);
  else if (row.status === 404) raise(row, row.expect === "index" ? "CRITICAL" : "ERROR", "404" + (row.inlinks ? ` (ditautkan ${row.inlinks}x - tautan rusak)` : ""));
  else if ([301, 302, 307, 308].includes(Number(row.status))) {
    if (row.inlinks) raise(row, "WARNING", `ditautkan ${row.inlinks}x tetapi mengalihkan ke ${row.location} (tautkan URL tujuan)`);
    if (row.inSitemap) raise(row, "CRITICAL", "URL redirect ada di sitemap");
  }
  if (row.status !== 200) return;

  if (row.expect === "index") {
    if (noindex) raise(row, "CRITICAL", "noindex tidak disengaja");
    if (blocked) raise(row, "CRITICAL", "diblokir robots.txt");
    if (!row.canonical) raise(row, "ERROR", "canonical tidak ada");
    else if (!selfCanonical) raise(row, "ERROR", `canonical ke ${row.canonical}`);
    if (!row.inSitemap) raise(row, "ERROR", "layak indeks tetapi tidak ada di sitemap");
    if (row.inlinks === 0 && row.url !== "/") raise(row, "ERROR", "orphan (tidak ada tautan internal masuk)");
  }
  if (row.expect === "noindex" && !noindex) raise(row, "WARNING", "koleksi tipis tanpa noindex");
  if (row.expect === "unknown") raise(row, "WARNING", "URL ditemukan lewat tautan tetapi tidak ada di inventaris data");
  if (row.inSitemap && !row.indexable) raise(row, "CRITICAL", "ada di sitemap tetapi tidak indexable");
  if (!row.title) raise(row, "ERROR", "title kosong");
  if (!row.description) raise(row, "ERROR", "meta description kosong");
  if (row.h1 !== 1) raise(row, "WARNING", `H1 = ${row.h1}`);
  if (row.indexable && (titleCount.get(row.title) ?? 0) > 1) raise(row, "ERROR", "title kembar");
  if (row.indexable && (descCount.get(row.description) ?? 0) > 1) raise(row, "ERROR", "meta description kembar");
  if (row.type === "produk" && !row.jsonLd.includes("Product")) raise(row, "ERROR", "JSON-LD Product tidak ada");
});

// URL sitemap yang tidak pernah berhasil diperiksa / tidak ada di inventaris.
sitemapLocs.forEach((loc) => {
  if (!loc.startsWith(CANONICAL_BASE)) {
    const row = rows.get(new URL(loc).pathname);
    if (row) raise(row, "CRITICAL", `URL sitemap di luar domain canonical: ${loc}`);
  }
});

/* -------------------------------------------------------------- LAPORAN */

const list = [...rows.values()].sort((a, b) => rank[b.severity] - rank[a.severity] || a.url.localeCompare(b.url));
const count = (filter: (row: Row) => boolean) => list.filter(filter).length;
const summary = {
  base: BASE,
  durationSeconds: Math.round((Date.now() - started) / 1000),
  sitemap: { status: sitemapResponse.status, urls: sitemapLocs.length, duplicates: sitemapLocs.length - new Set(sitemapLocs).size },
  robots: { disallow, sitemapDirective: /Sitemap:\s*\S+/i.test(robotsTxt) },
  hostChecks: hostChecks.length ? hostChecks : "NOT TESTED (hanya untuk domain production)",
  totalUrls: list.length,
  indexable: count((r) => r.indexable),
  status200: count((r) => r.status === 200),
  redirects: count((r) => [301, 302, 307, 308].includes(Number(r.status))),
  status404: count((r) => r.status === 404),
  status5xx: count((r) => r.status === "ERR" || Number(r.status) >= 500),
  bySeverity: Object.fromEntries((["CRITICAL", "ERROR", "WARNING", "PASS", "NOT TESTED"] as Severity[]).map((s) => [s, count((r) => r.severity === s)])),
  byType: Object.fromEntries([...new Set(list.map((r) => r.type))].map((t) => [t, count((r) => r.type === t)])),
};

const csvCell = (value: unknown) => `"${String(value).replace(/"/g, '""')}"`;
const header = ["url", "type", "status", "location", "in_sitemap", "canonical", "robots", "x_robots_tag", "indexable", "inlinks", "h1", "json_ld", "title", "description", "severity", "issues"];
const csv = [header.join(","), ...list.map((r) => [BASE + r.url, r.type, r.status, r.location, r.inSitemap, r.canonical, r.robots, r.xRobots, r.indexable, r.inlinks, r.h1, r.jsonLd, r.title, r.description, r.severity, r.issues.join("; ")].map(csvCell).join(","))].join("\n");
writeFileSync(`${OUT}.csv`, csv);
writeFileSync(`${OUT}.json`, JSON.stringify({ summary, rows: list }, null, 2));

console.log(JSON.stringify(summary, null, 2));
list.filter((r) => rank[r.severity] >= rank.WARNING).slice(0, 40).forEach((r) => console.log(`[${r.severity}] ${r.url} (${r.status}) - ${r.issues.join("; ")}`));
console.log(`\nLaporan per URL: ${OUT}.csv, ${OUT}.json`);
const hostFail = hostChecks.some((check) => !check.ok);
if (hostFail) console.log("[ERROR] host non-kanonis (www/http) tidak dialihkan permanen ke domain canonical - periksa pengaturan Domains di Vercel");
process.exitCode = summary.bySeverity.CRITICAL + summary.bySeverity.ERROR > 0 || hostFail ? 1 : 0;
