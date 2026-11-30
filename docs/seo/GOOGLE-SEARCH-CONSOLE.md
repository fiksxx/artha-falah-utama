# Panduan Google Search Console & GA4 — arthalabs.id

Langkah yang dilakukan pemilik situs setelah deploy. Tidak ada langkah di sini yang bisa dilakukan dari kode.

## 1. Setelah deploy (sekali)

1. Buka <https://search.google.com/search-console/> dan pilih properti **Domain `arthalabs.id`** (atau properti URL `https://arthalabs.id/` yang sudah ada). Pastikan status verifikasi masih aktif. Verifikasi DNS tidak bergantung pada kode; bila memakai metode Tag HTML, isi `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` di Vercel.
2. **Sitemap** → pastikan `https://arthalabs.id/sitemap.xml` terdaftar (host **apex**, bukan `www`). Klik untuk memuat ulang; jumlah URL yang ditemukan seharusnya ±3.198 (sejak Phase 2; 29 Nov 2026: 3.197; sebelum 29 Nov: 2.855; sebelum November: 2.787). Status harus "Success".
   - Per 30 Nov 2026 yang terdaftar adalah `https://www.arthalabs.id/sitemap.xml`. Tambahkan versi apex, lalu hapus entri `www` — **sekali saja**, jangan hapus-kirim berulang.
   - Tambahkan juga **`https://arthalabs.id/sitemaps/index.xml`** (sitemap index per segmen: halaman, landing, paginasi, produk per brand, artikel). Isinya sama dengan `sitemap.xml`; gunanya agar laporan Pengindeksan bisa difilter per segmen.
3. **URL Inspection** → uji URL berikut dengan **Test Live URL**, lalu periksa *Page fetch*, *Indexing allowed*, *User-declared canonical* = URL itu sendiri, dan tangkapan layar render:
   - `https://arthalabs.id/`
   - `https://arthalabs.id/alat-laboratorium`
   - `https://arthalabs.id/alat-laboratorium/autoclave`
   - `https://arthalabs.id/brand/biobase`
   - satu halaman produk, satu artikel
