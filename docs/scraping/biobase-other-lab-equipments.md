# Scraping BIOBASE — Other Lab Equipments

- **Sumber kategori:** https://www.biobase.com/product-list/other-lab-equipments (seluruh halaman daftar + 17 subkategori sumber: shaker, stirrer, water-purifier, gas-generator, peristaltic-pump, ultrasonic-cleaner, dehumidifier, cleanroom-panels, safety-storage-cabinet, automatic-medical-sealer, high-frequency-heat-sealer, vacuum-pump, water-distiller, jar-tester, jacketed-glass-reactor, mouse-cage, liquid-nitrogen-tank). Gabungan = 193 URL produk unik.
- **Tanggal scraping:** 12 November 2026
- **ID:** product-1698 – product-1887 (array `biobaseOtherLabSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs other-lab` (manifest `scripts/data/biobase-other-lab-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk ditemukan | 193 |
| Halaman detail berhasil diekstraksi | 193 |
| Produk ditambahkan | 190 |
| Model/varian teridentifikasi (dalam 190 produk) | ±518 |
| Duplikat dilewati | 3 (1 katalog, 2 dalam batch) |
| Gagal diproses | 0 |
| Jenis produk (productType) | 74 |
| Produk tanpa INSTRUMENT_WARRANTY | 36 |

Per subkategori arthalabs: Alat Lab › Alat Laboratorium Umum 49, Alat Lab › Alat Pencampur 48, Alat Lab › Pemurnian Air 30, Alat Lab › Instrumen Analitik 18, Alat Lab › Alat Penanganan Cairan 11, Alat Lab › Peralatan Keselamatan Kerja 7, Alat Lab › Persiapan Sampel 5, Alat Lab › Sterilisasi 4, Alat Lab › Water Bath 3, Alat Lab › Pendinginan & Penyimpanan 3, Alat Kesehatan › Alat Sterilisasi Medis 3, Alat Kesehatan › Alat Pemantauan Pasien 3, Alat Lab › Alat Pemanas 2, Alat Lab › Alat Pendingin & Pengering Beku 1, Alat Lab › Inkubator 1, Alat Lab › Alat Timbang 1, Alat Lab › Sentrifugasi 1.

Tidak ada subkategori baru. Semua produk diklasifikasikan menurut fungsi ke subkategori yang sudah ada (tidak memakai "Other Lab Equipments" sebagai subkategori). Intro halaman Alat Laboratorium Umum, Alat Pencampur, dan Pemurnian Air diperluas.

Tanpa INSTRUMENT_WARRANTY (aksesori, bahan habis pakai, perabot, lemari pasif, rak, manifold, panel cleanroom, tangki LN2, kandang): product-1709, product-1711, product-1712, product-1713, product-1714, product-1715, product-1741, product-1742, product-1743, product-1771, product-1779, product-1811, product-1812, product-1833, product-1845, product-1846, product-1849, product-1852, product-1853, product-1854, product-1855, product-1856, product-1857, product-1858, product-1859, product-1860, product-1865, product-1871, product-1874, product-1875, product-1876, product-1880, product-1882, product-1883, product-1884, product-1885.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | Garansi instrumen | URL |
|---|---|---|---|---|---|
| product-1698 | Automatic Laser Nanoparticle Size Analyzer BPSA-N9 | BPSA-N9 | Alat Lab › Instrumen Analitik › Nano Particle Size Analyzer | Ya | [sumber](https://www.biobase.com/product/automatic-laser-nanoparticle-size-analyzer) |
| product-1699 | Automatic Laser Particle Size Analyzer BPSA Series | BPSA-2020L / BPSA-5100H / BPSA-5200H / BPSA-6100C / BPSA-6100D | Alat Lab › Instrumen Analitik › Laser Particle Size Analyzer | Ya | [sumber](https://www.biobase.com/product/automatic-laser-particle-size-analyzer) |
| product-1700 | Digital 3D Rocking Shaker BK-YC20D | BK-YC20D | Alat Lab › Alat Pencampur › 3D Shaker | Ya | [sumber](https://www.biobase.com/product/digital-3d-rocking-shaker) |
| product-1701 | Automatic Printing Medical Sealer MS101-PD / MS101-T / MS101-TT | MS101-PD / MS101-T / MS101-TT | Alat Lab › Sterilisasi › Medical Sealer | Ya | [sumber](https://www.biobase.com/product/printing-medical-sealer) |
| product-1702 | Automatic Medical Sealer MS100-L | MS100-L | Alat Lab › Sterilisasi › Medical Sealer | Ya | [sumber](https://www.biobase.com/product/automatic-medical-sealer) |
| product-1703 | Automatic Medical Sealer MS-10 / MS-30P | MS-10 / MS-30P | Alat Lab › Sterilisasi › Medical Sealer | Ya | [sumber](https://www.biobase.com/product/automatic-medical-sealer-ms-10-ms-30p) |
| product-1704 | Manual Medical Sealer MS-H1 | MS-H1 | Alat Lab › Sterilisasi › Medical Sealer | Ya | [sumber](https://www.biobase.com/product/manual-medical-sealer-ms-h1) |
| product-1705 | Blood Bag Tube Sealer BK-HSI / BK-HSII | BK-HSI / BK-HSII | Alat Lab › Alat Penanganan Cairan › Tube Sealer | Ya | [sumber](https://www.biobase.com/product/fully-automatic-high-frequency-heat-sealer-bk-hsi-bk-hsii) |
| product-1706 | High Frequency Heat Sealer BJPX-PR / BJPX-PR-II | BJPX-PR / BJPX-PR-II | Alat Lab › Alat Penanganan Cairan › Tube Sealer | Ya | [sumber](https://www.biobase.com/product/high-frequency-heat-sealer-bjpx-pr) |
| product-1707 | Handheld Blood Bag Tube Sealer BK-HS01 | BK-HS01 | Alat Lab › Alat Penanganan Cairan › Tube Sealer | Ya | [sumber](https://www.biobase.com/product/automatic-handheld-high-frequency-heat-sealer) |
| product-1708 | Tissue Grinding Machine BK-24S / BK-48S / BK-96S / BK-96LS / BK-96LDS | BK-24S / BK-48S / BK-96S / BK-96LS / BK-96LDS | Alat Lab › Persiapan Sampel › Tissue Grinder | Ya | [sumber](https://www.biobase.com/product/grinding-machine) |
| product-1709 | Gas Cylinder Cabinet BKSC-1Q / BKSC-2Q / BKSC-3Q | BKSC-1Q / BKSC-2Q / BKSC-3Q | Alat Lab › Peralatan Keselamatan Kerja › Gas Cylinder Cabinet | Tidak | [sumber](https://www.biobase.com/product/gas-cylinder-cabinet) |
| product-1710 | Flammable & Toxic Substances Integrated Storage Cabinet CSC-1840Y / CSC-1840B | CSC-1840Y / CSC-1840B | Alat Lab › Peralatan Keselamatan Kerja › Chemical Storage Cabinet | Ya | [sumber](https://www.biobase.com/product/flammable-toxic-substances-integrated-storage-cabinet) |
| product-1711 | Toxic Chemical Storage Cabinet CSC-12D – CSC-90D | CSC-12D / CSC-22D / CSC-30D / CSC-45D / CSC-60D / CSC-90D | Alat Lab › Peralatan Keselamatan Kerja › Chemical Storage Cabinet | Tidak | [sumber](https://www.biobase.com/product/toxic-chemical-storage-cabinet) |
| product-1712 | Strong Acid & Alkali Storage Cabinet BABC-4P – BABC-90P | BABC-4P / BABC-12P / BABC-20P / BABC-28P / BABC-30P / BABC-45P / BABC-60P / BABC-90P | Alat Lab › Peralatan Keselamatan Kerja › Chemical Storage Cabinet | Tidak | [sumber](https://www.biobase.com/product/strong-acid-alkali-storage-cabinet) |
| product-1713 | Weak Acid and Alkali Chemicals Storage Cabinet BKSC-B Series | BKSC-4B / BKSC-12B / BKSC-22B / BKSC-30B / BKSC-45B / BKSC-60B / BKSC-90B | Alat Lab › Peralatan Keselamatan Kerja › Chemical Storage Cabinet | Tidak | [sumber](https://www.biobase.com/product/weak-acid-and-alkali-chemicals-storage-cabinet) |
| product-1714 | Combustible Chemicals Storage Cabinet BKSC-R Series | BKSC-4R / BKSC-12R / BKSC-22R / BKSC-30R / BKSC-45R / BKSC-60R / BKSC-90R | Alat Lab › Peralatan Keselamatan Kerja › Chemical Storage Cabinet | Tidak | [sumber](https://www.biobase.com/product/combustible-chemicals-storage-cabinet-bksc-r) |
| product-1715 | Flammable Chemicals Safety Storage Cabinet BKSC-Y Series | BKSC-4Y / BKSC-12Y / BKSC-22Y / BKSC-30Y / BKSC-45Y / BKSC-60Y / BKSC-90Y | Alat Lab › Peralatan Keselamatan Kerja › Chemical Storage Cabinet | Tidak | [sumber](https://www.biobase.com/product/safety-storage-cabinet-bksc-y) |
| product-1716 | Dispensing Peristaltic Pump DPP Series | DPP-BT100FC / DPP-BT300FC / DPP-BT600FC | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/dispensing-peristaltic-pump-dpp-series) |
| product-1717 | Intelligent Flow Rate Peristaltic Pump FPP Series | FPP-BT100LC / FPP-BT300LC / FPP-BT600LC | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/intelligent-flow-rate-peristaltic-pump-fpp-series) |
| product-1718 | Standard Peristaltic Pump SPP Series | SPP-BT100M / SPP-BT300M / SPP-BT600M | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/standard-peristaltic-pump-spp-series) |
| product-1719 | Dispensing Peristaltic Pump DPP-100-BF / DPP-300-BF / DPP-600-BF | DPP-100-BF / DPP-300-BF / DPP-600-BF | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/dispensing-peristaltic-pump-bk-t100-bf) |
| product-1720 | Standard Peristaltic Pump SPP-100-2J / SPP-300-2J | SPP-100-2J / SPP-300-2J | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/standard-peristaltic-pump-bkt-100-2j) |
| product-1721 | Laboratory Diaphragm Vacuum Pump GM Series | GM-0.20 / GM-0.5II / GM-0.5IIP / GM-0.5 / GM-0.5P / GM-0.33II / GM-0.33IIP / GM-1.0 / GM-1.0P | Alat Lab › Alat Laboratorium Umum › Diaphragm Vacuum Pump | Ya | [sumber](https://www.biobase.com/product/biobase-gm-020-gm-05-gm-05-gm-033-gm-10-laboratory-vacuum-pump) |
| product-1722 | Automatic Intelligent Distillation Apparatus BBD-F600 | BBD-F600 | Alat Lab › Persiapan Sampel › Distillation Apparatus | Ya | [sumber](https://www.biobase.com/product/automatic-intelligent-distillation-apparatus) |
| product-1723 | Hotplate Magnetic Stirrer BK-MS400 | BK-MS400 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-bk-ms400) |
| product-1724 | Refrigerated Water Bath Constant Temperature Shaker RSWB-30C / RSWB-30R | RSWB-30C / RSWB-30R | Alat Lab › Water Bath › Shaking Water Bath | Ya | [sumber](https://www.biobase.com/product/refrigeraterefrigerated-water-bath-constant-temperature-shakerd-water-bath-constant-temperature-shaker) |
| product-1725 | Ultrapure Water Purifier BK-UP-12V (Customized) | BK-UP-12V | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/ultrapuer-water-purifier) |
| product-1726 | Laboratory Water Purifier SCSJ-II-300LF / SCSJ-II-600LF / SCSJ-II-1000LF | SCSJ-II-300LF / SCSJ-II-600LF / SCSJ-II-1000LF | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-water-purifier) |
| product-1727 | Magnetic Stirring Water Bath MSW-101S | MSW-101S | Alat Lab › Water Bath › Magnetic Stirring Water Bath | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-df-101s) |
| product-1728 | Magnetic Stirring Water Bath MSW-SCG1 – MSW-SCG8 | MSW-SCG1 / MSW-SCG2 / MSW-SCG4 / MSW-SCG6 / MSW-SCG8 | Alat Lab › Water Bath › Magnetic Stirring Water Bath | Ya | [sumber](https://www.biobase.com/product/magnetic-stirring-water-bath) |
| product-1729 | Pure Water Hydrogen Generator HGC-200 / HGC-300 / HGC-600 | HGC-200 / HGC-300 / HGC-600 | Alat Lab › Alat Laboratorium Umum › Hydrogen Generator | Ya | [sumber](https://www.biobase.com/product/biobase-hgc-series-portable-pure-water-hho-hydrogen-generator-hydrogen) |
| product-1730 | Refrigerated and Heating Circulator BJPX-DL Series | BJPX-DL5/10 / BJPX-DL5/20 / BJPX-DL10/10 / BJPX-DL10/10-L / BJPX-DL10/20 | Alat Lab › Alat Pendingin & Pengering Beku › Refrigerated Circulator | Ya | [sumber](https://www.biobase.com/product/refrigerated-and-heating-circulator) |
| product-1731 | Laboratory Water Purifier SCSJ-II-120LPro / SCSJ-II-150LPro / SCSJ-II-200LPro | SCSJ-II-120LPro / SCSJ-II-150LPro / SCSJ-II-200LPro | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-water-purifier-scsj-ii-120lpro-scsj-ii-150lpro-scsj-ii-200lpro) |
| product-1732 | Laboratory Water Purifier SCSJ-II-80LPro / SCSJ-II-100LPro | SCSJ-II-80LPro / SCSJ-II-100LPro | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-water-purifier-scsj-ii-80lpro-scsj-ii-100lpro) |
| product-1733 | Jar Tester BJT-4 / BJT-6 | BJT-4 / BJT-6 | Alat Lab › Alat Laboratorium Umum › Flocculation Tester | Ya | [sumber](https://www.biobase.com/product/jar-tester) |
| product-1734 | Nitrogen & Hydrogen & Air Generator NHA-300G / NHA-300II | NHA-300G / NHA-300II | Alat Lab › Alat Laboratorium Umum › Gas Generator | Ya | [sumber](https://www.biobase.com/product/biobase-nha-300-nitrogen-hydrogen-air-generator) |
| product-1735 | Laboratory Nitrogen Generator NG-300II / NG-500II / NG-300P / NG-500P | NG-300II / NG-500II / NG-300P / NG-500P | Alat Lab › Alat Laboratorium Umum › Nitrogen Generator | Ya | [sumber](https://www.biobase.com/product/biobase-ng-300-ng-300h-ng-500-ng-500h-laboratory-nitrogen-generator) |
| product-1736 | Hydrogen Generator HG-300II / HG-500II | HG-300II / HG-500II | Alat Lab › Alat Laboratorium Umum › Hydrogen Generator | Ya | [sumber](https://www.biobase.com/product/hydrogen-generator-hg-300ii-hg-500ii) |
| product-1737 | Hydrogen Generator BK-HYG-600P | BK-HYG-600P | Alat Lab › Alat Laboratorium Umum › Hydrogen Generator | Ya | [sumber](https://www.biobase.com/product/hydrogen-generator-bk-hyg-500a-bk-hyg-600p) |
| product-1738 | Hydrogen Generator BK-HYG-300P | BK-HYG-300P | Alat Lab › Alat Laboratorium Umum › Hydrogen Generator | Ya | [sumber](https://www.biobase.com/product/hydrogen-generator-bk-hyg-300p) |
| product-1739 | QP-Eco Series Nitrogen Generator NG-EcoP15 (Customized) | NG-EcoP15 | Alat Lab › Alat Laboratorium Umum › Nitrogen Generator | Ya | [sumber](https://www.biobase.com/product/qp-eco-series-nitrogengenerators) |
| product-1740 | Water Circulating Vacuum Pump SHZ-DIII / SHZ-95B | SHZ-DIII / SHZ-95B | Alat Lab › Alat Laboratorium Umum › Water Circulating Vacuum Pump | Ya | [sumber](https://www.biobase.com/product/water-circulating-vacuum-pump) |
| product-1741 | Manifolds Vacuum Filtration MVF Series | MVF-1G / MVF-1S / MVF-3G / MVF-3S / MVF-6G / MVF-6S | Alat Lab › Alat Laboratorium Umum › Filtration Manifold | Tidak | [sumber](https://www.biobase.com/product/manifolds-vacuum-filtration) |
| product-1742 | Freezer Racks BK-LD Series (Stainless Steel) | BK-LD6 / BK-LD8 / BK-LD10 / BK-LD4X3 / BK-LD4X4 / BK-LD5X3 / BK-LD5X4 / BK-LD5X5 / BK-LD6X2 / BK-LD6X3 / BK-LD7X5 | Alat Lab › Pendinginan & Penyimpanan › Freezer Rack | Tidak | [sumber](https://www.biobase.com/product/vertical-freezer-rack) |
| product-1743 | Magnetic Stirrer Optional Accessories | Aksesori magnetic stirrer (Cat. No. 18900006 – 18101009) | Alat Lab › Alat Pencampur › Magnetic Stirrer Accessory | Tidak | [sumber](https://www.biobase.com/product/magnetic-stirrer-optional-accessories) |
| product-1744 | Multi-Position Magnetic Stirrer MS-M-S10 / MS-H-S10 / 84-1 / 524G / H01-1D | MS-M-S10 / MS-H-S10 / 84-1 (4 positions) / 84-1 (6 positions) / 524G / H01-1D | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/multi-position-magnetic-stirrer) |
| product-1745 | Multi-Position Magnetic Stirrer BK-ST6 | BK-ST6 | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/multi-position-hotplate-magnetic-stirrer) |
| product-1746 | Magnetic Stirrer MS-S / MS-PA / MS-PB | MS-S / MS-PA / MS-PB (Item No. 8030211000 / 8030284200 / 8030294000) | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/magnetic-stirrer-ms-series) |
| product-1747 | Magnetic Stirrer BK-ST20L | BK-ST20L | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/magnetic-stirrer-bk-st20l) |
| product-1748 | Mini Magnetic Stirrer BJPX-SC11-MN | BJPX-SC11-MN | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/mini-magnetic-stirrer-bjpx-sc11-mn) |
| product-1749 | Magnetic Stirrer BK-ST1 | BK-ST1 | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/magnetic-stirrer-bk-st1) |
| product-1750 | Magnetic Stirrer Ecostir-E | Ecostir-E | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-ecostir-e) |
| product-1751 | Hotplate Magnetic Stirrer BS-2H / BS-3H / BS-4H / BS-4HC | BS-2H / BS-3H / BS-4H / BS-4HC | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer) |
| product-1752 | Hotplate Magnetic Stirrer MS Series (MS7-H550 / MS-H / MS-H280) | MS7-H550-Pro / MS7-H550-S / MS-H-ProA / MS-H-Prot / MS-H-S / MS-H280-Pro | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-ms-series) |
| product-1753 | Hotplate Magnetic Stirrer MYP11-2 / MYP11-2A / SH05-3G / X85-2 / X85-2S | MYP11-2 / MYP11-2A / SH05-3G / X85-2 / X85-2S | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-myp-series) |
| product-1754 | Hotplate Magnetic Stirrer BJPX-SC11-Pro | BJPX-SC11-Pro | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-bjpx-sc11-pro) |
| product-1755 | Syphilis Orbital Shaker BJPX-SMD | BJPX-SMD | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/syphilis-orbital-shaker) |
| product-1756 | Table Top Large Capacity Shaker BJPX-SZ10 / BJPX-SZ11 | BJPX-SZ10 / BJPX-SZ11 | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/table-top-large-capacity-shaker-bjpx-sz10) |
| product-1757 | Orbital Shaker SK-O10 | SK-O10 | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/orbital-shaker-sk-o10) |
| product-1758 | Orbital Shaker SK-O180-S | SK-O180-S (Item No. 8072210201 / 8072210300) | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/orbital-shaker-sk-o180-s) |
| product-1759 | Magnetic Stirrer 98-2 / H03-A / 85-1 / 85-2A / 90-1 / 90-1B / 96-1 / H01-2 | 98-2 / H03-A / 85-1 / 85-2A / 90-1 / 90-1B / 96-1 / H01-2 | Alat Lab › Alat Pencampur › Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/magnetic-stirrer) |
| product-1760 | Decolorization Shaker SK-D700 / SK-R800 / SK-O900 / SK-L108 | SK-D700 / SK-R800 / SK-O900 / SK-L108 | Alat Lab › Alat Pencampur › Decolorization Shaker | Ya | [sumber](https://www.biobase.com/product/decolorization-shaker-bjpx-k700-bjpx-k800-bjpx-k900-bjpx-ts108) |
| product-1761 | Ultrasonic Cleaner UC-D / UC-J Series | UC-18D / UC-24D / UC-36D / UC-48D / UC-60D / UC-18J / UC-24J / UC-36J / UC-48J / UC-60J | Alat Lab › Alat Laboratorium Umum › Ultrasonic Cleaner | Ya | [sumber](https://www.biobase.com/product/ultrasonic-cleaner) |
| product-1762 | Ultrasonic Cleaner UC-AD Series | UC-18AD / UC-24AD / UC-36AD / UC-48AD / UC-60AD | Alat Lab › Alat Laboratorium Umum › Ultrasonic Cleaner | Ya | [sumber](https://www.biobase.com/product/ultrasonic-cleaner-bk-ad-series) |
| product-1763 | Ultrasonic Cleaner UC-VAD Series | UC-18VAD / UC-24VAD / UC-36VAD / UC-48VAD / UC-60VAD | Alat Lab › Alat Laboratorium Umum › Ultrasonic Cleaner | Ya | [sumber](https://www.biobase.com/product/ultrasonic-cleaner-bk-vad-series) |
| product-1764 | Electric Steam Generator BK-ZFQ-96 / BK-ZFQ-120 | BK-ZFQ-96 / BK-ZFQ-120 | Alat Lab › Alat Laboratorium Umum › Steam Generator | Ya | [sumber](https://www.biobase.com/product/electric-steam-generator) |
| product-1765 | Simple Steam Generator BK-ZFQ-Y90 | BK-ZFQ-Y90 | Alat Lab › Alat Laboratorium Umum › Steam Generator | Ya | [sumber](https://www.biobase.com/product/simple-steam-generator-bk-zfq-y90) |
| product-1766 | Oxygen Production System BSZY-3 / BSZY-6 / BSZY-10 | BSZY-3 / BSZY-6 / BSZY-10 | Alat Lab › Alat Laboratorium Umum › Gas Generator | Ya | [sumber](https://www.biobase.com/product/oxygen-production-system) |
| product-1767 | Auto-control Electric-heating Water Distiller WD-A5 / WD-A10 / WD-A20 | WD-A5 / WD-A10 / WD-A20 | Alat Lab › Pemurnian Air › Water Distiller | Ya | [sumber](https://www.biobase.com/product/auto-control-electric-heating-water-distiller) |
| product-1768 | Electric-heating Water Distiller WD-5 / WD-10 / WD-20 | WD-5 / WD-10 / WD-20 | Alat Lab › Pemurnian Air › Water Distiller | Ya | [sumber](https://www.biobase.com/product/biobase-wd-5-electric-heating-water-distillation-distiller-system) |
| product-1769 | Separatory Funnel Shaker BK-SFS-2LX6 / BK-SFS-2LX8 | BK-SFS-2LX6 / BK-SFS-2LX8 | Alat Lab › Alat Pencampur › Separatory Funnel Shaker | Ya | [sumber](https://www.biobase.com/product/separatory-funnel-shaker-bk-sfs-2lx6-bk-sfs-2lx8) |
| product-1770 | Separatory Funnel Shaker BK-VS06 / BK-VS08 / BK-VS10 | BK-VS06 / BK-VS08 / BK-VS10 | Alat Lab › Alat Pencampur › Separatory Funnel Shaker | Ya | [sumber](https://www.biobase.com/product/separatory-funnel-shaker) |
| product-1771 | Solvent Filtration Apparatus SFA-50.1L / SFA-50.2L / SFA-50.PT | SFA-50.1L / SFA-50.2L / SFA-50.PT | Alat Lab › Persiapan Sampel › Solvent Filtration Apparatus | Tidak | [sumber](https://www.biobase.com/product/solvent-filtration-apparatus) |
| product-1772 | Industrial Dehumidifier BKDH-6.8DT / BKDH-12KT / BKDH-15KT / BKDH-20KT | BKDH-6.8DT / BKDH-12KT / BKDH-15KT / BKDH-20KT | Alat Lab › Alat Laboratorium Umum › Dehumidifier | Ya | [sumber](https://www.biobase.com/product/industrial-dehumidifier) |
| product-1773 | Tissue Grinding Machine BHY2 | BHY2 | Alat Lab › Persiapan Sampel › Tissue Grinder | Ya | [sumber](https://www.biobase.com/product/tissue-grinding-machine) |
| product-1774 | Laser Dust Particle Counter CLJ-2803 | CLJ-2803 | Alat Lab › Instrumen Analitik › Particle Counter | Ya | [sumber](https://www.biobase.com/product/laser-dust-particle-counter-clj-2803) |
| product-1775 | Jacketed Glass Reactor JGR-1L s.d. JGR-50L | JGR-1L / JGR-2L / JGR-3L / JGR-5L / JGR-10L / JGR-20L / JGR-30L / JGR-50L | Alat Lab › Alat Laboratorium Umum › Jacketed Glass Reactor | Ya | [sumber](https://www.biobase.com/product/jacketed-glass-reactor) |
| product-1776 | Commercial Dehumidifier BKDH-890D / BKDH-8138D | BKDH-890D / BKDH-8138D | Alat Lab › Alat Laboratorium Umum › Dehumidifier | Ya | [sumber](https://www.biobase.com/product/commercial-dehumidifier) |
| product-1777 | Home Dehumidifier BKDH-850D / BKDH-860D / BKDH-860E | BKDH-850D / BKDH-860D / BKDH-860E | Alat Lab › Alat Laboratorium Umum › Dehumidifier | Ya | [sumber](https://www.biobase.com/product/home-dehumidifier-bkdh-850d-bkdh-860d-bkdh-860e) |
| product-1778 | Home Dehumidifier BKDH-820E / BKDH-830E | BKDH-820E / BKDH-830E | Alat Lab › Alat Laboratorium Umum › Dehumidifier | Ya | [sumber](https://www.biobase.com/product/home-dehumidifier) |
| product-1779 | Water Purifier Consumables | Consumables untuk seri SCSJ, BK-DI, BK-UP, BKSROEZ, BK-SFS | Alat Lab › Pemurnian Air › Water Purifier Consumable | Tidak | [sumber](https://www.biobase.com/product/water-purifier-consumables) |
| product-1780 | Laboratory Water Purifier SCSJ-II-20L / SCSJ-II-30L / SCSJ-II-40L | SCSJ-II-20L / SCSJ-II-30L / SCSJ-II-40L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifier-laboratory-scsj-ii-20l-scsj-ii-30l-scsj-ii-40l) |
| product-1781 | Laboratory Water Purifier SCSJ-II-120L / SCSJ-II-150L / SCSJ-II-200L | SCSJ-II-120L / SCSJ-II-150L / SCSJ-II-200L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-water-purifier-scsj-ii-120l-scsj-ii-150l-scsj-ii-200l) |
| product-1782 | Laboratory Water Purifier SCSJ-II-60L / SCSJ-II-60LZ / SCSJ-II-80L / SCSJ-II-100L | SCSJ-II-60L / SCSJ-II-60LZ / SCSJ-II-80L / SCSJ-II-100L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-water-purifier-scsj-ii-60l-scsj-ii-80l-scsj-ii-100l) |
| product-1783 | Overhead Stirrer OS40-S / OS20-S / OS40-Pro / OS20-Pro | OS40-S / OS20-S / OS40-Pro / OS20-Pro | Alat Lab › Alat Pencampur › Overhead Stirrer | Ya | [sumber](https://www.biobase.com/product/overhead-stirrer) |
| product-1784 | Laboratory Water Purifier SCSJ-10D / SCSJ-20D / SCSJ-30D | SCSJ-10D / SCSJ-20D / SCSJ-30D | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifierautomatic-rodl-water-10lh-20lh-30lh) |
| product-1785 | Ultrapure Water Purifier SCSJ-40D / SCSJ-60D / SCSJ-120D / SCSJ-40U / SCSJ-60U / SCSJ-120U | SCSJ-40D / SCSJ-60D / SCSJ-120D / SCSJ-40U / SCSJ-60U / SCSJ-120U | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifierautomatic-rodiultra-pure-water-4060120lh) |
| product-1786 | Ultrapure Water Purifier SCSJ-10L/20L/30L, SCSJ-F, SCSJ-V dan SCSJ-VF Series | SCSJ-10L / SCSJ-20L / SCSJ-30L / SCSJ-10F / SCSJ-20F / SCSJ-30F / SCSJ-10V / SCSJ-20V / SCSJ-30V / SCSJ-10VF / SCSJ-20VF / SCSJ-30VF | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifierautomatic-roultra-pure-water) |
| product-1787 | Laboratory Water Purifier SCSJ-II 15 / SCSJ-II 30 | SCSJ-II 15 / SCSJ-II 30 | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifier-automatic-ro-water) |
| product-1788 | Laboratory Water Purifier SCSJ-III 15 / SCSJ-III 30 | SCSJ-III 15 / SCSJ-III 30 | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifier-automatic-rodi-water-scsj-iii-15-scsj-iii-30) |
| product-1789 | Laboratory Water Purifier SCSJ-V 45 / SCSJ-V 63 / SCSJ-V 94 / SCSJ-V 125 | SCSJ-V 45 / SCSJ-V 63 / SCSJ-V 94 / SCSJ-V 125 | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/biobase-scsj-45-scsj-63-lab-ro-machine-water-purifier-system) |
| product-1790 | Laboratory Water Purifier SCSJ-IV 45 / SCSJ-IV 63 / SCSJ-IV 94 / SCSJ-IV 125 | SCSJ-IV 45 / SCSJ-IV 63 / SCSJ-IV 94 / SCSJ-IV 125 | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifier-medium-type-automatic-ro-water-scsj-iv-45-scsj-iv-63-scsj-iv-94-scsj-iv-125) |
| product-1791 | Ultrapure Water Purifier SCSJ-VI / SCSJ-VII / SCSJ-VIII / SCSJ-IX | SCSJ-VI / SCSJ-VII / SCSJ-VIII / SCSJ-IX (45 / 63 / 94 / 125 L/jam) | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/water-purifier-medium-type-automatic-ultra-pure-water-scsj-vi-scsj-vii-scsj-viii-scsj-ix) |
| product-1792 | Laboratory Water Purifier SCSJ-II-300L / SCSJ-II-500L / SCSJ-II-1000L | SCSJ-II-300L / SCSJ-II-500L / SCSJ-II-1000L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-water-purifier-300lh-500lh-1000lh) |
| product-1793 | Water Softener BKRSY-500 / BK-WS1000 / BKRSY-1000 / BKRSY-2000 | BKRSY-500 / BK-WS1000 / BKRSY-1000 / BKRSY-2000 | Alat Lab › Pemurnian Air › Water Softener | Ya | [sumber](https://www.biobase.com/product/water-softener-bkrsd-500-bkrsd-1000-bkrsd-2000) |
| product-1794 | Constant Temperature Incubator Shaker BK-YC35 / BK-CIS30 | BK-YC35 / BK-CIS30 | Alat Lab › Inkubator › Shaking Incubator | Ya | [sumber](https://www.biobase.com/product/constant-temperature-incubator-shaker-bk-yc35-bk-cis30) |
| product-1795 | Decolorization Shaker SK-O900L / SK-L108L | SK-O900L / SK-L108L | Alat Lab › Alat Pencampur › Decolorization Shaker | Ya | [sumber](https://www.biobase.com/product/decolorization-shaker) |
| product-1796 | Table Top Capacity Shaker BK-YC20 | BK-YC20 | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/table-top-capacity-shaker-bk-yc20) |
| product-1797 | Orbital and Linear Shaker SK-O330-Pro / SK-L330-Pro / SK-O180-Pro / SK-L180-Pro | SK-O330-Pro / SK-L330-Pro / SK-O180-Pro / SK-L180-Pro (Item No. 8032220100 / 8032120100 / 8032210100 / 8032110100) | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/orbital-and-linear-shaker) |
| product-1798 | Table Top Shaker BK-YC30 | BK-YC30 | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/table-top-capacity-shaker-bk-yc30) |
| product-1799 | Standard Peristaltic Pump BT101S / BT301S / BT601S | BT101S / BT301S / BT601S | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/standard-peristaltic-pump-bt-s-series) |
| product-1800 | Flow Rate Peristaltic Pump BT101L / BT301L / BT601L | BT101L / BT301L / BT601L | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/flow-rate-peristaltic-pump-bt-l-series) |
| product-1801 | Dispensing Peristaltic Pump BT101F / BT301F / BT601F | BT101F / BT301F / BT601F | Alat Lab › Alat Penanganan Cairan › Peristaltic Pump | Ya | [sumber](https://www.biobase.com/product/dispensing-peristaltic-pump-bt-f-series) |
| product-1802 | Ultrasonic Cleaner Three Adjustable Frequencies Type UC-20ST s.d. UC-200STI | UC-20ST / UC-20STII / UC-30ST / UC-30STII / UC-50STII / UC-60STII / UC-70STII / UC-100ST / UC-100STII / UC-200ST / UC-200STI | Alat Lab › Alat Laboratorium Umum › Ultrasonic Cleaner | Ya | [sumber](https://www.biobase.com/product/ultrasonic-cleaner-three-adjustable-frequencies-type) |
| product-1803 | Ultrasonic Cleaner Single Frequency Type UC-A dan UC-S Series | UC-08A / UC-10A / UC-20A / UC-50A / UC-70A / UC-10S / UC-20S / UC-20SII / UC-30S / UC-30SII / UC-50S / UC-60S / UC-70S | Alat Lab › Alat Laboratorium Umum › Ultrasonic Cleaner | Ya | [sumber](https://www.biobase.com/product/ultrasonic-cleaner-single-frequency-type) |
| product-1804 | Ultrasonic Cleaner Double Adjustable Frequencies Type | UC-30SDG / UC-50SD / UC-60ST / UC-70ST / UC-20SD / UC-20SDII / UC-30SD / UC-30SDII | Alat Lab › Alat Laboratorium Umum › Ultrasonic Cleaner | Ya | [sumber](https://www.biobase.com/product/double-adjustable-frequencies-type) |
| product-1805 | Table Top Shaker SK-810 | SK-810 | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/table-top-shaker) |
| product-1806 | Table Top Shaker SK-852 / SK-872 / SK-882F | SK-852 / SK-872 / SK-882F | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/table-top-large-capacity-shaker) |
| product-1807 | Table Top Shaker SK-851 / SK-871 / SK-830F / SK-881F | SK-851 / SK-871 / SK-830F / SK-881F | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/table-top-small-capacity-shaker) |
| product-1808 | Hotplate Magnetic Stirrer MS-H-10 / MS-H-11 | MS-H-10 / MS-H-11 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-bjpx-sc10-bjpx-sc11) |
| product-1809 | Hotplate Magnetic Stirrer BJPX-SC10-2 | BJPX-SC10-2 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-bjpx-sc10-2) |
| product-1810 | Laboratory Pure Water System BKSROEZ-300 / BKSROEZ-500 / BKSROEZ-750 / BKSROEZ-1000 | BKSROEZ-300 / BKSROEZ-500 / BKSROEZ-750 / BKSROEZ-1000 | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-pure-water-system-bksroez-300-bksroez-500-bksroez-750-bksroez-1000) |
| product-1811 | Laboratory Chair BK-LC01 | BK-LC01 | Alat Lab › Alat Laboratorium Umum › Laboratory Chair | Tidak | [sumber](https://www.biobase.com/product/laboratory-chair-bk-lc01) |
| product-1812 | Saddle Chair BK-SC01 / BK-SC017 | BK-SC01 / BK-SC017 | Alat Lab › Alat Laboratorium Umum › Laboratory Chair | Tidak | [sumber](https://www.biobase.com/product/saddle-chair-bk-sc01) |
| product-1813 | Laboratory Water Purifier SCSJ-I-10L / SCSJ-I-15L | SCSJ-I-10L / SCSJ-I-15L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/biobase-scsj-10l-laboratory-desktop-ro-di-water-purifier) |
| product-1814 | Ultrapure Water Purifier BK-UP-40L / BK-UP-60L | BK-UP-40L / BK-UP-60L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/ultrapure-water-purifier-bk-up-40l-bk-up-60l) |
| product-1815 | Hotplate Magnetic Stirrer BK-MS280 / BK-MS340 | BK-MS280 / BK-MS340 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-bk-ms280) |
| product-1816 | Hotplate Magnetic Stirrer BK-MS120 | BK-MS120 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-bk-ms120) |
| product-1817 | Ultrapure Water Purifier BK-UP-20L / BK-UP-30L | BK-UP-20L / BK-UP-30L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/ultrapure-water-purifier-bk-up-20l-bk-up-30l) |
| product-1818 | Overhead Stirrer BJPX-OHS20 | BJPX-OHS20 | Alat Lab › Alat Pencampur › Overhead Stirrer | Ya | [sumber](https://www.biobase.com/product/overhead-stirrer-bjpx-ohs20) |
| product-1819 | IVC Cage System (Rat / Mouse / Guinea Pig / Rabbit) | BK-IVC-SL500 / BK-IVC-SL385 / BK-IVC-SL520 / BK-IVC-TL520 Series | Alat Lab › Alat Laboratorium Umum › IVC Cage System | Ya | [sumber](https://www.biobase.com/product/ivc-mouse-cage-system) |
| product-1820 | 3D and Rocking Shaker SK-D3309-Pro / SK-R330-Pro | SK-D3309-Pro / SK-R330-Pro (Item No. 8032422100 / 8032322100) | Alat Lab › Alat Pencampur › 3D Shaker | Ya | [sumber](https://www.biobase.com/product/3d-and-rocking-shaker) |
| product-1821 | Plant Canopy Analyzer PCA-PAR | PCA-PAR | Alat Lab › Instrumen Analitik › Plant Canopy Analyzer | Ya | [sumber](https://www.biobase.com/product/plant-canopy-analyzer-pca-par) |
| product-1822 | Hand-held Pesticide Residue Meter BK-NY1D | BK-NY1D | Alat Lab › Instrumen Analitik › Pesticide Residue Meter | Ya | [sumber](https://www.biobase.com/product/hand-held-pesticide-residue-meter) |
| product-1823 | Laser Dust Particle Counter CLJ-2083 / CLJ-2083S | CLJ-2083 / CLJ-2083S | Alat Lab › Instrumen Analitik › Particle Counter | Ya | [sumber](https://www.biobase.com/product/laser-dust-particle-counter-clj-2083) |
| product-1824 | Dental Water Purifier BKX-CS05 / BKX-CS10 | BKX-CS05 / BKX-CS10 | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/dental-water-purifier-bkx-cs05-bkx-cs10) |
| product-1825 | Dental Endoscope Aseptic Water Purifier BKRON-200 | BKRON-200 | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/dental-endoscope-aseptic-water-purifier) |
| product-1826 | High-value Consumables Cabinet CMC-01 | CMC-01 | Alat Lab › Alat Laboratorium Umum › Smart Consumables Cabinet | Ya | [sumber](https://www.biobase.com/product/high-value-consumables-cabinet) |
| product-1827 | Multi-Position Hotplate Magnetic Stirrer BK-MS300-S2 / BK-MS300-S4 / BK-MS300-S6 | BK-MS300-S2 / BK-MS300-S4 / BK-MS300-S6 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/multi-position-hotplate-magnetic-stirrer-bk-ms300-s2-bk-ms300-s4-bk-ms300-s6) |
| product-1828 | Overhead Stirrer OS10-Pro | OS10-Pro (Item No. 8055400200) | Alat Lab › Alat Pencampur › Overhead Stirrer | Ya | [sumber](https://www.biobase.com/product/overhead-stirrer-os10-pro) |
| product-1829 | Overhead Stirrer OS40-H / OS60-H / OS100-H | OS40-H / OS60-H / OS100-H (Set No. 1003002002 / 1003003002 / 1003014005) | Alat Lab › Alat Pencampur › Overhead Stirrer | Ya | [sumber](https://www.biobase.com/product/overhead-stirrer-os20-h-os40-h) |
| product-1830 | Hotplate Magnetic Stirrer MS4-H380-E | MS4-H380-E (Item No. 8010116015) | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-ms4-h380-e) |
| product-1831 | Hotplate Magnetic Stirrer MS7-H380-E | MS7-H380-E (Item No. 8010122115) | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/hotplate-magnetic-stirrer-ms7-h380-e) |
| product-1832 | Wrist Action Shaker SK-S810 | SK-S810 | Alat Lab › Alat Pencampur › Wrist Action Shaker | Ya | [sumber](https://www.biobase.com/product/wrist-action-shaker-sk-s810) |
| product-1833 | Optional Shaker Accessories (BJPX-SZ / BJPX-SY) | BS-A11 s.d. BS-A53, BS-A30, BS-A40, Universal Spring Plate SZ10 / SY10 | Alat Lab › Alat Pencampur › Shaker Accessory | Tidak | [sumber](https://www.biobase.com/product/optional-shaker-accessories) |
| product-1834 | Table Top Shaker BJPX-SY10 / BJPX-SY11 | BJPX-SY10 / BJPX-SY11 | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/table-top-shaker-bjpx-sy10-bjpx-sy11) |
| product-1835 | Laboratory Water Purifier BK-DI-20L / BK-DI-30L / BK-DI-40L | BK-DI-20L / BK-DI-30L / BK-DI-40L | Alat Lab › Pemurnian Air › Water Purification System | Ya | [sumber](https://www.biobase.com/product/laboratory-water-purifier-20l-30l-40l) |
| product-1836 | Automatic Surface Tensiometer BKST-200A | BKST-200A | Alat Lab › Instrumen Analitik › Surface Tensiometer | Ya | [sumber](https://www.biobase.com/product/automatic-surface-tensiometer) |
| product-1837 | Electronic Universal Testing Machine BK-UTM5 | BK-UTM5 (50 N / 100 N / 200 N / 500 N / 1000 N / 2000 N / 5000 N) | Alat Lab › Instrumen Analitik › Universal Testing Machine | Ya | [sumber](https://www.biobase.com/product/electronic-universal-testing-machine) |
| product-1838 | Formaldehyde Climate Chamber BK-FCC1000 | BK-FCC1000 | Alat Lab › Instrumen Analitik › Formaldehyde Climate Chamber | Ya | [sumber](https://www.biobase.com/product/formaldehyde-climate-chamber) |
| product-1839 | Microwave Vacuum Dryer BK-MVD60 | BK-MVD60 | Alat Lab › Alat Pemanas › Microwave Vacuum Dryer | Ya | [sumber](https://www.biobase.com/product/microwave-vacuum-dryer) |
| product-1840 | Automatic Washing and Dewatering Machine BK-WD30FA / BK-WD50FA | BK-WD30FA / BK-WD50FA | Alat Lab › Alat Laboratorium Umum › Washing and Dewatering Machine | Ya | [sumber](https://www.biobase.com/product/automatic-washing-and-dewatering-machine) |
| product-1841 | Mini Spray Dryer SD-Mini | SD-Mini | Alat Lab › Alat Pemanas › Spray Dryer | Ya | [sumber](https://www.biobase.com/product/mini-spray-dryer) |
| product-1842 | Plant Canopy Analyzer PCA-1000 | PCA-1000 | Alat Lab › Instrumen Analitik › Plant Canopy Analyzer | Ya | [sumber](https://www.biobase.com/product/plant-canopy-analyzer-pca-1000) |
| product-1843 | Ground Bearing Capacity Detector BK-GBD12 | BK-GBD12 | Alat Lab › Instrumen Analitik › Ground Bearing Capacity Detector | Ya | [sumber](https://www.biobase.com/product/ground-bearing-capacity-detector) |
| product-1844 | UV Aging Test Chamber BJPX-UATC1 / BJPX-UATC2 / BJPX-UATC3 | BJPX-UATC1 / BJPX-UATC2 / BJPX-UATC3 | Alat Lab › Instrumen Analitik › UV Aging Test Chamber | Ya | [sumber](https://www.biobase.com/product/uv-aging-test-chamber) |
| product-1845 | Mouse Cage BK-CP / BK-SS / BK-R / BK-H / BK-JM Series | BK-CP3 / BK-CP5 / BK-SS4 / BK-R1 / BK-R5 / BK-H1 / BK-CP4 / BK-JM1 / BK-JM2 | Alat Lab › Alat Laboratorium Umum › Animal Cage | Tidak | [sumber](https://www.biobase.com/product/mouse-cage) |
| product-1846 | Compressed Air Collector BK-CAC5 | BK-CAC5 | Alat Lab › Instrumen Analitik › Compressed Air Sampling Accessory | Tidak | [sumber](https://www.biobase.com/product/compressed-air-collector-bk-cac5) |
| product-1847 | Multi-position Hotplate Magnetic Stirrer MS-H280-S4 / MS-H280-S6 | MS-H280-S4 / MS-H280-S6 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/multi-position-hotplate-magnetic-stirrer-ms-h280-s4-ms-h280-s6) |
| product-1848 | Balance Calibrator BK-BC2P | BK-BC2P | Alat Lab › Alat Timbang › Balance Calibrator | Ya | [sumber](https://www.biobase.com/product/balance-calibrator) |
| product-1849 | Handmade Rock Wool Cleanroom Panel | Handmade Rock Wool Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/handmade-rock-wool-cleanroom-panel) |
| product-1850 | Automatic Thermal Desorption Instrument BK-TD50A | BK-TD50A | Alat Lab › Instrumen Analitik › Thermal Desorption Instrument | Ya | [sumber](https://www.biobase.com/product/automatic-thermal-desorption-instrument-bk-td50a) |
| product-1851 | Water Softener BKRSY-3000 | BKRSY-3000 | Alat Lab › Pemurnian Air › Water Softener | Ya | [sumber](https://www.biobase.com/product/water-softener-bkrsy-3000) |
| product-1852 | Handmade PU Cleanroom Panel | Handmade PU Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/handmade-pu-cleanroom-panel) |
| product-1853 | Handmade Magnesium Oxysulfide Cleanroom Panel | Handmade Magnesium Oxysulfide Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/handmade-magnesium-oxysulfide-cleanroom-panel) |
| product-1854 | Handmade Aluminum Honeycomb Cleanroom Panel | Handmade Aluminum Honeycomb Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/handmade-aluminum-honeycomb-cleanroom-panel) |
| product-1855 | Handmade Silicon Rock Cleanroom Panel | Handmade Silicon Rock Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/handmade-silicon-rock-cleanroom-panel) |
| product-1856 | Handmade Single/Double-side Glass Magnesite Wool Cleanroom Panel | Handmade Single/Double-side Glass Magnesite Wool Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/handmade-singledouble-side-glass-magnesite-wool-cleanroom-panel) |
| product-1857 | Mechanized PU Cleanroom Panel | Mechanized PU Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/mechanized-pu-cleanroom-panel) |
| product-1858 | Mechanized Magnesium Oxysulfide Cleanroom Panel | Mechanized Magnesium Oxysulfide Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/mechanized-magnesium-oxysulfide-cleanroom-panel) |
| product-1859 | Mechanized Silicon Rock Cleanroom Panel | Mechanized Silicon Rock Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/mechanized-silicon-rock-cleanroom-panel) |
| product-1860 | Mechanized Rock Wool Cleanroom Panel | Mechanized Rock Wool Cleanroom Panel (tanpa kode model) | Alat Lab › Alat Laboratorium Umum › Cleanroom Panel | Tidak | [sumber](https://www.biobase.com/product/mechanized-rock-wool-cleanroom-panel) |
| product-1861 | Tower UPS BK-U1101B/H / BK-U1102B/H / BK-U1103B/H | BK-U1101B / BK-U1101H / BK-U1102B / BK-U1102H / BK-U1103B / BK-U1103H | Alat Lab › Alat Laboratorium Umum › UPS | Ya | [sumber](https://www.biobase.com/product/tower-ups) |
| product-1862 | Multi-position Magnetic Stirrer with Heating H04-1 | H04-1 | Alat Lab › Alat Pencampur › Hotplate Magnetic Stirrer | Ya | [sumber](https://www.biobase.com/product/multi-position-magnetic-stirrer-with-heating-h04-1) |
| product-1863 | Blue Light Transilluminator BK-BL1 | BK-BL1 | Alat Lab › Instrumen Analitik › Transilluminator | Ya | [sumber](https://www.biobase.com/product/blue-light-transilluminator-bk-bl1) |
| product-1864 | UV Transilluminator BK-UV2 | BK-UV2 | Alat Lab › Instrumen Analitik › Transilluminator | Ya | [sumber](https://www.biobase.com/product/uv-transilluminator-bk-uv2) |
| product-1865 | Cell Culture Plate BK-CP-6 / 12 / 24 / 48 / 96 | BK-CP-6 / BK-CP-12 / BK-CP-24 / BK-CP-48 / BK-CP-96 | Alat Lab › Alat Laboratorium Umum › Cell Culture Plate | Tidak | [sumber](https://www.biobase.com/product/cell-culture-plate) |
| product-1866 | Knapsack Electric Disinfection Sprayer BK-KES1 | BK-KES1 | Alat Kesehatan › Alat Sterilisasi Medis › Disinfection Sprayer | Ya | [sumber](https://www.biobase.com/product/knapsack-electric-disinfection-sprayer) |
| product-1867 | Hand-held Electric Sprayer BK-HES1 | BK-HES1 | Alat Kesehatan › Alat Sterilisasi Medis › Disinfection Sprayer | Ya | [sumber](https://www.biobase.com/product/hand-held-electric-sprayer) |
| product-1868 | Laboratory Wastewater Treatment System BK-SFS200 | BK-SFS200 | Alat Lab › Alat Laboratorium Umum › Wastewater Treatment System | Ya | [sumber](https://www.biobase.com/product/laboratory-wastewater-treatment-system) |
| product-1869 | Infusion Pump DPfusion VP1 / VP3 | DPfusion VP1 / DPfusion VP3 | Alat Kesehatan › Alat Pemantauan Pasien › Infusion Pump | Ya | [sumber](https://www.biobase.com/product/infusion-pump) |
| product-1870 | Automatic Purge and Trap Device BK-PT7900D-II | BK-PT7900D-II | Alat Lab › Instrumen Analitik › Purge and Trap Concentrator | Ya | [sumber](https://www.biobase.com/product/automatic-purge-and-trap-device) |
| product-1871 | Self-pressurized Liquid Nitrogen Tank YDZ-30 / YDZ-200 | YDZ-30 / YDZ-200 | Alat Lab › Pendinginan & Penyimpanan › Liquid Nitrogen Tank | Tidak | [sumber](https://www.biobase.com/product/self-pressurized-liquid-nitrogen-tank) |
| product-1872 | Ultra-low Volume Sprayer BK-ULS1 / BK-ULS2 / BK-ULS3 | BK-ULS1 / BK-ULS2 / BK-ULS3 | Alat Kesehatan › Alat Sterilisasi Medis › Disinfection Sprayer | Ya | [sumber](https://www.biobase.com/product/ultra-low-volume-sprayer) |
| product-1873 | Wrist Shaker SK-W810 | SK-W810 | Alat Lab › Alat Pencampur › Wrist Action Shaker | Ya | [sumber](https://www.biobase.com/product/wrist-shaker) |
| product-1874 | Triangular Culture Shake Flask BK-CF-125B / 250B / 500B / 1000 | BK-CF-125B / BK-CF-250B / BK-CF-500B / BK-CF-1000 | Alat Lab › Alat Laboratorium Umum › Cell Culture Flask | Tidak | [sumber](https://www.biobase.com/product/triangular-culture-shake-flask) |
| product-1875 | Screw Cap Tube BK-SCT005 / BK-SCT015 / BK-SCT020 | BK-SCT005 / BK-SCT015 / BK-SCT020 | Alat Lab › Alat Laboratorium Umum › Screw Cap Tube | Tidak | [sumber](https://www.biobase.com/product/screw-cap-tube) |
| product-1876 | Magnetic Rod Sleeve and Deep Well Plate BK-MRS96C / BK-DWP96 | BK-MRS96C / BK-DWP96C / BK-DWP96R / BK-DWP96RI | Alat Lab › Persiapan Sampel › Nucleic Acid Extraction Consumable | Tidak | [sumber](https://www.biobase.com/product/magnetic-rod-sleeve) |
| product-1877 | Water Softener BK-WSE300 / BK-WSE500 | BK-WSE300 / BK-WSE500 | Alat Lab › Pemurnian Air › Water Softener | Ya | [sumber](https://www.biobase.com/product/water-softener-bk-wse300-bk-wse500) |
| product-1878 | Water Softener BK-WSE817 / BK-WSE835 | BK-WSE817 / BK-WSE835 | Alat Lab › Pemurnian Air › Water Softener | Ya | [sumber](https://www.biobase.com/product/water-softener-wse-series) |
| product-1879 | Hand-held Laser Dust Particle Counter CLJ-H630 | CLJ-H630 | Alat Lab › Instrumen Analitik › Particle Counter | Ya | [sumber](https://www.biobase.com/product/hand-held-laser-dust-particle-counter-clj-h630) |
| product-1880 | Static Storage Liquid Nitrogen Tank YDS-10 / YDS-20 | YDS-10 / YDS-20 | Alat Lab › Pendinginan & Penyimpanan › Liquid Nitrogen Tank | Tidak | [sumber](https://www.biobase.com/product/static-storage-liquid-nitrogen-tank) |
| product-1881 | Universal Oscillator BX-Z-HD | BX-Z-HD | Alat Lab › Alat Pencampur › Orbital Shaker | Ya | [sumber](https://www.biobase.com/product/universal-oscillator-bx-z-hd) |
| product-1882 | Centrifuge Bottle BK-CB250 / BK-CB500 | BK-CB250 / BK-CB500 | Alat Lab › Sentrifugasi › Centrifuge Bottle | Tidak | [sumber](https://www.biobase.com/product/centrifuge-bottle) |
| product-1883 | Cell Culture Flask BK-CF-25 / BK-CF-75 / BK-CF-175 | BK-CF-25 / BK-CF-75 / BK-CF-175 | Alat Lab › Alat Laboratorium Umum › Cell Culture Flask | Tidak | [sumber](https://www.biobase.com/product/cell-culture-flask) |
| product-1884 | Cell Culture Dish BK-CD-035 / BK-CD-060 / BK-CD-100 | BK-CD-035 / BK-CD-060 / BK-CD-100 | Alat Lab › Alat Laboratorium Umum › Cell Culture Dish | Tidak | [sumber](https://www.biobase.com/product/cell-culture-dish) |
| product-1885 | ELISA Plate 805001 / 805002 | 805001 / 805002 | Alat Lab › Alat Laboratorium Umum › ELISA Plate | Tidak | [sumber](https://www.biobase.com/product/elisa-pate) |
| product-1886 | Dual Syringe Pump DPfusion SPD2 | DPfusion SPD2 | Alat Kesehatan › Alat Pemantauan Pasien › Syringe Pump | Ya | [sumber](https://www.biobase.com/product/dual-syringe-pump) |
| product-1887 | Syringe Pump DPfusion SP1 | DPfusion SP1 | Alat Kesehatan › Alat Pemantauan Pasien › Syringe Pump | Ya | [sumber](https://www.biobase.com/product/the-injection-pump) |

## Duplikat

- #126 Morgue Freezer BK-XG1/XG2/XG3/XG4/XG6 ([sumber](https://www.biobase.com/product/morgue-freezer-bk-xg1-bk-xg2-bk-xg3-bk-xg4-bk-xg6)) — sudah ada sebagai product-1696 (batch Temperature Control). Dilewati.
- #130 Laboratory Water Purifier 80L/H SCSJ-II-80LPro ([sumber](https://www.biobase.com/product/laboratory-water-purifier-80lh)) — tercakup product-1732 (SCSJ-II-80LPro/100LPro). Dilewati; perbedaan dimensi dicatat.
- #189 Deep Well Plate 802121–802125 ([sumber](https://www.biobase.com/product/deep-well-plate)) — identik dengan BK-DWP96C/R/RI dan BK-MRS96C (product-1876); nomor order alternatif digabung ke produk tersebut. Dilewati.
- Cek token model terhadap seluruh katalog 1680 produk: tidak ada duplikat. BS-A11/BS-A30/BS-A40 hanya muncul sebagai aksesori opsional pada deskripsi produk lain (bukan produk tersendiri).
- Kemiripan spesifikasi tinggi tetapi kode model berbeda (ditambahkan, perlu verifikasi): BX-Z-HD vs BJPX-SZ11; PCA-PAR vs PCA-1000.

## Gambar

- 190 URL gambar resmi (foto pertama galeri) dimuat sukses di browser: 186 berukuran 800 × 800, product-1726 700 × 700, serta tiga pompa (infusion pump, dual syringe pump, injection pump) 640 × 640. Semua URL unik dan tidak ada yang dipakai ulang dari 793 URL gambar batch sebelumnya. Checksum isi file tidak dapat dihitung di browser (CORS); verifikasi isi dilakukan saat unduh di komputer.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber.

- #0/#1 BPSA tercantum di halaman induk tanpa subkategori; diklasifikasi Instrumen Analitik. Klaim "highly consistent with mainstream international equipment" tidak dimasukkan.
- #3 MS101: slug sumber "printing-medical-sealer"; fitur menulis "any sickness" (kemungkinan thickness).
- #4 MS100-L: berat kotor "11/12kg" sesuai sumber.
- Medical sealer diklasifikasi Alat Lab › Sterilisasi › Medical Sealer mengikuti produk Infitek yang sudah ada.
- #7 BK-HSI/HSII: slug sumber "fully-automatic-high-frequency-heat-sealer"; blood bag tube sealer diklasifikasi Alat Penanganan Cairan › Tube Sealer (mengikuti produk Infitek).
- #10 Grinding Machine: baris Model menulis "K-96LS K-96LDS", tabel BK-96LS/BK-96LDS. Baris tampilan (5"/7" OLED) memakai colspan yang tidak sejajar dengan kolom model — PERLU VERIFIKASI. Kapasitas per model "{cs5}" mencakup BK-96S/LS/LDS.
- #11 dan #13–#17 lemari penyimpanan pasif → tanpa INSTRUMENT_WARRANTY. #12 CSC-1840 (kipas, alarm, kunci elektronik) memakai garansi standar.
- #14 Model sumber menulis "BABC45P" di baris Model; tabel BABC-45P.
- #17 Judul "Safety Storage Cabinet BKSC-Y"; tabel diberi subjudul "Flammable Chemicals Storage Cabinet". #15/#16 tidak memiliki daftar fitur (fitur diambil dari tabel/keterangan warna).
- #18–#20 Tabel pump head sumber berjudul "Standard Peristaltic Pump SPP Series" di ketiga halaman (DPP, FPP, SPP) — nilai identik. Laju minimum YZ1515x 0,007 ml/menit, sedangkan rentang aliran model 100 rpm 0,0015 ml/menit (dari pump head DG).
- #20 SPP: daftar fitur tidak menyebut presisi; tabel menyebut "Filling Precision <±0,5%" — dicantumkan.
- #21 DPP-BF: input kontrol eksternal tertulis "4~20Ma" (dibaca mA).
- #23 GM: baris Model menulis "GM-0.20", tabel "GM-0.2". Tabel memakai kolom gabungan GM-0.33II/IIP ({cs2}) — dipetakan berdasarkan posisi kolom.
- #24 BBD-F600: tercantum di subkategori "water-distiller" sumber tetapi fungsinya pra-perlakuan distilasi sampel → Persiapan Sampel › Distillation Apparatus (tipe baru).
- #26 RSWB: slug sumber berulang/rusak ("refrigeraterefrigerated-…"); presisi suhu tertulis "±0.5%" (bukan °C) — sesuai sumber.
- #27 BK-UP-12V: produk "Customized"; klaim merek komponen (Dow, NSF, GLP) tidak dicantumkan sebagai spesifikasi. Judul sumber "Ultrapuer" (typo).
- #29 MSW-101S: slug sumber "hotplate-magnetic-stirrer-df-101s"; catatan sumber menyebut "thermal oil" meskipun produk water bath — dicantumkan apa adanya.
- #29/#30 Magnetic stirring water bath → Water Bath › Magnetic Stirring Water Bath (tipe baru).
- #31/#36 dan generator gas lainnya: diklasifikasi Alat Laboratorium Umum (Hydrogen/Nitrogen/Gas Generator — tipe baru).
- #32 BJPX-DL: tercantum di halaman induk tanpa subkategori; kolom gabungan tabel dipetakan per model. Ukuran kemasan DL10/10-L lebih kecil sementara berat kotor sama dengan seri DL10 — sesuai sumber.
- #33/#34 SCSJ-II-LPro: persyaratan air baku tertulis "GB57492" (dibaca GB 5749). Klaim Grade 1 GB 6682-2008 dari tabel sumber.
- #35 Jar tester → Alat Laboratorium Umum › Flocculation Tester (mengikuti produk Infitek). Waktu langkah "0~99min99s" sesuai sumber.
- #36 NHA: bagian udara tidak memiliki data laju; nama sumber "Nitrogen & Hydrogen & Air Generator", PDF menyebut "Oxygen".
- #37 NG: slug sumber menyebut "ng-300h/ng-500h"; fitur menulis "NG-300ll/500ll".
- #39 slug sumber menyebut "bk-hyg-500a" yang tidak ada di halaman.
- #41 NG-EcoP15: produk "Customized"; tabel memakai label tidak baku ("Retained fluid: not have", "pellet 0.01um") — diterjemahkan apa adanya.
- #43 MVF: tercantum di halaman induk tanpa subkategori; berbeda dari Infitek MFA (brand dan kode berbeda). Manifold pasif → tanpa INSTRUMENT_WARRANTY. Fitur menyebut holder 316L, tabel menulis SS316.
- #44 Freezer Racks: aksesori pasif → Pendinginan & Penyimpanan › Freezer Rack (tipe baru), tanpa garansi instrumen. Baris Model sumber tidak memuat BK-LD8 tetapi tabel memuatnya; daftar Model menyebut BDF-150H138 dsb. (model freezer kompatibel, bukan produk ini). Klaim ketahanan -196 °C hingga 800 °C sesuai sumber. Tabel kompatibilitas menulis "BDF-86V588/588D//608T".
- #45 Magnetic Stirrer Optional Accessories: halaman aksesori (bukan instrumen) → Alat Pencampur › Magnetic Stirrer Accessory (tipe baru), tanpa garansi instrumen.
- #46 Multi-Position Magnetic Stirrer: tabel colspan dipetakan per model; ukuran eksternal MS-H-S10 ditulis 182 × 622 × 65 (urutan berbeda dari MS-M-S10) sesuai sumber. Halaman tanpa daftar fitur.
- #48 MS Series: halaman tanpa daftar fitur.
- #52 Ecostir-E: judul sumber "Hotplate Magnetic Stirrer Ecostir-E", tetapi tabel tidak memuat pemanas — diklasifikasi Magnetic Stirrer (tanpa pemanas).
- #53 BS Series: suhu BS-4HC tertulis 350 °C di tabel, fitur menyebut 380 °C untuk BS-4H/4HC — PERLU VERIFIKASI.
- #54/#55 MS dan MYP: tabel colspan dipetakan per model. #54/#55 tanpa daftar fitur (fitur disusun dari tabel).
- #59 SK-O10: fitur "12-month warranty" tidak dijadikan fitur; "Warm root" (sumber, tidak jelas) tidak diterjemahkan.
- #61 Magnetic Stirrer 98-2…H01-2: kolom 90-1B dan H01-2 masing-masing menempati 2 kolom; baris tampilan digital dipetakan berdasarkan posisi kolom — PERLU VERIFIKASI. Halaman tanpa daftar fitur.
- #62 Decolorization Shaker: slug sumber memakai kode lama BJPX-K700/K800/K900/TS108; baris Model berisi karakter zero-width. Kolom "Consumption" berisi catu daya (tanpa nilai watt). Tipe baru "Decolorization Shaker".
- #63–65 Ultrasonic cleaner: tabel ukuran per model dirangkum dengan kunci angka (18/24/36/48/60). Tipe baru "Ultrasonic Cleaner" di Alat Laboratorium Umum.
- #66–67 Steam generator: tipe baru "Steam Generator" (Alat Laboratorium Umum); peralatan utilitas industri/rumah sakit.
- #67 klaim efisiensi 98% dan 4 menit ditandai "(menurut sumber)".
- #68 BSZY: sumber menyebut "medical"; diklasifikasikan sebagai Gas Generator (Alat Laboratorium Umum) — PERLU VERIFIKASI apakah perlu klasifikasi alat kesehatan.
- #69 WD-A: baris catu daya kolom 2 menggabungkan WD-A10 dan WD-A20; "AC220±10%" tanpa satuan V di sumber.
- #71 BK-SFS: header model 2LX8 menempati 2 kolom; baris konsumsi daya/kemasan/berat "{cs2}" pada kolom pertama dipetakan ke 2LX6 — PERLU VERIFIKASI. Tipe baru "Separatory Funnel Shaker".
- #72 BK-VS: efisiensi ekstraksi 95–110% ditandai "(menurut sumber)".
- #73 SFA: perangkat kaca pasif → warranty False; tipe baru "Solvent Filtration Apparatus" (Persiapan Sampel).
- #74 Dehumidifier: tipe baru "Dehumidifier" (Alat Laboratorium Umum).
- #75 BHY2: tidak duplikat dengan Tissue Grinder BK-24S… (#10, model berbeda).
- #76 CLJ-2803: "Zero Count: Less than 10min" dicatat apa adanya (satuan sumber tidak lazim) — PERLU VERIFIKASI. Tipe baru "Particle Counter".
- #77 JGR: kolom "Reaction Flask" dll. terbaca jelas; tipe baru "Jacketed Glass Reactor" (Alat Laboratorium Umum). Ukuran instrumen tidak tersedia di sumber (hanya ukuran kemasan).
- #79 Home dehumidifier: kolom gabungan {cs2} dipetakan ke 860D+860E (kapasitas, aliran, area, daya, berat) dan 850D+860D (rentang kelembapan, warna) — sesuai urutan sel.
- #79–80 dehumidifier rumah tangga dimasukkan karena terdaftar di kategori sumber; tipe "Dehumidifier".
- #81 Water Purifier Consumables: satu produk habis pakai (warranty False); matriks kompatibilitas per model sangat panjang, dirangkum (jenis + interval penggantian + seri sistem) tanpa angka per model. Tipe baru "Water Purifier Consumable".
- #83 SCSJ-II-120L: header kolom 120L {cs2} dan baris kecepatan memakai 150L{cs2} — nilai dipetakan menurut label (120/150/200 L/jam).
- #82–83 klaim GB/T 6682-2008 ditandai "(menurut sumber)".
- #84 SCSJ-II-60L…100L: baris laju aliran (1000 | 2500{cs3}), konsumsi daya, kemasan, berat memakai kolom gabungan; dipetakan sesuai posisi sel — PERLU VERIFIKASI. Perbedaan 60L vs 60LZ tidak dijelaskan sumber.
- #85 Overhead stirrer: header OS20-Pro{cs2}; torsi OS40-S tertulis "60N·m" (kemungkinan salah ketik N·cm) — PERLU VERIFIKASI. Bagian "Optional Accessories" kosong (berupa gambar) — tidak diisi. Halaman tanpa daftar fitur.
- #86–88 klaim NSF, "low ion/organic/heat source/nuclease" ditandai "(menurut sumber)".
- #87 ukuran kemasan dua nilai (unit + tangki) dicatat apa adanya.
- #92 SCSJ-IV: label baris "DI Water Quality" bergeser satu baris di sumber (nilai Bacteria di baris "Rejection Rate", dst.); dipetakan ulang menurut makna — PERLU VERIFIKASI. "Particles and Bacteria" >99% dianggap rejection rate.
- #93 DNase "<5pg/pl" dicatat sesuai sumber (kemungkinan pg/ml) — PERLU VERIFIKASI.
- #95 Water Softener: fitur "free 1 year warranty" tidak dijadikan fitur. Tipe baru "Water Softener".
- #96 BK-YC35 timer "99h99min" sesuai sumber — PERLU VERIFIKASI. Diklasifikasikan Inkubator/Shaking Incubator.
- #97 timer "0~99h60min" sesuai sumber.
- #98 BK-YC20 timer "1min~99h99min" sesuai sumber. #99 SK-Pro: sumber menyebut "Amplitude" untuk model linear dan "Orbital Diameter" untuk orbital.
- #101–103 BT-S/L/F: perangkat lunak "Lead Fluid APP" disebut sumber (OEM). Klaim 45 dB ditandai "(menurut sumber)". #103 volume "0.05ml~9999I" — satuan tidak jelas (kemungkinan L) — PERLU VERIFIKASI. Selang BT301L "3#" kemungkinan salah ketik 13#; tidak dipakai (dirangkum per pump head).
- #104 UC-ST: kolom frekuensi {cs3} 45/80/100; rowspan waktu/suhu: 3 baris pertama RT–80 °C, sisanya 0–80 °C. Pengantar sumber menyebut "Double Adjustable Frequencies Type" (tidak konsisten dengan judul). Model terakhir "UC-200STI" (bukan STII) sesuai sumber — PERLU VERIFIKASI.
- #106 UC-SD: daftar model memuat UC-60ST/UC-70ST (berbeda dari UC-60STII/70STII di #104) sesuai sumber.
- #109 SK-851…881F: tabel memakai kolom gabungan yang tidak konsisten (SK-851 {cs2}); mode osilasi, amplitudo, kecepatan untuk SK-830F dipetakan menurut posisi sel (reciprocating 0–50 mm, 20–260 rpm), padahal ukuran tray/kapasitas SK-830F identik dengan SK-810 rotary — PERLU VERIFIKASI.
- #107–109 "Incoming call recovery" diterjemahkan sebagai lanjut otomatis setelah listrik padam.
- #112 BKSROEZ: "≤0.01ms/m" dan "254mm" kemungkinan salah ketik — dicatat dengan keterangan. Sumber tidak mencantumkan ukuran/berat.
- #113–114 kursi: tipe baru "Laboratory Chair" (Alat Laboratorium Umum), warranty False (perabot pasif). Klaim SGS/TUV dan manfaat kesehatan ditandai "(menurut sumber)". #113 berat 30 kg kemungkinan per karton 10 unit.
- #116 BK-UP: resistivitas tabel 18,1 vs pengantar 18,2 MΩ·cm; SiO2 tanpa satuan.
- #117 akurasi ±0,5 °C ditandai "(menurut sumber)".
- #121 IVC: unit utama aktif (garansi instrumen). Tabel konfigurasi mouse (34 baris) dirangkum dalam rentang; ukuran/berat unit utama berbeda antara blok spesifikasi (570×705×1700, 105 kg) dan tabel konfigurasi (754×620×2060, 115 kg) — PERLU VERIFIKASI. "Colony Number: 0" dicatat sesuai sumber. Tipe baru "IVC Cage System".
- #122 SK-D3309-Pro: baris "Motor Input: IP21", "Motor Output: 40W", "Protection Type: 24W" tertukar di sumber; dipetakan ulang — PERLU VERIFIKASI. "Optional Accessories" kosong (gambar).
- #123 PCA-PAR, #124 BK-NY1D: tipe baru "Plant Canopy Analyzer", "Pesticide Residue Meter" (Instrumen Analitik). #124 "DTMB" kemungkinan DTNB; LCD "128*64mm" kemungkinan piksel.
- #125 CLJ-2083: label "Six Particle Size Channels" tetapi CLJ-2083S mencantumkan 8 kanal.
- #126 Morgue Freezer BK-XG1…XG6: DILEWATI — duplikat katalog product-1696.
- #130 Laboratory Water Purifier 80L/H SCSJ-II-80LPro: DILEWATI — model sudah tercakup di #34 (SCSJ-II-80LPro/100LPro) dalam batch ini. Catatan: halaman #130 mencantumkan ukuran eksternal 690 × 455 × 1125 mm dan DI outlet × 2, berbeda dari halaman #34 (430 × 600 × 1100 mm) — PERLU VERIFIKASI.
- #127–128 dental water purifier: diklasifikasikan Pemurnian Air (fungsi pemurnian air), bukan Alat Kesehatan. #128 klaim "standard-compliant" tidak dirinci.
- #129 CMC-01 lemari RFID bahan habis pakai: aktif elektronik (garansi instrumen); tidak ada subkategori yang benar-benar sesuai — ditempatkan di Alat Laboratorium Umum dengan tipe baru "Smart Consumables Cabinet" — PERLU VERIFIKASI klasifikasi.
- #133 OS-H: nomor unit utama OS60-H di isi set tertulis 1003003002 (sama dengan Set No.) — PERLU VERIFIKASI.
- #136 tipe baru "Wrist Action Shaker". #137 aksesori shaker: warranty False, tipe baru "Shaker Accessory".
- #139 BK-DI: label baris "Particle" dan "Bacteria(>0.2μm)" tertukar di sumber; "ppd" dibaca ppb — PERLU VERIFIKASI.
- #140–142, #146: tipe baru "Surface Tensiometer", "Universal Testing Machine", "Formaldehyde Climate Chamber" (Instrumen Analitik). #141 BK-UTM5 satu halaman dengan 7 pilihan gaya maksimum (varian kapasitas).
- #143 Microwave Vacuum Dryer, #145 Spray Dryer: Alat Pemanas (fungsi pengeringan termal); klaim kualitas produk ditandai "(menurut sumber)". #145 ukuran/berat berisi dua nilai (kemungkinan unit utama + kompresor) — PERLU VERIFIKASI.
- #144 Washing & Dewatering Machine: mesin cuci tipe laundry (drum 31 rpm, kapasitas kg); sumber menyebut untuk alat gelas lab — PERLU VERIFIKASI kesesuaian. Tipe baru "Washing and Dewatering Machine".
- #146 PCA-1000 vs #123 PCA-PAR: spesifikasi hampir identik tetapi kode model dan halaman berbeda — keduanya ditambahkan; PERLU VERIFIKASI apakah PCA-PAR penamaan lain dari PCA-1000. "Working Humidity 100%RH" sesuai sumber.
- #147 BK-GBD12, #148 UV Aging, #150 BK-CAC5: tipe baru (Instrumen Analitik). #150 perangkat pasif (tanpa catu daya) → warranty False.
- #149 Mouse cage: kandang plastik pasif → warranty False; tipe baru "Animal Cage". BK-R1 memiliki dua ukuran di sumber.
- #151 MS-H280-S4/S6: daya total ditulis "605W*4" di sumber.
- #152 BK-BC2P: diklasifikasikan Alat Timbang (fungsi penimbangan penyeimbang sentrifus), tipe baru "Balance Calibrator".
- #153, #156–162 (dan #163–164 berikutnya) Cleanroom panel: material konstruksi pasif → warranty False; tipe baru "Cleanroom Panel" di Alat Laboratorium Umum (tidak ada subkategori konstruksi). Tidak ada kode model di sumber; model diisi nama produk + "(tanpa kode model)". Seluruh klaim ketahanan api/insulasi/umur ditandai "(menurut sumber)".
- #159 Silicon Rock panel: teks pengantar sumber adalah salinan dari panel magnesium oxysulfide — tidak dipakai; deskripsi hanya dari tabel.
- #162: sumber menyebut densitas 220 kg/m³ di teks tetapi 900–1500 kg/m³ di tabel; konduktivitas "0.038w/m2k" — PERLU VERIFIKASI.
- #154 BK-TD50A: daftar standar metode dicatat sebagai "disebut sumber", bukan klaim kepatuhan. #155 BKRSY-3000 produksi "3000L" tanpa satuan waktu; fitur garansi tidak dipakai.
- #165 Tower UPS: Alat Laboratorium Umum, tipe baru "UPS"; varian B (baterai internal) dan H (baterai eksternal). Halaman tanpa tombol unduhan.
- #166 H04-1: termometer kontak disediakan pengguna.
- #167–168 transiluminator: Instrumen Analitik, tipe baru "Transilluminator"; "180℃fliptype" dibaca tutup flip 180°. Klaim keamanan cahaya biru ditandai "(menurut sumber)".
- #169 Cell Culture Plate: bahan habis pakai → warranty False; ditempatkan di Alat Laboratorium Umum (tidak ada subkategori labware); material sumber tidak konsisten (PP vs polistiren) — PERLU VERIFIKASI. Tidak ada subkategori baru dibuat.
- #170 BK-KES1: Alat Kesehatan / Alat Sterilisasi Medis (konsisten dengan produk disinfeksi sebelumnya), tipe baru "Disinfection Sprayer".
- #171, #176 sprayer: Alat Kesehatan / Alat Sterilisasi Medis. #176 ULS1 diameter "20-60" tanpa satuan. Klaim "military grade" ditandai (menurut sumber).
- #172 BK-SFS200: tipe baru "Wastewater Treatment System" (Alat Laboratorium Umum); ukuran kemasan "060*565*1000mm" sesuai sumber (salah ketik) — PERLU VERIFIKASI.
- #173 Infusion pump DPfusion VP1/VP3: Alat Kesehatan; tidak ada subkategori terapi — ditempatkan di "Alat Pemantauan Pasien" (paling dekat, peralatan ruang rawat/ICU) — PERLU VERIFIKASI klasifikasi dan izin edar (AKL). Nama "DPfusion" kemungkinan merek OEM. Perbedaan VP1 vs VP3 hanya drug library (sesuai sumber).
- #174 BK-PT7900D-II: tipe baru "Purge and Trap Concentrator"; standar dicatat "disebut sumber".
- #175 LN2 tank YDZ: tangki pasif → warranty False; Pendinginan & Penyimpanan / "Liquid Nitrogen Tank".
- #177 SK-W810: Wrist Action Shaker.
- #178–180 konsumabel (warranty False): flask & screw cap tube di Alat Laboratorium Umum; magnetic rod sleeve/deep well plate di Persiapan Sampel (konsumabel ekstraksi asam nukleat). "RFC" dibaca RCF.
- #183 CLJ-H630: "SIMT certification" dicatat apa adanya.
- #184 YDS LN2 tank: pasif → warranty False.
- #185 BX-Z-HD: spesifikasi sangat mirip BJPX-SZ11 (#58: 30–300 rpm, amplitudo 50 mm, tray 680×500, 80 W, klem sama; berat 96,5 vs 95,5 kg). Kode model berbeda → ditambahkan, tetapi PERLU VERIFIKASI apakah rebranding/model yang sama.
- #186 Centrifuge Bottle: Sentrifugasi (konsumabel sentrifus), warranty False.
- #187, #188, #190 konsumabel kultur sel/ELISA: Alat Laboratorium Umum, warranty False. #188 ukuran karton BK-CD-035 "130*120*60" sesuai sumber (tampak tidak wajar) — PERLU VERIFIKASI.
- #189 Deep well plate (order no. 802121–802125): DILEWATI — spesifikasi identik dengan #180 (BK-DWP96C/R/RI, BK-MRS96C); nomor order alternatif dan fitur tambahan (SBS, RCF 3000–4000 g, −80–121 °C) digabungkan ke produk #180.
- #191 DPfusion SPD2, #192 DPfusion SP1: Alat Kesehatan / Alat Pemantauan Pasien (sama seperti pompa infus #173), tipe baru "Syringe Pump"; PERLU VERIFIKASI klasifikasi dan AKL. #192 baterai 12 jam (fitur) vs 8 jam (tabel) — konflik sumber.

## Pengujian

- `tsc --noEmit` lulus; build ulang dan pemeriksaan ID/nama/model duplikat bersih.
- test13: 190 produk baru (brand, gambar, spesifikasi, deskripsi, slug, facet tipe, pencarian per model/nama/keyword, filter tipe), 1680 produk lama tidak berubah dan urutan tetap, manifest cocok — ALL CHECKS PASSED.
- Seri otomatis: SCSJ-II (20/120/300L), BK-UP, BK-HYG, MS4/MS7-H380-E, BK-MS400/MS120, BK-WSE.
