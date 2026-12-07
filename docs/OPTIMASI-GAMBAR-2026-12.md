# Optimasi gambar & penggunaan resource Vercel - Desember 2026

Kondisi awal (dashboard Vercel, 7 Des 2026): Image Optimization - Transformations 5.000/5.000 (100%),
Cache Writes 16.000/100.000, Cache Reads 22.000/300.000, Deployment Storage 6,71/10 GB.

> Penting: di paket Hobby, setelah kuota transformasi habis, gambar BARU yang belum pernah di-cache gagal
> dimuat (respons 402, yang tampil hanya teks alt). Gambar yang sudah di-cache tetap tampil. Perubahan di
> dokumen ini menghentikan pemakaian transformasi sepenuhnya, jadi sebaiknya segera di-deploy.

## 1. Hasil audit

### Penyebab Transformations habis
- Semua gambar memakai `next/image` dengan optimasi bawaan Vercel (`/_next/image`), format
  `["image/avif", "image/webp"]`, 7 `deviceSizes` + 4 `imageSizes`.
- Satu transformasi = satu kombinasi unik gambar x lebar x kualitas x format yang belum ada di cache.
  `ProductCard` memakai `sizes` 18vw-100vw, sehingga srcset-nya memuat ke-11 lebar, dikali 2 format.
- Ada ±2.400 foto produk (2.284 dirujuk data produk) dan ±2.900 URL di sitemap. Kunjungan pengunjung dan
  crawler (Googlebot dkk.) ke halaman produk/kategori dengan cepat membuat kombinasi baru, sehingga
  5.000/bulan habis.

### Isi folder public/ (yang ikut ter-deploy di setiap deployment)
| Isi | File | Ukuran |
| --- | ---: | ---: |
| `brochures/` (PDF) | ±217 | ±520 MB |
| `images/products/` (foto produk) | ±2.408 | ±180 MB (2.000 file pertama: 149,1 MB) |
| Gambar lain (hero, artikel, kunjungan, kategori, logo) | ±200 | ±32 MB |

- Foto produk: JPG (mayoritas, 500-1.000 px, median 800 px) dan PNG 800x600. Sebagian PNG produk
  sangat berat untuk isinya (±340-440 KB, mis. product-01..57).
- Gambar non-produk terberat: `about/building.png` 5,5 MB (2806 px, tidak dirujuk kode),
  `activities/activity-15.png` dan `-37.png` 3,7 MB masing-masing (isi identik), `eksterior-kantor-artha.png`
  2,4 MB, `gambar-alat.png` 1,6 MB (isinya JPEG), `beranda-first-section-2.png` 0,9 MB.
- Duplikat (isi identik, dari sampel 619 gambar): seluruh `public/brands/*` = `public/images/brands/*`
  (folder kedua tidak dirujuk kode), `about/building.jpg` = `beranda-first-section-3.jpg`, beberapa
  gambar aktivitas (05=22, 11=31=39, 15=37, 20=27=28, 21=26, 23=30=40, 42=43=44), product-01..09 (8 file
  sama), dan lain-lain. Daftar lengkap: `npm run images:report`.
- 202 dari 619 file sampel berekstensi tidak sesuai isinya (mis. `.png` berisi JPEG/WebP/AVIF/GIF).
  Browser tetap menampilkannya; skrip optimasi membaca isinya dengan benar.

## 2. Solusi yang diterapkan

### Alur kerja
1. `scripts/optimize-images.mjs` (Sharp) membuat varian WebP untuk SETIAP gambar raster di `public/`
   (kecuali `brochures/`) ke `public/_img/<path asli>.w<lebar>.webp`.
   Contoh: `/images/products/product-01.png` menjadi `/_img/images/products/product-01.png.w640.webp`.
2. `src/lib/image-loader.ts` (loader kustom `next/image`) memilih varian terkecil yang >= lebar yang
   diminta browser. Tidak ada lagi request ke `/_next/image`, jadi transformasi Vercel = 0.
3. `next.config.mjs`: `images.loader = "custom"` + `loaderFile`.
   - `next/image` tetap dipakai, jadi srcset/sizes, lazy loading, `priority`/preload, width/height/fill
     (pencegah layout shift), dan alt tidak berubah.
   - Ini setara dengan `unoptimized` untuk Vercel (tidak ada transformasi), tetapi tetap responsif.
     `unoptimized: true` saja akan mengirim satu file besar ke semua perangkat.
4. `package.json`: `predev` dan `prebuild` menjalankan skrip secara otomatis. Varian tidak di-commit
   (`/public/_img/` ada di .gitignore). Di Vercel varian dibuat saat build dan disimpan di
   `.next/cache/images-optimizer/` (cache build yang dipertahankan Vercel), sehingga build berikutnya
   cukup menyalin varian.
   - **Build Command di Vercel harus tetap `npm run build` (default).** Bila diganti menjadi `next build`
     langsung, hook `prebuild` tidak berjalan dan gambar akan 404.

