/**
 * Logika murni (tanpa jaringan) untuk scripts/seo/gsc.mts: impor ekspor GSC,
 * klasifikasi status indeks, antrean prioritas inspeksi, segmentasi kueri,
 * dan skor peluang. Dipisah agar bisa diuji (scripts/seo/gsc.test.mts).
 */
import type { InspectionResult } from "./gsc-client.mts";
import { type Cell, parseMetric, readXlsx } from "./xlsx.mts";

/* =================================================================== IMPOR */

const num = (value: Cell) => (typeof value === "number" ? value : parseMetric(value) ?? 0);

function sheet(rows: Cell[][] | undefined) {
  const [header = [], ...body] = rows ?? [];
  return { header: header.map((cell) => String(cell ?? "")), body: body.filter((row) => row.some((cell) => cell !== null && cell !== "")) };
}

function metricRows(rows: Cell[][] | undefined, key: string) {
  return sheet(rows).body.map((row) => ({
    [key]: String(row[0] ?? ""),
    clicks: num(row[1] ?? 0),
    impressions: num(row[2] ?? 0),
    ctr: parseMetric(row[3] ?? null, true),
    position: parseMetric(row[4] ?? null),
  }));
}

const findSheet = (book: ReturnType<typeof readXlsx>, ...names: string[]) =>
  book.sheets.find((item) => names.some((name) => item.name.toLowerCase().startsWith(name.toLowerCase())))?.rows;

export type PerformanceRow = { clicks: number; impressions: number; ctr: number | null; position: number | null };

/** Ekspor "Performa di Penelusuran" (UI Bahasa Indonesia atau Inggris). */
export function importPerformance(path: string) {
  const book = readXlsx(path);
  const daily = sheet(findSheet(book, "Bagan", "Chart", "Dates")).body.map((row) => ({
    date: String(row[0]),
    clicks: num(row[1] ?? 0),
    impressions: num(row[2] ?? 0),
    ctr: parseMetric(row[3] ?? null, true),
    position: parseMetric(row[4] ?? null),
  }));
  const filters = Object.fromEntries(sheet(findSheet(book, "Filter")).body.map((row) => [String(row[0]), String(row[1])]));
  return {
    file: path.split(/[\\/]/).pop(),
    filters,
    /** Sel posisi yang sempat berubah menjadi tanggal "d.m" lalu dipulihkan. */
    repairedPositionCells: book.mangledCells,
    daily,
    queries: metricRows(findSheet(book, "Kueri", "Queries"), "query") as (PerformanceRow & { query: string })[],
    pages: metricRows(findSheet(book, "Halaman", "Pages"), "page") as (PerformanceRow & { page: string })[],
    countries: metricRows(findSheet(book, "Negara", "Countries"), "country"),
    devices: metricRows(findSheet(book, "Perangkat", "Devices"), "device"),
    searchAppearance: metricRows(findSheet(book, "Tampilan", "Search appearance"), "appearance"),
  };
}

/** Ekspor "Pengindeksan halaman" (Coverage). Hanya angka agregat - bukan daftar URL. */
export function importCoverage(path: string) {
  const book = readXlsx(path);
  const daily = sheet(findSheet(book, "Bagan", "Chart")).body.map((row) => ({
    date: String(row[0]),
    notIndexed: typeof row[1] === "number" ? row[1] : null,
    indexed: typeof row[2] === "number" ? row[2] : null,
    impressions: typeof row[3] === "number" ? row[3] : null,
  }));
  const reasons = (rows: Cell[][] | undefined) =>
    sheet(rows).body.map((row) => ({
      reason: String(row[0] ?? ""),
      source: String(row[1] ?? ""),
      validation: String(row[2] ?? ""),
      pages: num(row[3] ?? 0),
    }));
  const metadata = Object.fromEntries(sheet(findSheet(book, "Metadata")).body.map((row) => [String(row[0]), String(row[1])]));
  const latest = [...daily].reverse().find((row) => row.indexed !== null);
  return {
    file: path.split(/[\\/]/).pop(),
    metadata,
    latest,
    daily,
    critical: reasons(findSheet(book, "Masalah penting", "Critical")),
    nonCritical: reasons(findSheet(book, "Masalah non-kritis", "Non-critical")),
  };
}

/**
 * Ekspor "Statistik crawl". Tabel host berisi JUMLAH permintaan; tabel
 * respons/jenis file/tujuan/Googlebot berisi RASIO dalam basis poin
 * (9913 = 99,13%) - jumlah tiap tabel ~10.000. Keduanya disimpan apa adanya
 * plus persen dan estimasi jumlah (rasio x total).
 */
