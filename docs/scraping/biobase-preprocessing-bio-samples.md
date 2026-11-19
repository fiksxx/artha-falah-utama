# Scraping BIOBASE — Pre-processing of Bio Samples

- **Sumber kategori:** https://www.biobase.com/product-list/pre-processing-of-bio-samples (3 halaman daftar; 7 subkategori sumber: dry bath 6, sample concentration/nitrogen evaporator 3, semi-automated plate sealer 9 (berisi produk campuran), ultrasonic cell disruptor 3; denaturation & hybridization system, gel card, dan thermo shaker incubator kosong — produknya ada di subkategori plate sealer)
- **Tanggal scraping:** 11 November 2026
- **ID:** product-1578 – product-1597 (array `biobasePreprocessingSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs preprocessing` (manifest `scripts/data/biobase-preprocessing-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk ditemukan | 21 |
| Halaman detail berhasil diekstraksi | 21 |
| Produk ditambahkan | 20 |
| Entri model/varian di field `model` (dalam 20 produk) | 37 |
| Duplikat dilewati | 1 |
| Gagal diproses | 0 |
| Jenis produk (productType) | 8 |

Per subkategori arthalabs: Persiapan Sampel 7, Alat Pemanas 6, Alat Pencampur 5, Instrumen Analitik 1, Inkubator 1.

Klasifikasi menurut fungsi (mengikuti tipe yang sudah ada di katalog): dry bath → Alat Pemanas › Dry Bath Incubator; sample concentrator → Persiapan Sampel › Nitrogen Evaporator; cell disruptor → Persiapan Sampel › Ultrasonic Sonicator / Handheld Sonicator; plate sealer → Persiapan Sampel › Microplate Sealer; microplate incubator → Inkubator › Microplate Incubator; denaturation & hybridization → Instrumen Analitik › Hybridization System; thermo shaker dan thermo shaker incubator berbasis blok → Alat Pencampur › Thermo Shaker (tipe baru). Tidak ada subkategori baru. Intro halaman Alat Pencampur dan Persiapan Sampel di `category-pages.ts` ditambah "thermo shaker", "cell disruptor", dan "microplate sealer".

Blok/modul, pole, dan aksesori yang di sumber berstatus opsional dicantumkan di bagian "Blok Opsional"/"Opsional" terpisah, bukan sebagai kelengkapan standar.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1578 | Sample Concentrator (Visible) BK-SC400 | BK-SC400 | Persiapan Sampel › Nitrogen Evaporator | [sumber](https://www.biobase.com/product/sample-concentratorvisible) |
| product-1579 | Sample Concentrator BK-SC100 | BK-SC100 | Persiapan Sampel › Nitrogen Evaporator | [sumber](https://www.biobase.com/product/sample-concentrator-bk-sc100) |
| product-1580 | Mini Dry Bath Incubator DBI-M | DBI-M | Alat Pemanas › Dry Bath Incubator | [sumber](https://www.biobase.com/product/dry-bath-incubator-dbi-m) |
| product-1581 | Dry Bath Incubator DBI-1001 / DBI-1002 | DBI-1001 / DBI-1002 | Alat Pemanas › Dry Bath Incubator | [sumber](https://www.biobase.com/product/dry-bath-incubator-dbi-1001-dbi-1002) |
| product-1582 | Heating & Cooling Dry Bath Incubator DBI-10C | DBI-10C | Alat Pemanas › Dry Bath Incubator | [sumber](https://www.biobase.com/product/dry-bath-incubator-dbi-10c) |
| product-1583 | Dry Bath Incubator BJPX-DB1 / BJPX-DB2 / BJPX-DB4 | BJPX-DB1 / BJPX-DB2 / BJPX-DB4 | Alat Pemanas › Dry Bath Incubator | [sumber](https://www.biobase.com/product/dry-bath-incubator-bjpx-db-series) |
| product-1584 | Thermo Shaker BK-MSP1000 | BK-MSP1000 | Alat Pencampur › Thermo Shaker | [sumber](https://www.biobase.com/product/thermo-shaker-bk-msp1000) |
| product-1585 | Thermo Shaker for Microplates BK-MST400 | BK-MST400 | Alat Pencampur › Thermo Shaker | [sumber](https://www.biobase.com/product/thermo-shaker-for-microplates-bk-mst400) |
| product-1586 | Microplate Thermo Shaker BK-MDT2 | BK-MDT2 | Alat Pencampur › Thermo Shaker | [sumber](https://www.biobase.com/product/thermo-shaker) |
| product-1587 | Dry Bath Incubator BK-HW100D / BK-HW100 / BK-HW100G | BK-HW100D / BK-HW100 / BK-HW100G | Alat Pemanas › Dry Bath Incubator | [sumber](https://www.biobase.com/product/dry-bath-incubator-bk-hw-series) |
| product-1588 | Continuous Flow Ultrasonic Cell Disruptor UCD-4000W-II | UCD-4000W-II | Persiapan Sampel › Ultrasonic Sonicator | [sumber](https://www.biobase.com/product/continuous-flow-ultrasonic-cell-disruptor) |
| product-1589 | Denaturation & Hybridization System BK-DH2000 | BK-DH2000 | Instrumen Analitik › Hybridization System | [sumber](https://www.biobase.com/product/denaturation-hybridization-system) |
| product-1590 | Dry Bath Incubator DBI-3 | DBI-3 | Alat Pemanas › Dry Bath Incubator | [sumber](https://www.biobase.com/product/dry-bath-incubator) |
| product-1591 | Semi Automated Plate Sealer BK-PS1000 | BK-PS1000 | Persiapan Sampel › Microplate Sealer | [sumber](https://www.biobase.com/product/semi-automated-plate-sealer) |
| product-1592 | Microplate Incubator BJPX-DH2 / BJPX-DH4 | BJPX-DH2 / BJPX-DH4 | Inkubator › Microplate Incubator | [sumber](https://www.biobase.com/product/microplate-incubator) |
| product-1593 | Thermo Shaker Incubator BK-TSI10 | BK-TSI10 | Alat Pencampur › Thermo Shaker | [sumber](https://www.biobase.com/product/thermo-shaker-incubator) |
| product-1594 | Thermo Shaker Incubator BJPX-DBP1 | BJPX-DBP1 | Alat Pencampur › Thermo Shaker | [sumber](https://www.biobase.com/product/thermo-shaker-incubator-bjpx-dbp1) |
| product-1595 | Ultrasonic Cell Disruptor UCD Series (UCD-150 – UCD-2000) | UCD-150 / UCD-250 / UCD-500 / UCD-650 / UCD-950 / UCD-1200 / UCD-1500 / UCD-1800 / UCD-2000 | Persiapan Sampel › Ultrasonic Sonicator | [sumber](https://www.biobase.com/product/ultrasonic-cell-disruptor-ucd-series) |
| product-1596 | Portable Ultrasonic Cell Disruptor UCD-P01 | UCD-P01 | Persiapan Sampel › Handheld Sonicator | [sumber](https://www.biobase.com/product/portable-ultrasonic-cell-disruptor) |
| product-1597 | Water Bath Sample Concentrator BK-SC12 / BK-SC24 / BK-SC36 / BK-SC48 | BK-SC12 / BK-SC24 / BK-SC36 / BK-SC48 | Persiapan Sampel › Nitrogen Evaporator | [sumber](https://www.biobase.com/product/sample-concentrator) |

## Duplikat

- #20 Microplates Shaker BK-TS100 ([sumber](https://www.biobase.com/product/microplates-shaker)) = **product-1002** "BIOBASE Microplate Shaker BK-TS100" (batch BIOBASE sebelumnya). Spesifikasi identik; dilewati.
- Cek token model ketat terhadap seluruh katalog (1560 produk): tidak ada kecocokan lain. DBI-M berbeda dari Infitek DBI-Mini100; BK-SC100/BK-SC400/BK-SC12–48 berbeda dari BIOBASE Vacuum Concentrator BKC-SD25.

## Gambar

- 20 URL gambar resmi (JPG 800 × 800) dimuat dengan sukses; tidak ada yang gagal atau dipakai ulang dari batch lain. Checksum daftar gambar (SHA-256 `8e4600b4…24bb33`) cocok antara browser dan file kerja.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber; ID dalam kurung.

- #0 (product-1578) BK-SC400: label sumber "Nitrogen Rressure" dibaca sebagai tekanan nitrogen 0,1 MPa.
- #1 (product-1579) dan #20: fitur "12-month warranty" tidak dijadikan fitur; garansi memakai `INSTRUMENT_WARRANTY` standar.
- #2 (product-1580) DBI-M: aplikasi menyebut sumber daya 24 volt, fitur menyebut adaptor 24V/12V, spesifikasi DC 24V/1,67A — ditulis apa adanya.
- #5 (product-1583) BJPX-DB: ukuran kemasan hanya 2 nilai untuk 3 model — PERLU VERIFIKASI.
- #8 (product-1586): judul halaman hanya "Thermo Shaker"; model BK-MDT2 dari field model. Fitur menyebut "LCD display", tabel "touch screen display".
- #9 (product-1587) BK-HW: sel tabel laju pemanasan dan konsumsi daya tidak sejajar dengan kolom model — PERLU VERIFIKASI. Tabel modul (tanda ●/▲) tidak tampil sebagai teks sehingga daftar modul tidak dicantumkan.
- #11 (product-1589) BK-DH2000, #13 (product-1591), #14 (product-1592), #15 (product-1593): judul tanpa model; model dari field model/tabel.
- #13 (product-1591) BK-PS1000: fitur menyebut suhu segel 80–170 °C, tabel OFF/80–200 °C — keduanya dicantumkan.
- #15 (product-1593) BK-TSI10: nilai 150 W tercantum di baris "Power Supply" sumber; halaman tanpa daftar fitur.
- #17 (product-1595) UCD Series: tabel amplitude pole memuat kolom UCD-1000 yang tidak ada di daftar model; φ5 mm tidak ditandai untuk model mana pun; daftar pole opsional UCD-1200 tidak memuat Φ20 tetapi tabel menandainya — semua sesuai sumber.
- #19 (product-1597): judul sumber hanya "Sample Concentrator"; diberi nama "Water Bath Sample Concentrator" (metode pemanasan dari tabel) agar berbeda dari BK-SC100/BK-SC400.

## Pengujian

- `tsc --noEmit` lolos; pemeriksaan ID/slug/nama/model ganda lolos.
- 1560 produk lama identik (isi dan urutan) dengan snapshot sebelum merge; total katalog 1580.
- Pencarian per model, nama, kata kunci, filter tipe/subkategori, dan halaman subkategori menampilkan seluruh 20 produk baru; manifest cocok dengan ID, nama, dan path gambar.
