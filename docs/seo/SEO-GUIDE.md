# Panduan Sistem SEO Artha Labs

Dokumen ini menjelaskan cara kerja SEO di kode situs dan cara merawatnya. Laporan audit November 2026 ada di `AUDIT-2026-11.md`; panduan Search Console di `GOOGLE-SEARCH-CONSOLE.md`; strategi kata kunci dan konten di `KEYWORD-DAN-KONTEN.md`.

## 1. Peta modul

| Modul | Isi |
| --- | --- |
| `src/lib/site.ts` | Sumber tunggal domain (`NEXT_PUBLIC_SITE_URL`, bawaan `https://arthalabs.id`), data perusahaan, kontak, GA4, verifikasi Search Console |
| `src/lib/seo.ts` | Judul beranda, `title.template` (`%s \| Artha Labs`), `createPageMetadata()` (canonical, Open Graph, Twitter, `noindex`), `absoluteUrl()`, JSON-LD Organization, CollectionPage/ContactPage, ItemList, `jsonLdScript()` (escape `<`) |
| `src/lib/seo-product.ts` | Path produk, judul produk, meta description produk, JSON-LD Product |
| `src/lib/pricing.ts` | Model harga: `publicPrice()`, `priceLabel()`, label "Harga berdasarkan penawaran" |
| `src/lib/data/collections.ts` | Seluruh landing page (kategori, subkategori, jenis produk terkurasi, brand), paginasi, urutan produk, tautan penyaring |
| `src/lib/collection-route.ts` | Metadata & validasi nomor halaman untuk route koleksi |
| `src/components/sections/CollectionView.tsx` | Tampilan landing page (server component) |
| `src/components/ui/Pagination.tsx` | Paginasi `<a href>` asli |
| `src/lib/sitemap-entries.ts` | Sumber tunggal isi sitemap (dipakai `/sitemap.xml` dan sitemap segmen) |
| `src/app/sitemap.ts`, `src/app/robots.ts` | Sitemap utama & robots |
| `src/app/sitemaps/[file]/route.ts` | Sitemap segmen untuk pemantauan GSC: `/sitemaps/index.xml`, `halaman`, `landing`, `paginasi`, `produk-<brand>`, `artikel` |
| `src/lib/search-synonyms.ts` | Sinonim ID↔EN pencarian katalog (hanya pencarian di browser) |
| `src/lib/catalog-number.ts` | Penulisan lain nomor katalog (MERCK `1.00030` → `100030`) |
| `src/lib/seo-pilot.ts` | Pilot judul produk + baseline-nya (Phase 2) |
| `src/lib/data/product-series.ts` | Kelompok seri + tabel perbandingan seri dari spesifikasi yang ada |
| `next.config.mjs` | Redirect permanen URL lama |
| `scripts/seo/audit.mts` | Validator (`npm run seo:audit`) |
| `scripts/seo/gsc.mts` + `scripts/seo/lib/*` | Tooling Search Console read-only (`npm run seo:gsc`), lihat `GSC-API-SETUP.md` |
| `scripts/seo/content-audit.mts` | Skor konten & near-duplicate produk (`npm run seo:content`) |
| `scripts/seo/link-graph.mts` | Model tautan internal (`npm run seo:links`) |
| `scripts/seo/gsc.test.mts` | Uji tooling (`npm run seo:test`) |

## 2. Struktur URL

| Jenis halaman | URL | Indexable | Di sitemap |
| --- | --- | --- | --- |
| Beranda | `/` | Ya | Ya |
| Katalog interaktif | `/artha-labs` | Ya | Ya |
| Katalog tersaring | `/artha-labs?kategori=…&subkategori=…&brand=…` | Canonical ke `/artha-labs` | Tidak |
| Kategori | `/alat-laboratorium`, `/reagen`, `/alat-kesehatan` | Ya | Ya |
| Subkategori | `/alat-laboratorium/sentrifugasi` | Ya (≥ 3 produk) | Ya (≥ 3 produk) |
| Jenis produk terkurasi | `/alat-laboratorium/autoclave` | Ya (≥ 3 produk) | Ya |
| Daftar brand | `/brand` | Ya | Ya |
| Brand | `/brand/biobase` | Ya | Ya |
| Paginasi koleksi | `…/halaman/2` | Ya, canonical ke dirinya sendiri | Ya (sejak 29 Nov 2026) |
| Detail produk | `/artha-labs/<slug>` (tidak berubah) | Ya | Ya |
| Artikel | `/activity/<slug>` (tidak berubah) | Ya | Ya |
| Data teknis | `/data/katalog.json`, `/data/nama-produk.json` | `X-Robots-Tag: noindex` | Tidak |
| API | `/api/*` | Diblokir robots.txt | Tidak |

