# Advanced SEO Audit — Phase 2 (30 November 2026)

Dokumen induk Phase 2. Dokumen pendamping:

| Topik | File |
|---|---|
| Setup API Search Console | `GSC-API-SETUP.md` |
| Pemetaan kata kunci → URL | `KEYWORD-URL-MAPPING.csv` |
| Audit konten per produk | `PRODUCT-CONTENT-AUDIT.csv` |
| Antrean perbaikan konten | `CONTENT-ENRICHMENT-QUEUE.csv` |
| Pesaing & matriks celah | `COMPETITOR-GAP-ANALYSIS.md` |
| Rencana konten 3–6 bulan | `CONTENT-ROADMAP.md` |
| Peluang backlink + draf outreach | `BACKLINK-OPPORTUNITIES.md` |
| Baseline performa | `SEO-PERFORMANCE-BASELINE.json` |
| Data ekspor GSC ternormalisasi | `data/gsc-export-2026-11-30.json` |
| Inventaris URL + status indeks | `laporan/seo-inventory-2026-11-30.csv` / `.md` |
| Model tautan internal | `laporan/internal-link-model-2026-11-30.csv` |
| Riwayat perubahan | `SEO-CHANGELOG.md` |
| Rencana pemantauan setelah deploy | `POST-DEPLOYMENT-MONITORING.md` |

Label bukti dipakai konsisten: **TERUKUR** (diukur dari data/alat), **MODEL** (hitungan
internal dengan asumsi tertulis), **HIPOTESIS** (dugaan yang belum dibuktikan), **TIDAK
TERSEDIA** (tidak ada data; tidak diisi tebakan).

---

## 1. Validasi pekerjaan sebelumnya

### 1.1 Angka 3.199 / 3.197 / 3.142

| Angka | Arti | Sumber |
|---|---|---|
| 3.199 | URL yang diperiksa crawl live 29 Nov: semua 200, canonical ke diri sendiri | crawl browser, `laporan/indexing-2026-11-29.csv` |
| 3.197 | URL di `/sitemap.xml` = 3.199 − 2 koleksi tipis yang sengaja `noindex` (`/reagen/media-kultur`, `/alat-kesehatan/alat-bantu-rehabilitasi`) | sitemap live |
| 3.142 | URL yang dirender harness lokal (2.731 produk + 411 halaman koleksi); halaman utama, artikel, dan `/brand` dirender terpisah. Bukan angka situs | harness |
| **3.198** | Sitemap **setelah Phase 2** (+1 landing `/alat-laboratorium/microwave-digestion-system`) | `npm run seo:audit` |

### 1.2 Sumber, lokal, live

| Lapisan | Status | Catatan |
|---|---|---|
| Kode sumber (laptop pemilik) | Diperbarui Phase 2 | lihat `SEO-CHANGELOG.md` |
| Harness typecheck (stub tipe Next) | **PASS** | bukan pengganti `npm run typecheck` |
| `npm run seo:audit` | **PASS** — CRITICAL 0, ERROR 0, WARNING 1 (2 koleksi tipis, disengaja) | `public/` tidak ada di harness → cek gambar NOT TESTED |
| `npm run seo:test` (13 uji tooling GSC) | **PASS** 13/13 | server tiruan, tanpa jaringan |
| `npm run lint`, `npm run build` | **NOT TESTED** | npm/Next tidak tersedia di lingkungan kerja; wajib dijalankan pemilik |
| Live (arthalabs.id) | Versi sebelum Phase 2 | Phase 2 belum di-deploy |

### 1.3 HTTP/HTTPS dan www/non-www (TERUKUR, 30 Nov)

