# Scraping HERMLE Labortechnik — Centrifuges

- **Sumber katalog:** https://www.hermle-labortechnik.de/en/produkte/ (7 kategori) dan halaman Downloads https://www.hermle-labortechnik.de/en/downloads/
- **Tanggal scraping:** 12 November 2026
- **ID:** product-1888 – product-1909 (array `hermleCentrifugeSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-11` (Hermle, sudah terdaftar di `brands.ts`)
- **Brosur:** `public/brochures/hermle/` (19 PDF resmi, 157 MB), field `brochureUrl` + field baru opsional `documents` untuk dokumen tambahan
- **Gambar:** `public/images/products/product-<id>.jpg` (dikonversi dari foto resmi 600–700 px, latar putih)
- **Manifest:** `scripts/data/hermle-assets.json` (URL sumber, SHA-256, jumlah halaman)

## Ringkasan

| Item | Jumlah |
|---|---|
| Kategori sumber | 7 (Compact, Microlitre, Universal, High-Speed, Large-Volume, Filtration, Oil Test) |
| Entri produk di halaman kategori | 24 |
| Produk unik ditemukan / diekstraksi | 22 / 22 |
| Produk ditambahkan | 22 |
| Duplikat dilewati | 2 entri (Z 446 dan Z 446 K muncul di kategori Universal dan Large-Volume) |
| Gagal diproses | 0 |
| Varian catu daya/konfigurasi (Order No.) | 47 |
| Produk dengan brosur resmi | 22 / 22 |
| File brosur unik diunduh | 18 brosur produk + 1 katalog lengkap = 19 PDF |
| Brosur dipakai bersama | 5 (Z 207 M/MK, Z 216 M/MK, Z 327/K, Z 366/K, Z 446/K) |
| Brosur gagal diunduh | 0 |

Website HERMLE tidak memiliki halaman detail per produk: seluruh informasi (deskripsi, Specifications, Features and functions, tautan Brochure) ada sebagai blok di halaman kategori. Spesifikasi dilengkapi dari brosur (order number, daya input, tegangan, data rotor, status IVD).

Klasifikasi: semua di Alat Lab › Sentrifugasi. Jenis: Low Speed Centrifuge (Z 206 A, Z 207 A), Microhematocrit Centrifuge (Z 207 H), Microcentrifuge (Z 130 M, Z 167 M, Z 207 M, Z 216 M), Refrigerated Centrifuge (Z 207 MK, Z 216 MK, Z 327 K, Z 366 K, Z 446 K, ZK 496), Universal Centrifuge (Z 287 A, Z 307, Z 327, Z 366, Z 446 — tipe baru), High Speed Centrifuge (Z 32 HK, Z 36 HK), Filtration Centrifuge (SIEVA-3 — tipe baru), Oil Test Centrifuge (OLEUM). Tidak ada kategori/subkategori baru.

## Daftar produk, brosur, dan sumber

| ID | Produk | Model / Order No. | Jenis | Brosur (public/brochures/hermle/) | Sumber |
|---|---|---|---|---|---|
| product-1888 | Compact Centrifuge Z 206 A | Z 206 A (Order No. 306.00 V01 / 306.00 V02) | Low Speed Centrifuge | hermle-z206a-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/kleinzentrifugen/) |
| product-1889 | Compact Centrifuge Z 207 A | Z 207 A (Order No. 326.00 P01; Cell Culture Package 326.00 P04) | Low Speed Centrifuge | hermle-z207a-brochure.pdf (+ hermle-z207a-cell-culture-package.pdf) | [kategori](https://www.hermle-labortechnik.de/en/produkte/kleinzentrifugen/) |
| product-1890 | Hematocrit Centrifuge Z 207 H | Z 207 H (Order No. 331.00 P01 / 331.00 P02) | Microhematocrit Centrifuge | hermle-z207h-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/kleinzentrifugen/) |
| product-1891 | Microlitre Centrifuge Z 130 M | Z 130 M (Order No. 324.00 V01 / 324.00 V02) | Microcentrifuge | hermle-z130m-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/mikroliterzentrifugenn/) |
| product-1892 | Microlitre Centrifuge Z 167 M | Z 167 M (Order No. 332.00 P01 / 332.00 P02) | Microcentrifuge | hermle-z167m-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/mikroliterzentrifugenn/) |
| product-1893 | Microlitre Centrifuge Z 207 M | Z 207 M (Order No. 328.00 V01 / 328.00 V02) | Microcentrifuge | hermle-z207m-z207mk-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/mikroliterzentrifugenn/) |
| product-1894 | Refrigerated Microlitre Centrifuge Z 207 MK | Z 207 MK (Order No. 333.00 V01 / 333.00 V02) | Refrigerated Centrifuge | hermle-z207m-z207mk-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/mikroliterzentrifugenn/) |
| product-1895 | Microlitre Centrifuge Z 216 M | Z 216 M (Order No. 325.00 V01 / 325.00 V02) | Microcentrifuge | hermle-z216m-z216mk-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/mikroliterzentrifugenn/) |
| product-1896 | Refrigerated Microlitre Centrifuge Z 216 MK | Z 216 MK (Order No. 305.00 V05 / 305.00 V06) | Refrigerated Centrifuge | hermle-z216m-z216mk-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/mikroliterzentrifugenn/) |
| product-1897 | Universal Centrifuge Z 287 A | Z 287 A (Order No. 327.00 V01 / 327.00 V02) | Universal Centrifuge | hermle-z287a-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1898 | Universal Centrifuge Z 307 | Z 307 (Order No. 307.00 V01 / 307.00 V02) | Universal Centrifuge | hermle-z307-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1899 | Universal Centrifuge Z 327 | Z 327 (Order No. 315.00 V01 / 315.00 V02) | Universal Centrifuge | hermle-z327-z327k-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1900 | Refrigerated Universal Centrifuge Z 327 K | Z 327 K (Order No. 337.00 V01 / 337.00 V02) | Refrigerated Centrifuge | hermle-z327-z327k-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1901 | Universal Centrifuge Z 366 | Z 366 (Order No. 301.00 V03 / 301.00 V04) | Universal Centrifuge | hermle-z366-z366k-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1902 | Refrigerated Universal Centrifuge Z 366 K | Z 366 K (Order No. 319.00 V01 / 319.00 V02) | Refrigerated Centrifuge | hermle-z366-z366k-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1903 | Universal Centrifuge Z 446 | Z 446 (Order No. 316.00 V01 / 316.00 V02) | Universal Centrifuge | hermle-z446-z446k-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1904 | Refrigerated Universal Centrifuge Z 446 K | Z 446 K (Order No. 317.00 V01 / 317.00 V02 / 317.00 V03) | Refrigerated Centrifuge | hermle-z446-z446k-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/universalzentrifugen/) |
| product-1905 | Refrigerated High Speed Centrifuge Z 32 HK | Z 32 HK (Order No. 311.00 V07 / 311.00 V08) | High Speed Centrifuge | hermle-z32hk-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/high-speed-zentrifugen/) |
| product-1906 | High Speed Table Top Centrifuge Z 36 HK | Z 36 HK (Order No. 302.00 V03 / 302.00 V04) | High Speed Centrifuge | hermle-z36hk-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/high-speed-zentrifugen/) |
| product-1907 | Large Volume Refrigerated Centrifuge ZK 496 | ZK 496 Underbench (313.00 V01) / Floor-Standing (313.00 V02) | Refrigerated Centrifuge | hermle-zk496-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/grossvolumige-zentrifugen/) |
| product-1908 | Filtration Centrifuge SIEVA-3 | SIEVA-3 (Order No. 330.00 V01 – V05) | Filtration Centrifuge | hermle-sieva3-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/durchflussfiltration/) |
| product-1909 | Oil Test Centrifuge OLEUM | OLEUM (Order No. 314.00 V03) | Oil Test Centrifuge | hermle-oleum-brochure.pdf | [kategori](https://www.hermle-labortechnik.de/en/produkte/erdoelpruefverfahren/) |

Semua produk juga memiliki tombol dokumen tambahan **Katalog Lengkap HERMLE (EN)** → `hermle-complete-catalogue-en.pdf`.

## File PDF

| File | URL resmi | Ukuran | Halaman | Validasi |
|---|---|---|---|---|
| hermle-z206a-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z206A_en_V291024.pdf | 0.48 MB | 4 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z207a-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z207A_1-pager_en_V291024-1.pdf | 0.63 MB | 4 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z207a-cell-culture-package.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z207A_package_en_V291024-1.pdf | 7.09 MB | 2 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z207h-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z207H_en_V291024.pdf | 0.65 MB | 4 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z130m-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2023/12/Z130M-englisch.pdf | 0.25 MB | 2 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z167m-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z167M-Eng.pdf | 2.91 MB | 2 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z207m-z207mk-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z207M-K_en_V291024.pdf | 34.21 MB | 4 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z216m-z216mk-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z216M-K_en_V291024.pdf | 11.24 MB | 4 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z287a-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z287A_en_V291024.pdf | 37.32 MB | 6 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z307-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z307_en_V291024.pdf | 20.14 MB | 4 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z327-z327k-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z327-K_en_V291024.pdf | 2.25 MB | 8 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z366-z366k-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z366-K_package_en_V291024.pdf | 1.15 MB | 6 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z446-z446k-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z446-K_1-pager_en_V291024.pdf | 0.91 MB | 6 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z32hk-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z32HK_en_V291024.pdf | 8.01 MB | 6 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-z36hk-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Z36HK_en_V291024.pdf | 0.87 MB | 6 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-zk496-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/ZK496_1-pager_en_V291024.pdf | 0.84 MB | 6 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-sieva3-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2023/12/P_Sieva-3_e-New.pdf | 2.42 MB | 2 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-oleum-brochure.pdf | https://hermle-labortechnik.de/wp-content/uploads/2023/12/Oleum-Eng.pdf | 2.00 MB | 2 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |
| hermle-complete-catalogue-en.pdf | https://hermle-labortechnik.de/wp-content/uploads/2025/11/Hermle_Gesamtkatalog_A4_EN_11.pdf | 30.22 MB | 27 | SHA-256 cocok dengan file di server, terbuka di pdfinfo/pdftotext |

Catatan: URL brosur Z 130 M (2023/12/Z130M-englisch.pdf vs 2025/11/Z130M-Eng.pdf), OLEUM (2023/12 vs 2024/06), dan Cell Culture Package Z 207 A (nama dengan/tanpa "-1") identik byte-per-byte, sehingga masing-masing hanya disimpan satu kali. qpdf melaporkan peringatan hint-table linearisasi pada beberapa file — tidak memengaruhi pembukaan file. User manual, sertifikat ISO, Declaration of Conformity, dan sertifikat Bioseals tersedia di halaman Downloads tetapi tidak diunduh (bukan brosur produk); tautannya dicatat di bawah.

## Perbedaan data situs vs brosur (PERLU VERIFIKASI)

- Z 207 M: berat 12,5 kg (situs) vs 14 kg (brosur V10/24); tinggi 24 cm vs 23 cm.
- Z 207 MK: RCF maks. 17.317 × g (situs) vs 17.157 × g (brosur; sesuai rotor 220.95 V08 pada 14.500 rpm).
- Z 207 M/MK: rotor 221.59 V02 dan 221.89 V01 memiliki dua nilai kecepatan/RCF di brosur tanpa label model.
- Z 32 HK: kapasitas 4 × 145 ml (situs) vs 4 × 200 ml (brosur); kedalaman 70 cm (situs) vs 48 cm (brosur).
- Z 307: dimensi 35 × 33 × 47 cm (situs) vs 35,5 × 33 × 47,4 cm (brosur).
- Z 327/Z 327 K: beberapa rotor (220.78 V21, 221.17 V21, 221.35 V20) memiliki dua nilai kecepatan/RCF tanpa label model.
- ZK 496: rentang kecepatan 10 – 10.500 rpm (situs) vs 200 – 10.500 rpm (brosur).
- Z 36 HK: brosur menulis order 302.00 V04 sebagai "Z 32 HK" (kemungkinan salah ketik).
- Z 130 M: brosur menulis RCF "2.,000 xg" (dibaca 2.000 × g). Brosur V04/21 dan Z 167 M V09/18 lebih lama dari brosur lain (V10/24).
- Z 446 / Z 446 K: tercantum di dua kategori sumber; dibuat satu produk masing-masing.
- Status IVD (IVDR (EU) 2017/746) dicantumkan sesuai brosur untuk model bertanda IVD; tidak untuk Z 130 M, Z 167 M, SIEVA-3, OLEUM.
- Gambar: Z 36 HK memakai file resmi bernama `Z36MK_freisteller-1.png` (nama file produsen); Z 167 M, Z 207 MK, Z 216 M, Z 307 memakai foto unit, bukan foto rotor.

## Dokumen resmi lain (tidak diunduh)

- User manual per model: https://www.hermle-labortechnik.de/en/downloads/ (mis. Z206A_V2.24_eng.pdf … OLEUM_V1.24_eng.pdf) dan Hermle Rotoren User Manual.
- Sertifikat: ISO 9001, ISO 14001, Declaration of Conformity (SIEVA-3, Z 130 M, OLEUM, IVDR refrigerated/unrefrigerated), sertifikat Bioseals rotor.

## Hak penggunaan

Brosur dan gambar adalah materi resmi produsen yang dipublikasikan untuk diunduh publik di situs HERMLE. Tidak ditemukan ketentuan eksplisit soal hosting ulang di halaman yang diperiksa; file disimpan tanpa perubahan dan URL asli dicatat. Disarankan konfirmasi izin redistribusi ke HERMLE/distributor.

## Pengujian

- `tsc --noEmit` lulus (data katalog + tipe).
- test14: 22 produk baru (brand Hermle, kategori, file gambar/brosur/dokumen ada, spesifikasi RPM/RCF, pencarian nama/model/keyword, filter brand/subkategori/tipe), 1.870 produk lama tidak berubah dan urutan tetap, BIOBASE tetap ada di Sentrifugasi — ALL CHECKS PASSED.
- Seri otomatis: Z 206 A ↔ Z 207 A; mikro Z 130/167/207/216 M; K-series Z 207 MK ↔ Z 216 MK; Z 327 K ↔ Z 366 K ↔ Z 446 K; universal Z 307/327/366/446.
