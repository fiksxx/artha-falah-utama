# Audit Scraping Metash Instruments (metashcorp.com) — November 2026

Sumber: https://www.metashcorp.com · dirayapi 2026-11-28 · brandId `brand-17` (Metash, sudah ada, sebelumnya 0 produk) · produk `product-2340` s.d. `product-2393`.

## Ringkasan

| Ukuran | Jumlah |
|---|---|
| Kategori utama | 5 |
| URL kategori/subkategori diperiksa | 22 (tanpa pagination) |
| Halaman produk unik | 35 (termasuk 2 halaman rotor yang hanya ada di sitemap) |
| Entri katalog (1 per model) | 54 |
| – instrumen | 38 |
| – aksesori (holder/kuvet/integrating sphere, autosampler, rotor) | 16 |
| Produk lama diubah / duplikat / gagal | 0 / 0 / 0 |
| Brosur/datasheet | 0 — tidak tersedia publik |
| Gambar | 54 entri dari 35 gambar sumber (600–2574 px), dinormalisasi 1000×1000 JPG |

## Per kategori

| Kategori | Halaman produk | Entri | Instrumen | Aksesori |
|---|---|---|---|---|
| UV/Visible Spectrophotometer | 14 | 23 | 17 | 6 |
| Total Organic Carbon Analyzer | 5 | 7 | 5 | 2 |
| Microwave Digestion System | 4 | 10 | 10 | 0 |
| Biophotometer | 2 | 2 | 2 | 0 |
| Centrifuge | 10 | 12 | 4 | 8 |

## Keputusan

- Halaman multi-model dipecah per kolom tabel spesifikasi resmi (mis. X6/X8/X8A/X8S, UV-9000/A/S, TOC-5000 RN/RD, MWD-610-T6…T12, MWD-650/700, SPH-1/2/3, C5050/C5050R, C5080/C5080R). Nilai yang digabung (colspan) diterapkan ke semua model di kolom tersebut.
- URL "microwave-digestion-vessels" ternyata menampilkan instrumen MWD-650/MWD-700 (bukan vessel) → dicatat sebagai instrumen.
- SPH series = heating block (pra-pemanasan & penghilangan asam) → Alat Pemanas › Digestion Heating Block (instrumen).
- C5050/C5080 (tanpa R) dicatat tanpa pendingin; baris kompresor yang tergabung di tabel sumber tidak diterapkan ke model non-R. Pendinginan hanya untuk C5050R/C5080R (sesuai baris "Refrigerated Mode").
- Rotor: hanya C5050RA2P24 yang menyebut kompatibilitas (C5050/C5050R). Rotor lain dicatat "kompatibilitas tidak dinyatakan" dan perlu konfirmasi.
- Autosampler AS-W20 (semua TOC Metash) dan AS-S200 (TOC-5000 RN/RD) = aksesori, bukan paket standar.
- Tipe optik UV-5800/V-5800/UV-6000/UV-6100 tidak dinyatakan di sumber → productType umum (UV-Vis/Visible Spectrophotometer).
- Garansi instrumen hanya untuk instrumen; availability "Indent"; harga DEFAULT_PRICE.

## Pengujian

- `tsc --noEmit`: lulus.
- Uji katalog: ALL CHECKS PASSED — 2376 produk, 54 baru; ID/slug/model unik; filter brand Metash 54; pencarian nama & keyword; filter subkategori/jenis; gambar valid; garansi sesuai; 2322 produk lama identik.

## Daftar produk