- `http://www.arthalabs.id/artha-labs?x=1` → mendarat di `https://arthalabs.id/artha-labs?x=1` (path & query utuh).
- `https://www.arthalabs.id/sitemap.xml` → dialihkan ke host apex.
- `robots.txt` menunjuk `https://arthalabs.id/sitemap.xml`; seluruh 3.197 `<loc>` di host apex; canonical, JSON-LD, dan tautan internal semuanya apex.
- **Kode status tiap lompatan (301/308): NOT TESTED** dari lingkungan ini (proxy menolak koneksi langsung; browser menyembunyikan redirect lintas-origin). Ekspor Crawl Stats mencatat 0,78% respons "Dipindahkan secara permanen (301)". Jalankan `npm run seo:crawl` dari laptop untuk melihat kode pastinya (bagian `hostChecks`).

**Kesimpulan masalah domain (catatan GSC no. 5):** konfigurasi situs SUDAH konsisten ke
`https://arthalabs.id`. Yang tidak konsisten adalah **sitemap yang dikirim di Search Console**:
`https://www.arthalabs.id/sitemap.xml`. Google tetap membacanya (lewat redirect), tetapi
laporan dan filter sitemap jadi terpecah. Tindakan pemilik (sekali saja, tanpa hapus-kirim
berulang): kirim `https://arthalabs.id/sitemap.xml` dan `https://arthalabs.id/sitemaps/index.xml`,
lalu hapus entri sitemap `www`. Beranda `www` masih punya 36 tayangan sendiri di ekspor —
itu sisa URL lama yang akan dikonsolidasikan Google ke apex lewat redirect; tidak perlu tindakan lain.

### 1.4 Performa (lab, bukan data lapangan)

- **Field data (CrUX): TIDAK TERSEDIA** — GSC: tidak ada data penggunaan 90 hari (trafik terlalu kecil). Target tetap LCP ≤ 2,5 dtk, INP ≤ 200 ms, CLS ≤ 0,1.
- **PageSpeed Insights API: BLOCKED** — kuota anonim harian habis ("Queries per day"); bukan masalah situs.
- **LCP/INP/TTFB lab: NOT TESTED** — panel browser bawaan tersembunyi, timing tidak dapat dipercaya.
- **Berat halaman (TERUKUR, 30 Nov, 5 halaman):** HTML 126–249 KB (terbesar `/artha-labs`), JavaScript 14–15 file / 642–672 KB (setelah dekompresi), CSS 58 KB, 1 preload font, tanpa skrip pihak ketiga di HTML awal (GA dimuat setelah interaktif). Gambar di bawah lipatan memakai `loading="lazy"` (mis. beranda 50 dari 53).
- Temuan kecil: logo terang **dan** gelap sama-sama di-preload (`logo.png`, `logo-dark.png`) — satu di antaranya tidak terlihat. Dampak kecil (gambar 256 px); masuk backlog P2.

---

## 2. Search Console intelligence

### 2.1 Tooling yang dibuat (read-only)

`npm run seo:gsc -- <perintah>` — tanpa dependency baru (Node ≥ 22.18):

| Perintah | Fungsi |
|---|---|
| `import` | Membaca ekspor XLSX/CSV dari UI GSC (Coverage, Performance, Crawl stats) → JSON. Memulihkan sel posisi yang berubah jadi tanggal `d.m` (65 sel di ekspor ini) dan mengenali rasio crawl dalam basis poin |
| `baseline` | JSON impor → `SEO-PERFORMANCE-BASELINE.json` (28/90 hari, segmentasi) |
| `performance` | Search Analytics API (`dataState: final`, paginasi 25.000 baris) |
| `sitemaps` | Sitemaps API (daftar & status pemrosesan) |
| `inspect` | URL Inspection API: antrean prioritas, anggaran harian (default 1.800 dari kuota 2.000/hari/properti), checkpoint per URL, aman dihentikan & dilanjutkan, inspeksi ulang inkremental |
| `inventory` | Menggabungkan crawl + inspeksi + ekspor → status per URL (12 kelas) |

