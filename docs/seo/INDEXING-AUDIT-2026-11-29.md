# Audit Indexing Seluruh URL — 29 November 2026

Pemeriksaan respons HTTP & HTML **nyata** situs production `https://arthalabs.id` (versi yang sudah memuat landing page November 2026), ditambah analisis source code. Laporan per URL: `docs/seo/laporan/indexing-2026-11-29.csv` (3.199 URL halaman + 33 URL uji: redirect, 404, parameter, file teknis).

## 1. Metode

| Langkah | Cara | Cakupan |
| --- | --- | --- |
| Inventaris dari data | Modul yang sama dengan website (`products`, `collections`, `activities`, `navItems`) | 3.199 URL halaman |
| Crawl production | `scripts/seo/browser-crawl.js` di browser pada arthalabs.id: `sitemap.xml` + BFS tautan internal, konkurensi 4, jeda 120 ms, hanya GET, 595 detik | 3.199 URL (identik dengan inventaris; diverifikasi dengan hash SHA-256 daftar path) |
| Uji URL khusus | Redirect lama, `/halaman/1`, trailing slash, huruf besar, slug salah, nomor halaman salah, URL ber-parameter, file teknis | 32 URL |
| Aset | HEAD ke setiap gambar produk unik, brosur/dokumen, logo brand, og-image | 2.737 file |
| Kedalaman klik | Graf tautan dari render server seluruh halaman + tautan menu/footer | 3.199 halaman |
| Kualitas konten | Kemiripan deskripsi & tabel spesifikasi dari data | 2.731 produk |

**Tidak diuji:** status *terindeks* Google (tidak ada akses Search Console); host `www`/`http` (crawler browser tidak dapat meminta host lain; terakhir terverifikasi 27 Sep 2026); responsif & interaksi UI; build lokal versi terbaru.

## 2. Ringkasan

| Indikator | Sebelum revisi (live 29 Nov) | Setelah revisi (kode) | Status |
| --- | --- | --- | --- |
| Total URL halaman ditemukan | 3.199 | 3.199 | PASS |
| Total URL layak diindeks | 3.197 | 3.197 | PASS |
| Total URL dalam sitemap | 2.855 | 3.197 | DIPERBAIKI |
| URL layak indeks yang belum masuk sitemap | 342 (semua halaman paginasi) | 0 | DIPERBAIKI |
| Halaman produk | 2.731 | 2.731 | PASS |
| Halaman kategori / subkategori / jenis (hal. 1) | 3 / 31 / 26 | sama | PASS |
| Halaman brand (+ daftar brand) | 9 (+1) | sama | PASS |
| Halaman artikel | 52 | 52 | PASS |
| Halaman paginasi | 342 | 342 | PASS |
| URL halaman dengan HTTP 200 | 3.199 / 3.199 | sama | PASS |
| URL redirect (uji URL lama) | 13 / 13 mendarat di tujuan setara, 1 lompatan | sama | PASS |
| URL 404 (uji URL tidak ada) | 7 / 7 menjawab 404 + noindex (bukan soft 404) | sama | PASS |
| URL 5xx | 0 | 0 | PASS |
| Tautan internal rusak | 0 | 0 | PASS |
| Aset rusak (gambar, brosur, logo) | 0 / 2.737 | – | PASS |
| Orphan pages | 0 (tautan masuk minimum 1) | 0 | PASS |
| Kedalaman klik maks: produk / paginasi | 7 / 52 | 5 / 7 | DIPERBAIKI |
| URL duplikat ber-parameter yang ditautkan dofollow | 2.731 (`/contact?product=…`, 22.796 tautan) | 0 (nofollow) | DIPERBAIKI |
| URL filter katalog yang ditautkan | 149, 100% nofollow, canonical `/artha-labs` | sama | PASS |
| Canonical salah / ganda / hilang | 0 / 0 / 0 | 0 | PASS |
| og:url ≠ canonical | 0 | 0 | PASS |
| Metadata hilang (title/description) | 0 | 0 | PASS |
| Title / description kembar (halaman indexable) | 0 / 0 | 0 / 0 | PASS |
| H1 ≠ 1 | 0 | 0 | PASS |
| JSON-LD tidak valid | 0 (produk tanpa Product: 0) | 0 | PASS |
| Noindex tidak disengaja | 0 (noindex hanya 2 koleksi tipis, disengaja) | 0 | PASS |
| Diblokir robots.txt | 0 (hanya `/api/`) | 0 | PASS |
| X-Robots-Tag menghambat | 0 (hanya `/data/*.json`, disengaja) | 0 | PASS |
| Redirect loop / chain | 0 / 0 | 0 / 0 | PASS |
| URL terindeks Google | TIDAK TERSEDIA | – | NOT TESTED |
| URL belum terindeks Google | TIDAK TERSEDIA | – | NOT TESTED |

"Sebelum" = hasil crawl situs live. "Setelah" = hasil validator & simulasi pada kode baru; berlaku di live setelah Anda deploy.

## 3. Klasifikasi URL