### Sifat skrip
- **File asli tidak pernah diubah atau dihapus.** URL gambar asli tetap ada, termasuk yang dipakai
  structured data produk (`seo-product.ts`), Open Graph, dan sitemap.
  - URL halaman, canonical, alt text, dan data produk tidak berubah.
- Rasio asli dipertahankan dan gambar tidak pernah diperbesar.
- Transparansi tetap ada (`alphaQuality` 100), orientasi EXIF diterapkan, dan warna dikonversi ke sRGB.
- Inkremental: hash SHA-1 isi file + versi standar disimpan di manifest, sehingga gambar yang sudah sesuai
  standar dilewati.
  - Produk baru cukup ditaruh di `public/images/products/`, lalu `npm run dev` / `npm run build` /
    `npm run images:optimize` memproses file baru itu saja.
  - Varian dari gambar yang dihapus ikut dibersihkan.
- Gagal memproses satu gambar menghentikan proses dengan kode keluar 1, sehingga build berhenti dan tidak
  ada deploy dengan gambar rusak.
- Perintah tambahan:
  - `npm run images:report`: audit jumlah/ukuran, gambar terbesar, duplikat, ekstensi tidak sesuai isi,
    dan file yang tidak dirujuk kode.
  - `npm run images:backup`: salin semua gambar asli ke `image-backups/originals-YYYY-MM-DD/`
    (di-.gitignore).
  - `node scripts/optimize-images.mjs --force`: encode ulang semua varian.

### Standar resolusi & ukuran (`src/lib/image-profiles.json`, satu sumber untuk skrip dan loader)
| Jenis | Path | Lebar varian (px) | Kualitas WebP | Ukuran rata-rata hasil |
| --- | --- | --- | ---: | --- |
| Foto produk (thumbnail + detail) | /images/products/ | 320, 640, 960 | 80 | 4 / 10 / 15 KB (asli rata-rata ±75 KB) |
| Kartu kategori Beranda | /images/card_beranda/ | 400, 800 | 82 | ±27 KB (800) |
| Gambar kategori | /images/kategori/ | 400, 800 | 82 | ±19 KB (800) |
| Logo brand | /brands/, /images/brands/ | 160, 320 | 90 | ±6,5 KB (320) |
| Logo situs | /logo*.png | 160, 320, 480 | 90 | ±23 KB (480), sebelumnya 133 KB |
| Foto artikel/aktivitas | /images/activities/ | 480, 960, 1600 | 80 | ±25 KB (1600) |
| Foto kunjungan | /images/kunjungan/ | 480, 960, 1600 | 80 | ±82 KB (1600) |
| Banner & foto lain (hero, tentang kami) | sisanya | 640, 1080, 1600, 2400 | 80 | ±115 KB (terbesar) |

- Varian yang lebih lebar dari aslinya dibuat selebar aslinya. Foto produk asli maksimal 1.000 px, jadi
  varian 960 = ukuran detail produk.
- Standar untuk sumber gambar produk baru: JPG/PNG/WebP 800-1.200 px sisi terpanjang, latar putih/
  transparan, tanpa teks kecil penting di tepi. Skrip menangani sisanya.

## 3. Pengujian (sandbox: harness SSR + Playwright Chrome; `next build` belum dijalankan)
- Sampel 619 gambar asli dari laptop (474 foto produk + seluruh gambar non-produk utama, 66,6 MB):
  - Semua berhasil diproses, 0 gagal, menjadi 1.794 varian WebP (23,9 MB).
  - Encode pertama ±11 dtk per 100 gambar (2 CPU). Jalankan ulang tanpa perubahan: 0,1 dtk. Dari cache
    setelah `public/_img` dihapus (simulasi build Vercel): 0,4 dtk.
- Komponen `next/image` asli Next 15.5.23 (`get-img-props.js` dari node_modules) + loader proyek, diuji di
  14 halaman x 2 viewport (1440 px dan 375 px @3x):
  - 0 request ke `/_next/image`, 0 request ke file png/jpg asli, 0 gambar 404.
  - Semua `<img>` tetap memiliki alt; lazy loading tetap ada.
- 619 gambar x 12 lebar = 7.428 URL hasil loader: semuanya ada filenya.
- Tampilan sebelum (gambar asli) vs sesudah (varian WebP), 5 halaman x 2 viewport:
  - Tinggi halaman identik (tidak ada pergeseran layout).
  - Piksel yang berbeda > 40/255 hanya 0,02-0,05%, rata-rata selisih 0,08-0,36/255 (tak terlihat).
- Berat gambar per halaman, dibanding mengirim file asli apa adanya (setara `unoptimized` tanpa varian):

