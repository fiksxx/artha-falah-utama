# Scraping BIOBASE – Clinical Analytical Instruments

- **Sumber:** https://www.biobase.com/product-list/clinical-analytical-instruments (11 halaman, 129 halaman produk)
- **Tanggal scraping:** 10 November 2026
- **Brand:** BIOBASE (`brand-03`)
- **ID produk:** `product-899` – `product-1027` (ID = 899 + urutan produk di halaman kategori; ada celah pada 916, 1024, 1025)
- **Total produk masuk katalog:** 126

## Pemetaan kategori

| Kategori › Subkategori | Jumlah | Isi |
|---|---|---|
| Alat Kesehatan › Alat Laboratorium Klinik | 42 | Chemistry analyzer, hematology analyzer (termasuk veteriner), CLIA, FIA, gas darah, elektrolit, HbA1c, koagulasi, ESR, urin, kultur darah |
| Reagen › Reagen Diagnostik | 29 | Reagen kimia klinik, hematologi, ISE, koagulasi, FIA, rapid test emas koloid |
| Reagen › Reagen Biologi Molekuler | 15 | Kit ekstraksi asam nukleat, PCR master mix, kit deteksi PCR |
| Alat Lab › Instrumen Analitik | 13 | Flow cytometer, ELISA reader/washer/processor, real-time PCR, workstation deteksi asam nukleat |
| Reagen › Reagen Pewarnaan | 11 | Pewarna histologi, sitologi, hematologi, mikrobiologi |
| Alat Lab › Persiapan Sampel | 5 | Nucleic acid extractor (mengikuti klasifikasi produk Infitek yang sudah ada) |
| Reagen › Bahan Kimia Laboratorium | 4 | Fiksatif, dekalsifikasi, deparafinisasi, cryo-embedding medium |
| Alat Lab › Alat Pencampur | 3 | Microplate shaker |
| Alat Lab › Alat Penanganan Cairan | 3 | Sample processing system, capping machine |
| Reagen › Media Kultur | 1 | Botol kultur darah |

Halaman kategori **Alat Kesehatan** (`/artha-labs/kategori/alat-kesehatan`) diaktifkan di `src/lib/data/category-pages.ts`, beserta teks pengantar subkategori baru.

## Halaman yang tidak dijadikan produk

| Halaman sumber | Alasan |
|---|---|
| `/product/recommended-usage-combinations` | Bukan produk, melainkan tabel rekomendasi kombinasi reagen. Data penyimpanan & masa simpan dari tabel ini dipakai untuk melengkapi spesifikasi reagen pewarnaan terkait. |
| `/product/automatic-nucleic-acid-extraction-system` | Duplikat BK-AutoHS96 (`product-940`). |
| `/product/elisa-test-kits-human-96t48t-qualitative-enzyme-immunoassay-kit` | Judul "ELISA Test Kit", tetapi isi halamannya mendeskripsikan kit ekstraksi asam nukleat virus. Tidak dimasukkan agar tidak menampilkan informasi yang menyesatkan. |

## Keputusan varian

Halaman yang memuat beberapa model sekaligus (mis. BNP32/BNP48, BK-CA02/BK-CA04, BK-EL10A–DA) dibuat sebagai **satu produk** dengan `model: "A / B"` dan nilai spesifikasi per model, mengikuti pola yang sudah dipakai katalog (mis. `SP-IUV8 / SP-IUV9`). Model yang punya halaman sendiri di sumber tetap menjadi produk terpisah dan otomatis tertaut lewat blok "Model lain dalam seri ini".

## Catatan data

- Spesifikasi diambil dari tabel resmi. Bila fitur dan tabel di sumber saling bertentangan (mis. BK-CA02/04: layar 5" vs 7"; BK-2000: 300 vs 350 posisi sampel), yang dipakai adalah nilai pada tabel spesifikasi.
- Nilai yang rusak di sumber (mis. dimensi kemasan reagen BH-HA680 "775*72071030mm") dihilangkan, tidak ditebak.
- `availability` diisi `"Tersedia"` dan `price` memakai `DEFAULT_PRICE`, sama seperti produk lain. Blok `INSTRUMENT_WARRANTY` (kebijakan garansi perusahaan) dipasang pada instrumen, tidak pada reagen.

## Gambar & brosur

Foto utama resmi (800 × 800 px, JPG) diunduh dengan:

```bash
node scripts/download-biobase-assets.mjs
```

- 126 foto → `public/images/products/product-<id>.jpg`
- Daftar URL sumber: `scripts/data/biobase-clinical-assets.json`

Brosur PDF tidak lagi diunduh (keputusan 10 November 2026). Tombol "Download Brochure" hanya dipertahankan pada produk yang PDF-nya sudah sempat terunduh di `public/brochures/` (28 file, dipakai 52 produk BIOBASE); `brochureUrl` produk lain dihapus agar tidak ada tautan rusak.

Gambar dan brosur adalah materi resmi BIOBASE; pastikan penggunaannya sesuai perjanjian distribusi/izin dari BIOBASE.