URL produk dan artikel **tidak diubah sama sekali**.

### Redirect permanen (308)

| Dari | Ke |
| --- | --- |
| `/artha-labs/kategori/<kategori>` | `/<kategori>` |
| `/artha-labs/kategori/<kategori>/<subkategori>` | `/<kategori>/<subkategori>` |
| `/artha-labs/kategori` dan slug kategori lain | `/artha-labs` |
| `…/halaman/1` | URL koleksi tanpa `/halaman/1` |
| `/artha-exp`, `/artha-exp/*` | `/artha-labs` (sudah ada sebelumnya) |

Sebelumnya URL kategori lama diarahkan ke `/artha-labs?kategori=…` yang canonical-nya `/artha-labs`. Sekarang URL lama langsung mendarat di landing page yang setara (tanpa rantai).

## 3. Kebijakan indexing

- **Indexable + self-canonical:** semua halaman di tabel di atas yang bertanda "Ya".
- **`noindex, follow`:** koleksi dengan produk kurang dari `MIN_INDEXABLE_PRODUCTS` (3). Saat ini: `/reagen/media-kultur`, `/alat-kesehatan/alat-bantu-rehabilitasi`. Halaman tetap bisa dibuka dan tautannya diikuti.
- **Canonical ke halaman lain:** katalog ber-parameter → `/artha-labs` (halaman statis, satu canonical).
- **Tautan ke katalog ber-parameter** dari landing page (tombol "Saring di katalog", chip brand) memakai `rel="nofollow"` agar crawler tidak menghabiskan waktu di kombinasi filter.
- **404:** slug produk/koleksi/nomor halaman yang tidak ada (`dynamicParams = false`).
- Robots.txt **tidak** dipakai untuk menyembunyikan halaman; hanya `/api/` yang diblokir.

## 4. Metadata otomatis

### Produk (`src/lib/seo-product.ts`)

- **Judul:** nama produk apa adanya (nama sudah memuat brand). Model sederhana (mis. `DMS5-280`) ditambahkan bila belum ada di nama. Diawali "Jual " bila total ≤ 57 karakter (+ " | Artha Labs" = ≤ 70). Nama panjang tidak dipotong.
- **Meta description:** paragraf deskripsi pertama, dipendekkan di batas kata, + "Minta penawaran di Artha Labs." (≤ 160). Bila ringkasan dua produk kembar, nama produk ditambahkan di depan agar unik. Produk tanpa deskripsi memakai kalimat faktual dari nama, model, dan jenis.
- **JSON-LD Product:** name, model, category (jalur breadcrumb), description, image, brand, url. **Tanpa** offers/review/aggregateRating/sku/mpn karena datanya belum ada (lihat bagian 6).

### Koleksi (`src/lib/data/collections.ts`)

- H1/judul: "Jual <nama>" (kategori, subkategori, jenis) atau "Katalog <kategori> <Brand>" (brand). Nama subkategori untuk H1 diatur di `SUBCATEGORY_HEADING` (mis. "Sentrifugasi" → "Centrifuge Laboratorium").
- Meta description dan kalimat ringkasan dihitung dari data (jumlah produk, brand terbanyak).
- Paginasi: judul "… – Halaman n", deskripsi diawali "Halaman n dari N.", pengantar hanya di halaman 1.

### Override

- Artikel: `seoTitle` dan `metaDescription` di data artikel (sudah ada).
- Koleksi: ubah teks di `TYPE_COLLECTIONS`, `SUBCATEGORY_HEADING`, `CATEGORY_HEADING`, atau `subcategoryIntro` (`category-pages.ts`).
- Produk: judul & deskripsi mengikuti `name` dan `description[0]`. Untuk mengubah metadata satu produk, perbaiki dua field itu di data produk (tidak ada daftar override terpisah agar sumber datanya tetap satu).

## 5. Katalog, filter, dan paginasi

- `/artha-labs` tetap pusat penelusuran (pencarian, kategori, subkategori, brand, jenis, aplikasi, ketersediaan, urutan, "Tampilkan lebih banyak"). Tidak ada perubahan alur.
- Tautan kategori/subkategori di sidebar katalog kini ber-`href` landing page. Klik biasa tetap menyaring di tempat (tanpa pindah halaman); klik tengah/tab baru dan crawler membuka landing page.
- Filter brand kini ikut tersimpan di URL (`?brand=biobase,jeio-tech`), sehingga tautan bisa dibagikan.
- Urutan "Harga terendah/tertinggi" otomatis disembunyikan selama belum ada produk berharga publik; otomatis muncul lagi bila harga diisi.
- Landing page menampilkan 24 produk per halaman dengan urutan stabil (bergiliran antar brand) dan paginasi `<a href>`. Paginasi menampilkan halaman pertama/terakhir, ±2 halaman di sekitar halaman aktif, dan untuk koleksi > 20 halaman beberapa lompatan (mis. 20, 40, 60, …). Hasil simulasi: setiap produk tercapai ≤ 5 klik dari beranda, setiap halaman paginasi ≤ 7 klik.
- Tautan "Minta penawaran" ke `/contact?product=…` memakai `rel="nofollow"`: formulir ber-parameter itu canonical ke `/contact`, jadi tidak perlu dirayapi 2.731 kali.