Kuota diverifikasi di developers.google.com/webmaster-tools/limits (30 Nov 2026): URL
Inspection 2.000/hari & 600/menit per properti; Search Analytics 1.200/menit per properti.
Autentikasi service account (JWT RS256 via `node:crypto`) atau OAuth refresh token, scope
`webmasters.readonly`, hanya dari environment variable. Detail: `GSC-API-SETUP.md`.
**API sungguhan belum dijalankan** (belum ada kredensial) — hanya diuji dengan server tiruan.

### 2.2 Baseline indeks (TERUKUR dari ekspor 30 Nov)

| Titik | Terindeks | Tidak diindeks | Diketahui Google |
|---|---:|---:|---:|
| 28 Sep | 322 | 631 | 953 |
| 13 Okt (puncak) | 438 | 555 | 993 |
| 24 Okt | 291 | 702 | 993 |
| 23 Nov (terakhir) | **238** | **755** | 993 |

Alasan tidak diindeks (23 Nov): **Ditemukan – saat ini tidak diindeks 472**, **Di-crawl – saat
ini tidak diindeks 281**, Halaman dengan pengalihan 2 (validasi dimulai). Laporan dipotong
pada 23 Nov — **sebelum** deploy sitemap 3.197 URL (29 Nov), jadi Google baru mengenal ±⅓
URL situs saat ini.

### 2.3 Inventaris URL (`laporan/seo-inventory-2026-11-30.*`)

3.200 URL dari data situs (3.198 indexable + 2 noindex disengaja):

| Status | URL | Bukti |
|---|---:|---|
| INDEXED | 203 | pernah tampil di hasil Google 7 Sep–27 Nov (keyakinan sedang — status kini perlu inspeksi) |
| INDEXABLE_BUT_STATUS_UNKNOWN | 2.994 | 200, canonical sendiri, di sitemap, belum ada data GSC per URL |
| INTENTIONALLY_NOINDEX | 2 | koleksi < 3 produk |
| UNKNOWN | 1 | landing baru Phase 2 (belum di-crawl) |
| Lainnya (NOT_INDEXED, DISCOVERED/CRAWLED_NOT_INDEXED, DUPLICATE, CANONICAL_MISMATCH, BLOCKED, REDIRECT, HTTP_ERROR) | 0 | belum ada data per URL — **bukan berarti tidak ada** |

Ekspor Coverage dari UI hanya memuat angka agregat. Untuk mengisi kelas per URL: ekspor
contoh URL per alasan dari GSC (tombol Ekspor di halaman alasan) lalu
`npm run seo:gsc -- inventory --examples "Di-crawl - saat ini tidak diindeks=file.csv"`, atau
jalankan `inspect` setelah kredensial siap.

### 2.4 Akar masalah (root cause)

1. **Sebagian besar katalog masih baru bagi Google (TERUKUR + HIPOTESIS kuat).** Dari 192
   produk yang pernah tampil di Google, **184 adalah Infitek**, 6 MERCK, 2 DLAB. BIOBASE (986),
   Jeio Tech (355), Allsheng (125), Eppendorf (117), Metash (54), Hermle (22): **0 tayangan**.
   Catatan proyek menunjukkan data brand-brand ini diambil November 2026, dan Google hanya
   mengenal 993 URL. Skor konten produk bertayangan (72) sama dengan yang tidak (73), dan model
   tautan internal sama rata per brand (median 6 tautan masuk) → pembedanya **umur/penemuan**,
   bukan kualitas atau struktur tautan.
2. **"Ditemukan – tidak diindeks" (472):** Google tahu URL tetapi belum meng-crawl. Lazim untuk
   domain baru dengan otoritas rendah (0 backlink tercatat, tidak ada sebutan pihak ketiga
   ditemukan di web untuk "Artha Falah Utama"). Crawl rata-rata ±290 permintaan/hari dengan
   respons rata-rata 174 ms — server bukan penghambat.
3. **"Di-crawl – tidak diindeks" (281) & penurunan 438 → 238 (HIPOTESIS):** konten produk
   Infitek sebagian besar terjemahan deskripsi pabrikan yang juga ada di situs pabrikan dan
   marketplace. Penurunan tayangan terjadi 16 Okt dan penurunan indeks 24 Okt, bersamaan
   dengan volatilitas peringkat Google yang dilaporkan Search Engine Roundtable pada 16 dan 24
   Okt 2026 (tidak dikonfirmasi Google). Korelasi, bukan bukti.