export function importCrawlStats(path: string) {
  const book = readXlsx(path);
  const daily = sheet(findSheet(book, "Diagram", "Chart", "Summary")).body.map((row) => ({
    date: String(row[0]),
    requests: num(row[1] ?? 0),
    downloadBytes: num(row[2] ?? 0),
    avgResponseMs: num(row[3] ?? 0),
  }));
  const hosts = sheet(findSheet(book, "Tabel host", "Host")).body.map((row) => ({
    host: String(row[0]),
    requests: num(row[1] ?? 0),
    status: String(row[2] ?? ""),
  }));
  const total = hosts.reduce((sum, row) => sum + row.requests, 0) || daily.reduce((sum, row) => sum + row.requests, 0);
  const ratioTable = (rows: Cell[][] | undefined) => {
    const body = sheet(rows).body.map((row) => ({ label: String(row[0]), raw: num(row[1] ?? 0) }));
    const sum = body.reduce((acc, row) => acc + row.raw, 0);
    // Jumlah ~10.000 = basis poin; ~100 = persen; selain itu dianggap jumlah absolut.
    const scale = sum > 9_000 && sum < 11_000 ? 100 : sum > 90 && sum < 110 ? 1 : null;
    return body.map((row) => {
      const percent = scale ? row.raw / scale : (row.raw / sum) * 100;
      return { label: row.label, percent: Math.round(percent * 100) / 100, estimatedRequests: Math.round((percent / 100) * total) };
    });
  };
  const active = daily.filter((row) => row.requests > 0);
  return {
    file: path.split(/[\\/]/).pop(),
    totalRequests: total,
    activeDays: active.length,
    avgResponseMs: active.length ? Math.round(active.reduce((sum, row) => sum + row.avgResponseMs, 0) / active.length) : null,
    daily,
    hosts,
    responses: ratioTable(findSheet(book, "Tabel respons", "Response")),
    fileTypes: ratioTable(findSheet(book, "Tabel jenis file", "File type")),
    purposes: ratioTable(findSheet(book, "Tabel tujuan", "Purpose")),
    googlebotTypes: ratioTable(findSheet(book, "Tabel jenis Googlebot", "Googlebot type")),
  };
}

/* ============================================================ KLASIFIKASI */

export const STATUSES = [
  "INDEXED",
  "NOT_INDEXED",
  "INDEXABLE_BUT_STATUS_UNKNOWN",
  "DISCOVERED_NOT_INDEXED",
  "CRAWLED_NOT_INDEXED",
  "DUPLICATE",
  "CANONICAL_MISMATCH",
  "INTENTIONALLY_NOINDEX",
  "BLOCKED",
  "REDIRECT",
  "HTTP_ERROR",
  "UNKNOWN",
] as const;
export type IndexStatus = (typeof STATUSES)[number];

export type Evidence = {
  status: IndexStatus;
  /** Sumber bukti: inspection | gsc-examples | performance | crawl | none */
  source: string;
  confidence: "high" | "medium" | "low";
  detail: string;
};

const normalizeUrl = (url: string) => url.replace(/\/$/, "").replace(/^http:/, "https:");

/** Hasil URL Inspection API -> status. coverageState memakai teks en-US. */
export function classifyInspection(result: InspectionResult, url: string, expectNoindex: boolean): Evidence {
  const index = result.indexStatusResult ?? {};
  const coverage = index.coverageState ?? "";
  const detail = [coverage, index.lastCrawlTime ? `crawl ${index.lastCrawlTime.slice(0, 10)}` : ""].filter(Boolean).join(" · ");
  const evidence = (status: IndexStatus): Evidence => ({ status, source: "inspection", confidence: "high", detail });

  if (index.verdict === "PASS" || /indexed/i.test(coverage) && !/not indexed/i.test(coverage)) {
    if (index.googleCanonical && index.userCanonical && normalizeUrl(index.googleCanonical) !== normalizeUrl(index.userCanonical)) {
      return { ...evidence("CANONICAL_MISMATCH"), detail: `${detail} · Google memilih ${index.googleCanonical}` };
    }
    return evidence("INDEXED");
  }
  if (index.indexingState === "BLOCKED_BY_META_TAG" || index.indexingState === "BLOCKED_BY_HTTP_HEADER" || /noindex/i.test(coverage)) {
    return evidence(expectNoindex ? "INTENTIONALLY_NOINDEX" : "NOT_INDEXED");
  }
  if (index.robotsTxtState === "DISALLOWED" || index.pageFetchState === "BLOCKED_ROBOTS_TXT" || /robots\.txt/i.test(coverage)) return evidence("BLOCKED");
  if (/redirect/i.test(coverage) || index.pageFetchState === "REDIRECT_ERROR") return evidence("REDIRECT");
  if (/404|5xx|soft 404|server error|not found|4xx|access/i.test(coverage) || /SOFT_404|NOT_FOUND|SERVER_ERROR|ACCESS|BLOCKED_4XX/.test(index.pageFetchState ?? "")) {
    return evidence("HTTP_ERROR");
  }
  if (/duplicate|alternate page/i.test(coverage)) return evidence("DUPLICATE");
  if (/crawled - currently not indexed/i.test(coverage)) return evidence("CRAWLED_NOT_INDEXED");
  if (/discovered - currently not indexed/i.test(coverage)) return evidence("DISCOVERED_NOT_INDEXED");
  if (index.googleCanonical && normalizeUrl(index.googleCanonical) !== normalizeUrl(url)) return evidence("CANONICAL_MISMATCH");
  return evidence("NOT_INDEXED");
}

