# Scraping BIOBASE — Optical Instruments

- **Sumber kategori:** https://www.biobase.com/product-list/optical-instruments (9 halaman daftar; pagination di situs hanya menautkan sampai halaman 7, halaman 8 – 9 tetap dapat diakses dan sudah dicakup; subkategori microscope, polarimeter, refractometer, spectrophotometer; 4 eye washer tanpa subkategori)
- **Tanggal scraping:** 11 November 2026
- **ID:** product-1427 – product-1530 (array `biobaseOpticalSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs optical` (manifest `scripts/data/biobase-optical-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk unik ditemukan | 106 |
| Halaman detail berhasil diekstraksi | 106 |
| Produk ditambahkan | 104 |
| Entri model/varian di field `model` (dalam 104 produk) | 269 |
| Duplikat dilewati | 2 |
| Gagal diproses | 0 |
| Jenis produk (productType) | 31 |

Per subkategori arthalabs: Mikroskopi 49, Spektroskopi 34, Instrumen Analitik 17, Peralatan Keselamatan Kerja 4.

Klasifikasi: mikroskop → Mikroskopi; spektrofotometer, AAS, FT-IR, NIR, fotometer nyala, dan spektrofotometer warna → Spektroskopi; polarimeter dan refraktometer → Instrumen Analitik (konsisten dengan produk sejenis yang sudah ada di katalog); eye washer → Peralatan Keselamatan Kerja. Tidak ada subkategori baru.

Kebijakan varian: satu halaman sumber menjadi satu produk. Multi-model ditulis di field `model` dengan spesifikasi per model. Untuk mikroskop, tanda √/● (standar) dan ●/○ (opsional) dari tabel sumber dipetakan per model; opsi tidak dianggap paket standar.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1427 | Digital Biological Microscope DM-125 / DM-300M | DM-125 / DM-300M | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/dm-125-dm-300m-lcd-digital-microscope-with-lcd-screen) |
| product-1428 | Fluorescence Biological Microscope XY-1 / XY-2 | XY-1 / XY-2 | Mikroskopi › Fluorescence Microscope | [sumber](https://www.biobase.com/product/biobase-xy-1-trinocular-stereo-fluorescence-microscope-manufacturers) |
| product-1429 | Polarizing Biological Microscope BMP-107B / BMP-107T | BMP-107B / BMP-107T | Mikroskopi › Polarizing Microscope | [sumber](https://www.biobase.com/product/bmp-107t-trinocular-binocular-polarizing-biological-microscope-digital) |
| product-1430 | Fluorescence Biological Microscope BFM-100 | BFM-100 | Mikroskopi › Fluorescence Microscope | [sumber](https://www.biobase.com/product/fluorescence-biological-microscope-bfm-100) |
| product-1431 | Inverted Biological Microscope BMI-202 | BMI-202 | Mikroskopi › Inverted Biological Microscope | [sumber](https://www.biobase.com/product/inverted-biological-microscope) |
| product-1432 | Multi-function Digital Biological Microscope BMM-1000 / BMM-2000 | BMM-1000 / BMM-2000 | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biobase-bmm-1000-bmm-2000-multi-function-digital-biological-microscope) |
| product-1433 | Metallurgical Microscope MM-5000 | MM-5000 | Mikroskopi › Metallurgical Microscope | [sumber](https://www.biobase.com/product/biobase-mm-5000-metallogical-microscope) |
| product-1434 | Digital Laboratory Biological Microscope XS-208 Series | XS-208A / XS-208B / XS-208C / XS-208AP / XS-208BP / XS-208AB | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biobase-xs-208-digital-laboratory-biological-microscope) |
| product-1435 | Laboratory Biological Microscope XSB Series | XSB-301P / XSB-301B / XSB-102B / XSB-301A | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/laboratory-biological-microscope-xsb-series) |
| product-1436 | Laboratory Biological Microscope BX-102B / BX-102C / BX-103C | BX-102B / BX-102C / BX-103C | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/laboratory-biological-microscope-bx-102b-bx-102c-bx-103c) |
| product-1437 | Laboratory Biological Microscope BX-101A / BX-101B / BX-102A | BX-101A / BX-101B / BX-102A | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/laboratory-biological-microscope) |
| product-1438 | Metallurgical Microscope XJD-100 / XJD-200 / XDS-1 / 4XC | XJD-100 / XJD-200 / XDS-1 / 4XC | Mikroskopi › Metallurgical Microscope | [sumber](https://www.biobase.com/product/biobase-xjd-100-xjd-200-xds-1-optical-metallurgical-microscope) |
| product-1439 | Stereo Zoom Microscope SZM-45 / SZM-45T & Stereo Microscope ST-20 / ST-40 / ST-60 | SZM-45 / SZM-45T / ST-20 / ST-40 / ST-60 | Mikroskopi › Stereoscopic Microscope | [sumber](https://www.biobase.com/product/biobase-szm-45-szm-45t-binocular-trinocular-stereo-zoom-microscope) |
| product-1440 | Stereo Zoom Microscope SZM-XTZD | SZM-XTZD | Mikroskopi › Stereoscopic Microscope | [sumber](https://www.biobase.com/product/stereo-zoom-microscope-szm-xtzd) |
| product-1441 | Stereo Zoom Microscope SZM-E Series | SZM-EB2040C / SZM-E2040C / SZM-E40X / SZM-E0745C / SZM-E0745CS / SZM-E0745CLT / SZM-E0745CLTS | Mikroskopi › Stereoscopic Microscope | [sumber](https://www.biobase.com/product/stereo-zoom-microscope) |
| product-1442 | Atomic Absorption Spectrophotometer BK-AA860B Pro | BK-AA860B Pro | Spektroskopi › Atomic Absorption Spectrophotometer | [sumber](https://www.biobase.com/product/atomic-absorption-spectrophotometer-bk-aa860b-pro) |
| product-1443 | Atomic Absorption Spectrophotometer BK-AA3618 / BK-AA3638 / BK-AA3668 | BK-AA3618 / BK-AA3638 / BK-AA3668 | Spektroskopi › Atomic Absorption Spectrophotometer | [sumber](https://www.biobase.com/product/atomic-absorption-spectrophotometer-bk-aa3618-bk-aa3638-bk-aa3668) |
| product-1444 | Atomic Absorption Spectrophotometer BK-AA220AES | BK-AA220AES | Spektroskopi › Atomic Absorption Spectrophotometer | [sumber](https://www.biobase.com/product/atomic-absorption-spectrophotometer-bk-aa220aes) |
| product-1445 | Atomic Absorption Spectrophotometer BK-AA180B | BK-AA180B | Spektroskopi › Atomic Absorption Spectrophotometer | [sumber](https://www.biobase.com/product/atomic-absorption-spectrophotometer-bk-aa180b) |
| product-1446 | Atomic Absorption Spectrophotometer BK-AA4530F | BK-AA4530F | Spektroskopi › Atomic Absorption Spectrophotometer | [sumber](https://www.biobase.com/product/bk-aa4530f-atomic-absorption-spectrophotometer) |
| product-1447 | Atomic Absorption Spectrophotometer BK-AA320N | BK-AA320N | Spektroskopi › Atomic Absorption Spectrophotometer | [sumber](https://www.biobase.com/product/biobase-bk-aa320n-atomic-absorption-spectrophotometer-aas) |
| product-1448 | Near Infrared NIR Spectrophotometer BK-S430 | BK-S430 | Spektroskopi › NIR Spectrophotometer | [sumber](https://www.biobase.com/product/biobase-bk-s430-grating-monochromator-near-infrared-nir-spectrophotometer) |
| product-1449 | Fluorescence Spectrophotometer BK-F96PRO / BK-F93 | BK-F96PRO / BK-F93 | Spektroskopi › Fluorescence Spectrophotometer | [sumber](https://www.biobase.com/product/biobase-bk-f96pro-fluorescence-spectrophotometer-for-jewelry-gems) |
| product-1450 | Biological Microscope BM-Z102 / BM-Z104 / BM-Z106 / BM-Z110 / BM-Z112 | BM-Z102 / BM-Z104 / BM-Z106 / BM-Z110 / BM-Z112 | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bm-z102-bm-f104-bm-z106-bm-z110-bm-z112) |
| product-1451 | FT-IR Spectrometer BKFT-530A / BKFT-530APro | BKFT-530A / BKFT-530APro | Spektroskopi › FT-IR Spectrometer | [sumber](https://www.biobase.com/product/ft-ir-spectrometer) |
| product-1452 | Flame Spectrophotometer BK-FP Series | BK-FP6450 / BK-FP6440 / BK-FP6431 / BK-FP6430 / BK-FP6410 / BK-FP640 | Spektroskopi › Flame Photometer | [sumber](https://www.biobase.com/product/biobase-bk-fp-series-lab-flame-spectrophotometer) |
| product-1453 | Flame Photometer BK-FP B Series | BK-FP6410B / BK-FP6430B / BK-FP6431B / BK-FP6432B / BK-FP6440B / BK-FP6450B | Spektroskopi › Flame Photometer | [sumber](https://www.biobase.com/product/flame-photometer) |
| product-1454 | Biological Microscope BM-F Series | BM-F101 / BM-F102 / BM-F103 / BM-F104 / BM-F105 / BM-F106 / BM-F108 | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscopebm-f101-bm-f102-bm-f103-bm-f104-bm-f105-bm-f106-bm-f108) |
| product-1455 | Biological Microscope BM-B Series | BM-B100 / BM-B101 / BM-B102 / BM-B103 / BM-B104 / BM-B105 / BM-B106 / BM-B108 | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscopebm-bm-b100-bm-b101-bm-b102-bm-b103-bm-b104-bm-b105-bm-b106-bm-b108) |
| product-1456 | Biological Microscope BM-A106 / BM-A118 / BM-A206 / BM-T300 / BM-T310 | BM-A106 / BM-A118 / BM-A206 / BM-T300 / BM-T310 | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bm-a106-bm-a118-bm-a206) |
| product-1457 | Micro-Volume UV/VIS Spectrophotometer BK-CW1000 / BK-CW2000 | BK-CW1000 / BK-CW2000 | Spektroskopi › Microvolume Spectrophotometer | [sumber](https://www.biobase.com/product/micro-volume-uvvis-spectrophotometer) |
| product-1458 | Micro-Volume UV/VIS Spectrophotometer BK-CW2000B | BK-CW2000B | Spektroskopi › Microvolume Spectrophotometer | [sumber](https://www.biobase.com/product/micro-volume-uvvis-spectrophotometer-bk-cw2000b) |
| product-1459 | Biological Microscope BBM-17 / BBM-17A / BBM-17AP / BBM-17AD | BBM-17 / BBM-17A / BBM-17AP / BBM-17AD | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bbm-17-bbm-17a) |
| product-1460 | Micro-Volume UV/VIS Spectrophotometer BK-CW1000B | BK-CW1000B | Spektroskopi › Microvolume Spectrophotometer | [sumber](https://www.biobase.com/product/micro-volume-uvvis-spectrophotometer-bk-cw1000b) |
| product-1461 | Combination Emergency Shower Eye Washer SEW-C1 / SEW-C2 | SEW-C1 / SEW-C2 | Peralatan Keselamatan Kerja › Emergency Eye Wash & Shower | [sumber](https://www.biobase.com/product/combination-emergency-shower-eye-washer) |
| product-1462 | Deck Mounted Eye Washer EW-DM1 / EW-DM2 | EW-DM1 / EW-DM2 | Peralatan Keselamatan Kerja › Emergency Eye Wash & Shower | [sumber](https://www.biobase.com/product/deck-mounted-eye-washer) |
| product-1463 | Wall Mounted Eye Washer & Shower Eye Washer S-WM2 / S-CM3 / SEW-WM1 | S-WM2 / S-CM3 / SEW-WM1 | Peralatan Keselamatan Kerja › Emergency Eye Wash & Shower | [sumber](https://www.biobase.com/product/wall-mounted-shower-eye-washe-s-wm2-s-cm3-sew-wm1) |
| product-1464 | Digital Microscope BXTV Series / BXM-1B | BXTV-1 / BXTV-1A / BXTV-1B / BXM-1B | Mikroskopi › Digital Video Microscope | [sumber](https://www.biobase.com/product/digital-microscope) |
| product-1465 | Stereo Zoom Microscope BSM-3000B / BSM-3000C | BSM-3000B / BSM-3000C | Mikroskopi › Stereoscopic Microscope | [sumber](https://www.biobase.com/product/stereo-zoom-microscope-bsm-3000b-bsm-3000c) |
| product-1466 | Biological Microscope BBM-7130B / BBM-7130C | BBM-7130B / BBM-7130C | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bbm-7130b-bbm-7130c) |
| product-1467 | Biological Microscope BBM-3310B / BBM-3310C | BBM-3310B / BBM-3310C | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bbm-3310b-bbm-3310c) |
| product-1468 | Biological Microscope BBM-3210 Series | BBM-3210A / BBM-3210B / BBM-3210C / BBM-3210E / BBM-3210F | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bbm-3210a-bbm-3210b-bbm-3210c-bbm-3210e-bbm-3210f) |
| product-1469 | Biological Microscope BBM-3110 Series | BBM-3110A / BBM-3110B / BBM-3110C / BBM-3110D / BBM-3110E / BBM-3110F | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope) |
| product-1470 | Digital Biological Microscope BM-2CBAD / BM-2CBAP / BM-8CAD / BM-8CAP | BM-2CBAD / BM-2CBAP / BM-8CAD / BM-8CAP | Mikroskopi › Digital Video Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bm-2cbad-bm-2cbap-bm-8cad-bm-8cap) |
| product-1471 | Teaching Microscope BBM-18F2 / BBM-18F3 / BBM-18F5 | BBM-18F2 / BBM-18F3 / BBM-18F5 | Mikroskopi › Teaching Microscope | [sumber](https://www.biobase.com/product/teaching-microscope-bbm-18f2-bbm-18f3-bbm-18f5) |
| product-1472 | Trinocular Inverted Microscope BMI-37XC / BMI-37XE | BMI-37XC / BMI-37XE | Mikroskopi › Inverted Biological Microscope | [sumber](https://www.biobase.com/product/trinocular-inverted-microscope-bmi-37xc-bmi-37xe) |
| product-1473 | Digital Biological Microscope DM-18NS | DM-18NS | Mikroskopi › Digital Video Microscope | [sumber](https://www.biobase.com/product/digital-biological-microscope) |
| product-1474 | Trinocular UIS Biological Microscope BM-20A / BM-20AD | BM-20A / BM-20AD | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/trinocular-uis-biological-microscope-bm-20a) |
| product-1475 | Medical Biological Microscope BM-8C / BM-8CA | BM-8C / BM-8CA | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/medical-trinocular-biological-microscope-bm-8ca) |
| product-1476 | Biological Microscope BM-2CA / BM-2CBA | BM-2CA / BM-2CBA | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/biological-microscope-bm-2ca) |
| product-1477 | UV/VIS Spectrophotometer BK-UV1000 / BK-V1000 / BK-UV1200 / BK-V1200 | BK-UV1000 / BK-V1000 / BK-UV1200 / BK-V1200 | Spektroskopi › Single Beam UV-Vis / Visible Spectrophotometer | [sumber](https://www.biobase.com/product/uvvis-spectrophotometer) |
| product-1478 | Inverted Biological Microscope BMI-100 | BMI-100 | Mikroskopi › Inverted Biological Microscope | [sumber](https://www.biobase.com/product/biobase-bmi-100-inverted-biological-microscope-trinocular) |
| product-1479 | Fluorescence Biological Microscope BFM-37XYIII | BFM-37XYIII | Mikroskopi › Inverted Fluorescence Microscope | [sumber](https://www.biobase.com/product/fluorescence-biological-microscope-bm-37xyiii) |
| product-1480 | Built-in Camera Biological Microscope BMB-117M / BMB-300M | BMB-117M / BMB-300M | Mikroskopi › Digital Video Microscope | [sumber](https://www.biobase.com/product/build-in-camera-biological-microscope-bmb-117m-bmb-300m) |
| product-1481 | UV-Vis-NIR Spectrophotometer BK-UN600PLUS | BK-UN600PLUS | Spektroskopi › UV-Vis-NIR Spectrophotometer | [sumber](https://www.biobase.com/product/uv-vis-nir-spectrophotometer) |
| product-1482 | Double Beam Scanning UV/VIS Spectrophotometer BK-D560 / BK-D580 / BK-D590 | BK-D560 / BK-D580 / BK-D590 | Spektroskopi › Double Beam UV-Vis Spectrophotometer | [sumber](https://www.biobase.com/product/biobase-bk-d560-uv-vis-visible-double-beam-scanning-spectrophotometer) |
| product-1483 | Automatic Polarimeter BK-P1 / BK-P2 | BK-P1 / BK-P2 | Instrumen Analitik › Automatic Polarimeter | [sumber](https://www.biobase.com/product/biobase-bk-p1-bk-p2-bk-p3-digital-sugar-auto-polarimeter) |
| product-1484 | Double Beam Scanning UV/VIS Spectrophotometer BK-D2800G | BK-D2800G | Spektroskopi › Double Beam UV-Vis Spectrophotometer | [sumber](https://www.biobase.com/product/double-beam-scanning-uv-vis-spectrophotometer) |
| product-1485 | Fluorescence Biological Microscope BFM-13CYII | BFM-13CYII | Mikroskopi › Fluorescence Microscope | [sumber](https://www.biobase.com/product/fluorescence-biological-microscope) |
| product-1486 | Fluorescence Biological Microscope BFM-21AYFIV | BFM-21AYFIV | Mikroskopi › Fluorescence Microscope | [sumber](https://www.biobase.com/product/fluorescence-biological-microscope-bfm-21ayfiv) |
| product-1487 | Economical Biological Microscope BME-500D / BME-20E / BME-30SM / BME-500V | BME-500D / BME-20E / BME-30SM / BME-500V | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/economical-biological-microscope-bme-500d-bme-20e-bme-30sm-bme-500v) |
| product-1488 | UV/VIS Spectrophotometer BK-V / BK-UV G Series | BK-V1000G / BK-V1600G / BK-UV1000G / BK-UV1600G / BK-UV1800G | Spektroskopi › Single Beam UV-Vis / Visible Spectrophotometer | [sumber](https://www.biobase.com/product/uvvis-spectrophotometer-bk-v-series) |
| product-1489 | FT-IR Spectrometer BKFT-20 | BKFT-20 | Spektroskopi › FT-IR Spectrometer | [sumber](https://www.biobase.com/product/ft-ir-spectrometer-bkft-20) |
| product-1490 | Benchtop Grating Spectrophotometer BK-GS821 | BK-GS821 | Spektroskopi › Benchtop Spectrophotometer | [sumber](https://www.biobase.com/product/benchtop-grating-spectrophotometer-bk-gs821) |
| product-1491 | Micro-Volume UV/VIS Spectrophotometer BK-CW500P | BK-CW500P | Spektroskopi › Microvolume Spectrophotometer | [sumber](https://www.biobase.com/product/micro-volume-uvvis-spectrophotometer-bk-cw500p) |
| product-1492 | UV/VIS Spectrophotometer UV-1100 | UV-1100 | Spektroskopi › Single Beam UV-Vis Spectrophotometer | [sumber](https://www.biobase.com/product/uvvis-spectrophotometer-uv-1100) |
| product-1493 | High Speed Automatic Polarimeter BK-P532 / BK-P533A | BK-P532 / BK-P533A | Instrumen Analitik › Automatic Polarimeter | [sumber](https://www.biobase.com/product/high-speed-automatic-polarimeter) |
| product-1494 | Automatic Refractometer BK-R30 | BK-R30 | Instrumen Analitik › Automatic Refractometer | [sumber](https://www.biobase.com/product/refractometer-bk-r30) |
| product-1495 | Automatic Digital Refractometer BK-R756 | BK-R756 | Instrumen Analitik › Automatic Refractometer | [sumber](https://www.biobase.com/product/automatic-digital-refractometer-bk-r756) |
| product-1496 | Abbe Digital Refractometer BK-RZT / BK-R2S | BK-RZT / BK-R2S | Instrumen Analitik › Digital Abbe Refractometer | [sumber](https://www.biobase.com/product/biobase-bk-rzt-bk-r2s-abbe-digital-honey-refractometer-honey) |
| product-1497 | Portable Refractometer BK-PR Series | BK-PR Series (Brix, Honey, Salinity) | Instrumen Analitik › Handheld Refractometer | [sumber](https://www.biobase.com/product/biobase-portbale-auto-digital-refractometer-handheld-sugar-optical) |
| product-1498 | Portable Digital Refractometer PDR-WN / PDR-K / PDR-C Series | PDR-WN1 / PDR-WN2 / PDR-WN3 / PDR-K1 / PDR-C1 / PDR-C2 | Instrumen Analitik › Portable Digital Refractometer | [sumber](https://www.biobase.com/product/portable-digital-refractometers) |
| product-1499 | Portable Digital Refractometer PDR / PDR-F Series | PDR-35 / PDR-45 / PDR-85 / PDR-92 / PDR-HN1 / PDR-HN2 / PDR-A1 / PDR-S1 / PDR-R1 / PDR-R2 / PDR-R3 / PDR-L1 / PDR-L2 / PDR-FWN1 / PDR-FWN2 / PDR-FWN3 / PDR-FK1 / PDR-FC1 / PDR-FC2 | Instrumen Analitik › Portable Digital Refractometer | [sumber](https://www.biobase.com/product/portable-digital-refractometers-pdr-series) |
| product-1500 | Disc Polarimeter BK-P4 / BK-P4L | BK-P4 / BK-P4L | Instrumen Analitik › Disc Polarimeter | [sumber](https://www.biobase.com/product/biobase-bk-p4-manual-measure-disc-polarimeter) |
| product-1501 | Digital Automatic Polarimeter BK-P2S / BK-P2B | BK-P2S / BK-P2B | Instrumen Analitik › Automatic Polarimeter | [sumber](https://www.biobase.com/product/biobase-bk-p2s-bk-p2b-digital-polarimeter-automatic) |
| product-1502 | Automatic Digital Polarimeter BK-P610 | BK-P610 | Instrumen Analitik › Automatic Polarimeter | [sumber](https://www.biobase.com/product/automatic-digital-polarimeter-bk-p610) |
| product-1503 | Automatic Polarimeter BK-P210 | BK-P210 | Instrumen Analitik › Automatic Polarimeter | [sumber](https://www.biobase.com/product/automatic-polarimeter-bk-p210) |
| product-1504 | Automatic Polarimeter BK-P3 | BK-P3 | Instrumen Analitik › Automatic Polarimeter | [sumber](https://www.biobase.com/product/automatic-polarimeter-bk-p3) |
| product-1505 | UV/VIS Spectrophotometer BK-UV1800 / BK-UV1600 / BK-V1800 / BK-V1600 | BK-UV1800 / BK-UV1800PC / BK-UV1600 / BK-UV1600PC / BK-V1800 / BK-V1800PC / BK-V1600 / BK-V1600PC | Spektroskopi › Single Beam UV-Vis / Visible Spectrophotometer | [sumber](https://www.biobase.com/product/biobase-bk-uv1800-bk-uv1600-uv-vis-visible-spectrophotometer) |
| product-1506 | Scanning UV/VIS Spectrophotometer BK-UV1900 / BK-V1900 | BK-UV1900 / BK-UV1900PC / BK-V1900 / BK-V1900PC | Spektroskopi › Single Beam UV-Vis / Visible Spectrophotometer | [sumber](https://www.biobase.com/product/biobase-bk-uv1900-bk-v1900-scanning-uv-vis-visible-spectrophotometer) |
| product-1507 | Scanning UV/VIS Spectrophotometer BK-S360 / BK-S380 / BK-S390 | BK-S360 / BK-S380 / BK-S390 | Spektroskopi › Single Beam UV-Vis Spectrophotometer | [sumber](https://www.biobase.com/product/scanning-uvvis-spectrophotometer) |
| product-1508 | Optional Polarimeter Accessories | Micro Tube / Thermostatic Tube / Standard Quartz Tube | Instrumen Analitik › Polarimeter Accessories | [sumber](https://www.biobase.com/product/optional-polarimeter-accessories) |
| product-1509 | Removable Eye Washer & Wall Mounted Eye Washer EW-R2 / EW-R3 / EW-WN1 | EW-R2 / EW-R3 / EW-WN1 | Peralatan Keselamatan Kerja › Emergency Eye Wash & Shower | [sumber](https://www.biobase.com/product/removable-eye-washer-wall-mounted-eye-washer) |
| product-1510 | Atomic Force Microscope BK-AFM1000 | BK-AFM1000 | Mikroskopi › Atomic Force Microscope | [sumber](https://www.biobase.com/product/atomic-force-microscopy) |
| product-1511 | Inverted Biological Microscope BMI-39XD | BMI-39XD | Mikroskopi › Inverted Fluorescence Microscope | [sumber](https://www.biobase.com/product/inverted-biological-microscope-bmi-39xd) |
| product-1512 | UV-VIS Spectrophotometer Accessories | UV-VIS Spectrophotometer Accessories | Spektroskopi › Spectrophotometer Accessories | [sumber](https://www.biobase.com/product/uv-vis-spectrophotometer-accessories) |
| product-1513 | Micro-Volume UV/VIS Spectrophotometer BK-CW500 | BK-CW500 | Spektroskopi › Microvolume Spectrophotometer | [sumber](https://www.biobase.com/product/micro-volume-uvvis-spectrophotometer-bk-cw500) |
| product-1514 | Automatic Refractometer BK-R670 | BK-R670 | Instrumen Analitik › Automatic Refractometer | [sumber](https://www.biobase.com/product/biobase-bk-r670-automatic-refractometer-refractometers) |
| product-1515 | Double Beam Scanning UV/VIS Spectrophotometer BK-D2600 | BK-D2600 | Spektroskopi › Double Beam UV-Vis Spectrophotometer | [sumber](https://www.biobase.com/product/double-beam-scanning-uvvis-spectrophotometer) |
| product-1516 | UV-Vis Spectrophotometer BK-D9X | BK-D9X | Spektroskopi › Double Beam UV-Vis Spectrophotometer | [sumber](https://www.biobase.com/product/uv-vis-spectrophotometer-bk-d9x) |
| product-1517 | UV/VIS Spectrophotometer BK-V2001 / BK-UV2002 / BK-V2003 / BK-UV2004 / BK-UV2006 | BK-V2001 / BK-UV2002 / BK-V2003 / BK-UV2004 / BK-UV2006 | Spektroskopi › Single Beam UV-Vis / Visible Spectrophotometer | [sumber](https://www.biobase.com/product/uvvis-spectrophotometer-bk-v2001-bk-uv2002-bk-v2003-bk-uv2004-bk-uv2006) |
| product-1518 | NIR Spectrometer BK-S450 | BK-S450 | Spektroskopi › NIR Spectrophotometer | [sumber](https://www.biobase.com/product/nir-spectrometer) |
| product-1519 | Stereo Microscope BM-12TC | BM-12TC | Mikroskopi › Stereoscopic Microscope | [sumber](https://www.biobase.com/product/stereo-microscope-bm-12tc) |
| product-1520 | Trinocular Phase Contrast Microscope BM-PH | BM-PH | Mikroskopi › Phase Contrast Microscope | [sumber](https://www.biobase.com/product/three-eye-phase-contrast-microscope-bm-ph) |
| product-1521 | Touch Screen UV/Vis Spectrophotometer BK-UV6T | BK-UV6T | Spektroskopi › Single Beam UV-Vis Spectrophotometer | [sumber](https://www.biobase.com/product/touch-screen-uvvis-spectrophotometer-bk-uv6t) |
| product-1522 | Trinocular Inverted Microscope BK-TIM37XC | BK-TIM37XC | Mikroskopi › Inverted Biological Microscope | [sumber](https://www.biobase.com/product/trinocular-inverted-microscope-bk-tim37xc) |
| product-1523 | Visual Disc Polarimeter BK-P4S | BK-P4S | Instrumen Analitik › Disc Polarimeter | [sumber](https://www.biobase.com/product/visual-disc-polarimeter-bk-p4s) |
| product-1524 | Zoom Stereo Microscope SZM-608T | SZM-608T | Mikroskopi › Stereoscopic Microscope | [sumber](https://www.biobase.com/product/zoom-stereo-microscope-szm-608t) |
| product-1525 | Laboratory Biological Microscope BMR-620 | BMR-620 | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/laboratory-biological-microscope-bmr-620) |
| product-1526 | Laboratory Biological Microscope BMR-300 | BMR-300 | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/laboratory-biological-microscope-bmr-300) |
| product-1527 | Laboratory Biological Microscope DM-800M | DM-800M | Mikroskopi › Biological Microscope | [sumber](https://www.biobase.com/product/laboratory-biological-microscope-dm-800m) |
| product-1528 | Automatic Polarimeter BK-P810 / BK-P850 Series | BK-P810 / BK-P810A / BK-P810Pro / BK-P850 / BK-P850A / BK-P850Pro | Instrumen Analitik › Automatic Polarimeter | [sumber](https://www.biobase.com/product/polarimeter-bk-p-series) |
| product-1529 | Benchtop Grating Spectrophotometer BK-GS6060 | BK-GS6060 | Spektroskopi › Benchtop Spectrophotometer | [sumber](https://www.biobase.com/product/benchtop-grating-spectrophotometer-bk-gs6060) |
| product-1530 | Inverted Microscope XDS-403 / NIB-100 | XDS-403 / NIB-100 | Mikroskopi › Inverted Biological Microscope | [sumber](https://www.biobase.com/product/inverted-microscope) |

## Duplikat dilewati

- https://www.biobase.com/product/uvvis-spectrophotometer-bk-uv1600g-bk-v1600g: model BK-UV1600G / BK-V1600G sudah ada sebagai product-1488. Spesifikasinya berbeda; lihat catatan verifikasi.
- https://www.biobase.com/product/high-speed-automatic-polarimeter-bk-p532: model BK-P532 sudah ada sebagai product-1493. Spesifikasinya berbeda; lihat catatan verifikasi.

## Gambar

- 104 URL gambar resmi (img.waimaoniu.net, JPG) dimuat dengan sukses di browser; tidak ada yang gagal, tidak ada yang beresolusi di bawah 300 px, dan tidak ada gambar ganda antarproduk.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber.

- Tabel mikroskop BIOBASE memakai matriks √ (standar), ● (opsional), dan "/" atau "\" (tidak ada). Konfigurasi per model dipetakan dari kolom tabel; opsi tidak dianggap paket standar.
- #0 (product-1427) DM-125/DM-300M: judul "Digital", tetapi kamera MD101 dan monitor HD bersifat opsional. productType = Biological Microscope.
- #7 (product-1434) XS-208 dan #8 (product-1435) XSB: baris "Optional Accessories" ditandai √ pada semua kolom; dicatat sebagai aksesori opsional sesuai labelnya. Pada #8 (product-1435), baris kepala binokuler engsel 30° tidak ditandai untuk model mana pun.
- #10 (product-1437): objektif tertulis "185 achromatic" di sumber (kemungkinan panjang tabung 185 mm); dicatat apa adanya.
- #11 (product-1438): XJD-100/XJD-200 memakai ukuran/berat kemasan yang sama (sel digabung); XDS-1 memiliki dua ukuran/berat kemasan.
- #12 (product-1439): halaman SZM-45/SZM-45T juga memuat tabel mikroskop stereo ST-20/ST-40/ST-60 (bukan zoom). Dicatat sebagai satu produk dengan spesifikasi terpisah per kelompok. Baris "Digital stereoscope body" tidak ditandai untuk model mana pun.
- #14 (product-1441): baris alas SZM-EB2040C/SZM-E2040C memiliki susunan sel yang tidak rata; pemetaan alas datar 260 × 380 × 20 mm untuk EB2040C dan meja φ90 untuk E2040C ditafsirkan dan perlu verifikasi. Pada SZM-E0745CLT, baris "Upper light source" dan "Up and down light sources" sama-sama bertanda √.
- #15 (product-1442): bandwidth spektral tertulis "2.6nmnm" di sumber.
- #16 (product-1443): kolom BK-AA3668 memakai colspan 2; berat kotor dipetakan 126/159/161 kg sesuai urutan kolom.
- #18 (product-1445): catu daya tertulis "AC220V, 50/60Hz; 110V, 60Hz(Standard)" di sumber; dicatat apa adanya.
- #19 (product-1446): daftar lampu opsional menulis "Au" dua kali di sumber.
- #23 (product-1450): URL sumber memuat "bm-f104" padahal model BM-Z104.
- #24 (product-1451): judul halaman "FT-IR Spectrometer" tanpa model; model BKFT-530A/BKFT-530APro diambil dari tabel.
- #25 (product-1452): fitur "pembacaan konsentrasi" dikecualikan untuk BK-FP640; printer dan USB tidak tersedia pada BK-FP640 (tanda "—").
- #25 (product-1452) BK-FP (kompresor bawaan) dan #26 (product-1453) BK-FP…B (kompresor eksternal) adalah model berbeda; keduanya ditambahkan. #26 (product-1453) judul halaman "Flame Photometer" tanpa model.
- #27 (product-1454)/#28 (product-1455): judul dan tabel menulis "BM--F102"/"BM--B102" (dua tanda hubung); dinormalisasi menjadi BM-F102/BM-B102.
- #29 (product-1456): judul halaman hanya menyebut BM-A106/A118/A206, tetapi field model dan tabel juga memuat BM-T300/BM-T310; semuanya dicatat dalam satu produk.
- #30 (product-1457): judul halaman tanpa model; model BK-CW1000/BK-CW2000 diambil dari tabel. #30 (product-1457), #31 (product-1458) (BK-CW2000B), dan #33 (product-1460) (BK-CW1000B) adalah model berbeda.
- #31 (product-1458): tabel kinerja OD600 bergeser di sumber (nilai stabilitas/akurasi/repeatability bercampur antarbaris); dicatat apa adanya dalam satu baris dan perlu verifikasi.
- #32 (product-1459): judul halaman hanya menyebut BBM-17/BBM-17A; tabel juga memuat BBM-17AP dan BBM-17AD.
- #34 (product-1461) – #36 (product-1463) dan #83 (product-1509): eye washer tercantum di halaman daftar Optical Instruments tanpa subkategori. Berdasarkan fungsinya, keempatnya dimasukkan ke subkategori Peralatan Keselamatan Kerja (productType Emergency Eye Wash & Shower) dan diberi tanda tanpa garansi instrumen. Judul #34 (product-1461)/#35 (product-1462) tanpa model; model diambil dari tabel.
- #36 (product-1463): halaman memuat dua jenis (eye washer dinding dan shower eye washer dinding) tanpa pemetaan tegas model mana yang termasuk jenis mana; hanya ukuran/berat kemasan per model yang tersedia.
- #37 (product-1464): spesifikasi BXTV-1 dan BXTV-1A identik di tabel (perbedaan tidak dijelaskan). Tabel "Domestic CCD" menulis sensor "1/3 inch Sony CCD". Kolom kepala/okuler BXM-1B kosong.
- #42 (product-1469): judul halaman "Biological Microscope" tanpa model; model BBM-3110A – F diambil dari tabel. Kenaikan fokus halus tertulis 0,01 mm (berbeda dengan seri lain 0,002 mm).
- #44 (product-1471): jumlah kepala pengajaran BBM-18F3/BBM-18F5 tidak disebutkan di sumber; tidak diasumsikan.
- #45 (product-1472): nilai objektif phase contrast BMI-37XE identik dengan objektif plan akromatiknya (kemungkinan salah salin di sumber); dicatat apa adanya.
- #47 (product-1474): halaman tanpa tautan unduhan brosur.
- #48 (product-1475): judul "Medical Trinocular Biological Microscope" tetapi BM-8C berkepala binokuler; nama produk disesuaikan menjadi "Medical Biological Microscope".
- #50 (product-1477): halaman memuat tabel fungsi dasar untuk seluruh lini spektrofotometer (BK-V1000 – BK-D590); hanya model halaman ini (BK-UV1000/V1000/UV1200/V1200) yang dimasukkan ke produk ini. Tabel fungsi dasar memuat simbol ●●/●●● yang tidak dijelaskan.
- #52 (product-1479): pengantar menyebut kepala binokuler dan model "BM-37XYIII", sedangkan tabel menyebut kepala trinokuler dan model BFM-37XYIII; spesifikasi mengikuti tabel.
- #53 (product-1480): resolusi kamera 3 MP tertulis "2048*1036" dan 5 MP "2052*1944" di sumber (nilai tidak lazim; kemungkinan 2048 × 1536 dan 2592 × 1944). Dicatat apa adanya sesuai sumber — PERLU VERIFIKASI.
- #55 (product-1482): stray light tertulis "≤0.03T" (tanpa %); dicatat sebagai 0,03% T.
- #56 (product-1483): URL memuat "bk-p1-bk-p2-bk-p3", tetapi halaman hanya mencantumkan BK-P1/BK-P2 (BK-P3 punya halaman sendiri, #78 (product-1504)). Fitur "tanpa pemanasan" dan "sampel gelap" disebut khusus BK-P1/BK-P2.
- #57 (product-1484): judul tanpa model; model BK-D2800G diambil dari tabel.
- #58 (product-1485): judul tanpa model; model BFM-13CYII diambil dari tabel.
- #60 (product-1487): tabel memakai colspan tidak rata (6 kolom untuk 4 model), sehingga okuler opsional (WF16×/WF25×), rentang fokus (20/30 mm), dan ukuran/berat kemasan tidak dapat dipetakan pasti per model; ditulis sebagai "tergantung model" — PERLU VERIFIKASI.
- **DUPLIKAT DILEWATI #61** "UV/VIS Spectrophotometer BK-UV1600G BK-V1600G" (/product/uvvis-spectrophotometer-bk-uv1600g-bk-v1600g): kedua model sudah tercakup di halaman #62 (product-1488) "UV/VIS Spectrophotometer BK-V Series" (5 model), sehingga #61 tidak ditambahkan. Perbedaan yang perlu dikonfirmasi: #61 menulis stray light ≤ 0,05% T (220, 360 nm) untuk kedua model (vs #62 (product-1488): ≤ 0,1% T), output termasuk koneksi ponsel/PC dan cetak nirkabel, akurasi fotometrik "+0,002 Abs", ukuran eksternal 466 × 365 × 200 mm, berat bersih 11,25 kg, kemasan 590 × 480 × 315 mm, dan berat kotor 15,4/15 kg (vs #62 (product-1488): 15,75/14,8 kg).
- #64 (product-1490): indeks warna tertulis "Musell" (Munsell) di sumber.
- #65 (product-1491): rentang absorbansi tertulis "Equivalent to 10nm" (kemungkinan 10 mm) di sumber; dicatat apa adanya.
- #67 (product-1493): judul tanpa model; model BK-P532/BK-P533A diambil dari tabel. Rentang ISS tertulis "+ 259°Z" di sumber; dicatat apa adanya — PERLU VERIFIKASI apakah rentangnya ±259 °Z.
- #68 (product-1494): judul "Refractometer BK-R30"; pengantar menyebut "refraktometer otomatis". Resolusi nD tertulis "±0.0001" (sama dengan akurasi).
- #71 (product-1497) BK-PR: refraktometer genggam optik (tanpa catu daya di sumber), tanpa garansi instrumen. Field model memakai nama seri; seluruh 19 kode model dicantumkan di deskripsi dan keywords.
- #73 (product-1499): PDR-R1 BJ urine tertulis pembacaan "0.1" dan akurasi "±0.1" (tidak lazim untuk rentang 1,000 – 1,050); dicatat apa adanya — PERLU VERIFIKASI. Satuan propanediol PDR-FC1 tertulis "0.1T". Judul model "PDR- HN1" dan "PDR- FWN1" dengan spasi dinormalisasi.
- #72 (product-1498) (PDR-WN/K/C) dan #73 (product-1499) seri PDR-F (PDR-FWN/FK/FC) adalah model berbeda (seri F ber-IP65); keduanya ditambahkan.
- #74 (product-1500): berat kotor tertulis "7kg{cs2} | 4.5kg" — dipetakan BK-P4 7 kg, BK-P4L 4,5 kg.
- #77 (product-1503): akurasi rotasi optik tertulis "45° ≤ optical rotation ≤ +45°" (kemungkinan -45°) dan derajat gula "±257°" tanpa satuan Z; dicatat apa adanya.
- #79 (product-1505)/#80 (product-1506): sumber cahaya deuterium + tungsten tercantum untuk semua model, termasuk seri visible (BK-V); dicatat apa adanya — PERLU VERIFIKASI. BK-V1600/BK-UV1600 (#79 (product-1505)) berbeda dari BK-V1600G/BK-UV1600G (#62 (product-1488)).
- #82 (product-1508) dan #87 (product-1512): halaman aksesori. #82 (product-1508) tanpa tabel spesifikasi; #87 (product-1512) tidak memiliki teks, daftar aksesori dibaca dari gambar resmi di halaman (tanpa spesifikasi teknis). Keduanya tanpa garansi instrumen.
- #83 (product-1509): judul tanpa model; model EW-R2/EW-R3/EW-WN1 diambil dari teks halaman.
- #84 (product-1510): fitur menyebut "compact model 2000" dan "hermetic box in model 1000", tetapi tabel hanya memuat BK-AFM1000; hanya BK-AFM1000 yang dicatat. Judul tanpa model.
- **DUPLIKAT DILEWATI #85** "High-Speed Automatic Polarimeter BK-P532" (/product/high-speed-automatic-polarimeter-bk-p532): model BK-P532 sudah tercakup di #67 (product-1493) (BK-P532/BK-P533A). Perbedaan yang perlu dikonfirmasi: #85 menyebut 30 metode yang sering dipakai, antarmuka USB/printer/Ethernet (vs #67 (product-1493) RS232, USB, U disk), layar "8-inch color dot matrix touch LCD", dan berat kotor 36 kg (vs 35 kg).
- #86 (product-1511): kamera tertulis "2000W CMOS" (20 MP).
- #88 (product-1513): rentang fotometrik tertulis "-0.3~0.3A" (kemungkinan -0,3 – 3,0 A); dicatat apa adanya. BK-CW500 (#88 (product-1513)) dan BK-CW500P (#65 (product-1491)) adalah model berbeda.
- #89 (product-1514): judul halaman ganda ("Automatic Refractometer Refractometers") dan tautan unduhan bernama "Portable Refractometer.pdf"; model BK-R670 dari judul/tabel.
- #92 (product-1517): monokromator tertulis "1200 lines/nm" (kemungkinan lines/mm). Halaman tanpa field model di header.
- #93 (product-1518): judul tanpa field model di header; model BK-S450 dari judul/tabel.
- #94 (product-1519) – #99 (product-1524): halaman tanpa field model di header; model diambil dari judul/tabel. #94 (product-1519), #95 (product-1520), #99 (product-1524) tidak mencantumkan ukuran/berat kemasan; #96 (product-1521) tidak mencantumkan catu daya, ukuran, dan berat.
- #95 (product-1520): judul "Three eye phase contrast microscope"; spesifikasi berupa daftar bernomor (bukan tabel), poin 11 terpotong ("brightness adj").
- #96 (product-1521): rentang panjang gelombang tertulis "190~1100mm" dan stray light "≤0.04T" di sumber.
- #97 (product-1522): tabel menulis model "BK-37XC". Spesifikasi mirip BMI-37XC (#45 (product-1472)) tetapi berbeda (kepala 30° vs 45°, okuler P10×/22 vs WF10×/22, WD objektif 4× 25 mm vs 12 mm, catu daya 85 – 265 V); dicatat sebagai produk terpisah — PERLU VERIFIKASI apakah keduanya model yang sama.
- #98 (product-1523) BK-P4S berbeda dari BK-P4/BK-P4L (#74 (product-1500)).
- #99 (product-1524): tanda "●" berarti standar dan "○" opsional menurut keterangan sumber; baris rentang fokus tidak bertanda.
- #100 (product-1525) – #102 (product-1527): tanda "●" standar, "○" opsional (sesuai keterangan sumber). Kemiringan kepala tertulis "30℃" (seharusnya 30°). #101 (product-1526) tidak mencantumkan kemasan dan berat. #102 (product-1527) kondensor tertulis "NA 0.9.0.25".
- #103 (product-1528): judul "Polarimeter BK-P Series" tanpa field model di header; tabel memuat 6 model. Berat kotor "30kg I 40kg" tanpa pemetaan per model; baris "Atlas Duration 4 Hours" tidak dijelaskan — PERLU VERIFIKASI. Kontrol suhu tertulis "15 -30eC, +0.3°C". Rentang 259 °Z tanpa tanda ± di sumber.
- #104 (product-1529): halaman tanpa field model di header; indeks warna tertulis "Musell".
- #105 (product-1530): judul hanya menyebut XDS-403, tetapi tabel juga memuat NIB-100. Spesifikasi NIB-100 sangat mirip BMI-100 (#51 (product-1478)) (meja 160 × 250 mm, holder Terasaki/cawan, kemasan 468 × 397 × 665 mm) dengan kode model berbeda — PERLU VERIFIKASI apakah keduanya produk yang sama. Berat kotor 15 kg tercantum untuk kedua model.
