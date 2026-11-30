/**
 * Klien Google Search Console API - READ-ONLY, tanpa dependency.
 *
 * Endpoint yang dipakai (semua hanya membaca):
 *   - URL Inspection : POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect
 *   - Search Analytics: POST https://www.googleapis.com/webmasters/v3/sites/{site}/searchAnalytics/query
 *   - Sitemaps (list) : GET  https://www.googleapis.com/webmasters/v3/sites/{site}/sitemaps
 * Scope OAuth: https://www.googleapis.com/auth/webmasters.readonly (tidak bisa
 * mengubah apa pun di Search Console: tidak submit sitemap, tidak request indexing).
 *
 * AUTENTIKASI (pilih salah satu, semuanya dari environment variable - JANGAN
 * pernah ditulis di kode, di-commit, atau diberi awalan NEXT_PUBLIC_):
 *   A. Service account:  GSC_SERVICE_ACCOUNT_FILE=C:\rahasia\gsc-sa.json
 *      (atau GOOGLE_APPLICATION_CREDENTIALS). Email service account harus
 *      ditambahkan sebagai pengguna "Terbatas" di properti Search Console.
 *   B. OAuth pengguna:   GSC_OAUTH_CLIENT_ID, GSC_OAUTH_CLIENT_SECRET,
 *      GSC_OAUTH_REFRESH_TOKEN (refresh token dengan scope readonly).
 * Token akses hanya disimpan di memori proses dan tidak pernah dicetak.
 *
 * KUOTA (developers.google.com/webmaster-tools/limits, dicek 30 Nov 2026):
 *   URL Inspection  : 2.000 kueri/hari & 600 kueri/menit per properti.
 *   Search Analytics: 1.200 kueri/menit per properti & per pengguna (+ "load quota").
 *   Resource lain   : 20 kueri/detik, 200 kueri/menit per pengguna.
 * Klien ini membatasi laju sendiri (default 1 permintaan/detik) dan mundur
 * eksponensial pada 429/5xx, menghormati header Retry-After.
 */
import { createSign } from "node:crypto";
import { readFileSync } from "node:fs";

export const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

export type ClientOptions = {
  siteUrl: string;
  /** Ganti host API (dipakai uji dengan server tiruan). */
  apiBase?: { inspection: string; webmasters: string; token: string };
  /** Jeda minimum antar-permintaan (ms). */
  minIntervalMs?: number;
  maxRetries?: number;
  env?: NodeJS.ProcessEnv;
  fetchImpl?: typeof fetch;
  log?: (message: string) => void;
};

export class GscError extends Error {
  readonly status: number;
  readonly reason?: string;
  constructor(message: string, status: number, reason?: string) {
    super(message);
    this.status = status;
    this.reason = reason;
  }
}

type Credentials =
  | { kind: "service-account"; email: string; privateKey: string }
  | { kind: "oauth"; clientId: string; clientSecret: string; refreshToken: string };

/** Membaca kredensial dari environment. Mengembalikan null bila belum disiapkan. */
export function credentialsFromEnv(env: NodeJS.ProcessEnv = process.env): Credentials | null {
  const file = env.GSC_SERVICE_ACCOUNT_FILE || env.GOOGLE_APPLICATION_CREDENTIALS;
  if (file) {
    const json = JSON.parse(readFileSync(file, "utf8")) as { client_email?: string; private_key?: string };
    if (!json.client_email || !json.private_key) {
      throw new Error("File service account tidak berisi client_email/private_key.");
    }
    return { kind: "service-account", email: json.client_email, privateKey: json.private_key };
  }
  if (env.GSC_OAUTH_CLIENT_ID && env.GSC_OAUTH_CLIENT_SECRET && env.GSC_OAUTH_REFRESH_TOKEN) {
    return {
      kind: "oauth",
      clientId: env.GSC_OAUTH_CLIENT_ID,
      clientSecret: env.GSC_OAUTH_CLIENT_SECRET,
      refreshToken: env.GSC_OAUTH_REFRESH_TOKEN,
    };
  }
  return null;
}

const base64url = (input: Buffer | string) =>
  Buffer.from(input).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