4. Untuk 5–10 URL terpenting saja, boleh klik **Request Indexing**. Jangan meminta pengindeksan massal; sitemap dan tautan internal sudah cukup. Indexing API Google **tidak** untuk halaman produk biasa.
5. Uji satu halaman produk dan satu landing page di **Rich Results Test** (<https://search.google.com/test/rich-results>) dan **Schema Markup Validator** (<https://validator.schema.org/>).

## 2. Yang diharapkan muncul (bukan error)

- **Product snippets / Merchant listings: "Either offers, review, or aggregateRating should be specified".** Disengaja: harga publik, ulasan, dan rating nyata belum ada, sehingga tidak dibuat Offer/rating palsu. Halaman tetap bisa diindeks; hanya tidak memenuhi syarat rich result produk.
- **Page with redirect** untuk URL lama `/artha-labs/kategori/...` — benar, sudah dialihkan ke landing page baru.
- **Alternate page with proper canonical tag** untuk `/artha-labs?kategori=…` — benar, canonical-nya `/artha-labs`.
- **Excluded by 'noindex' tag** untuk `/reagen/media-kultur` dan `/alat-kesehatan/alat-bantu-rehabilitasi` — koleksi dengan produk < 3.

## 3. Membaca laporan Page indexing

| Status | Arti | Tindakan |
| --- | --- | --- |
| Crawled – currently not indexed | Google sudah membaca tetapi belum memasukkan | Tunggu; perkuat isi halaman dan tautan internal. Bukan error teknis. |
| Discovered – currently not indexed | URL diketahui, belum dirayapi | Wajar untuk katalog besar; tautan internal + sitemap sudah ada. |
| Duplicate without user-selected canonical | Google menganggap duplikat | Periksa halaman; seharusnya tidak muncul untuk produk (semua punya canonical). Laporkan contohnya. |
| Alternate page with proper canonical tag | Versi lain dari halaman canonical | Normal untuk URL ber-parameter. |
| Excluded by 'noindex' tag | Sengaja tidak diindeks | Normal untuk koleksi tipis. Bila muncul di halaman produk, itu masalah. |
| Page with redirect | URL dialihkan | Normal untuk URL lama. |
| Soft 404 | Halaman dianggap kosong | Periksa contoh URL; landing page kosong tidak dibuat. |
| Not found (404) | URL tidak ada | Normal untuk URL salah ketik; tambahkan redirect hanya bila ada halaman pengganti yang setara. |
| Server error (5xx) | Gagal dilayani | Cek log Vercel. |
| Blocked by robots.txt | Diblokir | Seharusnya hanya `/api/*`. |

Tidak semua URL yang dikecualikan adalah error.

## 3a. Validate Fix

Setelah perbaikan untuk satu alasan di laporan Pages (mis. "Not found (404)" atau "Server error") selesai dan ter-deploy, buka alasan itu → **Validate Fix**. Google akan merayapi ulang contoh URL secara bertahap (bisa beberapa minggu). Jangan menekan Validate Fix untuk status yang memang disengaja (noindex koleksi tipis, alternate canonical, redirect).

## 3b. Data yang perlu diekspor untuk audit lanjutan

Audit 29 Nov 2026 tidak memakai data Search Console (tidak ada akses). Untuk memeriksa status **terindeks** per URL, ekspor dan kirimkan:

1. **Pages** (Indexing → Pages): ekspor "Why pages aren't indexed" per alasan (setiap baris → Export → CSV), terutama *Crawled – currently not indexed*, *Discovered – currently not indexed*, *Duplicate…*, *Soft 404*, *Not found*.
2. **Pages → All known pages / All submitted pages**: jumlah Indexed vs Not indexed.
3. **Sitemaps**: tangkapan status `sitemap.xml` (Discovered URLs, Last read).
4. **Settings → Crawl stats**: ringkasan per response code dan per file type (90 hari).
5. **Performance**: Pages dan Queries 3 bulan terakhir (Export).
6. Hasil **URL Inspection** untuk 5–10 URL yang belum terindeks (Google-selected canonical, Last crawl, Crawl allowed, Page fetch).

## 4. Pemantauan rutin (bulanan)

- **Performance → Search results:** bandingkan 28 hari sesudah deploy dengan 28 hari sebelumnya (Compare). Filter **Page** berisi `/alat-laboratorium`, `/brand/`, `/artha-labs/` untuk melihat landing page vs produk. Filter **Query** berisi "jual", nama brand, atau jenis alat.
- **Pages:** jumlah halaman terindeks dan alasan pengecualian.
- **Core Web Vitals:** data pengguna nyata (bukan Lighthouse). Target p75: LCP ≤ 2,5 dtk, INP ≤ 200 ms, CLS ≤ 0,1.
- **Manual actions** dan **Security issues:** harus kosong.
- **Crawl stats** (Settings): lonjakan 4xx/5xx atau waktu respons.

Jangan menyimpulkan hasil sebelum ± 4–8 minggu; perubahan peringkat dan indexing tidak dijamin.

## 5. GA4

1. Pastikan `NEXT_PUBLIC_GA_MEASUREMENT_ID` terisi di Vercel (Production) dan tidak ada tag GA kedua (GTM/plugin) agar tidak tercatat ganda.
2. **Admin → Events:** setelah ada kunjungan, tandai `generate_lead` sebagai **Key event**. `click_whatsapp` boleh dipantau sebagai sinyal minat, tetapi bukan konversi pasti.
3. **Explore:** `view_item` per `item_brand`/`item_category`, `catalog_search` dengan `result_count = 0` (produk yang dicari tetapi belum ada di katalog).
4. Tidak ada nilai transaksi yang dikirim; jangan membuat konversi bernilai dari harga placeholder.
5. Hubungkan GA4 dengan Search Console (Admin → Product links) untuk laporan query organik di GA4.