/** Label alasan GSC (ID/EN) dari ekspor contoh URL -> status. */
export function classifyCoverageReason(reason: string): IndexStatus {
  const text = reason.toLowerCase();
  if (/ditemukan - saat ini tidak diindeks|discovered - currently not indexed/.test(text)) return "DISCOVERED_NOT_INDEXED";
  if (/di-crawl - saat ini tidak diindeks|crawled - currently not indexed/.test(text)) return "CRAWLED_NOT_INDEXED";
  if (/duplikat|duplicate|alternatif|alternate/.test(text)) return "DUPLICATE";
  if (/pengalihan|redirect/.test(text)) return "REDIRECT";
  if (/noindex/.test(text)) return "INTENTIONALLY_NOINDEX";
  if (/robots/.test(text)) return "BLOCKED";
  if (/404|5xx|tidak ditemukan|not found|server|soft/.test(text)) return "HTTP_ERROR";
  if (/terindeks|indexed/.test(text) && !/tidak|not/.test(text)) return "INDEXED";
  return "NOT_INDEXED";
}

export type CrawlFact = {
  status: number | string;
  canonical: string;
  robots: string;
  inSitemap: boolean;
  inlinks: number;
};

/** Fakta crawl live -> status bila crawl sendiri sudah menentukan (redirect/error/noindex/canonical). */
export function classifyCrawl(fact: CrawlFact, url: string, expectNoindex: boolean): Evidence | null {
  const status = Number(fact.status);
  const detail = `HTTP ${fact.status}${fact.robots ? ` · robots ${fact.robots}` : ""}`;
  if (status >= 300 && status < 400) return { status: "REDIRECT", source: "crawl", confidence: "high", detail };
  if (!Number.isFinite(status) || status >= 400) return { status: "HTTP_ERROR", source: "crawl", confidence: "high", detail };
  if (/noindex/i.test(fact.robots)) {
    return { status: expectNoindex ? "INTENTIONALLY_NOINDEX" : "NOT_INDEXED", source: "crawl", confidence: "high", detail };
  }
  if (fact.canonical && normalizeUrl(fact.canonical) !== normalizeUrl(url)) {
    return { status: "CANONICAL_MISMATCH", source: "crawl", confidence: "high", detail: `${detail} · canonical ${fact.canonical}` };
  }
  return null;
}

/* ======================================================= ANTREAN INSPEKSI */

export type QueueItem = { url: string; type: string; impressions: number; contentScore?: number; last?: { inspectedAt: string; status: IndexStatus } };

const TYPE_WEIGHT: Record<string, number> = {
  beranda: 100, halaman: 90, "daftar-brand": 85, category: 85, brand: 80, subcategory: 75, type: 70,
  artikel: 65, produk: 50, "category-paginasi": 15, "subcategory-paginasi": 12, "type-paginasi": 10, "brand-paginasi": 10,
};

/**
 * Prioritas inspeksi (lebih tinggi = lebih dulu):
 *   bobot jenis halaman + 10*log2(1+tayangan) + bonus skor konten produk/10
 *   URL yang sudah diperiksa < maxAgeDays dilewati; status bermasalah
 *   (NOT_INDEXED, CRAWLED/DISCOVERED_NOT_INDEXED) diperiksa ulang setelah
 *   recheckDays (default 14) karena statusnya paling mungkin berubah.
 */
