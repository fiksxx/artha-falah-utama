# Scraping BIOBASE — Pharmacy Instruments

- **Sumber kategori:** https://www.biobase.com/product-list/pharmacy-instruments (2 halaman daftar; 9 subkategori: disintegration, dissolution, friability, hardness, thaw, clarity, melting point, tablet four-use, gelatin gel strength; 2 produk tanpa subkategori)
- **Tanggal scraping:** 11 November 2026
- **ID:** product-1560 – product-1577 (array `biobasePharmacySeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs pharmacy` (manifest `scripts/data/biobase-pharmacy-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk ditemukan | 18 |
| Halaman detail berhasil diekstraksi | 18 |
| Produk ditambahkan | 18 |
| Entri model/varian di field `model` (dalam 18 produk) | 34 |
| Duplikat dilewati | 0 |
| Gagal diproses | 0 |
| Jenis produk (productType) | 13 |

Per subkategori arthalabs: Pengujian Farmasi 15, Instrumen Analitik 2, Persiapan Sampel 1.

Klasifikasi: instrumen uji sediaan farmasi → Pengujian Farmasi; alat titik leleh MPTD-1 dan gel imaging system BK-AGX3 → Instrumen Analitik (konsisten dengan produk titik leleh dan instrumen biologi molekuler BIOBASE sebelumnya); pengayak uji BK-TS200 → Persiapan Sampel (Sieve Shaker). Tidak ada subkategori baru. Tipe baru: Gel Strength Tester, Thaw Tester, Gel Imaging System.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1560 | Melting Point Tester MPTD-1 | MPTD-1 | Instrumen Analitik › Melting Point Apparatus | [sumber](https://www.biobase.com/product/melting-point-tester) |
| product-1561 | Laboratory Test Sieve Shaker BK-TS200 / BK-TS200X / BK-TS300 | BK-TS200 / BK-TS200X / BK-TS300 | Persiapan Sampel › Sieve Shaker | [sumber](https://www.biobase.com/product/laboratory-test-sieve-bk-ts200x) |
| product-1562 | Gel Strength Test System GGST-2 / GGST-3 | GGST-2 / GGST-3 | Pengujian Farmasi › Gel Strength Tester | [sumber](https://www.biobase.com/product/gel-strength-test-system) |
| product-1563 | Clarity Tester CT-1 / CT-2 | CT-1 / CT-2 | Pengujian Farmasi › Clarification Tester | [sumber](https://www.biobase.com/product/clarity-tester) |
| product-1564 | Tablet Four-usage Tester TFUT-3 | TFUT-3 | Pengujian Farmasi › Tablet Physical Tester | [sumber](https://www.biobase.com/product/tablet-four-usage-tester) |
| product-1565 | Thaw Tester BTT-1 / BTT-4B | BTT-1 / BTT-4B | Pengujian Farmasi › Thaw Tester | [sumber](https://www.biobase.com/product/thaw-tester) |
| product-1566 | Tablet Hardness Tester THT-1 / THT-2 / THT-3 | THT-1 / THT-2 / THT-3 | Pengujian Farmasi › Tablet Hardness Tester | [sumber](https://www.biobase.com/product/tablet-hardness-tester) |
| product-1567 | Tablet Friability Tester TFT-1 / TFT-2 / TFT-3 / TFT-4 | TFT-1 / TFT-2 / TFT-3 / TFT-4 | Pengujian Farmasi › Friability Tester | [sumber](https://www.biobase.com/product/tablet-friability-tester) |
| product-1568 | Dissolution Tester BK-RC Series | BK-RC1 / BK-RC3 / BK-RC6 / BK-RC8 | Pengujian Farmasi › Dissolution Tester | [sumber](https://www.biobase.com/product/dissolution-tester) |
| product-1569 | Disintegration Tester BK-BJ Series | BK-BJ1 / BK-BJ2 / BK-BJ3 / BK-BJ4 | Pengujian Farmasi › Disintegration Tester | [sumber](https://www.biobase.com/product/disintegration-tester) |
| product-1570 | Benchtop Thickness Tester BHD-2 | BHD-2 | Pengujian Farmasi › Thickness Tester | [sumber](https://www.biobase.com/product/benchtop-thickness-tester-bhd-2) |
| product-1571 | Transparency Tester BTM-1 | BTM-1 | Pengujian Farmasi › Transparency Tester | [sumber](https://www.biobase.com/product/transparency-tester) |
| product-1572 | Clarity Tester BCM-2 | BCM-2 | Pengujian Farmasi › Clarification Tester | [sumber](https://www.biobase.com/product/clarity-tester-bcm-2) |
| product-1573 | Tablet Hardness Tester BYD-2 | BYD-2 | Pengujian Farmasi › Tablet Hardness Tester | [sumber](https://www.biobase.com/product/tablet-hardness-tester-byd-2) |
| product-1574 | Tablet Friability Tester BCS-2 | BCS-2 | Pengujian Farmasi › Friability Tester | [sumber](https://www.biobase.com/product/tablet-friability-tester-bcs-2) |
| product-1575 | Dissolution Tester BRC-3 | BRC-3 | Pengujian Farmasi › Dissolution Tester | [sumber](https://www.biobase.com/product/dissolution-tester-brc-3) |
| product-1576 | Disintegration Tester BBJ-2 | BBJ-2 | Pengujian Farmasi › Disintegration Tester | [sumber](https://www.biobase.com/product/disintegration-tester-bbj-2) |
| product-1577 | Integrated Automatic Gel Imaging System BK-AGX3 | BK-AGX3 | Instrumen Analitik › Gel Imaging System | [sumber](https://www.biobase.com/product/integrated-automatic-gel-imaging-system-bk-agx3) |

## Duplikat

Tidak ada duplikat terhadap katalog (termasuk seluruh batch BIOBASE sebelumnya). Satu kemiripan dicatat untuk verifikasi: BHD-2 vs BK-THT2.

## Gambar

- 18 URL gambar resmi (JPG) dimuat dengan sukses; tidak ada yang gagal, beresolusi < 300 px, atau ganda.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber.

- #0 (product-1560), #2 (product-1562), #3 (product-1563), #5 (product-1565): judul tanpa model; model diambil dari field model/tabel. #0 (product-1560) pengantar menyebut mode transfer suhu cairan "prescribed in Pharmacopoeia" tanpa menyebut farmakope tertentu.
- #1 (product-1561): laboratory test sieve tercantum di subkategori "gelatin gel strength test system" di sumber; diklasifikasikan sebagai Sieve Shaker (Persiapan Sampel) sesuai fungsinya. Tabel mesh lengkap (2 – 2800 mesh) diringkas dengan contoh nilai di spesifikasi.
- #6 (product-1566) – #9 (product-1569): judul tanpa model; model dari field model/tabel. #7 (product-1567): fitur 3 ("one cylinder … only for TFT-4") dan fitur 4 ("single path and double cylinder") bertentangan sebagian di sumber; spesifikasi mengikuti tabel. #8 (product-1568): rentang suhu tertulis "RT +45.0°C". #9 (product-1569): fitur menyebut "BK-J4" (kemungkinan BK-BJ4) dan "basket and paddle".
- #10 (product-1570) BHD-2: spesifikasi sangat mirip BK-THT2 dari batch Laboratory Analysis (rentang 0 – 30 mm, presisi ±0,01 mm, dimensi 200 × 80 × 50 mm) tetapi kode model, berat, dan kemasan berbeda; ditambahkan sebagai produk terpisah — PERLU VERIFIKASI. Dial indicator mekanis, tanpa garansi instrumen.
- #10 (product-1570), #11 (product-1571) tercantum tanpa subkategori di sumber; diklasifikasikan ke Pengujian Farmasi. #11 (product-1571) judul tanpa model (BTM-1 dari tabel).
- #12 (product-1572) BCM-2 (clarity tester) berbeda dari kolorimeter BCM-110/BCM-200 di katalog.
- #14 (product-1574) menyebut parameter "compliant with pharmacopeial standards" tanpa farmakope spesifik; #15 (product-1575)/#16 (product-1576) menyebut Farmakope Tiongkok (dicantumkan sesuai sumber).
- #17 (product-1577) BK-AGX3 (gel imaging untuk elektroforesis) tercantum di subkategori gelatin gel strength test system di sumber; diklasifikasikan ke Instrumen Analitik (Gel Imaging System) sesuai fungsinya. Resolusi kamera 6,0 MP, sedangkan fitur menyebut "20 million" untuk lensa.
