# Scraping BIOBASE — Pathology Lab Equipments

- **Sumber kategori:** https://www.biobase.com/product-list/pathology-lab-equipments (3 halaman daftar; 9 subkategori berisi produk, 2 subkategori kosong: paraffin trimmer dan tissue embedding center & cooling plate)
- **Tanggal scraping:** 11 November 2026
- **ID:** product-1531 – product-1559 (array `biobasePathologySeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs pathology` (manifest `scripts/data/biobase-pathology-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Halaman produk ditemukan | 30 |
| Halaman detail berhasil diekstraksi | 30 |
| Produk ditambahkan | 29 |
| Entri model/varian di field `model` (dalam 29 produk) | 41 |
| Duplikat dilewati | 0 |
| Halaman bukan produk dilewati | 1 |
| Gagal diproses | 0 |
| Jenis produk (productType) | 12 |

Per subkategori arthalabs: Persiapan Sampel 27, Instrumen Analitik 1, Alat Bantu & Rehabilitasi 1.

Klasifikasi: seluruh instrumen histopatologi → Alat Lab › Persiapan Sampel (konsisten dengan produk histologi merek lain di katalog); kalorimeter bom oksigen → Instrumen Analitik; alat terapi parafin → Alat Kesehatan › Alat Bantu & Rehabilitasi. Tidak ada subkategori baru. Tipe baru: Tissue Cooling Center, Bomb Calorimeter, Paraffin Therapy Unit.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1531 | Slide & Paraffin Block Storage Cabinet BKC-E / BKC-SP Series | BKC-E1-1 / BKC-E2-1 / BKC-E2-4 / BKC-E3 / BKC-E3-4 / BKC-SP2 | Persiapan Sampel › Slide Storage Cabinet | [sumber](https://www.biobase.com/product/slides-cabinet-bkc-e1-1-bkc-e2-1-bkc-e3) |
| product-1532 | Paraffin Dispenser BK-RLY | BK-RLY | Persiapan Sampel › Paraffin Dispenser | [sumber](https://www.biobase.com/product/paraffin-dispenser-bk-rly) |
| product-1533 | Automated Tissue Stainer BK-RS3 | BK-RS3 | Persiapan Sampel › Slide Stainer | [sumber](https://www.biobase.com/product/automated-tissue-stainer) |
| product-1534 | Automated Tissue Stainer BK-RS1A | BK-RS1A | Persiapan Sampel › Slide Stainer | [sumber](https://www.biobase.com/product/automated-tissue-stainer-bk-rs1a) |
| product-1535 | Slide Dryer (Hot Plate) BH-I / BH-II | BH-I / BH-II | Persiapan Sampel › Slide Dryer | [sumber](https://www.biobase.com/product/slide-dryer-hot-plate) |
| product-1536 | Tissue Flotation Water Bath BT-I / BT-III | BT-I / BT-III | Persiapan Sampel › Tissue Floatation Bath | [sumber](https://www.biobase.com/product/tissue-flotation-water-bath) |
| product-1537 | Tissue Flotation Water Bath & Slide Dryer BTH-I / BTH-III | BTH-I / BTH-III | Persiapan Sampel › Tissue Floatation Bath | [sumber](https://www.biobase.com/product/tissue-flotation-water-bath-slide-dryer) |
| product-1538 | Tissue Flotation Water Bath & Slide Dryer BTH-V | BTH-V | Persiapan Sampel › Tissue Floatation Bath | [sumber](https://www.biobase.com/product/tissue-flotation-water-bath-slide-dryer-bth-v) |
| product-1539 | Tissue Flotation Water Bath & Slide Dryer BTH-VI | BTH-VI | Persiapan Sampel › Tissue Floatation Bath | [sumber](https://www.biobase.com/product/tissue-flotation-water-bath-slide-dryer-bth-vi) |
| product-1540 | Automatic Microtome BK-2228 | BK-2228 | Persiapan Sampel › Microtome | [sumber](https://www.biobase.com/product/automatic-microtome-bk-2228) |
| product-1541 | Semi-Automatic Microtome BK-2238 | BK-2238 | Persiapan Sampel › Microtome | [sumber](https://www.biobase.com/product/automatic-microtome-bk-2238) |
| product-1542 | Manual Rotary Microtome BK-2178 | BK-2178 | Persiapan Sampel › Microtome | [sumber](https://www.biobase.com/product/automatic-microtome-bk-2178) |
| product-1543 | Manual Rotary Microtome BK-2258 | BK-2258 | Persiapan Sampel › Microtome | [sumber](https://www.biobase.com/product/manual-rotary-microtome-bk-2258) |
| product-1544 | Cryostat Microtome BK-2328 | BK-2328 | Persiapan Sampel › Cryostat | [sumber](https://www.biobase.com/product/cryostat-microtome-bk-2328) |
| product-1545 | Tissue Cooling Center BK-CPV | BK-CPV | Persiapan Sampel › Tissue Cooling Center | [sumber](https://www.biobase.com/product/tissue-cooling-center-bk-cpv) |
| product-1546 | Tissue Embedding Center BK-TEV | BK-TEV | Persiapan Sampel › Tissue Embedding Center | [sumber](https://www.biobase.com/product/tissue-embedding-center) |
| product-1547 | Tissue Cooling Center BK-CPII | BK-CPII | Persiapan Sampel › Tissue Cooling Center | [sumber](https://www.biobase.com/product/tissue-cooling-center-bk-cpii) |
| product-1548 | Tissue Embedding Center BK-TEII | BK-TEII | Persiapan Sampel › Tissue Embedding Center | [sumber](https://www.biobase.com/product/tissue-embedding-center-bk-teii) |
| product-1549 | Tissue Cooling Center BK-CPIV | BK-CPIV | Persiapan Sampel › Tissue Cooling Center | [sumber](https://www.biobase.com/product/tissue-cooling-center) |
| product-1550 | Tissue Embedding Center BK-TEI | BK-TEI | Persiapan Sampel › Tissue Embedding Center | [sumber](https://www.biobase.com/product/tissue-embedding-center-bk-tei) |
| product-1551 | Automated Tissue Processor BK-TS6 | BK-TS6 | Persiapan Sampel › Tissue Processor | [sumber](https://www.biobase.com/product/automated-tissue-processor-bk-ts6) |
| product-1552 | Automated Tissue Processor BK-TS4 | BK-TS4 | Persiapan Sampel › Tissue Processor | [sumber](https://www.biobase.com/product/automated-tissue-processor-bk-ts4) |
| product-1553 | Automated Tissue Processor BK-TS2B | BK-TS2B | Persiapan Sampel › Tissue Processor | [sumber](https://www.biobase.com/product/automated-tissue-processor-bk-ts2b) |
| product-1554 | Automated Tissue Processor BK-TS1B | BK-TS1B | Persiapan Sampel › Tissue Processor | [sumber](https://www.biobase.com/product/automated-tissue-processor-bk-ts1b) |
| product-1555 | Oxygen Bomb Calorimeter BK-1A / BK-1A+ | BK-1A / BK-1A+ | Instrumen Analitik › Bomb Calorimeter | [sumber](https://www.biobase.com/product/oxygen-bomb-calorimeter) |
| product-1556 | Automatic Cryostat Microtome BK-3000 | BK-3000 | Persiapan Sampel › Cryostat | [sumber](https://www.biobase.com/product/biobase-bk-3000-automatic-cryostat-microtome) |
| product-1557 | Paraffin Therapy Instrument BLL-15A | BLL-15A | Alat Bantu & Rehabilitasi › Paraffin Therapy Unit | [sumber](https://www.biobase.com/product/paraffin-therapy-instrument) |
| product-1558 | Manual Rotary Microtome BK-2218 / BK-2268 | BK-2218 / BK-2268 | Persiapan Sampel › Microtome | [sumber](https://www.biobase.com/product/biobase-bk-2250-bk-2218-bk-2268-manual-rotary-microtome) |
| product-1559 | Automatic & Semi-automatic Microtome BK-2478 / BK-2488 / BK-2498 | BK-2478 / BK-2488 / BK-2498 | Persiapan Sampel › Microtome | [sumber](https://www.biobase.com/product/biobase-bk-2478-automatic-and-semi-automatic-microtome-machine) |

## Dilewati

- https://www.biobase.com/product/pathology-lab-equipment-flow-chart: diagram alur laboratorium patologi, bukan produk.
- Tidak ada duplikat terhadap katalog (termasuk batch BIOBASE sebelumnya).

## Gambar

- 29 URL gambar resmi (JPG) dimuat dengan sukses; tidak ada yang gagal, beresolusi < 300 px, atau ganda.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber.

- #0 (product-1531): ukuran dan berat kemasan ditulis tanpa pemisah di sumber (mis. "470*550*430mm*3470*550*555mm*1"); ditafsirkan sebagai beberapa koli (× jumlah). Judul halaman memuat 4 nama jenis lemari; model dari tabel. Lemari pasif, tanpa garansi instrumen.
- #2 (product-1533): judul "Automated Tissue Stainer" tanpa model; model BK-RS3 dari tabel.
- #5 (product-1536)/#6 (product-1537): judul tanpa model; model diambil dari field model/tabel.
- #10 (product-1541)/#11 (product-1542): URL memuat "automatic-microtome-bk-2238/bk-2178", sedangkan judul menyebut Semi-Automatic BK-2238 dan Manual Rotary BK-2178. #9 (product-1540)/#10 (product-1541) pengantar menyebut seksi "0 – 100 μm", sedangkan tabel 0,25 – 100 μm (tabel dipakai).
- #14 (product-1545) – #19 (product-1550): halaman tissue cooling center mencantumkan catatan "The above two products should be used together" (cooling center digunakan bersama embedding center). #18 (product-1549) dan #19 (product-1550) judul tanpa model; model BK-CPIV dan BK-TEI dari field model. Pengantar #18 (product-1549) menjelaskan embedding center (salin dari halaman lain).
- #21 (product-1552) BK-TS4: daftar botol reagen tertulis "12 bottles (Bottles 1~10: dehydration solvents; Bottle 14: Xylene; Bottle 15: Alcohol)" — penomoran tidak konsisten di sumber; dicatat apa adanya.
- #23 (product-1554) BK-TS1B: fitur 2 – 4 di sumber (pengeringan otomatis, metode pewarnaan, struktur tertutup) identik dengan halaman pewarna BK-RS1A dan tidak sesuai untuk tissue processor; tidak dicantumkan. PERLU VERIFIKASI fitur resmi.
- **BUKAN PRODUK #24** "Pathology Lab Equipment Flow Chart" (/product/pathology-lab-equipment-flow-chart): halaman berisi diagram alur laboratorium patologi tanpa spesifikasi; tidak ditambahkan sebagai produk.
- #25 (product-1555) Oxygen Bomb Calorimeter dan #27 (product-1557) Paraffin Therapy Instrument tercantum di daftar Pathology Lab Equipments tanpa subkategori. Berdasarkan fungsinya, kalorimeter → Instrumen Analitik; alat terapi parafin → Alat Kesehatan › Alat Bantu & Rehabilitasi. #25 (product-1555) judul tanpa model; ukuran/berat kemasan berupa dua koli tanpa pemetaan per model.
- #26 (product-1556) BK-3000: halaman tanpa tautan brosur, kemasan, catu daya, dan daya. Pengantar menyebut alat medis kelas satu (klaim regulasi, tidak dicantumkan). Fitur menyebut "imported dual compressors"; dicatat sebagai dua kompresor impor.
- #27 (product-1557) BLL-15A: fitur menyebut "accessories are national certified products" (klaim sertifikasi tidak dicantumkan).
- #28 (product-1558): URL memuat "bk-2250", tetapi tabel hanya memuat BK-2218/BK-2268; BK-2250 tidak ditemukan datanya. Ketebalan seksi minimum tertulis "1pm". Teks fitur mengandung kata asing "meihuatrade".
- #29 (product-1559): judul hanya menyebut BK-2478, tabel memuat BK-2478/BK-2488/BK-2498 dengan colspan tidak rata; pemetaan kolom (konsumsi daya, ukuran, berat, orientasi) ditafsirkan berurutan — PERLU VERIFIKASI. Rentang trimming BK-2478 tertulis "0~60, 0~100, 1~900μm".
