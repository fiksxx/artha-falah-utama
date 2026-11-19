# Scraping BIOBASE — Centrifuge

- **Sumber kategori:** https://www.biobase.com/product-list/centrifuge (7 halaman daftar; subkategori mini, low speed, high speed, other specific function)
- **Tanggal scraping:** 10 November 2026
- **ID:** product-1165 – product-1244 (array `biobaseCentrifugeSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs centrifuge` (manifest `scripts/data/biobase-centrifuge-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk unik ditemukan | 81 |
| Halaman detail berhasil diekstraksi | 81 |
| Produk ditambahkan | 80 |
| Model/varian teridentifikasi (dalam 80 produk) | 114 |
| Duplikat dilewati | 1 |
| Gagal diproses | 0 |

Kebijakan varian: satu halaman sumber menjadi satu produk. Multi-model ditulis di field `model` (dipisah " / ") dengan spesifikasi per model. Pilihan rotor tidak dibuat sebagai produk terpisah; rotor dicatat di `additionalInformation` (id `rotors`) dan status standar/opsionalnya tidak diasumsikan.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1165 | Table Top High Speed Refrigerated Centrifuge BKC-TH16RD | BKC-TH16RD | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-refrigerated-centrifuge-bkc-th16rhd) |
| product-1166 | Table Top Low Speed Large Capacity Centrifuge BKC-TL5C | BKC-TL5C | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-large-capacity-centrifuge-bkc-tl5c) |
| product-1167 | Blood Bag Centrifuge BKC-VL8RD-I | BKC-VL8RD-I | Sentrifugasi › Blood Bag Centrifuge | [sumber](https://www.biobase.com/product/blood-bag-centrifuge-bkc-vl8rd-i) |
| product-1168 | Cytology Centrifuge BKC-TL4Cyto-I | BKC-TL4Cyto-I | Sentrifugasi › Cytocentrifuge | [sumber](https://www.biobase.com/product/cytology-centrifuge-bkc-tl4cyto-i) |
| product-1169 | Single Speed Mini Centrifuge Mini-5 / Mini-7 / Mini-12 | Mini-5 / Mini-7 / Mini-12 | Sentrifugasi › Microcentrifuge | [sumber](https://www.biobase.com/product/mini-12-centrifuge) |
| product-1170 | Table Top Low Speed Centrifuge BKC-TL4CII (CGF/PRF) | BKC-TL4CII | Sentrifugasi › PRP/CGF Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl4cii) |
| product-1171 | Immune Blood Centrifuge BKC-TB4G | BKC-TB4G | Sentrifugasi › Blood Bank Centrifuge | [sumber](https://www.biobase.com/product/immune-blood-centrifuge-bkc-tb4g) |
| product-1172 | Gel Card Centrifuge BKC-TLCT4Y | BKC-TLCT4Y | Sentrifugasi › Gel Card Centrifuge | [sumber](https://www.biobase.com/product/gel-card-centrifuge-bkc-tlct4y) |
| product-1173 | Automatic Uncovering Centrifuge BKC-AU5MT / BKC-AU5BT / BKC-AU5KT | BKC-AU5MT / BKC-AU5BT / BKC-AU5KT | Sentrifugasi › Automatic Uncapping Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-au5mtbkc-au5btbkc-au5kt) |
| product-1174 | Capillary Centrifuge BKC-MH12-B | BKC-MH12-B | Sentrifugasi › Microhematocrit Centrifuge | [sumber](https://www.biobase.com/product/capillary-centrifuge-bkc-mh12-b) |
| product-1175 | Multi-rotor Table Top High Speed Refrigerated Centrifuge BKC-TH21RM | BKC-TH21RM | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/multi-rotor-table-top-high-speed-refrigerated-centrifuge-bkc-th21rm) |
| product-1176 | Table Top High Speed Refrigerated Centrifuge BKC-TH16RE / BKC-TH16RM | BKC-TH16RE / BKC-TH16RM | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th16re) |
| product-1177 | Table Top High Speed Centrifuge BKC-MH20-B | BKC-MH20-B | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/micro-high-speed-centrifuge-bkc-mh20-b) |
| product-1178 | Table Top High Speed Centrifuge BKC-TH18I | BKC-TH18I | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th18i) |
| product-1179 | Table Top High Speed Centrifuge BKC-TH16E | BKC-TH16E | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th16e) |
| product-1180 | Low Speed Large Capacity Refrigerated Centrifuge BKC-VL5RML | BKC-VL5RML | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/low-speed-large-capacity-refrigerated-centrifuge-bkc-vl5rml) |
| product-1181 | Table Top Low Speed Centrifuge BKC-TL6M | BKC-TL6M | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl6m) |
| product-1182 | Table Top Low Speed Centrifuge BKC-TL5M | BKC-TL5M | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl5m) |
| product-1183 | Table Top Low Speed Centrifuge BKC-TL5E | BKC-TL5E | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl5e) |
| product-1184 | Table Top Low Speed Centrifuge BKC-TL4MII | BKC-TL4MII | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl4mii) |
| product-1185 | Table Top Low Speed Centrifuge BKC-TL4X | BKC-TL4X | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl4x) |
| product-1186 | Table Top Low Speed Centrifuge BKC-TL4C | BKC-TL4C | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl4c) |
| product-1187 | Mini Centrifuge with Display Mini-5 / Mini-7 / Mini-10 / Mini-12 | Mini-5 / Mini-7 / Mini-10 / Mini-12 (with display) | Sentrifugasi › Microcentrifuge | [sumber](https://www.biobase.com/product/mini-centrifuge-mini-5710with-display) |
| product-1188 | Table Top High Speed Refrigerated Centrifuge BKC-TH21RS | BKC-TH21RS | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-refrigerated-centrifuge-bkc-th21rs) |
| product-1189 | High Speed Refrigerated Centrifuge BKC-TH23RII / BKC-TH24R / BKC-TH24RII | BKC-TH23RII / BKC-TH24R / BKC-TH24RII | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/of-high-speed-23000rpm-24000rpm-centrifuge-lab) |
| product-1190 | Table Top Low Speed Large Capacity Centrifuge BKC-TL6C | BKC-TL6C | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-large-capacity-centrifuge-bkc-tl6c) |
| product-1191 | Table Top High Speed Refrigerated Centrifuge BKC-TH18RC / BKC-TH18RB | BKC-TH18RC / BKC-TH18RB | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-refrigerated-centrifuge-bkc-th18rc-bkc-th18rb) |
| product-1192 | Table Top High Speed Refrigerated Centrifuge BKC-TH16RC-I / BKC-TH16RB | BKC-TH16RC-I / BKC-TH16RB | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-refrigerated-centrifuge-bkc-th16rc-i-bkc-th16rb) |
| product-1193 | Table Top Low Speed Centrifuge BKC-TL5VI / BKC-TL6III / BKC-TL6IV | BKC-TL5VI / BKC-TL6III / BKC-TL6IV | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrif-ugebkc-tl5v-bkc-tl5vi-bkc-tl61ii-bkc-tl6lv) |
| product-1194 | Table Top Dairy Centrifuge BKC-MF5B / BKC-MF5C | BKC-MF5B / BKC-MF5C | Sentrifugasi › Dairy Centrifuge | [sumber](https://www.biobase.com/product/table-top-dairy-centrifugal-centrifuge-machine-for-dairy) |
| product-1195 | Table Top Low Speed Centrifuge BKC-TL4B | BKC-TL4B | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge) |
| product-1196 | Mini Centrifuge Mini-5S / Mini-7S / Mini-10S / Mini-12S | Mini-5S / Mini-7S / Mini-10S / Mini-12S | Sentrifugasi › Microcentrifuge | [sumber](https://www.biobase.com/product/mini-centrifuge-mini-5s-mini-7s-mini-10s-mini-12s) |
| product-1197 | Gel Card Centrifuge BKC-TL4G | BKC-TL4G | Sentrifugasi › Gel Card Centrifuge | [sumber](https://www.biobase.com/product/gel-card-centrifuge-bkc-tl4g) |
| product-1198 | Blood Bag Centrifuge BKC-VL8RD | BKC-VL8RD | Sentrifugasi › Blood Bag Centrifuge | [sumber](https://www.biobase.com/product/blood-bag-centrifuge-bkc-vl8rd) |
| product-1199 | PRP Centrifuge BKC-TL5BI | BKC-TL5BI | Sentrifugasi › PRP Centrifuge | [sumber](https://www.biobase.com/product/prp-centrifuge-bkc-tl5bi) |
| product-1200 | Table Top Low Speed Centrifuge (CGF) BKC-TL4V | BKC-TL4V | Sentrifugasi › PRP/CGF Centrifuge | [sumber](https://www.biobase.com/product/cgf-dental-centrifuge-bkc-tl4v) |
| product-1201 | Immune Blood Centrifuge BKC-TL4Ce | BKC-TL4Ce | Sentrifugasi › Blood Bank Centrifuge | [sumber](https://www.biobase.com/product/immune-blood-centrifuge) |
| product-1202 | Automatic Uncovering Centrifuge BKC-AU4A | BKC-AU4A | Sentrifugasi › Automatic Uncapping Centrifuge | [sumber](https://www.biobase.com/product/automatic-uncovering-centrifuge-bkc-au4a) |
| product-1203 | Hematocrit Centrifuge BKC-TH12Ca | BKC-TH12Ca | Sentrifugasi › Microhematocrit Centrifuge | [sumber](https://www.biobase.com/product/cytology-centrifuge-bkc-th12ca) |
| product-1204 | Microplate Centrifuge BKC-TL4MP | BKC-TL4MP | Sentrifugasi › Microplate Centrifuge | [sumber](https://www.biobase.com/product/microplate-centrifuge-bkc-tl4mp) |
| product-1205 | Microplate Centrifuge BKC-TL3MP | BKC-TL3MP | Sentrifugasi › Microplate Centrifuge | [sumber](https://www.biobase.com/product/microplate-centrifuge-bkc-tl3mp) |
| product-1206 | Cytology Centrifuge BKC-TL4Cyto | BKC-TL4Cyto | Sentrifugasi › Cytocentrifuge | [sumber](https://www.biobase.com/product/cytology-centrifuge) |
| product-1207 | Table Top High Speed Centrifuge BKC-TH16C | BKC-TH16C | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th16c) |
| product-1208 | Table Top High Speed Centrifuge BKC-TH16MB | BKC-TH16MB | Sentrifugasi › Microcentrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th16mb) |
| product-1209 | Floor Type Low Speed Centrifuge BKC-DL6C | BKC-DL6C | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/floor-type-low-speed-centrifuge) |
| product-1210 | Table Top High Speed Centrifuge BKC-TH16B | BKC-TH16B | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th16b) |
| product-1211 | Table Top Low Speed Refrigerated Centrifuge BKC-TL6CR | BKC-TL6CR | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-refrigerated-centrifuge-bkc-tl6cr) |
| product-1212 | Table Top Low Speed Centrifuge BKC-TL6B | BKC-TL6B | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl6b) |
| product-1213 | Table Top Low Speed Centrifuge BKC-TL5B | BKC-TL5B | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl5b) |
| product-1214 | Table Top Low Speed Centrifuge BKC-TL4P | BKC-TL4P | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl4p) |
| product-1215 | Medical Floor Centrifuge with Refrigeration BKC-BB6 (Customized) | BKC-BB6 (Customized) | Sentrifugasi › Blood Bag Centrifuge | [sumber](https://www.biobase.com/product/medical-floor-centrifuge-with-refrigeration-customized) |
| product-1216 | Table Top High Speed Refrigerated Centrifuge BKC-TH18R | BKC-TH18R | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-18500rpm-refrigerated-horizontal-centrifuge) |
| product-1217 | Table Top Low Speed Large Capacity Centrifuge BKC-TL5LII | BKC-TL5LII | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-large-capacity-centrifuge-bkc-tl5lii) |
| product-1218 | Low Speed Large Capacity Refrigerated Centrifuge BKC-TL5RL / BKC-VL6RLII | BKC-TL5RL / BKC-VL6RLII | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/low-speed-large-capacity-refrigerated-centrifuge) |
| product-1219 | High Speed Refrigerated Centrifuge BKC-VH21RL | BKC-VH21RL | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/biobase-bkc-vh21rl-lab-medical-refrigerated-centrifuge) |
| product-1220 | Table Top High Speed Centrifuge BKC-TH18II / BKC-TH21 | BKC-TH18II / BKC-TH21 | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th18ii-bkc-th21) |
| product-1221 | Low Speed Refrigerated Centrifuge BKC-TL5RIII | BKC-TL5RIII | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/low-speed-refrigerated-centrifugebkc-tl5riii) |
| product-1222 | Table Top Low Speed Refrigerated Centrifuge BKC-TL5RII | BKC-TL5RII | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-refrig-erated-centrifuge-bkc-tl5rii) |
| product-1223 | Table Top High Speed Refrigerated Centrifuge BKC-TH21RHD | BKC-TH21RHD | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-refrigerated-centrifuge-bkc-th21rhd) |
| product-1224 | Table Top High Speed Refrigerated Centrifuge BKC-TH20RHD | BKC-TH20RHD | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-refrigerated-centrifuge-bkc-th20rhd) |
| product-1225 | Table Top High Speed Refrigerated Centrifuge BKC-TH18RHD | BKC-TH18RHD | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-refrigerated-centrifuge-bkc-th18rhd) |
| product-1226 | Table Top High Speed Centrifuge BKC-TH16D | BKC-TH16D | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge-bkc-th16d) |
| product-1227 | Table Top High Speed Centrifuge BKC-TH16II | BKC-TH16II | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-high-speed-centrifuge) |
| product-1228 | Table Top Low Speed Refrigerated Centrifuge BKC-TL6RD | BKC-TL6RD | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-refrigerated-centrifuge-bkc-tl6rd) |
| product-1229 | Table Top Low Speed Centrifuge BKC-TL4IV / BKC-TL5VII | BKC-TL4IV / BKC-TL5VII | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifi-uge) |
| product-1230 | Low Speed Centrifuge Economical Type (Seri LC) | LC-HD / LC-4KII / LC-4KA / LC-4K-2 / LC-H4KII / LC-5K / LC-4KB / LC-4KC / LC-T4K / LC-H4K | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/economical-type-4000rpm-5000rpm-low-speed-centrifuge-machine) |
| product-1231 | Small Crude Oil Centrifuge BKC-OIL5B | BKC-OIL5B | Sentrifugasi › Oil Test Centrifuge | [sumber](https://www.biobase.com/product/biobase-bkc-oil5b-small-crude-oil-centrifuge-machine) |
| product-1232 | Table Top Low Speed Centrifuge BKC-TL5P | BKC-TL5P | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-bkc-tl5p) |
| product-1233 | Table Top Low Speed Centrifuge JW-2002 | JW-2002 | Sentrifugasi › Low Speed Centrifuge | [sumber](https://www.biobase.com/product/table-top-low-speed-centrifuge-jw-2002) |
| product-1234 | Vacuum Concentrator BKC-SD25 | BKC-SD25 | Persiapan Sampel › Vacuum Centrifugal Concentrator | [sumber](https://www.biobase.com/product/vacuum-concentrator-sd-25) |
| product-1235 | PRP Centrifuge BKC-PRP6 | BKC-PRP6 | Sentrifugasi › PRP Centrifuge | [sumber](https://www.biobase.com/product/prp-centrifuge-bkc-prp6) |
| product-1236 | Blood Bag Bank Centrifuge BKC-BB6 / BKC-BB6A / BKC-BB7 | BKC-BB6 / BKC-BB6A / BKC-BB7 | Sentrifugasi › Blood Bag Centrifuge | [sumber](https://www.biobase.com/product/bkc-bb7-blood-bag-bank-table-type-centrifuge-machine) |
| product-1237 | Blood Bag Bank Centrifuge BKC-BB8 | BKC-BB8 | Sentrifugasi › Blood Bag Centrifuge | [sumber](https://www.biobase.com/product/blood-bag-bank-table-type-centrifuge-machinebkc-bb8) |
| product-1238 | Gel Card Centrifuge BKC-GC12 / BKC-GC24 | BKC-GC12 / BKC-GC24 | Sentrifugasi › Gel Card Centrifuge | [sumber](https://www.biobase.com/product/gel-card-centrifuge) |
| product-1239 | High Speed Refrigerated Centrifuge BKC-VH20RII | BKC-VH20RII | Sentrifugasi › Refrigerated Centrifuge | [sumber](https://www.biobase.com/product/high-speed-refrigerated-centrifuge-bkc-vh20rii) |
| product-1240 | Mini High Speed Centrifuge D2012 plus | D2012 plus | Sentrifugasi › Microcentrifuge | [sumber](https://www.biobase.com/product/mini-high-speed-centrifuge) |
| product-1241 | PRP Centrifuge DM0412P | DM0412P | Sentrifugasi › PRP/CGF Centrifuge | [sumber](https://www.biobase.com/product/prp-centrifuge-dm0412p) |
| product-1242 | Blood Centrifuge BKC-TL4BII | BKC-TL4BII | Sentrifugasi › Clinical Centrifuge | [sumber](https://www.biobase.com/product/blood-centrifuge-bkc-tl4bii) |
| product-1243 | Table Top High Speed Centrifuge BKC-TH16 / BKC-TH18 | BKC-TH16 / BKC-TH18 | Sentrifugasi › High Speed Centrifuge | [sumber](https://www.biobase.com/product/biobase-bkc-th16-bkc-th18-table-top-high-speed-centrfuge-machine) |
| product-1244 | Microplate Centrifuge BKC-MPC2800 | BKC-MPC2800 | Sentrifugasi › Microplate Centrifuge | [sumber](https://www.biobase.com/product/microplate-centrifuge) |

## Duplikat dilewati

- https://www.biobase.com/product/laboratory-table-top-18500rpm-21000rpm-high-speed-centrifuge: model BKC-TH18II / BKC-TH21 sudah ada sebagai product-1220. Spesifikasinya berbeda; lihat catatan verifikasi.

## Catatan verifikasi

## Catatan umum
- Tabel rotor di halaman BIOBASE tidak menyatakan rotor mana yang termasuk paket standar; seluruh rotor dicantumkan sebagai "Pilihan Rotor" dengan catatan konfirmasi saat pemesanan.

## Data yang perlu verifikasi
- product-1165 BKC-TH16RD: URL sumber memuat "bkc-th16rhd"; fitur menyebut identifikasi 7 rotor, tabel memuat 12 rotor.
- product-1168 BKC-TL4Cyto-I: tabel menulis model "BKC-TL4Cyto-1".
- product-1167 BKC-VL8RD-I: berat kotor menyebut varian 110 V, sementara catu daya hanya mencantumkan 220 V.
- product-1176: tabel menulis model "BKC-TH16RE(BKC-TL16RE)". Halaman berjudul "High Speed Centrifuge" tetapi memiliki rentang suhu −20 – 40 °C, sehingga productType = Refrigerated Centrifuge. RCF rotor 40 × 0,5 ml berbeda antar tabel (19970 vs 19940 ×g).
- product-1180 BKC-VL5RML: fitur menyebut kontrol suhu, tetapi tabel tidak mencantumkan rentang/akurasi suhu.
- product-1175 BKC-TH21RM, product-1180: daftar adaptor/rak tabung rotor ayun diringkas (jumlah konfigurasi & rentang RCF); detail lengkap ada di halaman sumber.
- product-1187 (Mini with display): judul halaman/URL "Mini-5/7/10", tabel juga memuat Mini-12. Satuan kebisingan di sumber tertulis "≤65B(A)", ditafsirkan dB(A). Dibuat terpisah dari product-1169 karena versi dengan layar adalah produk/halaman berbeda.
- product-1182 BKC-TL5M: RCF maksimum 4390 ×g lebih tinggi dari seluruh rotor yang tercantum (maks. 3516 ×g). Perlu verifikasi.
- product-1189: judul halaman menyebut BKC-TH24RII, tetapi tabel parameter dan judul tabel rotor menulis "BKC-TH24RL". RCF rotor H0.524 (24 × 0,5 ml, 22000 rpm, 39796 ×g) melebihi RCF maksimum unit BKC-TH23RII (36796 ×g); kemungkinan salah ketik di sumber.
- product-1193: judul menulis "BKC-TL6lV" (huruf l). URL memuat tl5v dan tl61ii. Baris kebisingan berisi 4 nilai untuk 3 model (TL5VI memakai colspan 2), sehingga pemetaan per model tidak jelas. Berat bersih tidak tercantum.
- product-1194 dairy: konsumsi daya MF5B 600 W lebih besar dari MF5C 450 W meskipun MF5C berkapasitas lebih besar. Fitur menyebut tampilan suhu, tetapi unit ini bukan refrigerated dan tidak ada rentang suhu. Pemetaan rotor per model tidak ada.
- product-1188 TH21RS: label rotor di sumber berbunyi "SwingRotorFeatures". RCF 21M0008 (30 × 0,5 ml, 18000 rpm) = 15210 ×g sama dengan nilai di TH18RC pada 13000 rpm; perlu verifikasi.
- product-1196 Mini-S: tabel memakai colspan tidak beraturan (16 kolom untuk 6 varian), sehingga pemetaan akurasi kecepatan (±3%/±5%), daya (20/60 W), dan berat per varian tidak dapat dipastikan. Ditulis sebagai rentang.
- product-1198 BKC-VL8RD: model berbeda dari BKC-VL8RD-I (product-1167), dengan kecepatan 7000 vs 8000 rpm dan berat 210 vs 515 kg, sehingga bukan duplikat.
- product-1200 CGF: judul halaman tanpa model; model BKC-TL4V diambil dari tabel/URL. Keempat langkah program "CGF-S1" berlabel sama di sumber.
- product-1201: judul halaman "Immune Blood Centrifuge" tanpa model; model BKC-TL4Ce diambil dari tabel.
- product-1195 BKC-TL4B: URL sumber generik (/product/table-top-low-speed-centrifuge).
- product-1203: judul halaman "Hematocrit Centrifuge", tetapi URL berisi "cytology-centrifuge-bkc-th12ca". Model diambil dari tabel.
- product-1206: judul halaman "Cytology Centrifuge" tanpa model; model BKC-TL4Cyto diambil dari tabel. Berbeda dari BKC-TL4Cyto-I (product-1168): 3000 vs 4000 rpm.
- product-1207 BKC-TH16C: RCF rotor 16M00013 (6 × 50 ml bulat/datar) kosong di sumber.
- product-1209: judul halaman "Floor Type Low Speed Centrifuge" tanpa model; model BKC-DL6C diambil dari tabel.
- product-1212 BKC-TL6B: rentang waktu di sumber tertulis "1s~99h59s"; kemungkinan maksudnya 99h59min.
- product-1215 BKC-BB6 (Customized): seluruh spesifikasi dan rotor identik dengan BKC-VL8RD (product-1198), tetapi model, nama, dan URL berbeda. Tetap ditambahkan dan ditandai untuk verifikasi apakah ini versi rebrand/kustom dari unit yang sama.
- product-1219 BKC-VH21RL: RCF maksimum unit 47580 ×g, tetapi rotor 16 × 10 ml tertulis 47850 ×g. URL bernama "lab-medical".
- product-1217 BKC-TL5LII: rotor rak tabung 4 × 100 ml dan 4 × 50 ml tertulis 5000 rpm / 4390 ×g, sama dengan RCF maksimum unit. Perlu verifikasi.
- product-1218: berbeda dari TL5LII. BKC-TL5RL berpendingin, sedangkan TL5LII tidak.
- product-1221 BKC-TL5RIII: halaman kategori low-speed; ukuran 760 × 590 × 890 mm, kemungkinan tipe lantai meski judul tidak menyebut "table top".
- product-1230 seri LC ekonomis: tabel memakai colspan, dan pemetaan per model ditafsirkan dari urutan kolom; perlu verifikasi. LC-HD tidak memiliki data kecepatan, RCF, timer, maupun daya (kemungkinan centrifuge tangan). Ukuran LC-4KII "φ25.4mm*230mm" tidak wajar. Judul halaman tanpa model.
- product-1226 BKC-TH16D: dua baris rotor bernomor "No.11" (mikroplat dan PCR 6 × 8). RCF rotor 12 × 5 ml (12000 rpm / 10100 ×g) tampak rendah.
- product-1227: URL generik (/product/table-top-high-speed-centrifuge); fitur menulis "BKC-TH161I".
- **KONFLIK MODEL BKC-BB6**: halaman "Medical floor centrifuge with refrigeration (Customized)" (product-1215: 7000 rpm, 10956 ×g, 4 × 1200 ml) dan halaman "Blood Bag Bank ... BKC-BB6 BKC-BB6A BKC-BB7" (product-1236: BKC-BB6 6000 rpm, 6600 ×g, 4 × 1000 ml) memakai kode model yang sama dengan spesifikasi berbeda. product-1215 diberi model "BKC-BB6 (Customized)". Wajib dikonfirmasi ke BIOBASE.
- product-1231 BKC-OIL5B: ukuran eksternal dan tabel rotor tidak tersedia. Gambar sumber berformat .png.
- product-1233 JW-2002: gambar sumber sama dengan halaman BKC-TL5VI/TL6III/TL6IV (product-1193). Berat bersih tidak tercantum. Model tidak memakai awalan BKC.
- product-1234 BKC-SD25: diklasifikasikan Persiapan Sampel / Vacuum Centrifugal Concentrator agar konsisten dengan Infitek VCC-A1. Rentang suhu "RT±80℃" dan cold trap "RT-70℃" ditulis apa adanya. Satuan vakum di sumber tertulis "mbr".
- product-1236: RCF BKC-BB6A tertulis "6600、g". Kebisingan tertulis "£65dB / w65dB" (karakter rusak), ditafsirkan ≤ 65 dB.
- product-1235 BKC-PRP6: label "Samplceleratory Temperature" ditafsirkan sebagai kenaikan suhu sampel.
- **DUPLIKAT DILEWATI (#80)**: "Laboratory Table Top 18500rpm 21000rpm High Speed Centrifuge" (/product/laboratory-table-top-18500rpm-21000rpm-high-speed-centrifuge) memuat model BKC-TH18II / BKC-TH21 yang sama dengan product-1220 (#55). Halaman ini tidak ditambahkan, tetapi spesifikasinya berbeda dan perlu dikonfirmasi: TH18II 18500 rpm / 26019 ×g (vs 18800 / 26870); TH21 30409 ×g (vs 30410); presisi ±20 rpm (vs ±10); timer 1 s – 999 min; kebisingan ≤ 60 dB; ukuran 330 × 390 × 325 / 380 × 450 × 390 mm; berat 30/38 dan 42/50 kg.
- product-1238 BKC-GC12/GC24: judul halaman tanpa model. Kebisingan tertulis "M55dB", ditafsirkan ≤ 55 dB.
- product-1239 BKC-VH20RII: ukuran 710 × 560 × 770 mm (tipe lantai). Hanya rotor 12 × 1,5/2,0 ml yang disebut standar.
- product-1240 D2012 plus dan product-1241 DM0412P: kode model tidak memakai pola BKC (pola penamaan menyerupai OEM pihak lain). Tetap dicatat sebagai BIOBASE sesuai halaman sumber; perlu verifikasi merek/OEM. Fitur D2012 plus menulis "1500Orpm" (salah ketik 15000).
- product-1241 DM0412P dan product-1243 BKC-TH16/TH18: halaman tanpa daftar fitur.
- product-1242 BKC-TL4BII: bukan duplikat BKC-TL4B (product-1195); kapasitas 24 × 10 ml vs 4 × 100 ml.
- product-1243 BKC-TH16/BKC-TH18: berbeda dari BKC-TH16E/TH16B/TH16C/TH16D/TH16II/TH18I/TH18R. Model polos tanpa sufiks.

