# Audit Scraping Allsheng (allsheng.com) — November 2026

Sumber: https://www.allsheng.com · dirayapi 2026-11-28 · brandId `brand-15` (Allsheng Instruments, sudah ada, sebelumnya 0 produk) · produk `product-2215` s.d. `product-2339`.

## Ringkasan

| Ukuran | Jumlah |
|---|---|
| Kelompok kategori utama | 2 (Life Science Detection, Laboratory Instrument) |
| URL subkategori diperiksa | 22 (13 Life Science Detection, 9 Laboratory Instrument) |
| Halaman daftar yang dibuka (termasuk pagination) | 32 |
| Halaman detail produk unik | 125 (tidak ada produk ganda antar-kategori) |
| Entri katalog baru | 125 |
| Nomor model (termasuk varian layar sentuh/PC dalam satu halaman) | 134 |
| Kode pemesanan (AS-…) dicantumkan | 585 (unik: 314) |
| Instrumen (INSTRUMENT_WARRANTY) | 121 |
| Consumable (seal film) | 4 |
| Entri dengan brosur | 75 |
| PDF publik diunduh | 6 (Download Center) |
| Gambar produk | 125 (750×500 px sumber, dinormalisasi 1000×1000 JPG) |
| Produk lama diubah | 0 |
| Duplikat dilewati | 0 |
| Gagal | 0 |

## Per subkategori sumber