| ID | Nama | Model | Kategori sumber | Subkategori web | Jenis | Aksesori | Sumber |
|---|---|---|---|---|---|---|---|
| product-2340 | Metash V-5000 Visible Spectrophotometer | V-5000 | UV/Visible Spectrophotometer | Spektroskopi | Visible Spectrophotometer | — | https://www.metashcorp.com/V-5000-Visible-Spectrophotometer.html |
| product-2341 | Metash V-5100 Visible Spectrophotometer | V-5100 | UV/Visible Spectrophotometer | Spektroskopi | Visible Spectrophotometer | — | https://www.metashcorp.com/V-5100-UV-5100-Visible-Spectrophotometer.html |
| product-2342 | Metash UV-5100 UV-Vis Spectrophotometer | UV-5100 | UV/Visible Spectrophotometer | Spektroskopi | Single Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/V-5100-UV-5100-Visible-Spectrophotometer.html |
| product-2343 | Metash V-5800 Visible Spectrophotometer | V-5800 | UV/Visible Spectrophotometer | Spektroskopi | Visible Spectrophotometer | — | https://www.metashcorp.com/V-5800-UV-5800-Visible-Spectrophotometer.html |
| product-2344 | Metash UV-5800 UV-Vis Spectrophotometer | UV-5800 | UV/Visible Spectrophotometer | Spektroskopi | UV-Vis Spectrophotometer | — | https://www.metashcorp.com/V-5800-UV-5800-Visible-Spectrophotometer.html |
| product-2345 | Metash UV-6000 UV-Vis Spectrophotometer | UV-6000 | UV/Visible Spectrophotometer | Spektroskopi | UV-Vis Spectrophotometer | — | https://www.metashcorp.com/UV-6000-UV-Visible-Spectrophotometer.html |
| product-2346 | Metash UV-6100 UV-Vis Spectrophotometer | UV-6100 | UV/Visible Spectrophotometer | Spektroskopi | UV-Vis Spectrophotometer | — | https://www.metashcorp.com/UV-6100-series-UV-Visible-Spectrophotometer.html |
| product-2347 | Metash UV-6100A UV-Vis Spectrophotometer | UV-6100A | UV/Visible Spectrophotometer | Spektroskopi | UV-Vis Spectrophotometer | — | https://www.metashcorp.com/UV-6100-series-UV-Visible-Spectrophotometer.html |
| product-2348 | Metash UV-6100S UV-Vis Spectrophotometer | UV-6100S | UV/Visible Spectrophotometer | Spektroskopi | UV-Vis Spectrophotometer | — | https://www.metashcorp.com/UV-6100-series-UV-Visible-Spectrophotometer.html |
| product-2349 | Metash UV-9000 Double Beam UV-Vis Spectrophotometer | UV-9000 | UV/Visible Spectrophotometer | Spektroskopi | Double Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/UV-9000-series-Double-Beam-UV-Visible-Spectrophotometer.html |
| product-2350 | Metash UV-9000A Double Beam UV-Vis Spectrophotometer | UV-9000A | UV/Visible Spectrophotometer | Spektroskopi | Double Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/UV-9000-series-Double-Beam-UV-Visible-Spectrophotometer.html |
| product-2351 | Metash UV-9000S Double Beam UV-Vis Spectrophotometer | UV-9000S | UV/Visible Spectrophotometer | Spektroskopi | Double Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/UV-9000-series-Double-Beam-UV-Visible-Spectrophotometer.html |
| product-2352 | Metash X6 Single Beam UV-Vis Spectrophotometer | X6 | UV/Visible Spectrophotometer | Spektroskopi | Single Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/X6-X8-single-beam-uv-visible-spectrophotometer.html |
| product-2353 | Metash X8 Double Beam UV-Vis Spectrophotometer | X8 | UV/Visible Spectrophotometer | Spektroskopi | Double Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/X6-X8-single-beam-uv-visible-spectrophotometer.html |
| product-2354 | Metash X8A Double Beam UV-Vis Spectrophotometer | X8A | UV/Visible Spectrophotometer | Spektroskopi | Double Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/X6-X8-single-beam-uv-visible-spectrophotometer.html |
| product-2355 | Metash X8S Double Beam UV-Vis Spectrophotometer | X8S | UV/Visible Spectrophotometer | Spektroskopi | Double Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/X6-X8-single-beam-uv-visible-spectrophotometer.html |
| product-2356 | Metash Q6 Double Beam UV-Vis Spectrophotometer (PMT) | Q6 | UV/Visible Spectrophotometer | Spektroskopi | Double Beam UV-Vis Spectrophotometer | — | https://www.metashcorp.com/Q6-double-beam-uv-spectrometer.html |
| product-2357 | Metash 50 mm Quartz Cuvette (5 cm) | 50 mm Quartz Cuvette (5 cm) | UV/Visible Spectrophotometer | Spektroskopi | Cuvette | ya | https://www.metashcorp.com/5cm-spectrometer-cuvette.html |
| product-2358 | Metash Micro Cuvette Holder | Micro Cuvette Holder | UV/Visible Spectrophotometer | Spektroskopi | Spectrophotometer Accessories | ya | https://www.metashcorp.com/micro-cuvette-holder.html |
| product-2359 | Metash Test Tube Holder for Spectrophotometer | Test Tube Holder for Spectrophotometer | UV/Visible Spectrophotometer | Spektroskopi | Spectrophotometer Accessories | ya | https://www.metashcorp.com/lab-test-tube-holder.html |
| product-2360 | Metash Glass/Film Holder (Fixed Angle) | Glass/Film Holder (Fixed Angle) | UV/Visible Spectrophotometer | Spektroskopi | Spectrophotometer Accessories | ya | https://www.metashcorp.com/spectrophotometer-glass-holder.html |
| product-2361 | Metash Rotating Film Holder (Adjustable Angle) | Rotating Film Holder (Adjustable Angle) | UV/Visible Spectrophotometer | Spektroskopi | Spectrophotometer Accessories | ya | https://www.metashcorp.com/spectrophotometer-film-holder.html |
| product-2362 | Metash Integrating Sphere Reflection Accessory | Integrating Sphere Reflection Accessory | UV/Visible Spectrophotometer | Spektroskopi | Spectrophotometer Accessories | ya | https://www.metashcorp.com/spectrophotometer-reflection-accessory.html |
| product-2363 | Metash TOC-1500 Total Organic Carbon Analyzer | TOC-1500 | Total Organic Carbon Analyzer | Instrumen Analitik | TOC Analyzer | — | https://www.metashcorp.com/TOC-1700-toc-total-organic-carbon-analyzer.html |
| product-2364 | Metash TOC-1700 Online Total Organic Carbon Analyzer | TOC-1700 | Total Organic Carbon Analyzer | Instrumen Analitik | Online TOC Analyzer | — | https://www.metashcorp.com/TOC-1700-toc-total-organic-carbon-analyzer.html |
| product-2365 | Metash TOC-3000 Total Organic Carbon Analyzer | TOC-3000 | Total Organic Carbon Analyzer | Instrumen Analitik | TOC Analyzer | — | https://www.metashcorp.com/TOC-3000-total-organic-carbon-analyzer.html |
| product-2366 | Metash TOC-5000 RN Total Organic Carbon Analyzer | TOC-5000 RN | Total Organic Carbon Analyzer | Instrumen Analitik | TOC Analyzer | — | https://www.metashcorp.com/TOC-5000-total-organic-carbon-analyzer.html |
| product-2367 | Metash TOC-5000 RD Total Organic Carbon Analyzer | TOC-5000 RD | Total Organic Carbon Analyzer | Instrumen Analitik | TOC Analyzer | — | https://www.metashcorp.com/TOC-5000-total-organic-carbon-analyzer.html |
| product-2368 | Metash AS-W20 Liquid Autosampler for TOC Analyzer | AS-W20 | Total Organic Carbon Analyzer | Instrumen Analitik | TOC Analyzer Autosampler | ya | https://www.metashcorp.com/AS-W20-autosampler.html |
| product-2369 | Metash AS-S200 Solid Sample Module for TOC-5000 | AS-S200 | Total Organic Carbon Analyzer | Instrumen Analitik | TOC Analyzer Autosampler | ya | https://www.metashcorp.com/AS-S200-autosampler.html |
| product-2370 | Metash MWD-610-T6 Microwave Digestion System (6 Vessel) | MWD-610-T6 | Microwave Digestion System | Alat Pemanas | Microwave Digestion System | — | https://www.metashcorp.com/MWD-610-microwave-digestion-system.html |
| product-2371 | Metash MWD-610-T8 Microwave Digestion System (8 Vessel) | MWD-610-T8 | Microwave Digestion System | Alat Pemanas | Microwave Digestion System | — | https://www.metashcorp.com/MWD-610-microwave-digestion-system.html |
| product-2372 | Metash MWD-610-T10 Microwave Digestion System (10 Vessel) | MWD-610-T10 | Microwave Digestion System | Alat Pemanas | Microwave Digestion System | — | https://www.metashcorp.com/MWD-610-microwave-digestion-system.html |
| product-2373 | Metash MWD-610-T12 Microwave Digestion System (12 Vessel) | MWD-610-T12 | Microwave Digestion System | Alat Pemanas | Microwave Digestion System | — | https://www.metashcorp.com/MWD-610-microwave-digestion-system.html |
| product-2374 | Metash MWD-650 Microwave Digestion System (12 Vessel) | MWD-650 | Microwave Digestion System | Alat Pemanas | Microwave Digestion System | — | https://www.metashcorp.com/MWD-650-MWD-700-microwave-digestion-system.html |
| product-2375 | Metash MWD-700 Microwave Digestion System (18 Vessel) | MWD-700 | Microwave Digestion System | Alat Pemanas | Microwave Digestion System | — | https://www.metashcorp.com/MWD-650-MWD-700-microwave-digestion-system.html |
| product-2376 | Metash MWD-800 Microwave Digestion System (40 Vessel) | MWD-800 | Microwave Digestion System | Alat Pemanas | Microwave Digestion System | — | https://www.metashcorp.com/MWD-800-microwave-digestion-system.html |
| product-2377 | Metash SPH-1 Digestion Heating Block (12 Positions) | SPH-1 | Microwave Digestion System | Alat Pemanas | Digestion Heating Block | — | https://www.metashcorp.com/SPH-series-heating-block.html |
| product-2378 | Metash SPH-2 Digestion Heating Block (20 Positions) | SPH-2 | Microwave Digestion System | Alat Pemanas | Digestion Heating Block | — | https://www.metashcorp.com/SPH-series-heating-block.html |
| product-2379 | Metash SPH-3 Digestion Heating Block (42 Positions) | SPH-3 | Microwave Digestion System | Alat Pemanas | Digestion Heating Block | — | https://www.metashcorp.com/SPH-series-heating-block.html |
| product-2380 | Metash B-560 Biophotometer (Nano UV-Vis Spectrophotometer) | B-560 | Biophotometer | Spektroskopi | Microvolume Spectrophotometer | — | https://www.metashcorp.com/b-560-biophotometer.html |
| product-2381 | Metash B-600 Biophotometer (Nano & Cuvette UV-Vis Spectrophotometer) | B-600 | Biophotometer | Spektroskopi | Microvolume & Cuvette Spectrophotometer | — | https://www.metashcorp.com/B-600-biological-photometer.html |
| product-2382 | Metash C5050 Benchtop High Speed Centrifuge | C5050 | Centrifuge | Sentrifugasi | High Speed Centrifuge | — | https://www.metashcorp.com/C5050-C5050R-benchtop-high-speed-centrifuge.html |
| product-2383 | Metash C5050R Benchtop Refrigerated Centrifuge | C5050R | Centrifuge | Sentrifugasi | Refrigerated Centrifuge | — | https://www.metashcorp.com/C5050-C5050R-benchtop-high-speed-centrifuge.html |
| product-2384 | Metash C5080 Benchtop High Speed Centrifuge | C5080 | Centrifuge | Sentrifugasi | High Speed Centrifuge | — | https://www.metashcorp.com/C5080-C5080R-benchtop-refrigerated-centrifuge.html |
| product-2385 | Metash C5080R Benchtop Refrigerated Centrifuge | C5080R | Centrifuge | Sentrifugasi | Refrigerated Centrifuge | — | https://www.metashcorp.com/C5080-C5080R-benchtop-refrigerated-centrifuge.html |
| product-2386 | Metash C5050RA2P24 Centrifuge Rotor (24 × 2/1,5 mL) | C5050RA2P24 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/C5050RA2P24-benchtop-centrifuge-accessories.html |
| product-2387 | Metash C5050RA5/5TP8/8 Centrifuge Rotor (16 × 5 mL) | C5050RA5/5TP8/8 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/C5050RA5-5TP8-general-centrifuge-accessories.html |
| product-2388 | Metash C5050RA0.2TP32 Centrifuge Rotor (32 × 0,2 mL) | C5050RA0.2TP32 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/C5050RA0-2TP32-refrigerated-centrifuge-accessories.html |
| product-2389 | Metash C5050RA0.5T/2P24/24 Centrifuge Rotor (24 × 2 mL dan 24 × 0,5 mL) | C5050RA0.5T/2P24/24 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/accessories-of-centrifuge.html |
| product-2390 | Metash C5050RA5P18 Centrifuge Rotor (18 × 5 mL) | C5050RA5P18 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/accessories-for-centrifuge.html |
| product-2391 | Metash C5080RAP24 Centrifuge Rotor (24 × 2/1,5 mL) | C5080RAP24 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/high-speed-centrifuge-accessories.html |
| product-2392 | Metash C5080RA50TP6 Centrifuge Rotor (6 × 50 mL) | C5080RA50TP6 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/benchtop-high-speed-centrifuge-accessories.html |
| product-2393 | Metash C5080RA2P48 Centrifuge Rotor (48 × 2 mL) | C5080RA2P48 | Centrifuge | Sentrifugasi | Centrifuge Rotor & Adapter | ya | https://www.metashcorp.com/ultraspeed-centrifuge-accessories.html |