4. **Snippet produk akan hilang (TERUKUR + konsekuensi yang disengaja).** 363 tayangan "Cuplikan
   produk" berasal dari periode ketika JSON-LD memuat Offer harga Rp1. Offer palsu itu sudah
   dihapus (Phase 1); cuplikan harga tidak akan muncul lagi sampai ada harga publik yang sah.
5. **Laporan "677 tautan internal ke beranda" bukan masalah.** Itu sampel laporan Tautan GSC;
   setiap halaman menaut ke beranda lewat header/footer. Crawl live: 0 halaman yatim, median
   produk 6 tautan masuk, kedalaman klik maks. 7.

### 2.5 Antrean pemulihan

| Prioritas | Isi | Tindakan |
|---|---|---|
| **P0** (113 URL) | beranda, halaman utama, 70 landing halaman 1, `/brand`, 52 artikel | Inspeksi API pertama; bila CRAWLED/DISCOVERED_NOT_INDEXED → periksa konten & tautan. Request Indexing manual hanya untuk ≤ 10 URL terpenting yang berubah (bukan massal) |
| **P1** (2.556) | produk | Inspeksi bertahap 1.800/hari (±2 hari untuk semua); enrichment mulai dari `CONTENT-ENRICHMENT-QUEUE.csv` |
| **P2** (343) | paginasi | Pantau lewat `/sitemaps/paginasi.xml`; jangan dipaksa terindeks |
| MONITOR (188) | sudah pernah tampil | Pantau CTR/posisi |

Tidak memakai Indexing API (hanya untuk JobPosting/BroadcastEvent).

---

## 3. Kata kunci, visibilitas, dan pesaing

- **Volume pencarian: TIDAK TERSEDIA.** Tidak ada akses Keyword Planner/alat volume. Kolom
  volume di `KEYWORD-URL-MAPPING.csv` sengaja "TIDAK TERSEDIA"; prioritas memakai bukti nyata:
  tayangan GSC, posisi, kehadiran pesaing di SERP (30 Nov), dan jumlah produk di katalog.
- 91 baris pemetaan: 41 kueri GSC nyata + 33 kueri komersial inti dari taksonomi/SERP + 17
  topik panduan. Aksi: KEEP, OPTIMIZE, EXPAND, CREATE, MONITOR, OWNER DECISION.
- **Segmentasi kueri (90 hari, tabel kueri):** brand Artha Labs 3 tayangan (posisi 1); MERCK
  44 tayangan di posisi ±87 (39 dari Iran, kueri nomor katalog Persia); DLAB 5 tayangan
  posisi 4,8; kueri model/katalog 49 tayangan; informasional 6. Tabel kueri hanya mencakup
  89 dari 609 tayangan (sisanya kueri anonim yang disembunyikan Google).
- **Halaman:** produk 619 tayangan / 15 klik (CTR 2,4%); beranda (apex + www) 79 / 12; artikel
  78 / 1 dari 8 artikel (44 artikel belum pernah tampil); desktop CTR 7,6% vs mobile 2,1%.
- Pesaing & matriks celah: `COMPETITOR-GAP-ANALYSIS.md` (10 pesaing nyata, sumber & tanggal).

### Identitas model & sinonim

- Pencarian katalog sudah menyamakan "Z 216 M" = "z216m" = "1.00030" = "100030" (huruf/angka
  saja). Phase 2: halaman produk MERCK menampilkan nomor katalog dalam dua penulisan
  (`1.00030 / 100030`) dan JSON-LD memakai `mpn` hanya untuk MERCK berpola katalog tunggal.