| Halaman | 1440 px | 375 px @3x |
| --- | --- | --- |
| Beranda | 3.054 -> 663 KB (-78%) | 3.228 -> 840 KB (-74%) |
| Kategori (sentrifugasi) | 1.459 -> 377 KB (-74%) | 599 -> 226 KB (-62%) |
| Detail produk | 567 -> 49 KB (-91%) | 567 -> 66 KB (-88%) |
| Tentang Kami | 3.118 -> 227 KB (-93%) | 3.118 -> 383 KB (-88%) |
| Aktivitas | 3.640 -> 213 KB (-94%) | 995 -> 129 KB (-87%) |

  Dibanding optimasi Vercel sebelumnya (AVIF/WebP tepat di lebar yang diminta), ukuran per gambar
  sedikit lebih besar karena varian dibulatkan ke anak tangga terdekat dan tidak ada AVIF.
- TypeScript (tsc strict, stub Next) 0 error.

## 4. Estimasi sebelum vs sesudah
| | Sebelum | Sesudah |
| --- | --- | --- |
| Image Optimization - Transformations | 5.000/bulan habis | 0 (tidak ada request /_next/image) |
| Cache Writes / Reads image optimization | 16.000 / 22.000 | 0 / 0 (file statis biasa via CDN) |
| Gambar raster di public/ | ±2.600 file, ±212 MB | sama (asli tidak diubah) |
| Varian WebP dibuat saat build | - | ±7.800 file, ±80 MB (produk ±70 MB) |
| Ukuran per deployment | ±730 MB (±520 MB PDF brosur) | ±810 MB (+±80 MB varian) |

Catatan jujur: varian menambah ±80 MB per deployment karena file asli tetap ter-deploy (dibutuhkan untuk
URL gambar di structured data/OG). Deployment Storage harus diturunkan lewat langkah di bagian 5.

## 5. Deployment Storage (6,71 GB) - analisis & rekomendasi (BELUM dijalankan, perlu persetujuan)
Deployment Storage = total ukuran SEMUA deployment yang masih disimpan (produksi + preview). Dengan
±730-810 MB per deployment, ±8-9 deployment sudah cukup mencapai 6,7 GB.

1. **Retention policy (tanpa ubah kode, dampak terbesar).** Vercel > Project > Settings > Build and
   Deployment > Deployment Retention Policy. Contoh: Pre-Production 7-14 hari, Production 30-60 hari,
   Canceled/Errored 1-7 hari. Hapus juga deployment preview lama yang tidak dibutuhkan.
2. **Pindahkan PDF brosur (±520 MB, ±70% isi public/) ke object storage.** Ini pengurangan per deployment
   terbesar, dari ±810 MB menjadi ±290 MB.
3. **Hapus duplikat & file tidak terpakai** setelah dicek (`npm run images:report`):
   - `public/images/brands/` (duplikat `public/brands/`)
   - `about/building.png` (5,5 MB)
   - salah satu dari `activity-15/37` (3,7 MB)
   - `card_beranda/*.png` asli bila versi `optimized/` sudah final
   - foto produk yang produknya sudah dihapus
4. **Katalog > 5.000 produk**: foto produk ikut dipindah ke object storage, dengan varian dibuat saat
   upload (skrip yang sama), dan `public/images/products` keluar dari deployment. URL gambar di data/
   structured data perlu diarahkan ke domain storage (atau redirect 308 dari path lama).

Perbandingan object storage untuk aset statis (brosur + gambar):
| | Cloudflare R2 | Supabase Storage |
| --- | --- | --- |
| Gratis | 10 GB-bulan, 1 juta operasi tulis, 10 juta operasi baca per bulan | 1 GB storage, 5 GB egress + 5 GB cached egress per bulan |
| Lewat batas | $0,015/GB-bulan; egress ke internet gratis | paket Pro mulai $25/bulan (100 GB); egress lewat kuota berbayar |
| Cocok untuk | PDF besar & ribuan gambar yang sering diunduh (egress gratis), custom domain mis. `aset.arthalabs.id` | proyek yang sudah memakai Supabase (auth/DB/RLS) |

Rekomendasi: **Cloudflare R2** untuk brosur dan (nanti) foto produk. Data ±700 MB muat di kuota gratis,
egress gratis cocok untuk PDF besar yang sering diunduh, dan R2 bisa dipasang di subdomain sendiri.
Migrasi belum dilakukan dan menunggu persetujuan pemilik.

## 6. File yang diubah/ditambah
- Baru: `scripts/optimize-images.mjs`, `src/lib/image-loader.ts`, `src/lib/image-profiles.json`,
  `docs/OPTIMASI-GAMBAR-2026-12.md`
- Diubah: `next.config.mjs` (blok `images`), `package.json` (skrip predev/prebuild/images:*),
  `.gitignore` (`/public/_img/`, `/image-backups/`)
- Tidak diubah: komponen tampilan, data produk, gambar asli, URL, metadata/SEO, `package-lock.json`
  (sharp 0.34.5 sudah terpasang sebagai dependensi Next.js).
