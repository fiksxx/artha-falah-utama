/**
 * Uji tooling GSC tanpa jaringan & tanpa kredensial asli:
 *   npm run seo:test
 * Server tiruan lokal meniru endpoint token, URL Inspection, Search Analytics,
 * dan Sitemaps. Kunci RSA dibuat sesaat untuk uji; tidak ada rahasia di repo.
 */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createVerify, generateKeyPairSync } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { promisify } from "node:util";
import { deflateRawSync } from "node:zlib";

import { createGscClient, GscError } from "./lib/gsc-client.mts";
import {
  classifyCoverageReason,
  classifyCrawl,
  classifyInspection,
  inspectionQueue,
  opportunityScore,
  segmentQuery,
} from "./lib/gsc-core.mts";
import { findNearDuplicates, jaccard, shingles } from "./lib/content.mts";
import { parseMetric, readXlsx } from "./lib/xlsx.mts";

/* --------------------------------------------------------- KLASIFIKASI */

test("classifyInspection memetakan coverageState en-US", () => {
  const url = "https://arthalabs.id/artha-labs/x";
  const of = (coverageState: string, extra: object = {}) =>
    classifyInspection({ indexStatusResult: { coverageState, ...extra } }, url, false).status;
  assert.equal(of("Submitted and indexed", { verdict: "PASS" }), "INDEXED");
  assert.equal(of("Indexed, not submitted in sitemap", { verdict: "PASS" }), "INDEXED");
  assert.equal(of("Crawled - currently not indexed", { verdict: "NEUTRAL" }), "CRAWLED_NOT_INDEXED");
  assert.equal(of("Discovered - currently not indexed", { verdict: "NEUTRAL" }), "DISCOVERED_NOT_INDEXED");
  assert.equal(of("Duplicate, Google chose different canonical than user"), "DUPLICATE");
  assert.equal(of("Page with redirect"), "REDIRECT");
  assert.equal(of("Not found (404)", { pageFetchState: "NOT_FOUND" }), "HTTP_ERROR");
  assert.equal(of("Blocked by robots.txt", { robotsTxtState: "DISALLOWED" }), "BLOCKED");
  assert.equal(of("URL is unknown to Google"), "NOT_INDEXED");
  assert.equal(
    of("Submitted and indexed", { verdict: "PASS", googleCanonical: "https://arthalabs.id/a", userCanonical: url }),
    "CANONICAL_MISMATCH",
  );
  assert.equal(
    classifyInspection({ indexStatusResult: { coverageState: "Excluded by 'noindex' tag", indexingState: "BLOCKED_BY_META_TAG" } }, url, true).status,
    "INTENTIONALLY_NOINDEX",
  );
});

test("classifyCoverageReason membaca label GSC Indonesia", () => {
  assert.equal(classifyCoverageReason("Ditemukan - saat ini tidak diindeks"), "DISCOVERED_NOT_INDEXED");
  assert.equal(classifyCoverageReason("Di-crawl - saat ini tidak diindeks"), "CRAWLED_NOT_INDEXED");
  assert.equal(classifyCoverageReason("Halaman dengan pengalihan"), "REDIRECT");
  assert.equal(classifyCoverageReason("Halaman alternatif dengan tag kanonis yang tepat"), "DUPLICATE");
});

test("classifyCrawl hanya memutuskan kasus yang pasti", () => {
  const url = "https://arthalabs.id/reagen";
  const base = { status: 200, canonical: url, robots: "index, follow", inSitemap: true, inlinks: 5 };
  assert.equal(classifyCrawl(base, url, false), null);
  assert.equal(classifyCrawl({ ...base, status: 301 }, url, false)?.status, "REDIRECT");
  assert.equal(classifyCrawl({ ...base, status: 404 }, url, false)?.status, "HTTP_ERROR");
  assert.equal(classifyCrawl({ ...base, robots: "noindex, follow" }, url, true)?.status, "INTENTIONALLY_NOINDEX");
  assert.equal(classifyCrawl({ ...base, canonical: "https://arthalabs.id/" }, url, false)?.status, "CANONICAL_MISMATCH");
});