**A. Indexable (3.197):** beranda, katalog `/artha-labs`, `/activity`, `/contact`, `/brand`, 3 kategori, 29 subkategori, 26 jenis produk, 9 brand, 342 halaman paginasi, 2.731 produk, 52 artikel. Semuanya 200, `index, follow`, canonical ke diri sendiri, ada tautan masuk, dan (setelah perbaikan) ada di sitemap.

**B. Non-indexable disengaja:**
- 2 koleksi dengan 1 produk: `/reagen/media-kultur`, `/alat-kesehatan/alat-bantu-rehabilitasi` (`noindex, follow`, tidak di sitemap).
- URL ber-parameter: filter/pencarian/urutan katalog (`/artha-labs?…`), formulir penawaran (`/contact?product=…`), parameter tracking (`?utm_…`) → canonical ke URL tanpa parameter.
- File teknis `/data/katalog.json`, `/data/nama-produk.json` (`X-Robots-Tag: noindex`); `/api/*` (Disallow).
- Tidak ditemukan halaman admin, preview, atau hasil pencarian internal ber-URL tersendiri.

**C. Redirect (308):** `/artha-labs/kategori/…` → landing page setara; `/artha-exp/*` → `/artha-labs`; `…/halaman/1` → halaman koleksi; trailing slash → tanpa slash; slug artikel "hermo" → "hermle".

**D. Error / perlu perbaikan:** tidak ada URL error. Tiga masalah kesiapan teknis ditemukan dan diperbaiki di kode (bagian 4).

## 4. Akar masalah & perbaikan

| # | Temuan | Akar masalah | Perbaikan | File |
| --- | --- | --- | --- | --- |
| 1 | 342 halaman paginasi indexable tidak ada di sitemap | Keputusan awal: paginasi hanya ditemukan lewat tautan | Semua halaman koleksi indexable (termasuk paginasi) masuk sitemap; validator kini memeriksa "URL indexable belum di sitemap" dan "URL noindex di sitemap" | `src/app/sitemap.ts`, `scripts/seo/audit.mts`, `scripts/seo/crawl.mts` |
| 2 | Halaman paginasi terdalam 52 klik dari beranda; sebagian produk 6–7 klik | Paginasi hanya menampilkan ±1 halaman di sekitar halaman aktif; kategori Alat Laboratorium punya 107 halaman | Jendela ±2 + lompatan berkala (mis. 20, 40, 60, 80, 100) untuk koleksi > 20 halaman | `src/components/ui/Pagination.tsx` |
| 3 | 2.731 URL `/contact?product=…` ditautkan dofollow (22.796 tautan) | Tautan "Minta penawaran" di setiap kartu & halaman produk | `rel="nofollow"` pada tautan penawaran; fungsi formulir tidak berubah | `ProductCard.tsx`, `ProductHeader.tsx`, `app/artha-labs/[slug]/page.tsx` |

## 5. Kualitas konten (faktor di luar teknis)

- Deskripsi produk: 2.731/2.731 unik (minimum 105 karakter, median 512). Tidak ada produk dengan deskripsi + spesifikasi identik.
- Tabel spesifikasi identik: 7 kelompok / 15 produk (rapid test BIOBASE dengan format kemasan sama); deskripsi tetap berbeda. Tidak perlu tindakan.
- 12 produk dengan kurang dari 3 baris spesifikasi — layak dilengkapi bila datasheet resmi tersedia (jangan dikarang).
- Teks utama halaman produk minimum 2.544 karakter; tidak ada halaman kosong/tipis. Semua halaman produk punya gambar.
- Harga placeholder: 0 (sudah "Harga berdasarkan penawaran").
- Koleksi dengan 3 produk (`/reagen/buffer-larutan`, `/alat-kesehatan/alat-pemantauan-pasien`) tetap indexable; pantau di Search Console, naikkan `MIN_INDEXABLE_PRODUCTS` bila Google menilainya tipis.

Konfigurasi teknis yang benar tidak menjamin Google mengindeks semua halaman; Google memilih berdasarkan kualitas dan permintaan pencarian.

## 6. Produk baru

Tidak perlu konfigurasi manual. Menambah entri di `products.ts` otomatis menghasilkan: URL (slug unik), title, meta description, canonical, Product + BreadcrumbList JSON-LD, breadcrumb, tautan dari landing page kategori/subkategori/brand/jenis (+ paginasi), sitemap, dan halaman statis saat build (`generateStaticParams`, HTML server-rendered). `npm run seo:audit` dan `npm run seo:crawl` membaca data yang sama sehingga ikut memeriksa produk baru.

## 7. Langkah Anda

1. `npm run typecheck && npm run lint && npm run seo:audit && npm run build`, lalu `npm start` dan `npm run seo:crawl -- --base http://localhost:3000` → harus 0 CRITICAL/ERROR.
2. Deploy.
3. `npm run seo:crawl` (production) → cek juga `hostChecks` (www & http).
4. Search Console: muat ulang sitemap (±3.197 URL), URL Inspection untuk 1 halaman paginasi + 1 produk + 1 landing page; ikuti `GOOGLE-SEARCH-CONSOLE.md`.
5. Untuk status terindeks per URL, kirimkan ekspor Search Console yang tercantum di `GOOGLE-SEARCH-CONSOLE.md` §3b.