export function inspectionQueue(items: QueueItem[], now: Date, maxAgeDays = 30, recheckDays = 14) {
  const ageDays = (iso: string) => (now.getTime() - new Date(iso).getTime()) / 86_400_000;
  return items
    .filter((item) => {
      if (!item.last) return true;
      const age = ageDays(item.last.inspectedAt);
      const unstable = ["NOT_INDEXED", "CRAWLED_NOT_INDEXED", "DISCOVERED_NOT_INDEXED", "UNKNOWN"].includes(item.last.status);
      return age >= (unstable ? recheckDays : maxAgeDays);
    })
    .map((item) => ({
      ...item,
      priority:
        (TYPE_WEIGHT[item.type] ?? 40) +
        10 * Math.log2(1 + item.impressions) +
        (item.contentScore ?? 0) / 10 -
        (item.last ? 20 : 0),
    }))
    .sort((a, b) => b.priority - a.priority || a.url.localeCompare(b.url));
}

/** Tanggal kuota (kuota harian Google direset tengah malam waktu Pasifik). */
export function quotaDay(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(now);
}

/* ============================================================ SEGMENTASI */

const BRAND_TERMS = /\b(artha ?labs?|arthalabs|artha falah|cv artha)\b/i;
const MANUFACTURERS: [string, RegExp][] = [
  ["MERCK", /merck|مرک|sigma|supelco|lichrosolv|emsure/i],
  ["DLAB", /\bd ?lab\b|toppette|dlab/i],
  ["BIOBASE", /biobase/i],
  ["Infitek", /infitek/i],
  ["Eppendorf", /eppendorf/i],
  ["Hermle", /hermle/i],
  ["Jeio Tech", /jeio|jeiotech/i],
  ["Allsheng", /allsheng/i],
  ["Metash", /metash/i],
];

export function segmentQuery(query: string) {
  const manufacturer = MANUFACTURERS.find(([, pattern]) => pattern.test(query))?.[0] ?? null;
  const intent = BRAND_TERMS.test(query)
    ? "navigasi-arthalabs"
    : /\b(jual|harga|beli|supplier|distributor|toko|price|buy)\b/i.test(query)
      ? "komersial"
      : /\b(prinsip|fungsi|cara|apa itu|adalah|pengertian|kegunaan|bagian|jenis|how|what)\b/i.test(query)
        ? "informasional"
        : /\d/.test(query)
          ? "model-katalog"
          : "produk-umum";
  // Huruf non-Latin (mis. Persia) dipisah agar tidak mencampur pasar.
  const script = /[؀-ۿ]/.test(query) ? "arab-persia" : /[Ѐ-ӿ]/.test(query) ? "kiril" : "latin";
  return { brandedArthalabs: BRAND_TERMS.test(query), manufacturer, intent, script };
}

export function pageType(url: string) {
  const { host, pathname } = new URL(url);
  const type =
    pathname === "/" || pathname === ""
      ? "beranda"
      : pathname.startsWith("/artha-labs/")
        ? "produk"
        : pathname === "/artha-labs"
          ? "katalog"
          : pathname.startsWith("/activity/")
            ? "artikel"
            : pathname === "/activity"
              ? "daftar-artikel"
              : pathname.startsWith("/brand")
                ? "brand"
                : pathname === "/contact"
                  ? "kontak"
                  : /\/halaman\/\d+$/.test(pathname)
                    ? "landing-paginasi"
                    : "landing";
  return { host, type };
}

/* ======================================================== SKOR PELUANG */

/**
 * Model internal untuk mengurutkan pekerjaan (BUKAN prediksi trafik):
 *   bobot posisi: 1-3 -> 0.6 (CTR bisa naik lewat snippet), 4-10 -> 1.0,
 *                 11-20 -> 0.8 (striking distance), 21-50 -> 0.3, >50 -> 0.05
 *   skor = tayangan x bobot_posisi x (1 - CTR) x (1 + kekurangan_konten)
 *   kekurangan_konten = (100 - skor_konten)/100 untuk produk; 0.3 untuk lainnya.
 */
export function opportunityScore(row: { impressions: number; ctr: number | null; position: number | null }, contentScore?: number) {
  const position = row.position ?? 100;
  const weight = position <= 3 ? 0.6 : position <= 10 ? 1 : position <= 20 ? 0.8 : position <= 50 ? 0.3 : 0.05;
  const gap = contentScore === undefined ? 0.3 : (100 - contentScore) / 100;
  return Math.round(row.impressions * weight * (1 - (row.ctr ?? 0)) * (1 + gap) * 10) / 10;
}