test("antrean inspeksi: prioritas, URL segar dilewati, status bermasalah dicek ulang", () => {
  const now = new Date("2026-12-01T00:00:00Z");
  const queue = inspectionQueue(
    [
      { url: "a-paginasi", type: "category-paginasi", impressions: 0 },
      { url: "produk-tayang", type: "produk", impressions: 30, contentScore: 70 },
      { url: "kategori", type: "category", impressions: 0 },
      { url: "segar", type: "produk", impressions: 0, last: { inspectedAt: "2026-11-28T00:00:00Z", status: "INDEXED" } },
      { url: "cnit-lama", type: "produk", impressions: 0, last: { inspectedAt: "2026-11-10T00:00:00Z", status: "CRAWLED_NOT_INDEXED" } },
    ],
    now,
  );
  assert.deepEqual(queue.map((item) => item.url), ["produk-tayang", "kategori", "cnit-lama", "a-paginasi"]);
});

test("segmentasi kueri memisahkan brand Artha Labs dan brand pabrikan", () => {
  assert.equal(segmentQuery("artha labs").brandedArthalabs, true);
  assert.equal(segmentQuery("toppette dlab").manufacturer, "DLAB");
  assert.equal(segmentQuery("toppette dlab").brandedArthalabs, false);
  assert.equal(segmentQuery("100030 مرک").manufacturer, "MERCK");
  assert.equal(segmentQuery("100030 مرک").script, "arab-persia");
  assert.equal(segmentQuery("prinsip kerja mikroskop cahaya").intent, "informasional");
  assert.equal(segmentQuery("jual hot plate").intent, "komersial");
});

test("skor peluang: posisi 4-20 diberi bobot tertinggi", () => {
  const near = opportunityScore({ impressions: 100, ctr: 0, position: 8 });
  const far = opportunityScore({ impressions: 100, ctr: 0, position: 70 });
  assert.ok(near > far * 10);
  assert.equal(opportunityScore({ impressions: 0, ctr: null, position: null }), 0);
});

test("near-duplicate: MinHash-LSH menemukan pasangan yang Jaccard-nya tinggi", () => {
  const base = "Inkubator suhu konstan dengan kontrol mikroprosesor PID, alarm suhu berlebih, rak stainless steel yang dapat diatur, dan sirkulasi udara alami untuk kultur mikrobiologi";
  const pairs = findNearDuplicates([
    { id: "a", text: base, seriesKey: "s1" },
    { id: "b", text: `${base} kapasitas 80 liter`, seriesKey: "s1" },
    { id: "c", text: "Pipet mekanik volume tetap untuk dispensing cairan presisi dengan ejector tip", seriesKey: "s2" },
  ]);
  assert.equal(pairs.length, 1);
  assert.equal(pairs[0]!.a + pairs[0]!.b, "ab");
  assert.ok(pairs[0]!.similarity > 0.8);
  assert.equal(pairs[0]!.sameSeries, true);
  assert.equal(jaccard(shingles("a b c d"), shingles("x y z w")), 0);
});

test("parseMetric menangani persen & desimal koma", () => {
  assert.equal(parseMetric("19.44%"), 0.1944);
  assert.equal(parseMetric("6,54%"), 0.0654);
  assert.equal(parseMetric("5,47"), 5.47);
  assert.equal(parseMetric(0.25, true), 0.25);
  assert.equal(parseMetric(""), null);
});

/* --------------------------------------------------------------- XLSX */

function zip(files: Record<string, string>) {
  const locals: Buffer[] = [];
  const centrals: Buffer[] = [];
  let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const data = deflateRawSync(Buffer.from(text));
    const nameBuffer = Buffer.from(name);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(8, 8);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(text.length, 22);
    local.writeUInt16LE(nameBuffer.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(8, 10);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(text.length, 24);
    central.writeUInt16LE(nameBuffer.length, 28);
    central.writeUInt32LE(offset, 42);
    locals.push(local, nameBuffer, data);
    centrals.push(central, nameBuffer);
    offset += 30 + nameBuffer.length + data.length;
  }
  const centralBuffer = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(centralBuffer.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, centralBuffer, end]);
}