## 6. Harga

`price: null` (konstanta `DEFAULT_PRICE` di `products.ts`) = harga berdasarkan penawaran. Nilai `0`/`1` juga diperlakukan sebagai placeholder. Dampaknya:

- Kartu produk: tidak ada angka; status + "Minta penawaran".
- Halaman produk: "Harga berdasarkan penawaran".
- `/data/katalog.json`, JSON-LD, analytics: tidak ada harga.

Mengisi harga asli: ganti `price: DEFAULT_PRICE` dengan angka murni (mis. `price: 1250000`). Bila nanti banyak produk punya harga publik yang valid, Offer dapat ditambahkan di `productJsonLd()` (satu tempat), lengkap dengan `priceCurrency: "IDR"` dan ketersediaan yang akurat.

## 7. Analytics (GA4)

Script dimuat hanya bila `NEXT_PUBLIC_GA_MEASUREMENT_ID` diisi (satu kali, lewat `@next/third-parties`). Event (`src/lib/analytics.ts`):

| Event | Kapan | Parameter |
| --- | --- | --- |
| `view_item` | Halaman produk dibuka (sekali per produk) | `items[]`: item_id, item_name, item_brand, item_category 1–3 |
| `catalog_search` | Kata kunci katalog (≥ 3 huruf, setelah berhenti mengetik) | search_term, result_count |
| `quote_request_start` | Formulir dibuka dari tombol "Minta Penawaran" produk | product_slug, category |
| `contact_form_submit` + `generate_lead` | Server menjawab pesan berhasil terkirim | is_quote_request, lead_source |
| `click_whatsapp` | Klik tombol WhatsApp di produk & landing page | link_location, item_id |

Tidak ada data pribadi, isi pesan, atau harga yang dikirim. Unduhan PDF ditangkap "enhanced measurement" GA4 (file_download) bila diaktifkan di properti. Rekomendasi Key Event: `generate_lead`. `click_whatsapp` adalah klik, bukan lead pasti.

## 8. Menambah konten

- **Produk:** tambahkan entri di `products.ts` seperti biasa. Route, judul, meta, JSON-LD, breadcrumb, sitemap, landing page kategori/subkategori/brand/jenis, paginasi, dan produk terkait ikut otomatis. Jalankan `npm run seo:audit`.
- **Brand:** tambahkan di `brands.ts`. Halaman `/brand/<slug>` dibuat otomatis begitu brand punya minimal satu produk (indexable mulai 3 produk). Slug = nama brand di-slugify — jangan ganti nama brand yang sudah punya halaman tanpa menambah redirect.
- **Subkategori:** tambahkan di `categories.ts`, isi pengantar di `subcategoryIntro`, opsional nama H1 di `SUBCATEGORY_HEADING`.
- **Landing page jenis produk:** tambahkan entri di `TYPE_COLLECTIONS` dengan `productTypes` yang **persis** sama dengan data. Validator menolak slug yang bentrok dan productType yang salah ketik. Buat hanya untuk jenis dengan pencarian jelas dan produk yang cukup.
- **Artikel:** seperti biasa di `src/lib/data/guides/*`; pasangkan ke katalog di `article-catalog-links.ts` agar muncul di produk & landing page terkait.
- **Menghentikan produk:** bila informasinya masih berguna, biarkan halamannya dengan ketersediaan yang akurat. Bila dihapus dan ada pengganti setara, tambahkan redirect permanen di `next.config.mjs`; bila tidak ada pengganti, biarkan 404.
- **Mengubah slug:** hindari. Bila terpaksa, kunci slug lama lewat redirect permanen ke slug baru.
- **Migrasi ke database:** cukup ganti sumber `products`/`brands` dengan fungsi yang mengembalikan bentuk `Product[]` yang sama; seluruh modul SEO membaca array itu, tidak membaca file secara langsung.

## 9. Validator

```bash
npm run seo:audit            # validator data & kode (tanpa server), exit 1 bila ada CRITICAL/ERROR
npm run seo:audit -- --json seo-report.json

npm run seo:crawl                                   # crawler HTTP ke https://arthalabs.id
npm run seo:crawl -- --base http://localhost:3000   # setelah npm run build && npm start
npm run seo:crawl -- --concurrency 4 --delay 150 --out seo-crawl
```

