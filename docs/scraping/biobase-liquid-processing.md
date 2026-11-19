# Scraping BIOBASE — Liquid Processing Instruments

- **Sumber kategori:** https://www.biobase.com/product-list/liquid-processing-instruments (4 halaman daftar; 8 subkategori sumber: dispenser 7, pipettes 22, homogenizer 7, stomacher blender 1, mixer 16, rotary evaporator 7; manifolds/vacuum filtration dan solvent filtration apparatus kosong). Gabungan subkategori = daftar utama (60 produk), tidak ada produk tersembunyi.
- **Tanggal scraping:** 11 November 2026
- **ID:** product-1598 – product-1656 (array `biobaseLiquidSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs liquid` (manifest `scripts/data/biobase-liquid-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk ditemukan | 60 |
| Halaman detail berhasil diekstraksi | 60 |
| Produk ditambahkan | 59 |
| Model/varian/kode katalog teridentifikasi (dalam 59 produk) | 217 |
| Duplikat dilewati | 1 |
| Gagal diproses | 0 |
| Jenis produk (productType) | 18 |

Per subkategori arthalabs: Alat Penanganan Cairan 26, Alat Pencampur 25, Persiapan Sampel 7, Peralatan Keselamatan Kerja 1.

Klasifikasi menurut fungsi, memakai tipe yang sudah ada bila tersedia: pipet manual (single/multi-channel, fixed/adjustable) → Alat Penanganan Cairan › Manual Pipette; pipet elektronik → Electronic Pipette; pipette filler → Pipette Controller; StepMate dan dispensing pipette → Pipette Stepper; bottle-top dispenser → Bottle Top Dispenser; vortex/roller/rotator/microplate mixer, homogenizer, stomacher → Alat Pencampur; rotary evaporator → Persiapan Sampel. Tipe baru: Automatic Liquid Dispenser, Pipette Stand, Roller Mixer, High Speed Disperser, Shoe Cover Dispenser. Tidak ada subkategori baru. Intro halaman Alat Penanganan Cairan, Alat Pencampur, dan Peralatan Keselamatan Kerja di `category-pages.ts` diperluas. Pipette stand (product-1611, product-1612) tanpa `INSTRUMENT_WARRANTY` karena aksesori pasif.

Catatan seri otomatis: blok "Model lain dalam seri ini" menautkan RE-2012 (product-1634) dan RE-5000 (product-1655) karena nama keduanya hanya berbeda angka — perilaku bawaan `product-series.ts`, tidak diubah.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1598 | Vortex Mixer BJPX-VW1 | BJPX-VW1 | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/vortex-mixer-bjpx-vw1) |
| product-1599 | Roller Mixer BJPX-XSL / BJPX-XSS | BJPX-XSL / BJPX-XSS | Alat Pencampur › Roller Mixer | [sumber](https://www.biobase.com/product/roller-mixer) |
| product-1600 | Dispensing Pipette BK-DP5000 | BK-DP5000 | Alat Penanganan Cairan › Pipette Stepper | [sumber](https://www.biobase.com/product/dispensing-pipette) |
| product-1601 | Handheld High Speed Homogenizer BK-H6B | BK-H6B | Alat Pencampur › Laboratory Homogenizer | [sumber](https://www.biobase.com/product/handheld-high-speed-homogenizer-bk-h6b) |
| product-1602 | StepMate Stepper | StepMate (Cat. No. 7011000000) | Alat Penanganan Cairan › Pipette Stepper | [sumber](https://www.biobase.com/product/stepmate-stepper) |
| product-1603 | Automatic Micro Liquid Dispenser AMS-01 | AMS-01 | Alat Penanganan Cairan › Automatic Liquid Dispenser | [sumber](https://www.biobase.com/product/automatic-micro-liquid-dispenser-ams-01) |
| product-1604 | Bottle-Top Dispenser 1 – 50 ml | Cat. No. 30013010 / 30013020 / 30013030 / 30013040 / 30013050 | Alat Penanganan Cairan › Bottle Top Dispenser | [sumber](https://www.biobase.com/product/bottle-top-dispenser) |
| product-1605 | Electronic Bottle-Top Dispenser DFIow | DFIow (Item No. 7012300001) | Alat Penanganan Cairan › Bottle Top Dispenser | [sumber](https://www.biobase.com/product/electronic-bottle-top-dispenser) |
| product-1606 | DispensMate Bottle-Top Dispenser | DispensMate (Cat. No. 7012100101 / 7012100102 / 7012100103 / 7012100106 / 7012200104 / 7012100107) | Alat Penanganan Cairan › Bottle Top Dispenser | [sumber](https://www.biobase.com/product/dispensmate-bottle-top-dispenser) |
| product-1607 | Homogenizer BH-50P | BH-50P | Alat Pencampur › Laboratory Homogenizer | [sumber](https://www.biobase.com/product/homogenizer) |
| product-1608 | DispensMate-E Bottle-Top Dispenser | DispensMate-E (Cat. No. 4080100000 / 4080100001 / 4080100002 / 4080100003 / 4080100004) | Alat Penanganan Cairan › Bottle Top Dispenser | [sumber](https://www.biobase.com/product/dispensmate-e-bottle-top-dispenser) |
| product-1609 | Pipette Filler BK-PF100 | BK-PF100 | Alat Penanganan Cairan › Pipette Controller | [sumber](https://www.biobase.com/product/pipette-filler-bk-pf100) |
| product-1610 | Levo Plus Pipette Filler | Levo Plus (Cat. No. 7062110200 / 7061200102) | Alat Penanganan Cairan › Pipette Controller | [sumber](https://www.biobase.com/product/levo-plus-pipette-filler) |
| product-1611 | Round Pipette Stand BK-PS001 | BK-PS001 | Alat Penanganan Cairan › Pipette Stand | [sumber](https://www.biobase.com/product/pipette-stand-bk-ps001) |
| product-1612 | Pipette Stand Round / Linear (7030000084 / 7030000085) | Cat. No. 7030000084 / 7030000085 | Alat Penanganan Cairan › Pipette Stand | [sumber](https://www.biobase.com/product/pipette-stand) |
| product-1613 | E-Pipette Single-Channel Electronic Pipette BK-EP Series | BK-EP10 / BK-EP120 / BK-EP300 / BK-EP1K / BK-EP5K / BK-EP10K | Alat Penanganan Cairan › Electronic Pipette | [sumber](https://www.biobase.com/product/e-pipette) |
| product-1614 | Rotary Evaporator RE-201D / RE-301 / RE-501 / RE-1002 / RE-2002 / RE-5003 | RE-201D / RE-301 / RE-501 / RE-1002 / RE-2002 / RE-5003 | Persiapan Sampel › Rotary Evaporator | [sumber](https://www.biobase.com/product/biobase-small-capacity-rotary-evaporator-rotary) |
| product-1615 | Electronic Pipette (Cat. No. 7016201001 – 7016201004) | Cat. No. 7016201001 / 7016201002 / 7016201003 / 7016201004 | Alat Penanganan Cairan › Electronic Pipette | [sumber](https://www.biobase.com/product/electonic-pipette) |
| product-1616 | TopPette / MicroPette Plus 12-Channel Adjustable Volume Pipettes | TopPette 7030104204 / 7030104206 / 7030104208 / 7030104212; MicroPette Plus 7042304004 / 7042304006 / 7042304008 / 7042304012 | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/toppette-mechanical-pipettes) |
| product-1617 | MicroPette Plus Autoclavable 8-Channel Pipette | MicroPette Plus 7042303004 / 7042303006 / 7042303008 / 7042303012 / 7042303014 | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/micropette-plus-autoclavable-pipette-7042303004) |
| product-1618 | Multi-Channel Pipette BK-8P / BK-12P Series | BK-8P10 / BK-8P20 / BK-8P50 / BK-8P100 / BK-8P200 / BK-8P300 / BK-12P10 / BK-12P20 / BK-12P50 / BK-12P100 / BK-12P200 / BK-12P300 | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/multi-channel-pipette) |
| product-1619 | TopPette Mechanical 8-Channel Pipette | TopPette 7030103204 / 7030103206 / 7030103208 / 7030103212 | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/8-channel-pipette) |
| product-1620 | MicroPette Plus Autoclavable Fixed Volume Pipette | MicroPette Plus Fixed (Cat. No. 7010302018 – 7010302029) | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/micropette-plus-autoclavable-fixed-volume-pipette) |
| product-1621 | Single Channel Fixed Pipette BK-FP Series | BK-FP0.5 / BK-FP1 / BK-FP5 / BK-FP10 / BK-FP20 / BK-FP25 / BK-FP50 / BK-FP100 / BK-FP200 / BK-FP250 / BK-FP500 / BK-FP1K / BK-FP2K / BK-FP2.5K / BK-FP5K / BK-FP10K | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/single-channel-digital-fixed-pipette) |
| product-1622 | Single Channel Fixed Pipettes (Cat. No. 10102001 – 10102006) | Cat. No. 10102001 / 10102002 / 10102003 / 10102004 / 10102005 / 10102006 | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/single-channel-digital-fixed-pipette1) |
| product-1623 | TopPette Mechanical Fixed Volume Pipettes | TopPette Fixed (Cat. No. 7010102018 – 7010102029) | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/toppette-mechanical-fixed-volume-pipettes) |
| product-1624 | Qpette Mechanical Fixed Volume Pipettes | Qpette Fixed (Cat. No. 7060102018 / 7060102019 / 7060102020 / 7060102022 / 7060102023 / 7060102024 / 7060102026 / 7060102027) | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/qpette-mechanical-fixed-volume-pipettes) |
| product-1625 | MicroPette Plus Autoclavable Adjustable Pipette | MicroPette Plus (Cat. No. 7010331001 / 7010331004 / 7010331005 / 7010331006 / 7010331008 / 7010331009 / 7010331011 / 7010331014 / 7010331016; 7042301245 / 7042301244) | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/micropette-plus-autoclavable-adjustable-pipette) |
| product-1626 | Classic Single Channel Adjustable Pipette BK-AP Series | BK-AP2.5 / BK-AP10 / BK-AP20 / BK-AP50 / BK-AP100 / BK-AP200 / BK-AP1K / BK-AP5K / BK-AP10K | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/classic-single-channel-adjustable-pipette) |
| product-1627 | Micro Single Channel Adjustable Pipette | Cat. No. 10101001 / 10101002 / 10101003 / 10101005 / 10101006 / 10101007 / 10101008 / 10101009 / 10101011 | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/micro-pipette) |
| product-1628 | Qpette Mechanical Single Channel Adjustable Pipettes | Qpette (Cat. No. 7060101001 / 7060101004 / 7060101005 / 7060101006 / 7060101008 / 7060101009 / 7060101014 / 7060101045 / 7060101044) | Alat Penanganan Cairan › Manual Pipette | [sumber](https://www.biobase.com/product/qpette-mechanical-single-channel-adjustable-pipettes) |
| product-1629 | Vortex Mixer BK-VX1 / BK-VX2 | BK-VX1 / BK-VX2 | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/vortex-mixer-bk-vx1) |
| product-1630 | Vortex Mixer BK-VX3 | BK-VX3 | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/vortex-mixer-bk-vx3) |
| product-1631 | Small Capacity Rotary Evaporator RE-2000A / RE-2000B / RE-2000E / RE-52A / RE-52C / RE-5299 | RE-2000A / RE-2000B / RE-2000E / RE-52A / RE-52C / RE-5299 | Persiapan Sampel › Rotary Evaporator | [sumber](https://www.biobase.com/product/biobase-small-capacity-rotary-evaporator) |
| product-1632 | Explosion-proof Rotary Evaporator ExRE-1002 / ExRE-2002 / ExRE-5003 | ExRE-1002 / ExRE-2002 / ExRE-5003 | Persiapan Sampel › Industrial Rotary Evaporator | [sumber](https://www.biobase.com/product/biobase-exre-5003-10l-20l-50l-explosion-proof-rotary-evaporator) |
| product-1633 | Rotary Evaporator (New Design) RE 100-Pro | RE 100-Pro (Item No. 6010110111) | Persiapan Sampel › Rotary Evaporator | [sumber](https://www.biobase.com/product/rotary-evaporator-new-design) |
| product-1634 | Rotary Evaporator RE-2012 | RE-2012 | Persiapan Sampel › Rotary Evaporator | [sumber](https://www.biobase.com/product/re-2012-rotary-evaporator) |
| product-1635 | Mini Vortex Mixer MX-Mini | MX-Mini (Item No. 4076001000) | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/mini-vortex-mixer) |
| product-1636 | Vortex Mixer VM25 / VM25D | VM25 / VM25D (Item No. 8086111000 / 8086113000) | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/vortex-mixer-vm25-vm25d) |
| product-1637 | Vortex Mixer MX-S / MX-F | MX-S / MX-F (Item No. 8031102000 / 8031101000) | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/biobase-mx-s-mx-f-mini-vortex-mixer-shaker-lab) |
| product-1638 | Multi-Tube Vortex Mixer BK-VX2800 | BK-VX2800 | Alat Pencampur › Multi-Tube Vortex Mixer | [sumber](https://www.biobase.com/product/multi-tube-vortex-mixer-bk-vx2800) |
| product-1639 | Online Homogenizer BK-OH25 / BK-OH25D | BK-OH25 / BK-OH25D (Item No. 1004027001 / 1004028001) | Alat Pencampur › Laboratory Homogenizer | [sumber](https://www.biobase.com/product/online-homogenizer) |
| product-1640 | Homogenizer D-160/5 / D-160/10 | D-160/5 / D-160/10 (Item No. 8014111000 / 8014121000) | Alat Pencampur › Laboratory Homogenizer | [sumber](https://www.biobase.com/product/homogenizer-d-160) |
| product-1641 | Sterile Homogenizer BFH-01 / BFH-02 | BFH-01 / BFH-02 | Alat Pencampur › Aseptic Homogenizer | [sumber](https://www.biobase.com/product/sterile-homogenizer) |
| product-1642 | Rotary Evaporator BK-RE-1A | BK-RE-1A | Persiapan Sampel › Rotary Evaporator | [sumber](https://www.biobase.com/product/rotary-evaporator) |
| product-1643 | Automatic Shoe Cover Dispenser BK-SCD-W / BK-SCD-WH | BK-SCD-W / BK-SCD-WH | Peralatan Keselamatan Kerja › Shoe Cover Dispenser | [sumber](https://www.biobase.com/product/shoe-cover-dispenser) |
| product-1644 | High Speed Disperser BJPX-LFS | BJPX-LFS | Alat Pencampur › High Speed Disperser | [sumber](https://www.biobase.com/product/high-speed-disperser) |
| product-1645 | Vortex Mixer BJPX-VW | BJPX-VW | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/vortex-mixer) |
| product-1646 | Roller Mixer BK-RX6 / BK-RX6F | BK-RX6 / BK-RX6F | Alat Pencampur › Roller Mixer | [sumber](https://www.biobase.com/product/roller-mixer-bk-rx6-bk-rx6f) |
| product-1647 | Vertical Rotating Mixer BK-RL20 / MX-RL-E / MX-RL-Pro | BK-RL20 / MX-RL-E / MX-RL-Pro (Item No. MX-RL-E 8031402000; MX-RL-Pro 8031402100) | Alat Pencampur › Rotator Mixer | [sumber](https://www.biobase.com/product/vertical-rotating-mixer) |
| product-1648 | Rotating Mixer BK-RD20 / MX-RD-E / MX-RD-Pro | BK-RD20 / MX-RD-E / MX-RD-Pro (Item No. MX-RD-E 8031412000; MX-RD-Pro 8031412100) | Alat Pencampur › Rotator Mixer | [sumber](https://www.biobase.com/product/biobase-mx-rd-e-mx-rd-pro-laboratory-rotator-rotating-mixer-laboratory) |
| product-1649 | Microplate Mixer MX-M | MX-M (Item No. 8031202000) | Alat Pencampur › Microplate Mixer | [sumber](https://www.biobase.com/product/biobase-mx-m-lab-microplate-mixer-lab-machine) |
| product-1650 | Laboratory Roller Mixer MX-T6-S / MX-T6-Pro | MX-T6-S / MX-T6-Pro (Item No. 8011312000 / 8031312100) | Alat Pencampur › Roller Mixer | [sumber](https://www.biobase.com/product/biobase-mx-t6-s-mx-t6-pro-laboratory-roller-mixer-mixing-blood-samples-mixers) |
| product-1651 | Mini Vortex Mixer BK-VX5S | BK-VX5S | Alat Pencampur › Vortex Mixer | [sumber](https://www.biobase.com/product/vortex-mixer-bk-v5s) |
| product-1652 | Multi-Tube Vortex Mixer BHY-2500 | BHY-2500 | Alat Pencampur › Multi-Tube Vortex Mixer | [sumber](https://www.biobase.com/product/multi-tube-vortex-mixer) |
| product-1653 | Homogenizer D-200 | D-200 (Item No. 8034121202 / 8034121203) | Alat Pencampur › Laboratory Homogenizer | [sumber](https://www.biobase.com/product/homogenizer-d-200) |
| product-1654 | High Speed Ultrasonic Homogenizer BH-2000 | BH-2000 | Alat Pencampur › Laboratory Homogenizer | [sumber](https://www.biobase.com/product/high-speed-ultrasonic-homogenizer) |
| product-1655 | Rotary Evaporator RE-5000 | RE-5000 | Persiapan Sampel › Rotary Evaporator | [sumber](https://www.biobase.com/product/rotary-evaporator-re-5000) |
| product-1656 | Stomacher Blender BK-SHG04 / BK-SHG05 | BK-SHG04 / BK-SHG05 | Alat Pencampur › Aseptic Homogenizer | [sumber](https://www.biobase.com/product/stomacher-blender) |

## Duplikat

- #29 TopPette-Mechanical Single-channel Adjustable Volume Pipettes ([sumber](https://www.biobase.com/product/toppette-mechanical-single-channel-adjustable-volume-pipettes)) — 8 dari 11 nomor katalog (7010101001/004/005/006/008/009/011/014) identik dengan produk **DLAB TopPette Mechanical Pipette** yang sudah ada (product-01 … product-09, brand DLAB Scientific), termasuk nilai galatnya. Dilewati agar tidak ada entri ganda lintas brand. Tiga varian yang belum ada di katalog (7010101016 200–1000 µl, 7010101045 0,5–5 ml, 7010101044 1–10 ml) **perlu keputusan** apakah ditambahkan sebagai varian DLAB.
- Cek token model dan nomor katalog (8–11 digit) terhadap seluruh katalog 1580 produk: tidak ada duplikat lain. Kemiripan lintas brand yang dicatat: BIOBASE D-160/5 / D-160/10 memakai shaft DS-160/5 dan DS-160/10 serta spesifikasi yang sama dengan **Infitek HMG-160** (product-389) — kode model berbeda, tetap ditambahkan, PERLU VERIFIKASI.

## Gambar

- 59 URL gambar resmi dimuat dengan sukses (58 berukuran 800 × 800; product-1644 High Speed Disperser 640 × 640). Tidak ada yang gagal atau dipakai ulang dari batch lain. Checksum daftar gambar (SHA-256 `ae3c06af…bff3f134`) cocok antara browser dan file kerja.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber (lihat tabel audit untuk ID).

- #1 Roller Mixer: judul tanpa model; model BJPX-XSL/BJPX-XSS dari field model.
- #2 BK-DP5000: tip dispensing dicantumkan sebagai "dipesan terpisah" (Order Details), bukan kelengkapan standar. Baris presisi tip 5,0 ml @100 µl "0.4μl, 0.50%" ditulis apa adanya (secara aritmetika 0,4/100 = 0,4%).
- #3 Homogenizer BK-H6B: judul hanya "Homogenizer"; kolom tabel shaft "Length(m/s)" dan "Diameter(m/m)" dibaca sebagai mm.
- Nama lini TopPette, DispensMate, StepMate, Levo, MicroPette, Qpette, dFlow dan nomor katalog berawalan 70xxxxxxxx identik dengan lini produk DLAB Scientific (brand-04 di katalog). Halaman sumber mencantumkan "Brand BIOBASE", sehingga produk ditambahkan dengan brandId BIOBASE; nomor katalog dibandingkan dengan produk DLAB yang sudah ada untuk mencegah duplikasi.
- #4 StepMate: tanpa model; nomor katalog 7011000000. Syringe dicantumkan terpisah (bukan kelengkapan standar).
- #5 AMS-01: dua angka akurasi berbeda di sumber — fitur "±1.5%" untuk 100 µl, tabel akurasi "±1%" dan presisi "≤1.5%"; keduanya dicantumkan. Klaim "10 times the efficiency" ditandai "menurut sumber". Tipe baru: Automatic Liquid Dispenser.
- #6 Bottle-Top Dispenser: tanpa model; dinamai menurut rentang volume. Densitas tertulis "2.2g/cm2" (sumber; kemungkinan g/cm³). Status aksesori standar/opsional tidak disebutkan.
- #7 Model tertulis "DFIow" (kemungkinan "dFlow"); ditulis sesuai sumber. Klaim DIN EN ISO 8655 berasal dari tabel sumber. Tidak ada data daya/dimensi.
- #8 DispensMate: tabel spesifikasi 4 rentang, daftar pesanan 6 kode (termasuk 2,5–30 ml dan 5–60 ml tanpa data akurasi; kode 7012200104 berawalan berbeda). Fitur menyebut discharge tube "optional" tetapi tabel aksesori mencantumkannya sebagai standar — keduanya dicatat.
- #9 BH-50P: volume proses tabel 0,2–40000 ml vs fitur 0,2–30000 ml; head standar 20G tidak ada di daftar head opsional.
- #10 DispensMate-E: model berupa nomor katalog; fitur menyebut "4 models cover 1-60mL", tabel berisi 5 kode (0,5–60 ml) — dicatat.
- #12 Levo Plus: kode 7061200102 tercantum di model/tabel tetapi tanpa deskripsi pemesanan.
- #13/#14 Pipette stand: aksesori pasif → tanpa INSTRUMENT_WARRANTY. Tipe baru "Pipette Stand". #14 dinamai dengan bentuk dan nomor katalog agar berbeda dari BK-PS001.
- #15 E-Pipette: presisi BK-EP300 "≤0.4%≤0.7%≤0.80%" ditulis apa adanya.
- #16 RE-201D–RE-5003: tabel colspan dipetakan per model (katup, vakum, stroke, daya, rangka, pelat, catu daya, kemasan). Explosion-proof opsional.
- #17 Judul sumber "Electonic Pipette" (typo); model = nomor katalog 7016201001–004.
- #18 Halaman berjudul "12-channel Adjustable Volume Pipettes" dengan slug toppette-mechanical-pipettes; baris Model sumber berisi nama seri, bukan kode. Nomor katalog TopPette dan MicroPette Plus dicantumkan berpasangan sesuai tabel.
- #19 Teks sumber berisi sisipan "aBK-EA500utoclaved" (kesalahan ketik pada halaman); diabaikan.
- #20 Kolom "Test Volume" sumber tergabung tanpa pemisah (mis. "1051", "20102") — dibaca sebagai 10/5/1, 20/10/2, dst. Ukuran kemasan BK-12P50 tertulis "5603*60*280" (typo; dibaca 560×360×280). Hanya kolom presisi tersedia (tanpa akurasi).
- #21 TopPette 8-Channel: klaim kalibrasi "EN/lSO8655" dari daftar fitur sumber.
- #22 MicroPette Plus Fixed: baris Model sumber "7030302018" berbeda dengan tabel "7010302018–7010302029" (PERLU VERIFIKASI); dipakai nomor tabel. Galat acak berlabel "(Inaccuracy)" di sumber. Nilai galat identik dengan TopPette Fixed (#25).
- #24 Single Channel Fixed Pipettes: baris Model sumber hanya "Single Channel Fixed Pipette"; dinamai dengan rentang nomor katalog. Klaim "EN/SO8655" (typo sumber) dari daftar fitur.
- #26 Qpette Fixed: tabel memuat 8 kode (tanpa 021/025); colspan tabel galat sumber tidak rata tetapi nilai terbaca berurutan.
- #27 MicroPette Plus Adjustable: baris Model "7010301001" vs tabel "7010331001…" (PERLU VERIFIKASI; dipakai tabel). Tabel mencantumkan 1–10 ml (7042301244), sedangkan catatan di halaman #29 menyatakan "1~10ml is not available for micropette plus autoclaveable pipettes" — kontradiksi sumber, PERLU VERIFIKASI.
- #28 Classic BK-AP: klaim tahan benturan/UV/korosi kimia berasal dari daftar fitur sumber (ditandai "menurut sumber").
- **DUPLIKAT DILEWATI** #29 TopPette-Mechanical Single-channel Adjustable Volume Pipettes (/product/toppette-mechanical-single-channel-adjustable-volume-pipettes): produk TopPette single-channel sudah ada sebagai produk DLAB per volume (product-01 … product-09, Cat. No. 7010101001/004/005/006/008/009/011/014/017). 8 dari 11 nomor katalog di halaman BIOBASE identik dengan produk DLAB dan nilai galatnya sama (mis. 7010101009 20–200 µl: ±0,6%/1,2 µl; 0,15%/0,3 µl). Tiga varian halaman BIOBASE yang belum ada di katalog: 7010101016 (200–1000 µl), 7010101045 (0,5–5 ml), 7010101044 (1–10 ml) — tidak ditambahkan agar tidak membuat entri ganda lintas brand; PERLU KEPUTUSAN apakah ditambahkan sebagai varian DLAB.
- #34 Small Capacity RE: tabel tidak menunjukkan perbedaan antara RE-2000A, RE-2000B, dan RE-2000E selain berat kotor (A/B 25 kg, E 23 kg) — PERLU VERIFIKASI. Aksesori standar "500ml recycling bottle" bertentangan dengan labu penampung 1 L untuk RE-2000A/B/E. Fitur "Sealing and host automatically" ditulis apa adanya.
- #35 ExRE: tipe "Industrial Rotary Evaporator" (sudah ada di katalog) untuk kapasitas 10–50 L explosion-proof. Model ExRE berbeda dari RE-1002/2002/5003 (#16) meskipun dimensi sama; berat kotor berbeda.
- #36 RE 100-Pro: model tertulis dengan spasi "RE 100-Pro". Klaim kondensor paten dan "high recovery rate" ditandai "menurut sumber".
- #38 MX-Mini: judul "Mini Vortex Mixer"; model dari field model.
- #39 VM25/VM25D: ukuran kemasan 580×410×560 mm dan berat kotor 19,2 kg berlaku untuk kedua model (kemungkinan karton isi banyak) — ditulis apa adanya.
- #40 MX-S/MX-F: tabel menulis kecepatan MX-F "0~3000rpm" sedangkan fitur menyebut tetap 3000 rpm — keduanya dicatat. Tabel aksesori opsional menulis MX-S "(0~2500rpm)". Fitur "aluminum-east" dibaca aluminium cor.
- #42 Online Homogenizer: judul tanpa model; model dari field model.
- #43 D-160: model D-160/5 dan D-160/10; nilai "{cs2}" pada kolom D-160/10 menunjukkan sel tabel ganda pada sumber. Fitur menyebut shaft 316L, tabel menyebut SS316 — keduanya dicatat (spesifikasi memakai tabel).
- #44 BFH-01/02: judul "Homogenizer" (slug sterile-homogenizer); tipe Aseptic Homogenizer (sudah ada di katalog).
- #46 Shoe Cover Dispenser: tercantum di subkategori "dispenser" sumber tetapi bukan alat penanganan cairan; diklasifikasi menurut fungsi → Alat Lab › Peralatan Keselamatan Kerja › Shoe Cover Dispenser (tipe baru).
- #47 High Speed Disperser: tercantum di subkategori "dispenser" sumber; diklasifikasi Alat Pencampur › High Speed Disperser (tipe baru). Tidak ada data dimensi produk/berat bersih.
- #48 Model tertulis "BJPX-VW" (dengan karakter zero-width di sumber); berbeda dari BJPX-VW1 (#0): rangka ABS, kontrol sensor tekanan, timer.
- #51 Rotating Mixer: tabel menulis motor MX-RD-Pro "DC motor" (sel digabung dengan MX-RD-E), sedangkan seri RL-Pro memakai brushless — ditulis sesuai tabel.
- #53 MX-T6: nomor item MX-T6-S "8011312000" berawalan berbeda dari MX-T6-Pro "8031312100" — ditulis sesuai sumber.
- #54 Baris Model sumber "BK-V5S", judul dan tabel "BK-VX5S" — dipakai BK-VX5S (PERLU VERIFIKASI). Tabel mode kerja "Point vibration" vs fitur "momentary and continuous". Tidak ada data daya.
- #55 Multi-Tube Vortex Mixer: judul tanpa model; model BHY-2500 dari field model.
- #56 D-200: dua nomor item dipetakan ke set blade 1/2 di tabel, tetapi tabel "Optional Accessories" juga mencantumkan kedua blade sebagai opsional — status standar/opsional PERLU VERIFIKASI.
- #57 BH-2000: ukuran kemasan dan berat kotor masing-masing dua nilai (dua koli). "Minimum Immersion Depth 150~300mm" ditulis apa adanya. Satuan viskositas working head tidak disebutkan sumber.
- #58 RE-5000: halaman tanpa baris Model (model dari judul/tabel). "Condenser Size 19# standard size" ditulis sesuai sumber. Pompa vakum SHZ-DIII dan chiller DLSB-5/20 dicantumkan sebagai "yang sesuai", bukan kelengkapan.
- #59 Stomacher Blender: halaman tanpa baris Model (model BK-SHG04/05 dari tabel). Teks aplikasi menyebutnya "Sterile Homogenizer". Berbeda dari BFH-01/02 (#44): program 8 segmen, prompt suara, suhu RT–80 °C, ukuran 460×250×330 mm.


## Pengujian

- `tsc --noEmit` lolos; pemeriksaan ID/slug/nama/model ganda lolos.
- 1580 produk lama identik (isi dan urutan) dengan snapshot sebelum merge; total katalog 1639.
- Pencarian per model, nama, kata kunci, filter tipe/subkategori, dan halaman subkategori menampilkan seluruh 59 produk baru; manifest cocok dengan ID, nama, dan path gambar.