test("readXlsx: shared string, angka, tanggal, dan posisi 'd.m' yang dipulihkan", () => {
  const dir = mkdtempSync(join(tmpdir(), "xlsx-"));
  const file = join(dir, "perf.xlsx");
  writeFileSync(
    file,
    zip({
      "xl/workbook.xml": '<workbook><sheets><sheet name="Halaman" sheetId="1" r:id="rId1"/></sheets></workbook>',
      "xl/_rels/workbook.xml.rels": '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>',
      "xl/sharedStrings.xml": "<sst><si><t>Halaman teratas</t></si><si><t>https://arthalabs.id/a&amp;b</t></si><si><t>19.44%</t></si></sst>",
      "xl/styles.xml": '<styleSheet><numFmts><numFmt numFmtId="165" formatCode="d.m"/><numFmt numFmtId="164" formatCode="yyyy-mm-dd"/></numFmts><cellXfs><xf numFmtId="0"/><xf numFmtId="165"/><xf numFmtId="164"/></cellXfs></styleSheet>',
      // 46027 = 5 Jan 2026 -> posisi asli "5.1"; 46353 = 2026-11-27
      "xl/worksheets/sheet1.xml":
        '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c></row><row r="2"><c r="A2" t="s"><v>1</v></c><c r="B2"><v>7.0</v></c><c r="D2" t="s"><v>2</v></c><c r="E2" s="1"><v>46027</v></c><c r="F2" s="2"><v>46353</v></c></row></sheetData></worksheet>',
    }),
  );
  const book = readXlsx(file);
  const row = book.sheets[0]!.rows[1]!;
  assert.equal(row[0], "https://arthalabs.id/a&b");
  assert.equal(row[1], 7);
  assert.equal(row[2], null);
  assert.equal(row[3], "19.44%");
  assert.equal(row[4], 5.1);
  assert.equal(row[5], "2026-11-27");
  assert.equal(book.mangledCells, 1);
});

/* ------------------------------------------------------- SERVER TIRUAN */

const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const privatePem = privateKey.export({ type: "pkcs8", format: "pem" }).toString();

type Mock = { url: string; hits: Record<string, number>; close: () => Promise<void>; script: Record<string, (req: IncomingMessage, body: string, res: ServerResponse) => boolean> };

async function startMock(): Promise<Mock> {
  const hits: Record<string, number> = {};
  const script: Mock["script"] = {};
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const path = (req.url ?? "").split("?")[0]!;
      hits[path] = (hits[path] ?? 0) + 1;
      const json = (status: number, data: unknown, headers: Record<string, string> = {}) => {
        res.writeHead(status, { "content-type": "application/json", ...headers });
        res.end(JSON.stringify(data));
      };
      if (script[path]?.(req, body, res)) return;
      if (path === "/token") {
        const assertion = new URLSearchParams(body).get("assertion") ?? "";
        const [header, claims, signature] = assertion.split(".");
        const verifier = createVerify("RSA-SHA256");
        verifier.update(`${header}.${claims}`);
        const valid = verifier.verify(publicKey, Buffer.from(signature ?? "", "base64url"));
        const payload = JSON.parse(Buffer.from(claims ?? "", "base64url").toString());
        if (!valid || !payload.scope.endsWith("webmasters.readonly")) return json(400, { error: "invalid_grant" });
        return json(200, { access_token: "tiruan-token", expires_in: 3600 });
      }
      if (req.headers.authorization !== "Bearer tiruan-token") return json(401, { error: { message: "unauthorized" } });
      if (path === "/v1/urlInspection/index:inspect") {
        const { inspectionUrl } = JSON.parse(body);
        const indexed = !inspectionUrl.includes("belum");
        return json(200, {
          inspectionResult: {
            inspectionResultLink: "https://search.google.com/search-console/inspect?x",
            indexStatusResult: indexed
              ? { verdict: "PASS", coverageState: "Submitted and indexed", googleCanonical: inspectionUrl, userCanonical: inspectionUrl, lastCrawlTime: "2026-11-20T00:00:00Z" }
              : { verdict: "NEUTRAL", coverageState: "Crawled - currently not indexed" },
          },
        });
      }
      if (path.endsWith("/searchAnalytics/query")) {
        const { startRow } = JSON.parse(body);
        const count = startRow === 0 ? 25_000 : 3;
        return json(200, { rows: Array.from({ length: count }, (_, i) => ({ keys: [`q${startRow + i}`], clicks: 0, impressions: 1, ctr: 0, position: 10 })) });
      }
      if (path.endsWith("/sitemaps")) return json(200, { sitemap: [{ path: "https://arthalabs.id/sitemap.xml", isPending: false }] });
      json(404, { error: { message: "not found" } });
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as { port: number };
  return { url: `http://127.0.0.1:${port}`, hits, script, close: () => new Promise((resolve) => server.close(() => resolve())) };
}

function credentialFile() {
  const dir = mkdtempSync(join(tmpdir(), "gsc-"));
  const file = join(dir, "sa.json");
  writeFileSync(file, JSON.stringify({ client_email: "uji@proyek.iam.gserviceaccount.com", private_key: privatePem }));
  return { dir, file };
}