/** JWT RS256 untuk grant service account (RFC 7523). */
export function serviceAccountAssertion(email: string, privateKey: string, audience: string, now = Date.now()) {
  const issuedAt = Math.floor(now / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({ iss: email, scope: SCOPE, aud: audience, iat: issuedAt, exp: issuedAt + 3600 }),
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claims}`);
  return `${header}.${claims}.${base64url(signer.sign(privateKey))}`;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function createGscClient(options: ClientOptions) {
  const env = options.env ?? process.env;
  const doFetch = options.fetchImpl ?? fetch;
  const api = options.apiBase ?? {
    inspection: "https://searchconsole.googleapis.com",
    webmasters: "https://www.googleapis.com",
    token: TOKEN_URL,
  };
  const minInterval = options.minIntervalMs ?? 1000;
  const maxRetries = options.maxRetries ?? 5;
  const log = options.log ?? (() => {});

  let token: { value: string; expiresAt: number } | null = null;
  let lastRequestAt = 0;
  let requestCount = 0;

  async function accessToken() {
    if (token && token.expiresAt - 60_000 > Date.now()) return token.value;
    const credentials = credentialsFromEnv(env);
    if (!credentials) {
      throw new GscError(
        "Kredensial Search Console belum diatur. Lihat docs/seo/GSC-API-SETUP.md " +
          "(GSC_SERVICE_ACCOUNT_FILE atau GSC_OAUTH_CLIENT_ID/SECRET/REFRESH_TOKEN).",
        0,
        "NO_CREDENTIALS",
      );
    }
    const body =
      credentials.kind === "service-account"
        ? new URLSearchParams({
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: serviceAccountAssertion(credentials.email, credentials.privateKey, api.token),
          })
        : new URLSearchParams({
            grant_type: "refresh_token",
            client_id: credentials.clientId,
            client_secret: credentials.clientSecret,
            refresh_token: credentials.refreshToken,
          });
    const response = await doFetch(api.token, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
    });
    const json = (await response.json().catch(() => ({}))) as {
      access_token?: string;
      expires_in?: number;
      error?: string;
    };
    if (!response.ok || !json.access_token) {
      // Pesan error Google tidak memuat token; isi body permintaan tidak dicetak.
      throw new GscError(`Gagal mendapatkan token akses (${response.status} ${json.error ?? ""}).`, response.status, json.error);
    }
    token = { value: json.access_token, expiresAt: Date.now() + (json.expires_in ?? 3600) * 1000 };
    return token.value;
  }

  async function request<T>(url: string, init: { method: "GET" | "POST"; body?: unknown }): Promise<T> {
    for (let attempt = 0; ; attempt += 1) {
      const wait = lastRequestAt + minInterval - Date.now();
      if (wait > 0) await sleep(wait);
      lastRequestAt = Date.now();
      requestCount += 1;

      const response = await doFetch(url, {
        method: init.method,
        headers: {
          authorization: `Bearer ${await accessToken()}`,
          ...(init.body ? { "content-type": "application/json" } : {}),
        },
        body: init.body ? JSON.stringify(init.body) : undefined,
      });
      if (response.ok) return (await response.json()) as T;

      const json = (await response.json().catch(() => ({}))) as {
        error?: { message?: string; status?: string; errors?: { reason?: string }[] };
      };
      const reason = json.error?.errors?.[0]?.reason ?? json.error?.status;
      const message = json.error?.message ?? response.statusText;

      if (response.status === 401 && attempt === 0) {
        token = null; // token kedaluwarsa: minta ulang sekali
        continue;
      }
      // Kuota HARIAN habis tidak akan pulih dengan menunggu beberapa detik.
      const dailyQuota = /per day|daily/i.test(message) || reason === "dailyLimitExceeded";
      const retryable = (response.status === 429 && !dailyQuota) || response.status >= 500;
      if (!retryable || attempt >= maxRetries) {
        throw new GscError(`${response.status} ${message}`, response.status, dailyQuota ? "DAILY_QUOTA" : reason);
      }
      const retryAfter = Number(response.headers.get("retry-after"));
      const backoff = Number.isFinite(retryAfter) && retryAfter > 0
        ? retryAfter * 1000
        : Math.min(60_000, 2 ** attempt * 1000) + Math.floor(Math.random() * 500);
      log(`  ${response.status} ${reason ?? ""} - coba lagi dalam ${Math.round(backoff / 1000)} dtk`);
      await sleep(backoff);
    }
  }

  const site = encodeURIComponent(options.siteUrl);

  return {
    get requestCount() {
      return requestCount;
    },

    /** URL Inspection API. languageCode en-US agar coverageState konsisten untuk klasifikasi. */
    inspect(inspectionUrl: string) {
      return request<{ inspectionResult: InspectionResult }>(
        `${api.inspection}/v1/urlInspection/index:inspect`,
        { method: "POST", body: { inspectionUrl, siteUrl: options.siteUrl, languageCode: "en-US" } },
      );
    },

    /** Search Analytics, otomatis berhalaman (rowLimit maks 25.000). */
    async searchAnalytics(body: {
      startDate: string;
      endDate: string;
      dimensions: string[];
      type?: string;
      dataState?: "final" | "all";
      dimensionFilterGroups?: unknown[];
    }) {
      const rows: SearchAnalyticsRow[] = [];
      for (let startRow = 0; ; startRow += 25_000) {
        const page = await request<{ rows?: SearchAnalyticsRow[] }>(
          `${api.webmasters}/webmasters/v3/sites/${site}/searchAnalytics/query`,
          { method: "POST", body: { type: "web", dataState: "final", ...body, rowLimit: 25_000, startRow } },
        );
        rows.push(...(page.rows ?? []));
        if ((page.rows?.length ?? 0) < 25_000) break;
      }
      return rows;
    },

    sitemaps() {
      return request<{ sitemap?: SitemapInfo[] }>(`${api.webmasters}/webmasters/v3/sites/${site}/sitemaps`, {
        method: "GET",
      });
    },
  };
}

export type InspectionResult = {
  inspectionResultLink?: string;
  indexStatusResult?: {
    verdict?: string;
    coverageState?: string;
    robotsTxtState?: string;
    indexingState?: string;
    lastCrawlTime?: string;
    pageFetchState?: string;
    googleCanonical?: string;
    userCanonical?: string;
    sitemap?: string[];
    referringUrls?: string[];
    crawledAs?: string;
  };
  mobileUsabilityResult?: { verdict?: string };
  richResultsResult?: { verdict?: string; detectedItems?: { richResultType?: string }[] };
};

export type SearchAnalyticsRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };

export type SitemapInfo = {
  path: string;
  lastSubmitted?: string;
  lastDownloaded?: string;
  isPending?: boolean;
  isSitemapsIndex?: boolean;
  warnings?: string;
  errors?: string;
  contents?: { type: string; submitted?: string; indexed?: string }[];
};
