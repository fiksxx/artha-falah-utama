/**
 * PELACAKAN PERISTIWA (ANALYTICS)
 * ===============================
 *
 * Lapisan tipis di atas Google Analytics yang sudah dipasang lewat
 * `@next/third-parties`. Tidak ada library tambahan dan tidak ada script kedua
 * yang dimuat - fungsi di bawah hanya menitipkan peristiwa ke gtag yang sudah
 * ada di halaman.
 *
 * Tiga aturan yang dipegang file ini:
 *
 * 1. AMAN SAAT GA TIDAK AKTIF. Bila `NEXT_PUBLIC_GA_MEASUREMENT_ID` kosong,
 *    seluruh pemanggilan di bawah berhenti diam-diam. Tidak ada error di
 *    console, tidak ada permintaan jaringan.
 *
 * 2. DAFTAR PERISTIWA TERTUTUP. Nama dan parameter peristiwa didefinisikan
 *    sebagai union di bawah, sehingga salah ketik nama peristiwa menggagalkan
 *    build, bukan diam-diam mengirim data yang tidak pernah terbaca di laporan.
 *
 * 3. HANYA YANG DIPAKAI. Peristiwa di bawah dipilih karena masing-masing
 *    menjawab satu pertanyaan bisnis yang nyata. Jangan menambah peristiwa
 *    tanpa tahu laporan apa yang akan dibaca darinya.
 *
 * Kunjungan halaman TIDAK perlu dilacak di sini - GA4 sudah mencatatnya sendiri.
 */

/**
 * Peristiwa yang dilacak, beserta alasannya:
 *
 * - `catalog_search`      : kata kunci apa yang dicari pengunjung, dan berapa
 *                           hasilnya. Pencarian yang menghasilkan nol produk
 *                           adalah petunjuk paling berguna untuk menambah
 *                           katalog atau kata kunci produk.
 * - `quote_request_start` : pengunjung membuka form penawaran dari satu produk.
 *                           Menunjukkan produk mana yang paling diminati,
 *                           termasuk yang akhirnya tidak jadi dikirim.
 * - `contact_form_submit` : pesan berhasil terkirim. Dibandingkan dengan
 *                           `quote_request_start`, angkanya memperlihatkan
 *                           berapa banyak permintaan yang berhenti di tengah.
 * - `generate_lead`       : (event rekomendasi GA4) dikirim BERSAMAAN dengan
 *                           `contact_form_submit`, hanya setelah server
 *                           menjawab berhasil. Tandai event ini sebagai Key
 *                           Event di GA4. Tanpa `value`: belum ada nilai
 *                           transaksi yang sah.
 * - `view_item`           : (event rekomendasi GA4) halaman detail produk
 *                           dibuka. Tanpa harga/nilai (harga berdasarkan
 *                           penawaran).
 * - `click_whatsapp`      : klik tombol WhatsApp. Ini KLIK, bukan lead yang
 *                           pasti terkirim - jangan dijadikan konversi utama.
 *
 * Tidak ada data pribadi (nama, email, telepon, isi pesan) yang dikirim.
 */
export type AnalyticsItem = {
  item_id: string;
  item_name: string;
  item_brand?: string;
  item_category?: string;
  item_category2?: string;
  item_category3?: string;
};

export type AnalyticsEventMap = {
  catalog_search: { search_term: string; result_count: number };
  quote_request_start: { product_slug: string; category?: string };
  contact_form_submit: { is_quote_request: boolean };
  generate_lead: { lead_source: "contact_form"; is_quote_request: boolean };
  view_item: { items: AnalyticsItem[] };
  click_whatsapp: { link_location: string; item_id?: string };
};

type GtagFunction = (
  command: "event",
  eventName: string,
  eventParams?: Record<string, unknown>,
) => void;

declare global {
  interface Window {
    gtag?: GtagFunction;
  }
}

/** GA aktif bila ID diisi saat build (nilai NEXT_PUBLIC_* ditanam ke bundle). */
const GA_ENABLED = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

/**
 * Antrean singkat untuk peristiwa yang terjadi SEBELUM gtag siap.
 *
 * gtag dipasang `@next/third-parties` setelah halaman interaktif, sedangkan
 * efek React (mis. `view_item` di ProductViewTracker) berjalan saat hidrasi -
 * lebih dulu. Uji live 30 Nov 2026: `view_item` tidak pernah masuk dataLayer
 * karena alasan ini. Peristiwa ditahan maks. 10 detik lalu dikirim begitu gtag
 * ada (saat itu perintah `config` GA sudah lebih dulu terpasang).
 */
const MAX_PENDING = 20;
const RETRY_MS = 250;
const MAX_RETRIES = 40;
const pending: Array<[string, unknown]> = [];
let retryTimer: number | undefined;

function flushPending(): boolean {
  if (typeof window.gtag !== "function") return false;
  for (const [name, params] of pending.splice(0)) window.gtag("event", name, params as Record<string, unknown>);
  return true;
}

/**
 * Kirim satu peristiwa ke Google Analytics.
 * Tidak melakukan apa-apa di server maupun saat GA tidak dipasang.
 */
export function trackEvent<K extends keyof AnalyticsEventMap>(
  name: K,
  params: AnalyticsEventMap[K],
): void {
  if (typeof window === "undefined" || !GA_ENABLED) return;
  if (typeof window.gtag === "function") {
    flushPending(); // peristiwa yang tertahan dikirim lebih dulu agar urutannya tetap
    window.gtag("event", name, params);
    return;
  }
  if (pending.length >= MAX_PENDING) return;
  pending.push([name, params]);
  if (retryTimer !== undefined) return;

  let attempts = 0;
  retryTimer = window.setInterval(() => {
    attempts += 1;
    if (flushPending() || attempts >= MAX_RETRIES) {
      window.clearInterval(retryTimer);
      retryTimer = undefined;
      pending.length = 0;
    }
  }, RETRY_MS);
}