| Subkategori Allsheng | Halaman daftar | Produk |
|---|---|---|
| [Homogenizer](https://www.allsheng.com/products-list-122) | 1 | 3 |
| [Centrifuge](https://www.allsheng.com/products-list-123) | 2 | 10 |
| [Dry Bath Incubator](https://www.allsheng.com/products-list-124) | 4 | 20 |
| [Microplate Sealer/Remover & Consumables](https://www.allsheng.com/products-list-125) | 3 | 13 |
| [Thermo Shaker and Incubator](https://www.allsheng.com/products-list-126) | 3 | 13 |
| [Sterilizer](https://www.allsheng.com/products-list-127) | 1 | 6 |
| [Micro-Spectrophotometer](https://www.allsheng.com/products-list-138) | 1 | 4 |
| [Real-Time PCR (QPCR) System](https://www.allsheng.com/products-list-139) | 2 | 10 |
| [Biofragment Analysis System](https://www.allsheng.com/products-list-140) | 1 | 2 |
| [Fluorometer & Hybridization System](https://www.allsheng.com/products-list-141) | 1 | 5 |
| [Automated Tissue Dissociation](https://www.allsheng.com/products-list-142) | 1 | 2 |
| [Cell Counter](https://www.allsheng.com/products-list-143) | 1 | 4 |
| [Orbital Shaker](https://www.allsheng.com/products-list-145) | 1 | 2 |
| [Mini Electrophoresis System](https://www.allsheng.com/products-list-146) | 1 | 1 |
| [Others](https://www.allsheng.com/products-list-149) | 1 | 5 |
| [Economical Multi-Mode Microplate Reader (M Series)](https://www.allsheng.com/products-list-152) | 2 | 9 |
| [Multi-Mode Microplate Reader (A Series)](https://www.allsheng.com/products-list-153) | 1 | 3 |
| [Multi-Mode Microplate Reader (S Series)](https://www.allsheng.com/products-list-154) | 1 | 4 |
| [Fluorescence/Luminescence Microplate Reader](https://www.allsheng.com/products-list-155) | 1 | 2 |
| [Full-Wavelength Microplate Reader (Grating-Based)](https://www.allsheng.com/products-list-156) | 1 | 2 |
| [Basic Microplate Reader (Filter-Based)](https://www.allsheng.com/products-list-157) | 1 | 4 |
| [Microplate Washer](https://www.allsheng.com/products-list-158) | 1 | 1 |

## Keputusan & catatan

- Satu entri per halaman produk. Halaman Feyond-M (mis. ML200/ML280) memuat dua versi (layar sentuh vs PC) dengan spesifikasi sama → satu entri, kedua nomor model di keywords.
- Mode deteksi microplate reader diambil per model dari judul produk resmi (ABS/FL/FRET/LUM/BRET/TRF/TR-FRET/FP), tidak diasumsikan.
- Tabel Selection Guide (perbandingan antarmodel) tidak dipakai; hanya tabel Technical Specifications dan Ordering Information per model.
- Kategori "Others" diklasifikasikan per fungsi: gel card centrifuge → Sentrifugasi; gel card incubator & biological indicator incubator → Inkubator.
- Tidak ada subkategori baru. productType baru: Biofragment Analyzer, Isothermal Fluorescence PCR, Automated Nucleic Acid Extraction & PCR System, Fluorometer, Automated Tissue Dissociator, Bead Homogenizer, Microplate Seal Remover, Film Cutting Machine, Mini Electrophoresis System, dll.
- Dokumen di halaman produk dikunci formulir (data-url kosong) → tidak diunduh; status dicatat per produk di `productPageDocs`. Brosur dari Download Center dihubungkan hanya bila model tercantum di teks PDF.
- availability "Indent", harga DEFAULT_PRICE.

## Dokumen (Download Center)

| Judul | Tanggal | URL |
|---|---|---|
| PRODUCT CATALOGUE-Simple Version | 2025-03-12 | https://www.allsheng.com/public/uploads/file_dd00c4f57014b23cd904228da5f99098.pdf |
| Micro-Spectrophotometer Series | 2022-11-25 | https://www.allsheng.com/public/uploads/file_3c4725db4a7048f8c2d9a61fe0cfe0a9.pdf |
| Fluo-200&800 Fluorometer | 2025-06-30 | https://www.allsheng.com/public/uploads/file_d11c9f35c01a5e0bb912d485ac429c3a.pdf |
| Centrifuge Series | 2025-12-16 | https://www.allsheng.com/public/uploads/file_6beb42aec87aabc80a865c0135471421.pdf |
| Thermo Shaker and Incubator Series | 2025-12-10 | https://www.allsheng.com/public/uploads/file_2733b2f3b8376de25bf6b192e76784e4.pdf |
| Dry Bath Incubator Series | 2025-10-09 | https://www.allsheng.com/public/uploads/file_24a38e5deb82a5571313df89f04a0914.pdf |

## Pengujian

- `tsc --noEmit`: lulus.
- Uji katalog: ALL CHECKS PASSED — 2322 produk total, 125 baru; ID/slug/model unik; brand filter Allsheng 125; semua keywords & kode AS- dapat dicari; semua gambar & PDF ada; garansi hanya instrumen; 2197 produk lama identik.
- products.ts & category-pages.ts di perangkat diverifikasi identik (cmp).

## Daftar produk

| ID | Nama | Model | Subkategori sumber | Subkategori web | Jenis | Kode | Brosur | Sumber |
|---|---|---|---|---|---|---|---|---|
| product-2215 | Allsheng Feyond-MF200/MF280 Microplate Reader | Feyond-MF200/MF280 | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 9 | — | https://www.allsheng.com/products-details-1327 |
| product-2216 | Allsheng Feyond-ML200/ML280 Microplate Reader | Feyond-ML200/ML280 | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 9 | — | https://www.allsheng.com/products-details-1285 |
| product-2217 | Allsheng Feyond-M300/M380 Microplate Reader | Feyond-M300/M380 | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 12 | — | https://www.allsheng.com/products-details-1330 |
| product-2218 | Allsheng Feyond-M300_Pro/M380_Pro Microplate Reader | Feyond-M300_Pro/M380_Pro | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 14 | — | https://www.allsheng.com/products-details-1335 |
| product-2219 | Allsheng Feyond-M400/M480 Microplate Reader | Feyond-M400/M480 | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 13 | — | https://www.allsheng.com/products-details-1331 |
| product-2220 | Allsheng Feyond-M400_Pro/M480_Pro Microplate Reader | Feyond-M400_Pro/M480_Pro | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 18 | — | https://www.allsheng.com/products-details-1337 |
| product-2221 | Allsheng Feyond-M500/M580 Microplate Reader | Feyond-M500/M580 | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 14 | — | https://www.allsheng.com/products-details-1333 |
| product-2222 | Allsheng Feyond-M500_Plus/M580_Plus Microplate Reader | Feyond-M500_Plus/M580_Plus | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 17 | — | https://www.allsheng.com/products-details-1341 |
| product-2223 | Allsheng Feyond-M500_Pro/M580_Pro Microplate Reader | Feyond-M500_Pro/M580_Pro | Economical Multi-Mode Microplate Reader (M Series) | Instrumen Analitik | Multimode Microplate Reader | 15 | — | https://www.allsheng.com/products-details-1339 |
| product-2224 | Allsheng Feyond-A300 Microplate Reader | Feyond-A300 | Multi-Mode Microplate Reader (A Series) | Instrumen Analitik | Multimode Microplate Reader | 10 | ya | https://www.allsheng.com/products-details-1283 |
| product-2225 | Allsheng Feyond-A400 Microplate Reader | Feyond-A400 | Multi-Mode Microplate Reader (A Series) | Instrumen Analitik | Multimode Microplate Reader | 11 | — | https://www.allsheng.com/products-details-1284 |
| product-2226 | Allsheng Feyond-A500 Microplate Reader | Feyond-A500 | Multi-Mode Microplate Reader (A Series) | Instrumen Analitik | Multimode Microplate Reader | 12 | — | https://www.allsheng.com/products-details-1271 |
| product-2227 | Allsheng Feyond-S300 Microplate Reader | Feyond-S300 | Multi-Mode Microplate Reader (S Series) | Instrumen Analitik | Multimode Microplate Reader | 10 | — | https://www.allsheng.com/products-details-1343 |
| product-2228 | Allsheng Feyond-S300 Pro Microplate Reader | Feyond-S300 Pro | Multi-Mode Microplate Reader (S Series) | Instrumen Analitik | Multimode Microplate Reader | 13 | — | https://www.allsheng.com/products-details-1344 |
| product-2229 | Allsheng Feyond-S400 Microplate Reader | Feyond-S400 | Multi-Mode Microplate Reader (S Series) | Instrumen Analitik | Multimode Microplate Reader | 13 | — | https://www.allsheng.com/products-details-1345 |
| product-2230 | Allsheng Feyond-S400 Pro Microplate Reader | Feyond-S400 Pro | Multi-Mode Microplate Reader (S Series) | Instrumen Analitik | Multimode Microplate Reader | 13 | — | https://www.allsheng.com/products-details-1346 |
| product-2231 | Allsheng Feyond-F100 Fluorescence Microplate Reader | Feyond-F100 | Fluorescence/Luminescence Microplate Reader | Instrumen Analitik | Fluorescence Microplate Reader | 6 | ya | https://www.allsheng.com/products-detail-1223 |
| product-2232 | Allsheng Feyond-L100 Luminescence Microplate Reader | Feyond-L100 | Fluorescence/Luminescence Microplate Reader | Instrumen Analitik | Luminescence Microplate Reader | 6 | ya | https://www.allsheng.com/products-detail-1012 |
| product-2233 | Allsheng FlexA-200 Microplate Reader | FlexA-200 | Full-Wavelength Microplate Reader (Grating-Based) | Instrumen Analitik | Full-Wavelength Microplate Reader | 4 | ya | https://www.allsheng.com/products-detail-1274 |
| product-2234 | Allsheng FlexA-200HT Microplate Reader | FlexA-200HT | Full-Wavelength Microplate Reader (Grating-Based) | Instrumen Analitik | Full-Wavelength Microplate Reader | 5 | — | https://www.allsheng.com/products-detail-1162 |
| product-2235 | Allsheng AMR-100 Microplate Reader | AMR-100 | Basic Microplate Reader (Filter-Based) | Instrumen Analitik | Microplate Reader | 35 | ya | https://www.allsheng.com/products-detail-1163 |
| product-2236 | Allsheng AMR-100T Microplate Reader | AMR-100T | Basic Microplate Reader (Filter-Based) | Instrumen Analitik | Microplate Reader | 35 | ya | https://www.allsheng.com/products-detail-1019 |
| product-2237 | Allsheng AMR-Mini Microplate Reader | AMR-Mini | Basic Microplate Reader (Filter-Based) | Instrumen Analitik | Microplate Reader | 20 | — | https://www.allsheng.com/products-detail-1272 |
| product-2238 | Allsheng AMR-MiniT Microplate Reader | AMR-MiniT | Basic Microplate Reader (Filter-Based) | Instrumen Analitik | Microplate Reader | 20 | — | https://www.allsheng.com/products-detail-1161 |
| product-2239 | Allsheng APW-200 Microplate Washer | APW-200 | Microplate Washer | Alat Penanganan Cairan | Microplate Washer | 5 | ya | https://www.allsheng.com/products-detail-1230 |
| product-2240 | Allsheng Nano-1000 Micro-Spectrophotometer | Nano-1000 | Micro-Spectrophotometer | Spektroskopi | Microvolume Spectrophotometer | 1 | — | https://www.allsheng.com/products-detail-1023 |
| product-2241 | Allsheng Nano-500 Micro-Spectrophotometer | Nano-500 | Micro-Spectrophotometer | Spektroskopi | Microvolume Spectrophotometer | 5 | ya | https://www.allsheng.com/products-detail-1307 |
| product-2242 | Allsheng Nano-300 Micro-Spectrophotometer | Nano-300 | Micro-Spectrophotometer | Spektroskopi | Microvolume Spectrophotometer | 2 | ya | https://www.allsheng.com/products-detail-1175 |
| product-2243 | Allsheng Nano-400A Micro-Spectrophotometer | Nano-400A | Micro-Spectrophotometer | Spektroskopi | Microvolume Spectrophotometer | 2 | ya | https://www.allsheng.com/products-detail-1176 |
| product-2244 | Allsheng GeneCE-100 Biofragment Analysis System | GeneCE-100 | Biofragment Analysis System | Instrumen Analitik | Biofragment Analyzer | 12 | ya | https://www.allsheng.com/products-details-1261 |
| product-2245 | Allsheng GeneCE-Mini Biofragment Analysis System | GeneCE-Mini | Biofragment Analysis System | Instrumen Analitik | Biofragment Analyzer | 11 | — | https://www.allsheng.com/products-detail-1316 |
| product-2246 | Allsheng Ecos-Gene 6400 Automated Nucleic Acid Extraction and PCR System | Ecos-Gene 6400 | Real-Time PCR (QPCR) System | Instrumen Analitik | Automated Nucleic Acid Extraction & PCR System | 4 | ya | https://www.allsheng.com/products-details-1174 |
| product-2247 | Allsheng Emos-Gene 400 Real-Time PCR System | Emos-Gene 400 | Real-Time PCR (QPCR) System | Instrumen Analitik | Real-Time PCR | 0 | — | https://www.allsheng.com/products-detail-1289 |
| product-2248 | Allsheng Esan-Gene 496 Real-Time PCR System | Esan-Gene 496 | Real-Time PCR (QPCR) System | Instrumen Analitik | Real-Time PCR | 1 | ya | https://www.allsheng.com/products-detail-1291 |
| product-2249 | Allsheng Esan-Gene 496A Real-Time PCR System | Esan-Gene 496A | Real-Time PCR (QPCR) System | Instrumen Analitik | Real-Time PCR | 1 | — | https://www.allsheng.com/products-detail-1166 |
| product-2250 | Allsheng Esan-Gene 696 Real-Time PCR System | Esan-Gene 696 | Real-Time PCR (QPCR) System | Instrumen Analitik | Real-Time PCR | 1 | — | https://www.allsheng.com/products-detail-1292 |
| product-2251 | Allsheng Esan-Gene 696A Real-Time PCR System | Esan-Gene 696A | Real-Time PCR (QPCR) System | Instrumen Analitik | Real-Time PCR | 1 | — | https://www.allsheng.com/products-detail-1167 |
| product-2252 | Allsheng Esan-Gene 162 Real-Time PCR System | Esan-Gene 162 | Real-Time PCR (QPCR) System | Instrumen Analitik | Real-Time PCR | 1 | ya | https://www.allsheng.com/products-detail-1168 |
| product-2253 | Allsheng Esan-Gene 164 Real-Time PCR System | Esan-Gene 164 | Real-Time PCR (QPCR) System | Instrumen Analitik | Real-Time PCR | 1 | — | https://www.allsheng.com/products-detail-1169 |
| product-2254 | Allsheng Gene-8C Isothermal Fluorescence PCR | Gene-8C | Real-Time PCR (QPCR) System | Instrumen Analitik | Isothermal Fluorescence PCR | 1 | ya | https://www.allsheng.com/products-detail-1276 |
| product-2255 | Allsheng Gene-8C2 Isothermal Fluorescence PCR | Gene-8C2 | Real-Time PCR (QPCR) System | Instrumen Analitik | Isothermal Fluorescence PCR | 1 | — | https://www.allsheng.com/products-detail-1170 |
| product-2256 | Allsheng Fluo-200 Fluorometer | Fluo-200 | Fluorometer & Hybridization System | Spektroskopi | Fluorometer | 1 | ya | https://www.allsheng.com/products-detail-1204 |
| product-2257 | Allsheng Fluo-800 Fluorometer | Fluo-800 | Fluorometer & Hybridization System | Spektroskopi | Fluorometer | 1 | ya | https://www.allsheng.com/products-detail-1203 |
| product-2258 | Allsheng Fluo-200 Mini Fluorometer | Fluo-200 Mini | Fluorometer & Hybridization System | Spektroskopi | Fluorometer | 2 | — | https://www.allsheng.com/products-detail-1179 |
| product-2259 | Allsheng Fluo-800 Mini Fluorometer | Fluo-800 Mini | Fluorometer & Hybridization System | Spektroskopi | Fluorometer | 2 | — | https://www.allsheng.com/products-detail-1180 |
| product-2260 | Allsheng TDH-500 Hybridization System | TDH-500 | Fluorometer & Hybridization System | Instrumen Analitik | Hybridization System | 1 | ya | https://www.allsheng.com/products-detail-1181 |
| product-2261 | Allsheng Cyteprep 4 Automated Tissue Dissociation | Cyteprep 4 | Automated Tissue Dissociation | Persiapan Sampel | Automated Tissue Dissociator | 7 | — | https://www.allsheng.com/products-details-1322 |
| product-2262 | Allsheng Cyteprep 8 Automated Tissue Dissociation | Cyteprep 8 | Automated Tissue Dissociation | Persiapan Sampel | Automated Tissue Dissociator | 7 | — | https://www.allsheng.com/products-details-1323 |
| product-2263 | Allsheng Leap-Count 100 Automated Cell Counter | Leap-Count 100 | Cell Counter | Instrumen Analitik | Cell Counter | 5 | — | https://www.allsheng.com/products-detail-1195 |
| product-2264 | Allsheng Leap-Count 100A Automated Cell Counter | Leap-Count 100A | Cell Counter | Instrumen Analitik | Cell Counter | 5 | — | https://www.allsheng.com/products-detail-1182 |
| product-2265 | Allsheng Leap-Count 300 Automated Cell Counter | Leap-Count 300 | Cell Counter | Instrumen Analitik | Cell Counter | 1 | — | https://www.allsheng.com/products-detail-1324 |
| product-2266 | Allsheng Leap-Count 300A Automated Cell Counter | Leap-Count 300A | Cell Counter | Instrumen Analitik | Cell Counter | 1 | — | https://www.allsheng.com/products-detail-1325 |
| product-2267 | Allsheng Bioprep-6 Homogenizer | Bioprep-6 | Homogenizer | Persiapan Sampel | Bead Homogenizer | 5 | ya | https://www.allsheng.com/products-detail-1076 |
| product-2268 | Allsheng Bioprep-24 Homogenizer | Bioprep-24 | Homogenizer | Persiapan Sampel | Bead Homogenizer | 14 | ya | https://www.allsheng.com/products-detail-1077 |
| product-2269 | Allsheng Bioprep-24R Homogenizer | Bioprep-24R | Homogenizer | Persiapan Sampel | Bead Homogenizer | 14 | ya | https://www.allsheng.com/products-detail-1078 |
| product-2270 | Allsheng iCen-24 High Speed Centrifuge | iCen-24 | Centrifuge | Sentrifugasi | High Speed Centrifuge | 6 | ya | https://www.allsheng.com/products-detail-1079 |
| product-2271 | Allsheng iCen-24R High Speed Centrifuge | iCen-24R | Centrifuge | Sentrifugasi | Refrigerated Microcentrifuge | 6 | ya | https://www.allsheng.com/products-detail-1080 |
| product-2272 | Allsheng Mini-15K High Speed Centrifuge | Mini-15K | Centrifuge | Sentrifugasi | High Speed Centrifuge | 3 | ya | https://www.allsheng.com/products-detail-1033 |
| product-2273 | Allsheng Mini-6KC Mini Centrifuge | Mini-6KC | Centrifuge | Sentrifugasi | Mini Centrifuge | 5 | ya | https://www.allsheng.com/products-detail-1082 |
| product-2274 | Allsheng Mini-6KS Mini Centrifuge | Mini-6KS | Centrifuge | Sentrifugasi | Mini Centrifuge | 2 | ya | https://www.allsheng.com/products-detail-1083 |
| product-2275 | Allsheng Mini-6K Mini Centrifuge | Mini-6K | Centrifuge | Sentrifugasi | Mini Centrifuge | 6 | ya | https://www.allsheng.com/products-detail-1278 |
| product-2276 | Allsheng Mini-7K Mini Centrifuge | Mini-7K | Centrifuge | Sentrifugasi | Mini Centrifuge | 6 | ya | https://www.allsheng.com/products-detail-1277 |
| product-2277 | Allsheng Mini-10K Mini Centrifuge | Mini-10K | Centrifuge | Sentrifugasi | Mini Centrifuge | 7 | ya | https://www.allsheng.com/products-detail-1084 |
| product-2278 | Allsheng MPC-P25 Microplate Centrifuge | MPC-P25 | Centrifuge | Sentrifugasi | Microplate Centrifuge | 3 | ya | https://www.allsheng.com/products-detail-1035 |
| product-2279 | Allsheng Mini-P25 Microplate Centrifuge | Mini-P25 | Centrifuge | Sentrifugasi | Microplate Centrifuge | 1 | ya | https://www.allsheng.com/products-detail-1086 |
| product-2280 | Allsheng MSC-3000 Thermo Shaker Incubator | MSC-3000 | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1087 |
| product-2281 | Allsheng MS-3000 Thermo Shaker Incubator | MS-3000 | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1088 |
| product-2282 | Allsheng MSC-100 Thermo Shaker Incubator | MSC-100 | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1089 |
| product-2283 | Allsheng MS-100 Thermo Shaker Incubator | MS-100 | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1090 |
| product-2284 | Allsheng TMS-200 Thermo Shaker Incubator | TMS-200 | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1091 |
| product-2285 | Allsheng TMS-300 Thermo Shaker Incubator | TMS-300 | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1092 |
| product-2286 | Allsheng MB100-2A Thermo Shaker | MB100-2A | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1093 |
| product-2287 | Allsheng MB100-4A Microplate Thermo Shaker | MB100-4A | Thermo Shaker and Incubator | Alat Pencampur | Thermo Shaker | 1 | ya | https://www.allsheng.com/products-detail-1094 |
| product-2288 | Allsheng MK100-2A Microplate Incubator | MK100-2A | Thermo Shaker and Incubator | Inkubator | Microplate Incubator | 1 | ya | https://www.allsheng.com/products-detail-1095 |
| product-2289 | Allsheng MK100-4A Microplate Incubator | MK100-4A | Thermo Shaker and Incubator | Inkubator | Microplate Incubator | 1 | ya | https://www.allsheng.com/products-detail-1096 |
| product-2290 | Allsheng MX100-4A Microplate Shaker | MX100-4A | Thermo Shaker and Incubator | Alat Pencampur | Microplate Shaker | 3 | ya | https://www.allsheng.com/products-detail-1097 |
| product-2291 | Allsheng MTV-100 Multi-Tube Vortexer | MTV-100 | Thermo Shaker and Incubator | Alat Pencampur | Multi-Tube Vortex Mixer | 8 | ya | https://www.allsheng.com/products-detail-1098 |
| product-2292 | Allsheng MTV-1 Mini Vortex | MTV-1 | Thermo Shaker and Incubator | Alat Pencampur | Vortex Mixer | 1 | ya | https://www.allsheng.com/products-detail-1099 |
| product-2293 | Allsheng MK-3000 Dry Bath Incubator | MK-3000 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1100 |
| product-2294 | Allsheng MK2000-1 Dry Bath Incubator | MK2000-1 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1101 |
| product-2295 | Allsheng MK2000-2 Dry Bath Incubator | MK2000-2 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1104 |
| product-2296 | Allsheng MK2000-2E Dry Bath Incubator | MK2000-2E | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1102 |
| product-2297 | Allsheng MK2000-2HL Dry Bath Incubator | MK2000-2HL | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1051 |
| product-2298 | Allsheng MK200-1 Dry Bath Incubator | MK200-1 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1105 |
| product-2299 | Allsheng MK200-1A Dry Bath Incubator | MK200-1A | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1106 |
| product-2300 | Allsheng MK200-2 Dry Bath Incubator | MK200-2 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1107 |
| product-2301 | Allsheng MK200-4 Dry Bath Incubator | MK200-4 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1108 |
| product-2302 | Allsheng MK-20 Dry Bath Incubator | MK-20 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1109 |
| product-2303 | Allsheng MK-10 Dry Bath Incubator | MK-10 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1060 |
| product-2304 | Allsheng K30 Dry Bath Incubator | K30 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1110 |
| product-2305 | Allsheng MiniT Mini-Dry Bath Incubator | MiniT | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1111 |
| product-2306 | Allsheng MiniT-C Mini-Dry Bath Incubator | MiniT-C | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1113 |
| product-2307 | Allsheng MiniT-100 Mini-Dry Bath Incubator | MiniT-100 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1114 |
| product-2308 | Allsheng MiniT-100H Mini-Dry Bath Incubator | MiniT-100H | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 2 | ya | https://www.allsheng.com/products-detail-1063 |
| product-2309 | Allsheng MiniT-H2C Mini-Dry Bath Incubator | MiniT-H2C | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1115 |
| product-2310 | Allsheng MiniT-H3 Mini-Dry Bath Incubator | MiniT-H3 | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1116 |
| product-2311 | Allsheng IB-10HL Dry Bath Incubator | IB-10HL | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1117 |
| product-2312 | Allsheng IB-20HL Dry Bath Incubator | IB-20HL | Dry Bath Incubator | Alat Pemanas | Dry Bath Incubator | 1 | ya | https://www.allsheng.com/products-detail-1118 |
| product-2313 | Allsheng SealBio-1 Automated Sealer | SealBio-1 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Microplate Sealer | 1 | ya | https://www.allsheng.com/products-detail-1279 |
| product-2314 | Allsheng SealBio-2 Semi Automated Plate Sealer | SealBio-2 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Microplate Sealer | 7 | ya | https://www.allsheng.com/products-detail-1074 |
| product-2315 | Allsheng SealBio-3 Automated Sealer | SealBio-3 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Microplate Sealer | 1 | — | https://www.allsheng.com/products-detail-1075 |
| product-2316 | Allsheng SealBio-10 Automated Sealer | SealBio-10 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Microplate Sealer | 1 | — | https://www.allsheng.com/products-detail-1358 |
| product-2317 | Allsheng SealBio-20 Automated Sealer | SealBio-20 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Microplate Sealer | 1 | — | https://www.allsheng.com/products-detail-1359 |
| product-2318 | Allsheng SealBio-2000 Automated Plate Seal Remover | SealBio-2000 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Microplate Seal Remover | 1 | — | https://www.allsheng.com/products-detail-1360 |
| product-2319 | Allsheng SealBio-1000 Automated Plate Seal Remover | SealBio-1000 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Microplate Seal Remover | 1 | — | https://www.allsheng.com/products-detail-1361 |
| product-2320 | Allsheng FCM-2 Film Cutting Machine | FCM-2 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Film Cutting Machine | 0 | ya | https://www.allsheng.com/products-detail-1216 |
| product-2321 | Allsheng FCM-3 Film Cutting Machine | FCM-3 | Microplate Sealer/Remover & Consumables | Persiapan Sampel | Film Cutting Machine | 2 | — | https://www.allsheng.com/products-detail-1200 |
| product-2322 | Allsheng Foil Heat Seal | Heat Seal | Microplate Sealer/Remover & Consumables | Alat Laboratorium Umum | Plate Sealing | 0 | — | https://www.allsheng.com/products-detail-1232 |
| product-2323 | Allsheng Pierce Foil Heat Seal | Pierce Seal | Microplate Sealer/Remover & Consumables | Alat Laboratorium Umum | Plate Sealing | 0 | — | https://www.allsheng.com/products-detail-1268 |
| product-2324 | Allsheng High Transmittance Pressure Sensitive Seal | Pressure Sensitive Seal | Microplate Sealer/Remover & Consumables | Alat Laboratorium Umum | Plate Sealing | 0 | — | https://www.allsheng.com/products-detail-1234 |
| product-2325 | Allsheng High Transmittance Adhesive Seal | Adhesive Seal | Microplate Sealer/Remover & Consumables | Alat Laboratorium Umum | Plate Sealing | 0 | — | https://www.allsheng.com/products-detail-1235 |
| product-2326 | Allsheng HM-3000A Bacti-Cinerator Sterilizer | HM-3000A | Sterilizer | Sterilisasi | Bacti-Cinerator Sterilizer | 3 | — | https://www.allsheng.com/products-detail-1125 |
| product-2327 | Allsheng HM-3000C Bacti-Cinerator Sterilizer | HM-3000C | Sterilizer | Sterilisasi | Bacti-Cinerator Sterilizer | 3 | — | https://www.allsheng.com/products-detail-1126 |
| product-2328 | Allsheng HM-3000D Bacti-Cinerator Sterilizer | HM-3000D | Sterilizer | Sterilisasi | Bacti-Cinerator Sterilizer | 1 | — | https://www.allsheng.com/products-detail-1127 |
| product-2329 | Allsheng HM-3000E Bacti-Cinerator Sterilizer | HM-3000E | Sterilizer | Sterilisasi | Bacti-Cinerator Sterilizer | 1 | — | https://www.allsheng.com/products-detail-1128 |
| product-2330 | Allsheng GBS-5000A Glass Bead Sterilizer | GBS-5000A | Sterilizer | Sterilisasi | Glass Bead Sterilizer | 3 | — | https://www.allsheng.com/products-detail-1129 |
| product-2331 | Allsheng GBS-5000B Glass Bead Sterilizer | GBS-5000B | Sterilizer | Sterilisasi | Glass Bead Sterilizer | 3 | — | https://www.allsheng.com/products-detail-1130 |
| product-2332 | Allsheng OS-100 Orbital Shaker | OS-100 | Orbital Shaker | Alat Pencampur | Orbital Shaker | 6 | ya | https://www.allsheng.com/products-detail-1119 |
| product-2333 | Allsheng OS-200 Orbital Shaker | OS-200 | Orbital Shaker | Alat Pencampur | Orbital Shaker | 6 | ya | https://www.allsheng.com/products-detail-1120 |
| product-2334 | Allsheng Mini-ES2 Mini-Electrophoresis System | Mini-ES2 | Mini Electrophoresis System | Instrumen Analitik | Mini Electrophoresis System | 1 | ya | https://www.allsheng.com/products-detail-1196 |
| product-2335 | Allsheng TD2-12 Gel Card Centrifuge | TD2-12 | Others | Sentrifugasi | Gel Card Centrifuge | 1 | ya | https://www.allsheng.com/products-detail-1131 |
| product-2336 | Allsheng TD2-24 Gel Card Centrifuge | TD2-24 | Others | Sentrifugasi | Gel Card Centrifuge | 1 | ya | https://www.allsheng.com/products-detail-1132 |
| product-2337 | Allsheng K37-24 Gel Card Incubator | K37-24 | Others | Inkubator | Gel Card Incubator | 1 | ya | https://www.allsheng.com/products-detail-1286 |
| product-2338 | Allsheng MiniT-1 Biological Indicator Incubator | MiniT-1 | Others | Inkubator | Biological Indicator Incubator | 1 | ya | https://www.allsheng.com/products-detail-1287 |
| product-2339 | Allsheng MiniT-3 Biological Indicator Incubator | MiniT-3 | Others | Inkubator | Biological Indicator Incubator | 1 | ya | https://www.allsheng.com/products-detail-1288 |

Data lengkap: `scripts/data/allsheng-assets.json`.
