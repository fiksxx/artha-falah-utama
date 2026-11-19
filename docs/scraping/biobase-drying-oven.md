# Integrasi BIOBASE – Drying Oven

Sumber: https://www.biobase.com/product-list/drying-oven (1 halaman daftar, tanpa paginasi) dan 5 subkategori: Constant-Temperature Drying Oven (2), Forced Air Drying Oven (2), Vacuum Drying Oven (2), Dual-use Drying Oven Incubator (3), High Temperature Drying Oven (1). Seluruh produk subkategori sudah termuat di daftar utama.
Tanggal scraping: 10 November 2026 · Brand: BIOBASE (`brand-03`)

## Ringkasan

| Item | Jumlah |
|---|---|
| Halaman produk ditemukan | 11 |
| Halaman berhasil diekstraksi | 11 (semua HTTP 200, tabel spesifikasi terbaca) |
| Produk berhasil ditambahkan | 6 (`product-1159` s.d. `product-1164`), mencakup 32 model |
| Duplikat dilewati | 5 (#2, #6, #8, #9, #10) |
| Gagal diproses | 0 |

Kategori: semua produk baru masuk **Alat Lab › Alat Pemanas** (subkategori yang sudah ada untuk drying oven/vacuum oven). Jenis produk: Vacuum Drying Oven (2), Constant Temperature Drying Oven (2), Forced Air Drying Oven (1), High Temperature Drying Oven (1).

## Keputusan varian

Satu halaman sumber = satu produk; nilai per model dipisah " / " atau diberi label model. Halaman tunggal BJPX-HGZ30L digabung ke seri BJPX-HG karena modelnya tercantum di tabel seri.

## Perubahan file

- `src/lib/data/products.ts` – array baru `biobaseDryingOvenSeeds` (6 produk), digabung setelah `biobaseIncubatorSeeds`. Produk lama tidak diubah.
- `src/lib/data/category-pages.ts` – pengantar subkategori Alat Pemanas diperluas (jenis drying oven).
- `scripts/data/biobase-drying-oven-assets.json` – 6 URL gambar resmi (800 × 800 px, semua terverifikasi dapat dimuat). Brosur tidak diunduh.

Unduh gambar: `node scripts/download-biobase-assets.mjs drying-oven`

## Pengujian

- `tsc --noEmit`: lulus. Total produk 1.147 (sebelumnya 1.141), ID unik 1.147, BIOBASE 263, semua path gambar BIOBASE = `/images/products/<id>.jpg`.
- Pencarian: "vacuum drying oven", "BJPX-HGZ30L", "bjpxhgz30l", "oven suhu tinggi", serta setiap model (BJPX-ZK25A, BOV-215VL, BJPX-HDO138, BJPX-HGZ270, BOV-H226, BOV-T270C) menemukan produk yang benar.
- Filter: BIOBASE + Alat Pemanas 9; Alat Lab › Alat Pemanas 75; brand Infitek tetap 825.

## Daftar produk yang diintegrasikan

| ID | Nama | Model | Kategori | Tipe | Sumber |
|---|---|---|---|---|---|
| product-1159 | Vacuum Drying Oven BJPX-ZK25A / ZK50A / ZK25B / ZK50B | BJPX-ZK25A / BJPX-ZK50A / BJPX-ZK25B / BJPX-ZK50B | Alat Lab › Alat Pemanas | Vacuum Drying Oven | #0 |
| product-1160 | Vacuum Drying Oven BOV-V / BOV-VL Series | BOV-30V / BOV-50V / BOV-90V / BOV-215V / BOV-90VL / BOV-215VL | Alat Lab › Alat Pemanas | Vacuum Drying Oven | #1 |
| product-1161 | Constant-temperature Drying Oven BJPX-HDO Series | BJPX-HDO43 / BJPX-HDO55 / BJPX-HDO72 / BJPX-HDO138 / BJPX-HDO270 | Alat Lab › Alat Pemanas | Constant Temperature Drying Oven | #3 |
| product-1162 | Forced Air Drying Oven BJPX-HG Series (23 – 270 L) | BJPX-HGZ23 / BJPX-HGZ30L / BJPX-HGZ45 / BJPX-HGZ54 / BJPX-HGZ75 / BJPX-HGZ88 / BJPX-HGZ138 / BJPX-HGZ160 / BJPX-HGZ225 / BJPX-HGZ270 | Alat Lab › Alat Pemanas | Forced Air Drying Oven | #4 |
| product-1163 | High Temperature Drying Oven BOV-H50 / BOV-H100 / BOV-H226 | BOV-H50 / BOV-H100 / BOV-H226 | Alat Lab › Alat Pemanas | High Temperature Drying Oven | #5 |
| product-1164 | Constant-Temperature Drying Oven BOV-T30C / T70C / T140C / T270C | BOV-T30C / BOV-T70C / BOV-T140C / BOV-T270C | Alat Lab › Alat Pemanas | Constant Temperature Drying Oven | #7 |

## Data yang perlu verifikasi
- product-1160 BOV-V/VL: kolom aksesori opsional di tabel sumber bergabung tidak rata (colspan 3 / 4) — dipetakan berdasarkan teks (BOV-30V/50V vs seri BOV-90/BOV-215). Fitur no. 6 menyebut "Except BOV-30L/50L" (maksudnya BOV-30V/50V).
- product-1161 BJPX-HDO: berat bersih HDO55 28 kg lebih kecil dari HDO43 35 kg dan jauh di bawah berat kotor 51 kg — ditulis apa adanya.
- product-1162 BJPX-HG: (a) jumlah rak BJPX-HGZ88 tidak jelas (sel "2pcs" colspan 6 menutupi setengah kolom HGZ88, "3pcs" setengah lainnya); (b) catu daya BJPX-HGZ160 tidak jelas (sel AC100~245V colspan 2 dan AC220V colspan 3 sama-sama menutupi setengah kolom HGZ160); (c) halaman tunggal BJPX-HGZ30L menulis catu daya 100 – 245 V, ukuran eksternal 440 × 670 × 495 mm, dan ukuran kemasan 520 × 810 × 550 mm, sedangkan tabel seri menulis AC 220 V, 440 × 495 × 670 mm, dan 550 × 580 × 830 mm.
- product-1163 BOV-H: tabel memuat dua baris "Temp. Fluctuation" (±0,5/±1 °C dan ±3,0/±3,5%); baris kedua kemungkinan keseragaman suhu — ditulis apa adanya. Berat bersih H226 (174 kg) lebih kecil dari H100 (180 kg).

## Duplikat yang dilewati
- Sumber #2 Forced Air Drying Oven BJPX-HGZ30L → model sudah tercakup di product-1162 (seri BJPX-HG, sumber #4); fitur khusus halaman #2 dimasukkan sebagai blok "Fitur Khusus BJPX-HGZ30L" di product-1162.
- Sumber #6 Drying Oven/Incubator BOV-D35…D248 → identik dengan product-1156 (kategori Laboratory Incubator).
- Sumber #8 Drying Oven/Incubator BOV-D20P…D210P → identik dengan product-1157.
- Sumber #9 Drying Oven/Incubator BOV-D35S…D240S → identik dengan product-1158.
- Sumber #10 Drying Oven/Incubator (Dual Purpose) BOV-D35S/D60S/D70S/D140S/D240S → seri yang sama dengan product-1158 tetapi spesifikasinya berbeda (model D60S menggantikan D50S; ukuran internal 350 × 320 × 300 / 420 × 350 × 400 / 450 × 400 × 400 / 550 × 450 × 550 / 650 × 550 × 750 mm; eksternal 630 × 530 × 470 / 710 × 570 × 580 / 740 × 620 × 580 / 840 × 670 × 730 / 880 × 770 × 930 mm; berat kotor 36 / 43 / 61 / 88 / 110 kg). Tidak ditambahkan agar model BOV-D35S/D70S/D140S/D240S tidak tercatat ganda dengan data yang saling bertentangan; model BOV-D60S perlu dikonfirmasi ke BIOBASE.