- Sinonim ID↔EN pencarian katalog (`src/lib/search-synonyms.ts`, 39 kelompok). Uji 30 Nov:
  "sentrifuge" 0 → 271 hasil, "autoclaf" 0 → 164, "evaporator putar" 0 → 72, "termosiklus"
  0 → 18, "asetonitril" 0 → 2, "destilator" 0 → 6. Kata kunci tanpa sinonim tidak berubah.
  Pencarian tetap berbasis frasa (perilaku lama dipertahankan).

---

## 4. Konten produk

`npm run seo:content` → `PRODUCT-CONTENT-AUDIT.csv` (2.731 baris) & `CONTENT-ENRICHMENT-QUEUE.csv` (955 baris).

| Metrik (TERUKUR) | Nilai |
|---|---|
| Skor rata-rata (0–100, rumus di skrip) | 73 |
| Sebaran skor | 0–39: 7 · 40–59: 119 · 60–79: 2.306 · 80–100: 299 |
| Median kata deskripsi | 79 (MERCK rata-rata 17 kata) |
| Deskripsi < 60 kata | 477 |
| Spesifikasi < 4 baris | 27 |
| Tanpa brosur/datasheet | 2.325 |
| Pasangan near-duplicate (Jaccard ≥ 0,5; MinHash-LSH + Jaccard eksak, shingle 3 kata) | 802 |
| Pasangan ≥ 0,8 | 50 (15 dalam satu seri) |
| Produk mirip ≥ 0,8 di luar seri | 59 (mis. kit uji narkoba BIOBASE, beaker JeioTech) |

Deskripsi umumnya unik antarproduk; masalah utamanya **tipis** dan **mirip sumber pabrikan**,
bukan saling menyalin.

**Pilot enrichment (data terverifikasi saja):** tabel perbandingan seri otomatis di 656 halaman
produk (242 seri). Kolomnya diambil dari spesifikasi yang sudah ada — label yang dimiliki semua
anggota seri dan nilainya berbeda (maks. 3 kolom, sel ≤ 60 karakter). Contoh DLAB TopPette:
Nomor Katalog, Rentang Volume, Volume Pengujian untuk 9 varian. **Penulisan ulang deskripsi
TIDAK dilakukan**: tidak ada datasheet resmi yang bisa diverifikasi dari lingkungan ini, dan
aturan proyek melarang informasi teknis karangan. Antrean menyebut sumber data yang dibutuhkan.

**Halaman industri:** tidak dibuat. Tidak ada data nyata (studi kasus, pelanggan per industri,
aplikasi yang tervalidasi) untuk mengisinya tanpa mengarang; halaman generik per industri
berisiko menjadi doorway. Syarat dibuat: lihat `CONTENT-ROADMAP.md`.

**Dua koleksi noindex** (`/reagen/media-kultur`, `/alat-kesehatan/alat-bantu-rehabilitasi`):
masing-masing 1 produk → tetap noindex. Akan otomatis indexable bila produknya ≥ 3.

**Landing baru (justified):** `/alat-laboratorium/microwave-digestion-system` — kueri GSC nyata
(posisi 3,6) + 12 produk dari 2 brand. Kombinasi brand × jenis **tidak** dibuat (tidak ada kueri
GSC yang menunjuk kombinasi itu). Kandidat berikutnya hanya bila data GSC mendukung: Kjeldahl
(21 produk), Dissolution Tester (16).

---

## 5. Struktur, crawl, dan teknis

- **Model tautan internal** (`npm run seo:links`, MODEL — bukan PageRank Google): 3.200 node,
  47.711 tepi. Skor relatif 0–100: beranda 99; landing median 3,2; artikel 2,2; produk 0,14;
  paginasi 0,09. Jumlah tautan masuk model divalidasi terhadap crawl live (median produk 6 = 6;
  `/brand` 119 = 119). Produk bertayangan vs tidak: median skor sama (0,13 vs 0,15).
- **Paginasi:** 342 halaman, self-canonical, nomor halaman lompatan (…20…40…) menjaga kedalaman
  klik ≤ 7. Dipertahankan; dipantau lewat sitemap segmen. Tidak perlu `noindex`.