Butuh Node.js ≥ 22.18, tanpa dependency tambahan.

- **`seo:audit`** membaca data & kode: ID/slug ganda, slug tidak valid, brand/subkategori tidak valid, gambar & brosur yang hilang di `/public`, harga placeholder, judul/meta kembar, koleksi tipis, productType salah ketik, produk yatim, isi sitemap (URL tak dikenal, URL indexable yang belum masuk, URL noindex), rantai/loop redirect, tautan artikel mati. Hasil: CRITICAL / ERROR / WARNING / NOT TESTED / INFO / PASS.
- **`seo:crawl`** memeriksa respons nyata situs: setiap URL dari inventaris data + `sitemap.xml` + tautan yang ditemukan (BFS), plus URL lama yang harus dialihkan, URL tidak ada yang harus 404, dan host www/http. Per URL: status HTTP, redirect, canonical, meta robots, X-Robots-Tag, title, description, H1, JSON-LD, tautan masuk, masuk sitemap, kelayakan indeks. Hasil: `seo-crawl.csv` dan `seo-crawl.json` (CRITICAL / ERROR / WARNING / PASS / NOT TESTED). Konkurensi dan jeda dapat diatur agar tidak membebani server.
- `scripts/seo/browser-crawl.js`: versi crawler untuk konsol browser di `https://arthalabs.id` (dipakai audit 29 Nov 2026).

Keduanya otomatis mengikuti produk baru; tidak ada daftar URL yang ditulis manual.

Phase 2 (laporan: `ADVANCED-SEO-AUDIT.md`):

```bash
npm run seo:test                                    # 13 uji tooling, tanpa jaringan
npm run seo:content -- --gsc docs/seo/data/gsc-export-YYYY-MM-DD.json --out docs/seo
npm run seo:links -- --gsc docs/seo/data/gsc-export-YYYY-MM-DD.json --out docs/seo/laporan/internal-link-model.csv
npm run seo:gsc -- help                             # import, baseline, performance, sitemaps, inspect, inventory
```

## 10. Checklist deploy

1. `npm run typecheck`, `npm run lint`, `npm run seo:audit`, `npm run build` — semua lulus. Lalu `npm start` dan `npm run seo:crawl -- --base http://localhost:3000` (0 CRITICAL/ERROR).
2. `npm start`, buka: `/`, `/artha-labs`, `/alat-laboratorium`, `/alat-laboratorium/sentrifugasi`, `/alat-laboratorium/sentrifugasi/halaman/2`, `/alat-laboratorium/autoclave`, `/brand`, `/brand/biobase`, satu produk, satu artikel, `/contact`.
3. Cek `/sitemap.xml` (±3.197 URL), `/robots.txt`, dan redirect `/artha-labs/kategori/alat-laboratorium/sentrifugasi` → `/alat-laboratorium/sentrifugasi` (308).
4. Cek tidak ada "Rp1" di kartu maupun halaman produk; filter, pencarian, urutan, "Tampilkan lebih banyak", tombol WhatsApp, dan formulir penawaran tetap berfungsi.
5. Deploy, lalu ikuti `GOOGLE-SEARCH-CONSOLE.md`.

## 11. Rollback

Semua perubahan terkumpul dalam satu set file (daftar di `AUDIT-2026-11.md`). Bila setelah deploy muncul masalah:

| Gejala | Tindakan cepat |
| --- | --- |
| Landing page bermasalah / build gagal karena route baru | Hapus folder `src/app/[kategori]` dan `src/app/brand`, kembalikan tiga redirect kategori lama di `next.config.mjs` ke tujuan `/artha-labs?kategori=…`. Produk & artikel tidak terpengaruh. |
| Harga asli tidak tampil | Pastikan nilainya angka > 1 (bukan string). Logika di `src/lib/pricing.ts`. |
| Canonical/noindex keliru | Periksa `createPageMetadata()` di `src/lib/seo.ts` dan `MIN_INDEXABLE_PRODUCTS`. |
| Sitemap rusak | `src/app/sitemap.ts` hanya membaca data; jalankan `npm run seo:audit` untuk melihat URL yang salah. |
| Redirect loop | Periksa urutan aturan di `next.config.mjs`; validator mendeteksi rantai statis. |
| Analytics ganda | GA hanya dipasang di `components/analytics/Analytics.tsx`; pastikan tidak ada tag GA lain di Vercel/GTM. |

Gunakan `git diff`/`git revert` per file; jangan `git reset --hard` agar perubahan lain yang belum di-commit tidak hilang.
