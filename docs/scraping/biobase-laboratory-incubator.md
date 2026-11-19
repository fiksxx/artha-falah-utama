# Integrasi BIOBASE – Laboratory Incubator

Sumber: https://www.biobase.com/product-list/laboratory-incubator (7 halaman daftar) dan 11 subkategori (CO₂, Constant-Temperature, Biochemistry, Lighting, Climate, Constant Temperature and Humidity, Mould, Shaking, Multifunctional, Dual-use Drying Oven Incubator, Thermo Shaker Incubator).
Tanggal scraping: 10 November 2026 · Brand: BIOBASE (`brand-03`)

## Ringkasan

| Item | Jumlah |
|---|---|
| Halaman produk ditemukan | 78 (75 di daftar utama + 3 yang hanya ada di subkategori Dual-use Drying Oven Incubator; subkategori Thermo Shaker Incubator kosong) |
| Produk berhasil ditambahkan | 74 (`product-1085` s.d. `product-1158`) |
| Model/varian yang tercakup | 282 |
| Halaman duplikat yang dilewati | 3 (#55, #71, #72) |
| Halaman gagal diproses | 1 (#73 – halaman tanpa model dan spesifikasi) |
| Duplikat terhadap katalog lama | 0 (tidak ada model BIOBASE inkubator sebelumnya; produk Infitek berbeda brand) |

Pembagian kategori (berdasarkan fungsi):

- **Alat Lab › Inkubator** – 66 produk
- **Alat Lab › Pengujian Farmasi** – 3 produk
- **Alat Lab › Alat Pemanas** – 3 produk
- **Alat Lab › Peralatan Keselamatan Kerja** – 1 produk
- **Alat Lab › Instrumen Analitik** – 1 produk

Jenis produk: CO2 incubator, tri-gas incubator, shaking incubator, constant temperature incubator, biochemical/BOD incubator, mould incubator, constant temperature & humidity incubator, lighting & climate incubator, platelet incubator, gel card incubator, biological indicator incubator, multi-chamber incubator, water jacket incubator, portable incubator, temperature & humidity test chamber, stability test chamber, formaldehyde emission test chamber, filtered storage cabinet, dan drying oven/incubator dua fungsi.

## Keputusan varian

Satu halaman sumber = satu produk; model-model pada halaman yang sama (mis. BJPX-C100M s.d. C300M) digabung dan nilai per model ditulis berurutan dipisah " / ". Seri berbeda pada halaman berbeda (mis. BJPX-I-80 "Biochemistry" vs BJPX-I-80L "Cooling"; BJPX-H50N vs BJPX-H50SN/SF) tetap produk terpisah karena spesifikasinya berbeda.

## Perubahan file

- `src/lib/data/products.ts` – array baru `biobaseIncubatorSeeds` (74 produk), digabung setelah `biobaseDisinfectionSeeds`. Produk lama tidak diubah.
- `src/lib/data/category-pages.ts` – teks pengantar Inkubator, Pengujian Farmasi, Alat Pemanas, dan Instrumen Analitik diperluas.
- `scripts/data/biobase-incubator-assets.json` – 74 URL gambar resmi (tanpa brosur, sesuai keputusan sebelumnya).

## Aset

Gambar: foto utama galeri resmi (img.waimaoniu.net), disimpan sebagai `public/images/products/product-<id>.jpg`. Jalankan:

```
node scripts/download-biobase-assets.mjs incubator
```

Brosur tidak diunduh dan produk kategori ini tidak menampilkan tombol brosur.

## Pengujian

- `tsc --noEmit` atas seluruh modul data & katalog: lulus.
- Total produk 1.141 (sebelumnya 1.067); BIOBASE 257. Tidak ada ID atau slug ganda.
- Pencarian: "BJPX-C160T", "bjpxc160t", "BOV-D72P", "inkubator jamur", "shaking incubator" menemukan produk baru; pencarian produk lama ("pipet") tidak berubah.
- Filter: BIOBASE + Inkubator 66; Alat Lab › Inkubator 106; tipe "CO2 Incubator" 7; tipe "Shaking Incubator" 20; brand Infitek tetap 825.

## Daftar produk yang diintegrasikan

| ID | Nama | Model | Kategori | Tipe | Sumber |
|---|---|---|---|---|---|
| product-1085 | CO2 Incubator Dry Heat BJPX-C50D / C80D / C160D / C180D / C220D / C300D | BJPX-C50D / BJPX-C80D / BJPX-C160D / BJPX-C180D / BJPX-C220D / BJPX-C300D | Alat Lab › Inkubator | CO2 Incubator | #0 |
| product-1086 | CO2 Incubator Air Jacket BJPX-C50II / BJPX-C80II / BJPX-C160II | BJPX-C50II / BJPX-C80II / BJPX-C160II | Alat Lab › Inkubator | CO2 Incubator | #1 |
| product-1087 | Constant Temperature and Humidity Incubator BJPX-HTB Series | BJPX-HTB100 / BJPX-HTB150 / BJPX-HTB200 / BJPX-HTB250 / BJPX-HTB400 | Alat Lab › Inkubator | Constant Temperature and Humidity Incubator | #2 |
| product-1088 | Low Temperature Biochemistry Incubator BJPX-B LI / LII Series | BJPX-B150LI / BJPX-B150LII / BJPX-B250LI / BJPX-B250LII / BJPX-B300LI / BJPX-B300LII / BJPX-B400LI / BJPX-B400LII | Alat Lab › Inkubator | Low Temperature Incubator | #3 |
| product-1089 | Stacked Large Capacity Shaking Incubator BJPX-2012N / BJPX-2012RN | BJPX-2012N / BJPX-2012RN | Alat Lab › Inkubator | Shaking Incubator | #4 |
| product-1090 | Stacked Large Capacity Shaking Incubator BJPX-SDW Series | BJPX-SDW10 / BJPX-SDW20 / BJPX-SDW10-L / BJPX-SDW20-L | Alat Lab › Inkubator | Shaking Incubator | #5 |
| product-1091 | Stacked Large Capacity Shaking Incubator BJPX-SDL10 / BJPX-SDL20 | BJPX-SDL10 / BJPX-SDL20 | Alat Lab › Inkubator | Shaking Incubator | #6 |
| product-1092 | Stacked Large Capacity Shaking Incubator BJPX-SDT10 / BJPX-SDT20 | BJPX-SDT10 / BJPX-SDT20 | Alat Lab › Inkubator | Shaking Incubator | #7 |
| product-1093 | Climate Incubator BJPX-A / AII / AIII Series (248 – 402 L) | BJPX-A250 / BJPX-A250II / BJPX-A300 / BJPX-A300II / BJPX-A300III / BJPX-A400 / BJPX-A400II | Alat Lab › Inkubator | Climate Incubator | #8 |
| product-1094 | Tri-Gas CO2 Incubator BJPX-C80T / BJPX-C160T | BJPX-C80T / BJPX-C160T | Alat Lab › Inkubator | Tri-Gas Incubator | #9 |
| product-1095 | Low Temperature CO2 Incubator BJPX-C80III / BJPX-C160III | BJPX-C80III / BJPX-C160III | Alat Lab › Inkubator | CO2 Incubator | #10 |
| product-1096 | CO2 Incubator Air & Water Jacket BJPX-C50 / C80 / C160 / C80S / C160S | BJPX-C50 / BJPX-C80 / BJPX-C160 / BJPX-C80S / BJPX-C160S | Alat Lab › Inkubator | CO2 Incubator | #11 |
| product-1097 | CO2 Incubator Medical Series BJPX-C100M / C160M / C200M / C300M | BJPX-C100M / BJPX-C160M / BJPX-C200M / BJPX-C300M | Alat Lab › Inkubator | CO2 Incubator | #12 |
| product-1098 | Medicine Stability Test Chamber BJPX-MS120A / MS288A / MS500A | BJPX-MS120A / BJPX-MS288A / BJPX-MS500A | Alat Lab › Pengujian Farmasi | Stability Test Chamber | #13 |
| product-1099 | Small Capacity Thermostatic Shaking Incubator BJPX-ST Series | BJPX-ST10-L / BJPX-ST11-L / BJPX-ST10 / BJPX-ST11 / BJPX-ST20 | Alat Lab › Inkubator | Shaking Incubator | #14 |
| product-1100 | Vertical Type Shaking Incubator BJPX-SL10 / SL10-L / SL20 / SL20-L | BJPX-SL10-L / BJPX-SL10 / BJPX-SL20-L / BJPX-SL20 | Alat Lab › Inkubator | Shaking Incubator | #15 |
| product-1101 | Medicine Stability Test Chamber BJPX-MT250 | BJPX-MT250 | Alat Lab › Pengujian Farmasi | Stability Test Chamber | #16 |
| product-1102 | Biochemistry Incubator BJPX-I Series (80 – 400 L) | BJPX-I-80 / BJPX-I-100 / BJPX-I-150 / BJPX-I-200 / BJPX-I-250 / BJPX-I-300 / BJPX-I-400 | Alat Lab › Inkubator | Biochemical Incubator | #17 |
| product-1103 | Biochemistry Incubator BJPX-B100 / B150 / B200 / B250 | BJPX-B100 / BJPX-B150 / BJPX-B200 / BJPX-B250 | Alat Lab › Inkubator | Biochemical Incubator | #18 |
| product-1104 | Climate Incubator BJPX-E280 / BJPX-E380 / BJPX-E460 | BJPX-E280 / BJPX-E380 / BJPX-E460 | Alat Lab › Inkubator | Climate Incubator | #19 |
| product-1105 | Mould Incubator BJPX-MB100 / MB150 / MB200 / MB250 | BJPX-MB100 / BJPX-MB150 / BJPX-MB200 / BJPX-MB250 | Alat Lab › Inkubator | Mould Incubator | #20 |
| product-1106 | Mould Incubator BJPX-M100P / M150P / M200P / M250P | BJPX-M100P / BJPX-M150P / BJPX-M200P / BJPX-M250P | Alat Lab › Inkubator | Mould Incubator | #21 |
| product-1107 | Mould Incubator BJPX-M100B / M150B / M200B / M250B | BJPX-M100B / BJPX-M150B / BJPX-M200B / BJPX-M250B | Alat Lab › Inkubator | Mould Incubator | #22 |
| product-1108 | Mould Incubator BJPX-MN Series (80 – 400 L) | BJPX-M80N / BJPX-M100N / BJPX-M150N / BJPX-M200N / BJPX-M250N / BJPX-M300N / BJPX-M400N | Alat Lab › Inkubator | Mould Incubator | #23 |
| product-1109 | Constant Temperature and Humidity Incubator BJPX-HTBII Series | BJPX-HT80BII / BJPX-HT100BII / BJPX-HT150BII / BJPX-HT200BII / BJPX-HT250BII / BJPX-HT300BII / BJPX-HT400BII | Alat Lab › Inkubator | Constant Temperature and Humidity Incubator | #24 |
| product-1110 | Constant Temperature and Humidity Incubator BJPX-HT1000(PC) | BJPX-HT1000(PC) | Alat Lab › Inkubator | Constant Temperature and Humidity Incubator | #25 |
| product-1111 | Lighting Incubator BJPX-L200BK / BJPX-L200BKII | BJPX-L200BK / BJPX-L200BKII | Alat Lab › Inkubator | Lighting Incubator | #26 |
| product-1112 | Multifunctional Incubator BJPX-Y100 / Y150 / Y200 / Y300 | BJPX-Y100 / BJPX-Y150 / BJPX-Y200 / BJPX-Y300 | Alat Lab › Inkubator | Multifunctional Incubator | #27 |
| product-1113 | Cooling Incubator BJPX-I-80L / 200L / 250L / 300L / 400L | BJPX-I-80L / BJPX-I-200L / BJPX-I-250L / BJPX-I-300L / BJPX-I-400L | Alat Lab › Inkubator | Cooling Incubator | #28 |
| product-1114 | Large Capacity Vertical Type Shaking Incubator BJPX-SL220-LI | BJPX-SL220-LI | Alat Lab › Inkubator | Shaking Incubator | #29 |
| product-1115 | Gel Card Incubator BJPX-SK24 | BJPX-SK24 | Alat Lab › Inkubator | Gel Card Incubator | #30 |
| product-1116 | Gel Card Incubator BK-RC24 | BK-RC24 | Alat Lab › Inkubator | Gel Card Incubator | #31 |
| product-1117 | Large Capacity Vertical Type Shaking Incubator Double Door & Double Layer BJPX-SL220-LII | BJPX-SL220-LII | Alat Lab › Inkubator | Shaking Incubator | #32 |
| product-1118 | Large Capacity Vertical Type Shaking Incubator Double Door Double Layer BJPX-1102X / BJPX-2102X | BJPX-1102X / BJPX-2102X | Alat Lab › Inkubator | Shaking Incubator | #33 |
| product-1119 | Vertical Type Shaking Incubator Single Door Double Door BJPX-1102D / BJPX-2102D | BJPX-1102D / BJPX-2102D | Alat Lab › Inkubator | Shaking Incubator | #34 |
| product-1120 | Small Capacity Thermostatic Shaking Incubator BJPX-100N / BJPX-200N | BJPX-100N / BJPX-200N | Alat Lab › Inkubator | Shaking Incubator | #35 |
| product-1121 | Portable Constant-Temperature Incubator BJPX-H10 | BJPX-H10 | Alat Lab › Inkubator | Portable Incubator | #36 |
| product-1122 | Clean Gas Type Medicine Storage Cabinet BK-C800 | BK-C800 | Alat Lab › Peralatan Keselamatan Kerja | Filtered Storage Cabinet | #37 |
| product-1123 | Medicine Stability Test Chamber BJPX-MS250 / MS300 / MS400 | BJPX-MS250 / BJPX-MS300 / BJPX-MS400 | Alat Lab › Pengujian Farmasi | Stability Test Chamber | #38 |
| product-1124 | Small Capacity Thermostatic Shaking Incubator BJPX-ST68B / BJPX-ST80B | BJPX-ST68B / BJPX-ST80B | Alat Lab › Inkubator | Shaking Incubator | #39 |
| product-1125 | Constant-Temperature Incubator BJPX-H35 / H50II / H80II / H160II / H270II | BJPX-H35 / BJPX-H50II / BJPX-H80II / BJPX-H160II / BJPX-H270II | Alat Lab › Inkubator | Constant Temperature Incubator | #40 |
| product-1126 | Constant-Temperature Incubator BJPX-H30L | BJPX-H30L | Alat Lab › Inkubator | Constant Temperature Incubator | #41 |
| product-1127 | Touch Screen Constant-Temperature Incubator BJPX-H BK Series | BJPX-H54BK(D/G) / BJPX-H88BK(D/G) / BJPX-H160BK(D/G) / BJPX-H200BK(G) / BJPX-H270BK(D/G) | Alat Lab › Inkubator | Constant Temperature Incubator | #42 |
| product-1128 | Platelet Incubator BJPX-SP03 | BJPX-SP03 | Alat Lab › Inkubator | Platelet Incubator | #43 |
| product-1129 | Mould Incubator BJPX-M70PF / BJPX-M150PF / BJPX-M250PF | BJPX-M70PF / BJPX-M150PF / BJPX-M250PF | Alat Lab › Inkubator | Mould Incubator | #44 |
| product-1130 | CO₂ Climate Incubator BJPX-CA500 / CA1000 / CA1500 Series | BJPX-CA500-B3 / CA500-C3 / CA500-D3 / BJPX-CA1000-B3 / CA1000-C3 / CA1000-D3 / BJPX-CA1500-B3 / CA1500-C3 / CA1500-D3 | Alat Lab › Inkubator | Climate Incubator | #45 |
| product-1131 | Multi-chamber Constant Temperature Incubator BJPX-H150-2C / BJPX-H100-4C | BJPX-H150-2C / BJPX-H100-4C | Alat Lab › Inkubator | Multi-chamber Incubator | #46 |
| product-1132 | Constant-Temperature Incubator BJPX-H50N / BJPX-H105N / BJPX-H155N | BJPX-H50N / BJPX-H105N / BJPX-H155N | Alat Lab › Inkubator | Constant Temperature Incubator | #47 |
| product-1133 | Biochemistry Incubator BJPX-B150S / B250S / B400S / B560S | BJPX-B150S / BJPX-B250S / BJPX-B400S / BJPX-B560S | Alat Lab › Inkubator | Biochemical Incubator | #48 |
| product-1134 | Constant-Temperature Incubator BJPX-H SN / SF Series | BJPX-H50SN / BJPX-H105SN / BJPX-H155SN / BJPX-H50SF / BJPX-H105SF / BJPX-H155SF | Alat Lab › Inkubator | Constant Temperature Incubator | #49 |
| product-1135 | Climate Incubator BJPX-A1000CI / BJPX-A1500CI | BJPX-A1000CI / BJPX-A1500CI | Alat Lab › Inkubator | Climate Incubator | #50 |
| product-1136 | Constant-Temperature Incubator BJPX-H50IV / H80IV / H160IV / H270IV | BJPX-H50IV / BJPX-H80IV / BJPX-H160IV / BJPX-H270IV | Alat Lab › Inkubator | Constant Temperature Incubator | #51 |
| product-1137 | High and Low Temperature Test Chamber BJPX-HL Series | BJPX-HL50C/D / BJPX-HL80C/D/E / BJPX-HL100C/D/E / BJPX-HL150C/D/E / BJPX-HL225C/D/E / BJPX-HL408C/D/E / BJPX-HL800C/D/E / BJPX-HL1000C/D/E | Alat Lab › Inkubator | Temperature & Humidity Test Chamber | #52 |
| product-1138 | Platelet Incubator BJPX-SP05 / SP08 / SP10 / SP18 / SP36 | BJPX-SP05 / BJPX-SP08 / BJPX-SP10 / BJPX-SP18 / BJPX-SP36 | Alat Lab › Inkubator | Platelet Incubator | #53 |
| product-1139 | Lighting Incubator BJPX-L / LII Series (159 – 402 L) | BJPX-L150 / BJPX-L150II / BJPX-L250 / BJPX-L250II / BJPX-L300 / BJPX-L300II / BJPX-L400 / BJPX-L400II | Alat Lab › Inkubator | Lighting Incubator | #54 |
| product-1140 | Constant Temperature Incubator BJPX-H BE Series (RT+5 – 120 °C) | BJPX-H30BE / BJPX-H45BE / BJPX-H65BE / BJPX-H85BE / BJPX-H125BE / BJPX-H230BE | Alat Lab › Inkubator | Constant Temperature Incubator | #56 |
| product-1141 | Laboratory Constant Temperature Incubator BJPX-H30II / H48II / H64II / H123II / H230II | BJPX-H30II / BJPX-H48II / BJPX-H64II / BJPX-H123II / BJPX-H230II | Alat Lab › Inkubator | Constant Temperature Incubator | #57 |
| product-1142 | Artificial Climate Incubator BJPX-C BEII Series (80 – 600 L) | BJPX-C80BEII / BJPX-C150BEII / BJPX-C250BEII / BJPX-C350BEII / BJPX-C450BEII / BJPX-C600BEII | Alat Lab › Inkubator | Climate Incubator | #58 |
| product-1143 | Climate Incubator BJPX-AB/E Series (160 – 400 L) | BJPX-A160B/E / BJPX-A250B/E / BJPX-A300B/E / BJPX-A400B/E | Alat Lab › Inkubator | Climate Incubator | #59 |
| product-1144 | Lighting Incubator BJPX-L B/E Series (160 – 400 L) | BJPX-L160B/E / BJPX-L250B/E / BJPX-L300B/E / BJPX-L400B/E | Alat Lab › Inkubator | Lighting Incubator | #60 |
| product-1145 | Horizontal Shaking Incubator BJPX-SW10 / SW10-L / SW20 / SW20-L | BJPX-SW10 / BJPX-SW10-L / BJPX-SW20 / BJPX-SW20-L | Alat Lab › Inkubator | Shaking Incubator | #61 |
| product-1146 | Mould Incubator BJPX-MBI Series (80 – 400 L) | BJPX-M80BI / BJPX-M100BI / BJPX-M150BI / BJPX-M200BI / BJPX-M250BI / BJPX-M300BI / BJPX-M400BI | Alat Lab › Inkubator | Mould Incubator | #62 |
| product-1147 | Multi-program BOD Incubator BJPX-B70P / BJPX-B150P / BJPX-B250P | BJPX-B70P / BJPX-B150P / BJPX-B250P | Alat Lab › Inkubator | BOD Incubator | #63 |
| product-1148 | Constant Temperature and Humidity Incubator BJPX-HT70P / HT150P / HT250P | BJPX-HT70P / BJPX-HT150P / BJPX-HT250P | Alat Lab › Inkubator | Constant Temperature and Humidity Incubator | #64 |
| product-1149 | Multi-chamber Biochemical & Mould Incubator BJPX-B150-2C / B100-4C / M150-2C / M100-4C | BJPX-B150-2C / BJPX-B100-4C / BJPX-M150-2C / BJPX-M100-4C | Alat Lab › Inkubator | Multi-chamber Incubator | #65 |
| product-1150 | Constant-Temperature Incubator (Water Jacket) BJPX-HWJ163 | BJPX-HWJ163 | Alat Lab › Inkubator | Water Jacket Incubator | #66 |
| product-1151 | Formaldehyde Emission Test Chamber BJPX-FE801-3 | BJPX-FE801-3 | Alat Lab › Instrumen Analitik | Emission Test Chamber | #67 |
| product-1152 | Biological Indicator Incubator BIO-80 | BIO-80 | Alat Lab › Inkubator | Biological Indicator Incubator | #68 |
| product-1153 | Tabletop Constant Temperature Shaking Incubator BX-T-HB | BX-T-HB | Alat Lab › Inkubator | Shaking Incubator | #69 |
| product-1154 | Biological Indicator Incubator Bit1000 / Bit1000-S | Bit1000 / Bit1000-S | Alat Lab › Inkubator | Biological Indicator Incubator | #70 |
| product-1155 | Big Mould Incubator BJPX-M / MII / MIII Series (160 – 397 L) | BJPX-M150 / M200 / M250 / M300 / M400 / BJPX-M150II / M200II / M250II / M300II / M400II / BJPX-M150III / M200III / M250III / M300III / M400III | Alat Lab › Inkubator | Mould Incubator | #74 |
| product-1156 | Drying Oven/Incubator (Dual Purpose) BOV-D35 / D53 / D87 / D149 / D248 | BOV-D35 / BOV-D53 / BOV-D87 / BOV-D149 / BOV-D248 | Alat Lab › Alat Pemanas | Drying Oven/Incubator | #75 |
| product-1157 | Drying Oven/Incubator (Dual Purpose) BOV-D20P / D45P / D72P / D125P / D210P | BOV-D20P / BOV-D45P / BOV-D72P / BOV-D125P / BOV-D210P | Alat Lab › Alat Pemanas | Drying Oven/Incubator | #76 |
| product-1158 | Drying Oven/Incubator (Dual Purpose) BOV-D35S / D50S / D70S / D140S / D240S | BOV-D35S / BOV-D50S / BOV-D70S / BOV-D140S / BOV-D240S | Alat Lab › Alat Pemanas | Drying Oven/Incubator | #77 |

## Duplikat & halaman yang tidak diproses
- Sumber #55 Dry Heat CO2 Incubator BJPX-C80D/C160D → model sudah tercakup di product-1085 (seri BJPX-C…D, sumber #0). Data di halaman #55 berbeda: fluktuasi ±0,3 °C (vs ±0,5 °C), keseragaman ±0,5 °C (vs ±1,0 °C), lingkungan 5 – 30 °C (vs 18 – 30 °C), konsumsi 650 W kultur / 1900 W sterilisasi (C80D) dan 700 / 1950 W (C160D) vs 1700 W, ukuran internal C160D 460 × 551 × 646 mm (vs 551 × 462 × 646), eksternal 620 × 596 × 1007 / 710 × 786 × 1107 mm, berat 90/110 kg & 110/135 kg. Perlu konfirmasi versi mana yang berlaku.
- product-1146 BJPX-MBI: kapasitas di tabel tanpa satuan (80 – 400); baris rentang kelembapan tidak dicantumkan.
- product-1149 multi-chamber: tabel tidak mencantumkan kapasitas per ruang, berat, dan ukuran kemasan; header kolom tidak konsisten (M100-4C colspan 2) — nilai dipetakan per model berdasarkan pola 2C/4C.
- product-1151 BJPX-FE801-3: chamber uji emisi material (bukan inkubator) — diklasifikasikan ke Alat Lab › Instrumen Analitik. Nilai kekedapan "≤1* m3/min" tidak lengkap di sumber.
- product-1147/1148: ukuran sama persis dengan BJPX-M…PF (product-1129) — ditulis apa adanya dari masing-masing halaman.
- product-1154 Bit1000/Bit1000-S: tabel modul menyebut "BIO-1000" dan "BIO-1000S", berbeda dengan nama model Bit1000/Bit1000-S.
- product-1155 BJPX-M (big mould): halaman tidak menyebut rentang kelembapan; kapasitas sama dengan seri MN tetapi model berbeda.
- product-1156 – 1158 (BOV-D dual purpose): diklasifikasikan ke Alat Lab › Alat Pemanas karena fungsi utama oven pengering (hingga 200 – 300 °C) sekaligus inkubator; sumber mengelompokkannya di subkategori "Dual-use Drying Oven Incubator" yang tidak tampil di daftar utama Laboratory Incubator.
- product-1158 BOV-D50S: ukuran internal 415 × 370 × 345 mm lebih besar lebarnya dari BOV-D70S — ditulis apa adanya.
- Sumber #71 Lighting Incubator BJPX-LB/E → duplikat model product-1144 (sumber #60); perbedaan: berat kotor L250B/E 90 kg (vs 110 kg di #60).
- Sumber #72 Climate Incubator BJPX-A Series → duplikat model product-1143 (sumber #59); data identik.
- Sumber #73 "160l 270l Constant Temperature Incubator Laboratory Medical" → GAGAL DIPROSES: halaman hanya berisi judul dan dua poin fungsi keamanan, tanpa nama model maupun tabel spesifikasi (kemungkinan BJPX-H160II/H270II yang sudah ada di product-1125, tetapi tidak dapat dipastikan).

## Data yang perlu verifikasi lebih lanjut
- product-1096 BJPX-C50…C160S: berat bersih tertulis "88 kg" pada sel gabungan untuk C160 dan C80S.
- product-1097 BJPX-C…M: URL sumber menyebut model C260M, tetapi tabel spesifikasi hanya memuat C100M/C160M/C200M/C300M (C260M tidak dicantumkan).
- product-1093 BJPX-A300III: intensitas cahaya tertulis "0~20000" tanpa satuan Lux.
- product-1100 BJPX-SL: tabel sumber memiliki sel gabungan yang tidak konsisten (kolom BJPX-SL10 tertulis colspan 2; baris refrigeran "/ {cs2} | R290 {cs3}"). Ditafsirkan: SL10-L & SL10 tanpa pendingin, SL20-L & SL20 dengan R290 75 g (sesuai rentang suhu 4 – 60 °C).
- product-1099 BJPX-ST: ukuran kemasan & berat per model (5 nilai) dicantumkan apa adanya.
- product-1113 BJPX-I…L: berat bersih BJPX-I-300L (115 kg) lebih kecil dari I-250L (120 kg) — ditulis apa adanya.
- product-1113 vs product-1102: BJPX-I-80L…400L (−10 – 65 °C, "Cooling Incubator") dan BJPX-I-80…400 (0 – 65 °C, "Biochemistry Incubator") adalah halaman dan spesifikasi berbeda; dijadikan produk terpisah.
- product-1118 BJPX-1102X/2102X: fungsi tambahan menyebut "BJPX-2102D" (kemungkinan salah ketik untuk 2102X).
- product-1114 BJPX-SL220-LI: kapasitas standar "5000*7" tanpa satuan ml.
- product-1124 BJPX-ST68B/ST80B: poin fitur no. 5 dan 7 di sumber tidak terbaca jelas ("High-definition chemical floor glass mouth has right pole ten hole…", "purple makes the experiment…"); hanya bagian yang jelas yang diterjemahkan.
- product-1122 BK-C800: lemari penyimpanan berfilter (bukan inkubator) — diklasifikasikan ke Alat Lab › Peralatan Keselamatan Kerja, sejalan dengan lemari penyimpanan bahan kimia yang sudah ada.
- product-1127 BJPX-H…BK: judul sumber menulis "BJPX-H270BK(G)", tetapi tabel menulis "BJPX-H270BK(D/G)" dengan data tipe D dan G — mengikuti tabel.
- product-1130 BJPX-CA: halaman tidak mencantumkan ukuran internal/eksternal maupun berat bersih (hanya ukuran kemasan & berat kotor).
- product-1132 BJPX-H…N: halaman tidak mencantumkan ukuran internal/eksternal maupun berat bersih.
- product-1129 BJPX-M…PF: baris "Shell Number 5/9/12" ditulis apa adanya (tampaknya jumlah dudukan rak); "Shell 2 / Shelf Rack 4" ditulis sebagai rak standar.
- product-1137 BJPX-HL: catu daya 220 V mencakup 5 kolom tabel dan 380 V mencakup 4 kolom, sementara kolom BJPX-HL225 bergabung 2 kolom — pembagian tegangan untuk HL225 tidak pasti (HL50 – HL150: 220 V; HL408 – HL1000: 380 V). Material insulasi ditulis "ethyl chloroformate foam" di sumber.
- product-1138 BJPX-SP: konsumsi daya SP08 (950 W) dan SP18 (950 W) lebih kecil dari SP05 (1200 W) — ditulis apa adanya.
- product-1133 BJPX-B…S, product-1136 BJPX-HIV: halaman tidak mencantumkan berat bersih.
- product-1140 BJPX-H…BE: catu daya BJPX-H125BE tertulis "22V/5A" (kemungkinan 220 V); ditulis apa adanya dengan keterangan.
- product-1141 BJPX-H…II: nama model H48II/H64II/H123II tetapi kapasitas di tabel 45/65/125 L.
- product-1142 BJPX-C…BEII: baris dimensi ketiga di sumber juga berlabel "Internal Size" (kemungkinan ukuran kemasan) — dicantumkan dengan keterangan; urutan dimensi di sumber D×W×H.
- product-1143/1144: ukuran kemasan A300B / L300B tertulis "846*515*1750" (kemungkinan 846*815*1750) — ditulis apa adanya.
