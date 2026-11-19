# Scraping BIOBASE — Laboratory Temperature Control Equipments

- **Sumber kategori:** https://www.biobase.com/product-list/laboratory-temperature-control-equipments (3 halaman daftar; 6 subkategori sumber: laboratory bath 23, circulator & chiller 2, corpse refrigerator 1, heating mantle 5, hot plate 5, muffle furnace 6). Gabungan subkategori = daftar utama (42 produk).
- **Tanggal scraping:** 11 November 2026
- **ID:** product-1657 – product-1697 (array `biobaseTemperatureControlSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs temperature-control` (manifest `scripts/data/biobase-temperature-control-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk ditemukan | 42 |
| Halaman detail berhasil diekstraksi | 42 |
| Produk ditambahkan | 41 |
| Model/varian teridentifikasi (dalam 41 produk) | 122 |
| Duplikat dilewati | 1 (dalam batch) |
| Gagal diproses | 0 |
| Jenis produk (productType) | 12 |

Per subkategori arthalabs: Water Bath 21, Alat Pemanas 17, Alat Pendingin & Pengering Beku 2, Pendinginan & Penyimpanan 1.

Klasifikasi menurut fungsi dengan tipe yang sudah ada bila tersedia: water bath, shaking water bath, circulating water bath → Water Bath; oil bath → Water Bath › Oil Bath / Circulating Oil Bath (tipe baru); muffle furnace, vacuum atmosphere furnace, heating mantle, hot plate → Alat Pemanas; sand bath → Alat Pemanas › Sand Bath (tipe baru); recirculating chiller → Alat Pendingin & Pengering Beku; corpse refrigerator → Pendinginan & Penyimpanan › Mortuary Refrigerator (tipe baru; subkategori sudah ada di taksonomi tetapi baru dipakai pertama kali). Tidak ada subkategori baru. Intro halaman Water Bath dan Alat Pemanas diperluas. Muffle furnace MX-12 (product-1675) dan MX-10 (product-1676) otomatis tertaut sebagai satu seri oleh `product-series.ts`.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1657 | High Temperature Thermostatic Circulating Oil/Water Bath OB-5L – OB-100L | OB-5L / OB-10L / OB-20L / OB-30L / OB-50L / OB-100L | Water Bath › Circulating Oil Bath | [sumber](https://www.biobase.com/product/high-temperature-thermostatic-circulating-oilwater-bath) |
| product-1658 | Thermostatic Oil Bath BK-OB2 | BK-OB2 | Water Bath › Oil Bath | [sumber](https://www.biobase.com/product/oil-bath-bjpx-ob2) |
| product-1659 | Temperature Control Electric Sand Bath BK-SB1 / BK-SB2 | BK-SB1 / BK-SB2 | Alat Pemanas › Sand Bath | [sumber](https://www.biobase.com/product/temperature-control-electric-sand-bath) |
| product-1660 | Thermostatic Oil Bath OB-1 / OB-2 (23,5 L / 37 L) | OB-1 / OB-2 | Water Bath › Oil Bath | [sumber](https://www.biobase.com/product/biobase-ob-1-ob-2-laboratory-oil-bath-oil) |
| product-1661 | Thermostatic Oil Bath BK-OB5 / BK-OB10 / BK-OB15 / BK-OB20 | BK-OB5 / BK-OB10 / BK-OB15 / BK-OB20 | Water Bath › Oil Bath | [sumber](https://www.biobase.com/product/laboratory-bath-5l-10l-15l-20l) |
| product-1662 | Thermostatic Shaking Water Bath SHZ-A10 | SHZ-A10 | Water Bath › Shaking Water Bath | [sumber](https://www.biobase.com/product/thermostatic-shaking-water-bath-shz-a10) |
| product-1663 | Thermostatic Shaking Water Bath SWB-30C / SWB-30R | SWB-30C / SWB-30R | Water Bath › Shaking Water Bath | [sumber](https://www.biobase.com/product/thermostatic-shaking-water-bath-bk-wbs30c-bk-wbs30r) |
| product-1664 | Ultrasonic Thermostatic Shaking Water Bath SHZ-S10 | SHZ-S10 | Water Bath › Shaking Water Bath | [sumber](https://www.biobase.com/product/ultrasonic-thermostatic-shaking-water-bath) |
| product-1665 | Three-Well Thermostatic Water Bath WB-8D | WB-8D | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/electric-heating-thermostat-water-tank-dk-8d) |
| product-1666 | Three-Well Thermostatic Water Bath BK-DS3 | BK-DS3 | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/three-well-thermostatic-water-bath) |
| product-1667 | Super Thermostatic Water Bath WB-501 / WB-601 | WB-501 / WB-601 | Water Bath › Circulating Water Bath | [sumber](https://www.biobase.com/product/super-constant-temperature-water-bath-wb-501-wb-601) |
| product-1668 | Thermostatic Water Bath BK-WB Series (BK-WB1 – BK-WB8) | BK-WB1 / BK-WB2 / BK-WB4 / BK-WB6 / BK-WB8 | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/thermostatic-water-bath-hh-s2-hh-s4-hh-s6-hh-s8) |
| product-1669 | Thermostatic Water Bath BK-S1 / BK-S2 / BK-S4 / BK-S6 / BK-S8 | BK-S1 / BK-S2 / BK-S4 / BK-S6 / BK-S8 | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/bath-circulator-thermostatic-water-bath-bk-s2-bk-s4-bk-s6) |
| product-1670 | Constant Temperature Water Tank WT-42 / WT-60 | WT-42 / WT-60 | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/constant-temperature-water-tank) |
| product-1671 | Thermostatic Water Tank BK-WT11 – BK-WT100 | BK-WT11 / BK-WT12 / BK-WT24 / BK-WT26 / BK-WT28 / BK-WT100 | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/constant-temperature-water-tank-bjpx-wb26-hh-w420-bjpx-wb100) |
| product-1672 | Thermostatic Water Tank BK-W2 / BK-W4 / BK-W6 | BK-W2 / BK-W4 / BK-W6 | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/water-tank) |
| product-1673 | Recirculating Chiller BK-RC610 | BK-RC610 | Alat Pendingin & Pengering Beku › Recirculating Chiller | [sumber](https://www.biobase.com/product/recirculating-chiller-bk-rc610) |
| product-1674 | Recirculating Chiller CCA-420 / DLSB-5/20 / DLSB-20/40 | CCA-420 / DLSB-5/20 / DLSB-20/40 | Alat Pendingin & Pengering Beku › Recirculating Chiller | [sumber](https://www.biobase.com/product/recirculating-chiller) |
| product-1675 | Muffle Furnace 1200 °C MX2-12T/TP – MX30.5-12T/TP | MX2-12T/TP / MX7-12T/TP / MX16.5-12T/TP / MX30.5-12T/TP | Alat Pemanas › Muffle Furnace | [sumber](https://www.biobase.com/product/muffle-furnace) |
| product-1676 | Muffle Furnace 1000 °C MX2-10T/TP – MX30.5-10T/TP | MX2-10T/TP / MX7-10T/TP / MX16.5-10T/TP / MX30.5-10T/TP | Alat Pemanas › Muffle Furnace | [sumber](https://www.biobase.com/product/muffle-furnace-2l-72l-16l-30l) |
| product-1677 | Electronic & Digital Hot Plate SSH-E / SSH-D Series | SSH-E400 / SSH-E450 / SSH-E600 / SSH-D400 / SSH-D450 / SSH-D600 | Alat Pemanas › Hot Plate | [sumber](https://www.biobase.com/product/biobase-ssh-series-electronic-digital-hot-plates) |
| product-1678 | Aluminum / Ceramic Hot Plate AH-120E – AH-600E/D | AH-120E / AH-170E / CH-190E / AH-400E/D / AH-600E/D | Alat Pemanas › Hot Plate | [sumber](https://www.biobase.com/product/aluminumceramic-hot-plate) |
| product-1679 | Glass Ceramic Hot Plate HP550-S | HP550-S (Item No. 5031122211) | Alat Pemanas › Hot Plate | [sumber](https://www.biobase.com/product/glass-ceramic-hot-plate) |
| product-1680 | Electronic & Digital Heating Mantle HME-I / HMD-I (100 – 50000 ml) | HME-I / HMD-I | Alat Pemanas › Heating Mantle | [sumber](https://www.biobase.com/product/electronic-digital-heating-mantles) |
| product-1681 | Electronic & Digital Magnetic Stirring Heating Mantle HME-II / HMD-II | HME-II / HMD-II | Alat Pemanas › Heating Mantle | [sumber](https://www.biobase.com/product/electronic-digital-magnetic-stirring-heating-mantles) |
| product-1682 | Several Rows Electronic Control Heating Mantle HME-III / HMD-III | HME-III / HMD-III | Alat Pemanas › Heating Mantle | [sumber](https://www.biobase.com/product/several-rows-electronic-control-heating-mantles) |
| product-1683 | Super Thermostatic Water Bath BK-WT20C | BK-WT20C | Water Bath › Circulating Water Bath | [sumber](https://www.biobase.com/product/super-thermostatic-water-bath) |
| product-1684 | Transparent Water Bath SY-6L / SY-8L / SY-20L | SY-6L / SY-8L / SY-20L | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/transparent-water-bath-7l-12l-26l) |
| product-1685 | Muffle Furnace MX Series 1000 – 1700 °C | MX6-10T/TP / MX8-10T/TP / MX16-10T/TP / MX30-10T/TP / MX6-12T/TP / MX8-12T/TP / MX30-12T/TP / MX8-13T/TP / MX10-13T/TP / MX6-16TP / MX11-16TP / MX6-17TP / MX11-17TP | Alat Pemanas › Muffle Furnace | [sumber](https://www.biobase.com/product/muffle-furnace-mx-series) |
| product-1686 | Muffle Furnace 1200 °C MC2.5-12 / MC5-12 / MC10-12 | MC2.5-12 / MC5-12 / MC10-12 | Alat Pemanas › Muffle Furnace | [sumber](https://www.biobase.com/product/biobase-mc25-12-mc5-12-mc10-12-lab-1200-degree-celsius-muffle-furnace) |
| product-1687 | Thermostatic Shaking Water Bath SWB-301 / SWB-302 / SWB-303 | SWB-301 / SWB-302 / SWB-303 | Water Bath › Shaking Water Bath | [sumber](https://www.biobase.com/product/thermostatic-shaking-water-bath-swb-301-swb-302-swb-303) |
| product-1688 | Electric Hotplate BJPX-HP3040 | BJPX-HP3040 | Alat Pemanas › Hot Plate | [sumber](https://www.biobase.com/product/electric-hotplate-bjpx-hpg3040) |
| product-1689 | Vacuum Atmosphere Furnace MXV7-11TP (7,2 L) | MXV7-11TP | Alat Pemanas › Atmosphere Furnace | [sumber](https://www.biobase.com/product/vacuum-atmosphere-furnace-72l) |
| product-1690 | Thermostatic Shaking Water Bath SWB-A / SWB-B / SWB-C | SWB-A / SWB-B / SWB-C | Water Bath › Shaking Water Bath | [sumber](https://www.biobase.com/product/biobase-swb-a-swb-b-swb-c-thermostatic-shaking-water-bath-machine-for-lab) |
| product-1691 | Laboratory Electric Ceramic Hot Plate CH-300 / CH-400 | CH-300 / CH-400 | Alat Pemanas › Hot Plate | [sumber](https://www.biobase.com/product/biobase-ch-300-ch-400-laboratory-electric-ceramic-hot-plate) |
| product-1692 | Cooling Shaking Water Bath BK-SHA2 | BK-SHA2 | Water Bath › Shaking Water Bath | [sumber](https://www.biobase.com/product/cooling-shaking-water-bath-bk-sha2) |
| product-1693 | Electronic & Digital Magnetic Stirring Heating Mantle HME-IIB / HME-IIIB (50 – 20000 ml) | HME-IIB / HME-IIIB | Alat Pemanas › Heating Mantle | [sumber](https://www.biobase.com/product/electronic-digital-magnetic-stirring-heating-mantles-hme-iib-hme-iiib) |
| product-1694 | Electronic & Digital Heating Mantle HME-IB / HMD-IIC (50 – 20000 ml) | HME-IB / HMD-IIC | Alat Pemanas › Heating Mantle | [sumber](https://www.biobase.com/product/electronic-digital-heating-mantles-hme-ib-hmd-iic) |
| product-1695 | SY Series Laboratory Thermostatic Water Bath | SY-1L1H / SY-1L2H / SY-1L4H / SY-1L6H / SY-2L4H / SY-2L6H / SY-2L8H | Water Bath › Water Bath | [sumber](https://www.biobase.com/product/biobase-sy-series-laboratory-thermostatic-water-bath) |
| product-1696 | Corpse Refrigerator BK-XG1 – BK-XG6 | BK-XG1 / BK-XG2 / BK-XG3 / BK-XG4 / BK-XG6 | Pendinginan & Penyimpanan › Mortuary Refrigerator | [sumber](https://www.biobase.com/product/corpse-refrigerator) |
| product-1697 | Vacuum Atmosphere Furnace MXV6-10TP | MXV6-10TP | Alat Pemanas › Atmosphere Furnace | [sumber](https://www.biobase.com/product/vacuum-atmosphere-furnace-mxv6-10tp) |

## Duplikat

- #11 Thermostatic Water Bath 13L 20L ([sumber](https://www.biobase.com/product/thermostatic-water-bath-13l-20l)) — model SY-1L4H/SY-1L6H sudah tercakup dalam SY Series (product-1695). Dilewati; perbedaan data dicatat.
- Cek token model terhadap seluruh katalog 1639 produk: tidak ada duplikat (DLSB-5/20 hanya muncul sebagai referensi chiller yang sesuai pada RE-5000).

## Gambar

- 41 URL gambar resmi dimuat dengan sukses (39 berukuran 800 × 800; product-1661 BK-OB5 dan product-1666 BK-DS3 700 × 700). Tidak ada yang gagal atau dipakai ulang dari batch lain. Checksum daftar gambar (SHA-256 `bd6e75ff…6c6435a2`) cocok antara browser dan file kerja.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber (lihat tabel audit untuk ID).

- #0 OB series: baris Model sumber berulang dua kali; viskositas HTF ditulis "c℃st" (dibaca cSt). Tidak ada data konsumsi daya total/dimensi produk.
- #2 Sand Bath: tercantum di subkategori "laboratory-bath" sumber; diklasifikasi Alat Pemanas › Sand Bath (tipe baru). Klaim pemanasan bahan mudah terbakar ditandai "menurut sumber".
- #3 OB-1/OB-2: judul tanpa kode model; model dari field model.
- Istilah "Temperature Precision" pada sumber ditulis "Presisi suhu" (tidak diubah menjadi akurasi atau resolusi).
- #6 Judul sumber "BK-WBS30C BK-WBS30R", sedangkan baris Model dan tabel "SWB-30C SWB-30R" — model memakai tabel, kode judul dimasukkan ke keywords (PERLU VERIFIKASI).
- #7 SHZ-S10: judul tanpa model. Tipe Shaking Water Bath. Fitur "improves cleaning efficiency" tidak dimasukkan.
- #8 WB-8D: slug sumber "dk-8d". Kapasitas 3 × 3,9 L tetapi daya 900 W total. Timer "0~9999" tanpa satuan di sumber.
- #10 WB-501/601: klaim "accords with national standard requirements" ditandai "menurut sumber". Tipe Circulating Water Bath karena memiliki pompa sirkulasi.
- **DUPLIKAT DALAM BATCH DILEWATI** #11 Thermostatic Water Bath 13L 20L (/product/thermostatic-water-bath-13l-20l), model SY-1L4H / SY-1L6H, sudah tercakup dalam #39 SY Series (7 model). Perbedaan data sumber dicatat di spesifikasi #39: #11 menulis kapasitas 12,6 L/18,7 L (vs 13 L/20 L), "Temp. Precision ±1 °C" (vs "Temp. Accuracy ≤±1 °C"), keseragaman ±0,5 °C (tidak ada di #39), ukuran dalam 610×160×130/900×160×130 mm (vs 600×180×120/900×180×120), anti-dry protection opsional, dan fitur menyebut layar LCD sementara tabel LED.
- #39 SY Series: halaman tanpa baris Model dan tanpa pengantar; sel ukuran pada HTML terbagi dua paragraf ("140*150" + "*150") dan digabung menjadi 140 × 150 × 150 mm dst.
- #12 BK-WB: slug sumber "hh-s2-hh-s4…". Ukuran kemasan BK-WB1 sama dengan ukuran eksternal (210×215×195) — sesuai sumber.
- #13 BK-S: slug sumber menyebut "bath-circulator", tetapi tidak ada data sirkulasi — tipe Water Bath. Diameter tutup "97mm" tertulis tanpa φ.
- #15 BK-WT: judul menyebut "6.4L 15L 19L 30L 37L 100L"; slug sumber menyebut BJPX-WB26/HH-W420/BJPX-WB100 (kode lama). Rentang waktu "1~9999/continuous" tanpa satuan di sumber.
- #18 Chiller: judul dan baris Model menulis "DLSB-5/20 DLSB-5/20", tabel menulis DLSB-20/40 — dipakai tabel (PERLU VERIFIKASI). Kapasitas pendinginan CCA-420 "450~260W" ditulis apa adanya. Klaim "famous manufacturers"/"well-known brands" ditandai "menurut sumber". Daftar rotary evaporator yang sesuai menyebut "RE-2010" (tidak ada di katalog; kemungkinan RE-2012).
- #19/#20 MX-12/MX-10: model "MX7" tercantum berkapasitas 8 L di tabel (judul #20 menyebut 7,2 L) — ditulis sesuai tabel. Rangka tertulis "cold rolled steel carbon steel spraying".
- #20 tabel memiliki kolom ganda ({cs2}) untuk MX16.5/MX30.5 — nilai dibaca berurutan.
- #29 MX Series: tabel dua bagian dipetakan per model; daya MX6-17TP 6 kW < MX6-16TP 8 kW sesuai sumber. "30 programmable periods (only for T Type)" bertentangan dengan fitur "TP Series are programmable" — ditulis sesuai sumber, PERLU VERIFIKASI. Laju pemanasan model 1600–1700 °C tertulis "1~15°C" tanpa satuan waktu. Klaim hemat energi >50% tidak dimasukkan. Baris Model menulis "MX8-10T/Tp".
- #30 MC: MC2.5-12 berkapasitas 2 L, MC5-12 7 L, MC10-12 16 L sesuai tabel (kode tidak sama dengan kapasitas).
- #21 SSH: judul tanpa model. Nilai daya/berat dikelompokkan per ukuran pelat karena identik antara tipe E dan D.
- #22 AH/CH: fitur "Heating can proceed simultaneously" ditulis sesuai sumber. Ukuran eksternal AH-120E 200×120×90 mm lebih kecil dari pelat 120×120 pada kedalaman — sesuai sumber.
- #32 slug sumber "bjpx-hpg3040", judul/model BJPX-HP3040.
- #25 HME-II: baris Model menulis "HME-ll" (huruf L kecil); baris "Max Use Temp." muncul dua kali. Berat kotor 500 ml (5,8 kg) lebih besar dari 1000 ml (4,5 kg) — sesuai sumber.
- #26 HME-III: tabel menyebut "HME-III / HMD-III (LED Display)"; baris Model hanya HME-III.
- #37 Judul "HME-IIB/HME-IIIB", tetapi fitur menyebut HMD-IIIB untuk PID/PT100 — dicatat apa adanya (PERLU VERIFIKASI kode varian digital).
- #38 Pengantar halaman HME-IB/HMD-IIC menyebut "Magnetic Stirring Heating Mantle", tetapi tabel tidak memuat kecepatan pengadukan — diklasifikasi sebagai heating mantle tanpa pengaduk; tabel #37 dan #38 memiliki nilai daya/dimensi identik.
- #27 BK-WT20C dan #10 WB-501/601 memiliki dimensi dan spesifikasi sangat mirip (20 L, pompa ≥6 L/menit, 470×360×390 mm); berbeda kode model, layar (LCD vs LED), dan timer (0–9999 vs 0–999 menit) — ditambahkan terpisah. Klaim kesesuaian standar nasional ditandai "menurut sumber".
- #28 Transparent Water Bath SY-6L/8L/20L: kode berbeda dari seri SY-1L/2L (#39). Rak tabung "Height 20mm, Diameter 12.5mm" ditulis sesuai sumber.
- #31 SWB-301/302/303: judul tanpa model.
- #36 BK-SHA2: rentang suhu 5–100 °C (dengan pendinginan); tidak ada data kapasitas pendinginan/refrigeran.
- #33 MXV7-11TP dan #41 MXV6-10TP: tercantum di subkategori "muffle-furnace" sumber; tipe Atmosphere Furnace (sudah ada di katalog). #41 tanpa baris Model dan pengantar; tidak ada data daya.
- #40 Corpse Refrigerator: halaman tanpa baris Model (model BK-XG1–6 dari tabel); diklasifikasi Alat Lab › Pendinginan & Penyimpanan › Mortuary Refrigerator (tipe baru) karena tidak ada subkategori kamar jenazah. Sel ukuran dalam BK-XG3/4/6 memakai pemisah tidak konsisten ("2060,640*440mm", "2050*640,440mm") dan BK-XG4/BK-XG6 berada dalam satu sel — PERLU VERIFIKASI.


## Pengujian

- `tsc --noEmit` lolos; pemeriksaan ID/slug/nama/model ganda lolos.
- 1639 produk lama identik (isi dan urutan) dengan snapshot sebelum merge; total katalog 1680.
- Pencarian per model, nama, kata kunci, filter tipe/subkategori, dan halaman subkategori menampilkan seluruh 41 produk baru; manifest cocok dengan ID, nama, dan path gambar.