- **URL penawaran (`/artha-labs?...` dari tombol "Minta Penawaran"):** sudah `rel="nofollow"`,
  tidak di sitemap, canonical ke `/artha-labs`. Tidak diblok di robots.txt — sengaja, agar
  Google tetap bisa membaca canonical-nya.
- **Efisiensi crawl (TERUKUR, ekspor):** 19.702 permintaan; gambar 73,4% (Googlebot Image
  73,6%), HTML 7,5% (±1.486), JS 4,6%; tujuan penemuan 73%, refresh 27%; 404 hanya 0,08%.
  Banyaknya crawl gambar wajar untuk katalog bergambar dan tidak menghabiskan "anggaran crawl"
  pada situs ±3.200 URL. Tidak ada perubahan.
- **Sitemap segmen (baru):** `/sitemaps/index.xml` → halaman (5), landing (68), paginasi (342),
  produk per brand (9 file), artikel (52). Isi identik dengan `/sitemap.xml` (diuji: 0 URL
  berbeda). Gunanya hanya pemantauan per segmen di laporan Pengindeksan.
- **Image sitemap:** tidak dibuat. Gambar sudah ditemukan Google (73% crawl adalah gambar) dan
  tidak ada tujuan Google Images yang jelas untuk B2B ini; manfaatnya tidak sebanding.
- **Structured data:** Organization, WebSite, BreadcrumbList, Product (tanpa Offer/rating),
  Article, CollectionPage, ItemList — semantik konsisten. `mpn` ditambahkan hanya untuk MERCK.
- **Merchant Center / listing gratis: TIDAK MEMENUHI SYARAT** sekarang — butuh harga publik dan
  ketersediaan yang akurat per produk, kebijakan retur/pengiriman. Keputusan pemilik.

## 6. Konversi (GA4)

- Event: `view_item`, `catalog_search`, `quote_request_start`, `contact_form_submit`,
  `generate_lead`, `click_whatsapp`. Tanpa data pribadi.
- **BUG DITEMUKAN & DIPERBAIKI (TERUKUR live):** `view_item` tidak pernah masuk `dataLayer`
  karena efek React berjalan sebelum gtag terpasang. `trackEvent` kini menahan peristiwa maks.
  10 detik sampai gtag siap (diuji dengan simulasi). Data di properti GA4: **NOT TESTED**
  (tidak ada akses GA4). Pemilik: tandai `generate_lead` sebagai Key Event, cek DebugView.

## 7. Kepercayaan bisnis & lokal

Daftar tunggu pemilik (tidak boleh diisi tanpa bukti): status hubungan resmi dengan tiap brand
(distributor/authorized/reseller), NIB/legalitas yang boleh ditampilkan, alamat & jam layanan
(WIB/WITA), garansi & layanan purna jual nyata, foto tim/gudang, sertifikasi (mis. CDAKB) bila
memang dimiliki, testimoni nyata dengan izin. **Google Business Profile:** embed peta di situs
menunjuk tempat "CV Artha Falah Utama" — pastikan profilnya diklaim, kategori benar, NAP sama
dengan situs. Detail backlink & lokal: `BACKLINK-OPPORTUNITIES.md`.

## 8. Pipeline produk baru

1. Tambah data di `src/lib/data/products.ts` (field wajib; spesifikasi dari datasheet resmi).
2. `npm run seo:audit` (slug, judul, deskripsi unik) dan `npm run seo:content` (skor ≥ 70).
3. Build & deploy → URL otomatis masuk `/sitemap.xml` dan `/sitemaps/produk-<brand>.xml`,
   landing kategori/jenis/brand, paginasi, dan tabel seri.
4. Hari ke-3–7: `npm run seo:gsc -- inspect --urls baru.txt` (bukan Request Indexing massal).
5. Hari ke-28: cek di inventaris; bila CRAWLED_NOT_INDEXED → enrichment.