test("klien: JWT service account, inspeksi, paginasi Search Analytics, sitemaps", async () => {
  const mock = await startMock();
  const { file } = credentialFile();
  try {
    const client = createGscClient({
      siteUrl: "sc-domain:arthalabs.id",
      apiBase: { inspection: mock.url, webmasters: mock.url, token: `${mock.url}/token` },
      minIntervalMs: 0,
      env: { GSC_SERVICE_ACCOUNT_FILE: file },
    });
    const result = await client.inspect("https://arthalabs.id/");
    assert.equal(result.inspectionResult.indexStatusResult?.coverageState, "Submitted and indexed");
    const rows = await client.searchAnalytics({ startDate: "2026-11-01", endDate: "2026-11-28", dimensions: ["query"] });
    assert.equal(rows.length, 25_003);
    const sitemaps = await client.sitemaps();
    assert.equal(sitemaps.sitemap?.[0]?.path, "https://arthalabs.id/sitemap.xml");
    assert.equal(mock.hits["/token"], 1, "token dipakai ulang, tidak diminta per permintaan");
  } finally {
    await mock.close();
  }
});

test("klien: 429 sementara dicoba ulang (Retry-After); kuota harian langsung berhenti", async () => {
  const mock = await startMock();
  const { file } = credentialFile();
  let calls = 0;
  mock.script["/v1/urlInspection/index:inspect"] = (_req, _body, res) => {
    calls += 1;
    if (calls === 1) {
      res.writeHead(429, { "content-type": "application/json", "retry-after": "0.05" });
      res.end(JSON.stringify({ error: { message: "Rate limit", status: "RESOURCE_EXHAUSTED" } }));
      return true;
    }
    if (calls >= 3) {
      res.writeHead(429, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: { message: "Quota exceeded for quota metric 'Queries' and limit 'Queries per day'" } }));
      return true;
    }
    return false;
  };
  try {
    const client = createGscClient({
      siteUrl: "sc-domain:arthalabs.id",
      apiBase: { inspection: mock.url, webmasters: mock.url, token: `${mock.url}/token` },
      minIntervalMs: 0,
      env: { GSC_SERVICE_ACCOUNT_FILE: file },
    });
    await client.inspect("https://arthalabs.id/");
    assert.equal(calls, 2);
    await assert.rejects(client.inspect("https://arthalabs.id/x"), (error: unknown) => error instanceof GscError && error.reason === "DAILY_QUOTA");
    assert.equal(calls, 3, "kuota harian tidak dicoba ulang");
  } finally {
    await mock.close();
  }
});

test("klien: tanpa kredensial memberi pesan jelas, bukan request tanpa token", async () => {
  const client = createGscClient({ siteUrl: "sc-domain:arthalabs.id", env: {}, minIntervalMs: 0, fetchImpl: () => { throw new Error("tidak boleh dipanggil"); } });
  await assert.rejects(client.inspect("https://arthalabs.id/"), (error: unknown) => error instanceof GscError && error.reason === "NO_CREDENTIALS");
});

test("CLI inspect: checkpoint & resume, URL yang sudah diperiksa tidak diulang", async () => {
  const mock = await startMock();
  const { dir, file } = credentialFile();
  const urls = join(dir, "urls.txt");
  writeFileSync(urls, ["https://arthalabs.id/", "https://arthalabs.id/artha-labs/belum-1", "https://arthalabs.id/reagen"].join("\n"));
  const checkpoint = join(dir, "checkpoint.json");
  const run = () =>
    promisify(execFile)(
      process.execPath,
      ["--no-warnings", "--import", "./scripts/seo/register.mjs", "scripts/seo/gsc.mts", "inspect", "--urls", urls, "--limit", "2", "--checkpoint", checkpoint],
      { env: { ...process.env, GSC_API_BASE: mock.url, GSC_SERVICE_ACCOUNT_FILE: file, GSC_MIN_INTERVAL_MS: "0" } },
    );
  try {
    await run();
    let saved = JSON.parse(readFileSync(checkpoint, "utf8"));
    assert.equal(Object.keys(saved.results).length, 2);
    await run();
    saved = JSON.parse(readFileSync(checkpoint, "utf8"));
    assert.equal(Object.keys(saved.results).length, 3);
    assert.equal(mock.hits["/v1/urlInspection/index:inspect"], 3, "resume tidak mengulang URL yang sudah ada");
    assert.equal(saved.results["https://arthalabs.id/artha-labs/belum-1"].status, "CRAWLED_NOT_INDEXED");
    assert.equal(Object.values(saved.quota as Record<string, number>)[0], 3);
    assert.ok(!readFileSync(checkpoint, "utf8").includes("tiruan-token"), "token tidak tersimpan di checkpoint");
  } finally {
    await mock.close();
  }
});
