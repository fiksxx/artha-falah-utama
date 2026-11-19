# Scraping BIOBASE — Laboratory Analysis Equipments

- **Sumber kategori:** https://www.biobase.com/product-list/laboratory-analysis-equipments (16 halaman daftar; 27 subkategori sumber dan 4 produk tanpa subkategori)
- **Tanggal scraping:** 10 November 2026
- **ID:** product-1245 – product-1426 (array `biobaseLabAnalysisSeeds` di `src/lib/data/products.ts`)
- **brandId:** `brand-03` (BIOBASE)
- **Gambar:** `public/images/products/product-<id>.jpg`, diunduh dengan `node scripts/download-biobase-assets.mjs` (manifest `scripts/data/biobase-lab-analysis-assets.json`). Brosur tidak diunduh.

## Ringkasan

| Item | Jumlah |
|---|---|
| Produk unik ditemukan (seluruh halaman daftar) | 184 |
| Halaman detail berhasil diekstraksi | 184 |
| Produk ditambahkan | 182 |
| Entri model/varian di field `model` (dalam 182 produk) | 372 |
| Duplikat dilewati | 2 |
| Gagal diproses | 0 |
| Jenis produk (productType) | 75 |

Per subkategori arthalabs: Instrumen Analitik 90, Uji Kualitas Air 45, Alat Timbang 16, Persiapan Sampel 12, Alat Laboratorium Umum 9, Pengujian Farmasi 4, Spektroskopi 3, Alat Penanganan Cairan 2, Alat Pemanas 1.

Kebijakan varian: satu halaman sumber menjadi satu produk. Halaman multi-model ditulis di field `model` (dipisah " / " atau ", ") dengan spesifikasi per model. Untuk seri besar, field `model` memuat nama seri dan seluruh kode model dicantumkan di deskripsi agar tetap dapat dicari. Konfigurasi HPLC (Type I – V) dicatat di spesifikasi, bukan sebagai produk terpisah.

## Daftar produk (audit)

| ID | Nama | Model | Subkategori › Jenis | URL |
|---|---|---|---|---|
| product-1245 | Classic Electronic Balance BE-G / BE-N Series (Economic Series) | BE-G / BE-GF / BE-N / BE-NF Series | Alat Timbang › Electronic Balance | [sumber](https://www.biobase.com/product/be-gn-classic-electronic-balance-economic-series) |
| product-1246 | Electronic Precision Balance BP-B / BP-P Series | BP1003B / BP1203B / BP2003B / BP3003B / BP4103B / BP5003B / BP10003 / BP1003P / BP2003P | Alat Timbang › Precision Balance | [sumber](https://www.biobase.com/product/bp-bp-series-electronic-precision-balance) |
| product-1247 | Electronic Precision Balance BP-PB / BP-PL Series | BP103PB / BP203PB / BP303PB / BP103PL | Alat Timbang › Precision Balance | [sumber](https://www.biobase.com/product/bp-pbl-series-electronic-precision-balance) |
| product-1248 | Electronic Precision Balance BP-N Series | BP203N / BP303N / BP403N / BP503N / BP603N | Alat Timbang › Precision Balance | [sumber](https://www.biobase.com/product/bp-n-series-electronic-precision-balance) |
| product-1249 | Electronic Analytical Balance BA-B Series (External Calibration) | BA504B / BA604B / BA1004B / BA1104B / BA1204B / BA1604B / BA2004B / BA2104B / BA2204B / BA2104S | Alat Timbang › Analytical Balance | [sumber](https://www.biobase.com/product/ba-b-series-electronic-analytical-balance-external-calibration) |
| product-1250 | Electronic Precision Balance BP Series (10 mg / 100 mg) | BP12002 / BP21002 / BP31002 / BP50002 / BP21001 / BP31001 / BP41001 / BP51001 / BP61001 | Alat Timbang › Precision Balance | [sumber](https://www.biobase.com/product/bp-series-electronic-precision-balance) |
| product-1251 | Automatic Electronic Analytical Balance BA-C Series (Internal Calibration) | BA604C / BA1004C / BA1204C / BA1604C / BA2004C / BA2204C / BA1003C / BA2003C / BA3003C | Alat Timbang › Analytical Balance | [sumber](https://www.biobase.com/product/ba-c-automatic-electronic-analytical-balance-internal-calibration) |
| product-1252 | Electronic Balance BE Series | BE Series (0,01 g / 0,1 g / 1 g) | Alat Timbang › Electronic Balance | [sumber](https://www.biobase.com/product/be-series-electronic-balance) |
| product-1253 | Automatic Electronic Analytical Balance BA-N Series (Internal Calibration, Economic Series) | BA1004N / BA1104N / BA1204N / BA2004N / BA2104N / BA2204N | Alat Timbang › Analytical Balance | [sumber](https://www.biobase.com/product/ba-n-automatic-electronic-analytical-balance-internal-calibration-economic-series) |
| product-1254 | Automatic Electronic Analytical Balance BA-E (External Calibration) / BA-EN (Internal Calibration) | BA1004E / BA2204E / BA1204EN / BA2204EN | Alat Timbang › Analytical Balance | [sumber](https://www.biobase.com/product/automatic-electronic-analytical-balance-ba-e-external-calibration-ba-en-internal-calibration) |
| product-1255 | Large-scale Electronic Balance BE-L Series | BE-L Series (1 g / 10 g / 50 g) | Alat Timbang › Platform Scale | [sumber](https://www.biobase.com/product/large-scale-electronic-balance) |
| product-1256 | Electronic Precision Balance BH-B Series | BH1203B / BH2203B / BH3203B / BH4203B / BH5203B / BH6203B | Alat Timbang › Precision Balance | [sumber](https://www.biobase.com/product/bh-b-series-electronic-precision-balance) |
| product-1257 | Automatic Electronic Analytical Balance BG-B / BG-C | BG1204B / BG1204C / BG2204B / BG2204C | Alat Timbang › Analytical Balance | [sumber](https://www.biobase.com/product/automatic-electronic-analytical-balance-bg-b-bg-c) |
| product-1258 | Semi-micro Analytical Balance SEM Series | BA1205SEM / BA1055SEM / BA2085SEM | Alat Timbang › Semi-micro Balance | [sumber](https://www.biobase.com/product/semi-micro-analytical-balance-sem-series) |
| product-1259 | Rapid Moisture Meter BM-110 Series | BM-110-10 / BM-110-5 / BM-110-1 | Instrumen Analitik › Halogen Moisture Analyzer | [sumber](https://www.biobase.com/product/bm-50-series-rapid-moisture-meter) |
| product-1260 | Rapid Moisture Meter BM-E50 / BM-E10 / BM-E01 | BM-E50 / BM-E10 / BM-E01 | Instrumen Analitik › Halogen Moisture Analyzer | [sumber](https://www.biobase.com/product/rapid-moisture-meter-bm-e50-bm-e10-bm-e01) |
| product-1261 | Semi-micro Analytical Balance N-SEM Series | BA1265N-SEM / BA2285N-SEM / BA22105N-SEM / BA22125N-SEM / BA625N-SEM / BA1005N-SEM / BA1205N-SEM / BA2204N-Pro | Alat Timbang › Semi-micro Balance | [sumber](https://www.biobase.com/product/semi-micro-analytical-balance) |
| product-1262 | Electronic Density (Specific Gravity) Balance BA-100D / BA-200D | BA-100D / BA-200D | Alat Timbang › Density Balance | [sumber](https://www.biobase.com/product/electronic-density-specific-gravity-balance) |
| product-1263 | Carbon & Sulfur Analyzer BK-CSA5 / BK-CSA6 | BK-CSA5 / BK-CSA6 | Instrumen Analitik › Carbon Sulfur Analyzer | [sumber](https://www.biobase.com/product/carbon-sulfur-analyzer) |
| product-1264 | COD Analyzer COD-100 with COD-100R Reactor | COD-100 / COD-100R | Uji Kualitas Air › COD Analyzer | [sumber](https://www.biobase.com/product/cod-analyzer) |
| product-1265 | Water Activity Meter BWA-3A / BWA-6 | BWA-3A / BWA-6 | Instrumen Analitik › Water Activity Meter | [sumber](https://www.biobase.com/product/water-activity-meter) |
| product-1266 | Portable Water Analyzer BK-WA1000 | BK-WA1000 | Uji Kualitas Air › Portable Water Quality Analyzer | [sumber](https://www.biobase.com/product/portable-water-analyzer-bk-wa1000) |
| product-1267 | Water Activity Meter BWA-4B | BWA-4B | Instrumen Analitik › Water Activity Meter | [sumber](https://www.biobase.com/product/water-activity-meter-bwa-4b) |
| product-1268 | Benchtop Water Analyzer BK-WA2004 | BK-WA2004 | Uji Kualitas Air › Benchtop Water Quality Analyzer | [sumber](https://www.biobase.com/product/benchtop-water-analyzer-bk-wa2004) |
| product-1269 | Colorimeter BCM-110 / BCM-200 | BCM-110 / BCM-200 | Spektroskopi › Portable Colorimeter | [sumber](https://www.biobase.com/product/colorimeter-bcm-110-bcm-200) |
| product-1270 | Spectrophotometric Colorimeter BCM-810 | BCM-810 | Spektroskopi › Portable Spectrocolorimeter | [sumber](https://www.biobase.com/product/spectrophotometric-colorimeter) |
| product-1271 | Cooking Oil Tester COT-280 | COT-280 | Instrumen Analitik › Oil Quality Tester | [sumber](https://www.biobase.com/product/cooking-oil-tester-cot-280) |
| product-1272 | Density Meter BK-DM450A / BK-DM430A / BK-DM350A | BK-DM450A / BK-DM430A / BK-DM350A | Instrumen Analitik › Digital Density Meter | [sumber](https://www.biobase.com/product/density-meter) |
| product-1273 | Solid Densimeter BK-DME300SA | BK-DME300SA | Instrumen Analitik › Electronic Densimeter | [sumber](https://www.biobase.com/product/solid-densimeter-bk-dme300sa) |
| product-1274 | Solid Densimeter BK-DME300S / BK-DME600S | BK-DME300S / BK-DME600S | Instrumen Analitik › Electronic Densimeter | [sumber](https://www.biobase.com/product/solid-densimeter) |
| product-1275 | Precious Metal Tester BK-DMG Series | BK-DMG300K / BK-DMG600K / BK-DMG900K / BK-DMG1200K / BK-DMG2000K | Instrumen Analitik › Precious Metal Tester | [sumber](https://www.biobase.com/product/biobase-bk-dmg-series-multi-mode-precious-metal-tester) |
| product-1276 | Solid and Liquid Densimeter BK-DME300D / BK-DME600D | BK-DME300D / BK-DME600D | Instrumen Analitik › Electronic Densimeter | [sumber](https://www.biobase.com/product/solid-and-liquid-densimeter) |
| product-1277 | Liquid Densimeter BK-DME300L | BK-DME300L | Instrumen Analitik › Electronic Densimeter | [sumber](https://www.biobase.com/product/liquid-densimeter-bk-dme300l) |
| product-1278 | High-precision Solid and Liquid Densimeter BK-DMH120D / BK-DMH300D | BK-DMH120D / BK-DMH300D | Instrumen Analitik › Electronic Densimeter | [sumber](https://www.biobase.com/product/bk-dmh300d-high-precision-solid-and-liquid-densimeter) |
| product-1279 | Fully Automatic Fat Analyzer SFA-606 (Customized) | SFA-606 (Customized) | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fully-automatic-fat-analyzer-customized) |
| product-1280 | Fat Analyzer SFA-06E | SFA-06E | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fat-analyzer-sfa-06e) |
| product-1281 | Fat Analyzer SFA-06 | SFA-06 | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fat-analyzer-sfa-06) |
| product-1282 | Fat Extractor BKXET02C / BKXET04C / BKXET06C | BKXET02C / BKXET04C / BKXET06C | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fat-analyzer-bkxet02cbkxet04cbkxet06c) |
| product-1283 | Fat Analyzer SFA-15 | SFA-15 | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fat-analyzer-sfa-15) |
| product-1284 | Fully Automatic Fat Analyzer SFA-606 | SFA-606 | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fully-automatic-fat-analyzer) |
| product-1285 | Fat Analyzer SFA-06S | SFA-06S | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fat-analyzer-sfa-06s) |
| product-1286 | Fat Analyzer BFA-2 | BFA-2 | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fat-analyzer) |
| product-1287 | Fat Analyzer BFA-1S | BFA-1S | Persiapan Sampel › Fat Analyzer | [sumber](https://www.biobase.com/product/fat-analyzer-bfa-1s) |
| product-1288 | Automatic Fiber Analyzer BK-F5800 | BK-F5800 | Persiapan Sampel › Fiber Analyzer | [sumber](https://www.biobase.com/product/automatic-fiber-analyzer-bk-f5800) |
| product-1289 | Fiber Analyzer BK-F1600 | BK-F1600 | Persiapan Sampel › Fiber Analyzer | [sumber](https://www.biobase.com/product/fiber-analyzer-bk-f1600) |
| product-1290 | Fiber Analyzer BK-F800 | BK-F800 | Persiapan Sampel › Fiber Analyzer | [sumber](https://www.biobase.com/product/fiber-analyzer) |
| product-1291 | Closed-Cup Flash Point Tester BK-FP261 / BK-FP261D | BK-FP261 / BK-FP261D | Instrumen Analitik › Flash Point Tester | [sumber](https://www.biobase.com/product/closed-cup-flash-point-tester) |
| product-1292 | Open-Cup Flash Point Tester BK-FP3536 / BK-FP3536D | BK-FP3536 / BK-FP3536D | Instrumen Analitik › Flash Point Tester | [sumber](https://www.biobase.com/product/open-cup-flash-point-tester) |
| product-1293 | Digital Melting Point Apparatus BMP-2C / BMP-1C | BMP-2C / BMP-1C | Instrumen Analitik › Digital Melting Point Apparatus | [sumber](https://www.biobase.com/product/digital-melting-point-apparatus) |
| product-1294 | Digital Melting Point Apparatus BMP-1B | BMP-1B | Instrumen Analitik › Digital Melting Point Apparatus | [sumber](https://www.biobase.com/product/digital-melting-point-apparatus-bmp-1b) |
| product-1295 | Video Melting Point Apparatus BK-P685 / BK-P682 | BK-P685 / BK-P682 | Instrumen Analitik › Video Melting Point Apparatus | [sumber](https://www.biobase.com/product/video-melting-point-apparatus-bk-p685-bk-p682) |
| product-1296 | Manual Melting Point Apparatus BMP420 (Colorless and Color Sample) | BMP420 | Instrumen Analitik › Video Melting Point Apparatus | [sumber](https://www.biobase.com/product/colorless-and-color-sample-manual-melting-point-apparatus) |
| product-1297 | Grain Moisture Meter TK100G / TK100GF / TK25G / TK100S / MS-G | TK100G / TK100GF / TK25G / TK100S / MS-G | Instrumen Analitik › Grain Moisture Meter | [sumber](https://www.biobase.com/product/grain-moisture-meter) |
| product-1298 | Portable Multi-Parameter Water Quality Analyzer BK-WQA | BK-WQA | Uji Kualitas Air › Portable Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/protable-multi-parameter-water-quality-analyzer) |
| product-1299 | Portable Conductivity Meter PH-P702 | PH-P702 | Uji Kualitas Air › Portable Conductivity Meter | [sumber](https://www.biobase.com/product/portable-conductivity-meter-ph-p702) |
| product-1300 | Portable pH Meter PH-P10 | PH-P10 | Uji Kualitas Air › Portable pH Meter | [sumber](https://www.biobase.com/product/portable-ph-meter-ph-p10) |
| product-1301 | Benchtop Multiparameter Water Quality Meter PH-900 | PH-900 | Uji Kualitas Air › Benchtop Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/benchtop-multiparameter-water-quality-meter) |
| product-1302 | Portable Multiparameter Water Quality Meter PH-900P | PH-900P | Uji Kualitas Air › Portable Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/portable-multi-parameter-water-quality-meter) |
| product-1303 | Benchtop Water Hardness Meter PH-932 | PH-932 | Uji Kualitas Air › Benchtop Water Hardness Meter | [sumber](https://www.biobase.com/product/benchtop-water-hardness-meter) |
| product-1304 | Portable Water Hardness Meter PH-322 | PH-322 | Uji Kualitas Air › Portable Water Hardness Meter | [sumber](https://www.biobase.com/product/portable-water-hardness-meter) |
| product-1305 | Benchtop Dissolved Oxygen Meter PH-810 / PH-980 | PH-810 / PH-980 | Uji Kualitas Air › Benchtop Dissolved Oxygen Meter | [sumber](https://www.biobase.com/product/benchtop-dissolved-oxygen-meter) |
| product-1306 | Portable Dissolved Oxygen Meter PH-820 / PH-821 | PH-820 / PH-821 | Uji Kualitas Air › Portable Dissolved Oxygen Meter | [sumber](https://www.biobase.com/product/portable-dissolved-oxygen-meter) |
| product-1307 | Portable Multiparameter Meter PH-PC10 / PH-CD10 / PH-PD10 | PH-PC10 / PH-CD10 / PH-PD10 | Uji Kualitas Air › Portable Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/portable-multiparameter-meter-ph-pc10-ph-cd10-ph-pd10) |
| product-1308 | Pocket Conductivity Tester PH-P310 | PH-P310 | Uji Kualitas Air › Pocket Conductivity Tester | [sumber](https://www.biobase.com/product/pen-type-phconductivity-meter) |
| product-1309 | Pocket Conductivity Tester PH-DEC1 | PH-DEC1 | Uji Kualitas Air › Pocket Conductivity Tester | [sumber](https://www.biobase.com/product/pocket-conductivity-tester-ph-dec1) |
| product-1310 | Benchtop pH Meter PH-25 / PH-3CU | PH-25 / PH-3CU | Uji Kualitas Air › Benchtop pH Meter | [sumber](https://www.biobase.com/product/benchtop-ph-meter-ph-25-ph-3cu) |
| product-1311 | Portable pH Meter PH-P701 | PH-P701 | Uji Kualitas Air › Portable pH Meter | [sumber](https://www.biobase.com/product/portable-ph-meter-ph-p701) |
| product-1312 | Pocket pH / °C / °F Tester PH-10 / PH-20 / PH-30 / PH-40 | PH-10S / PH-10F / PH-10L / PH-20S / PH-20F / PH-20L / PH-30S / PH-30F / PH-30L / PH-40 | Uji Kualitas Air › Pocket pH Tester | [sumber](https://www.biobase.com/product/pocket-ph-cf-tester) |
| product-1313 | Pocket pH Tester PH-P1 / PH-P1+ | PH-P1 / PH-P1+ | Uji Kualitas Air › Pocket pH Tester | [sumber](https://www.biobase.com/product/pocket-ph-tester-ph-p1-ph-p1) |
| product-1314 | Benchtop Conductivity Meter BK-EC100 | BK-EC100 | Uji Kualitas Air › Benchtop Conductivity Meter | [sumber](https://www.biobase.com/product/benchtop-conductivity-meter-bk-ec100) |
| product-1315 | Benchtop pH Meter PHS-25CW / PHS-3BW / PH-210 | PHS-25CW / PHS-3BW / PH-210 | Uji Kualitas Air › Benchtop pH Meter | [sumber](https://www.biobase.com/product/benchtop-ph-meter) |
| product-1316 | Benchtop Conductivity / TDS / Salinity / Resistivity Meter PH-950 | PH-950 | Uji Kualitas Air › Benchtop Conductivity Meter | [sumber](https://www.biobase.com/product/benchtop-conductivitytdssalinityresistivity-meter) |
| product-1317 | Portable pH/ORP Meter PH-220 / PH-221 | PH-220 / PH-221 | Uji Kualitas Air › Portable pH Meter | [sumber](https://www.biobase.com/product/portable-phorp-meter) |
| product-1318 | Portable pH/Ion Meter PH-320 / PH-321 | PH-320 / PH-321 | Uji Kualitas Air › Portable pH/Ion Meter | [sumber](https://www.biobase.com/product/portable-phlon-meter) |
| product-1319 | Laboratory pH Meter BK-PH3A / BK-PH3B | BK-PH3A / BK-PH3B | Uji Kualitas Air › Benchtop pH Meter | [sumber](https://www.biobase.com/product/laboratory-ph-meter-bk-ph3c-bk-ph3e) |
| product-1320 | Benchtop pH/ORP/Ion Meter PH-920 / PH-930 | PH-920 / PH-930 | Uji Kualitas Air › Benchtop pH/Ion Meter | [sumber](https://www.biobase.com/product/benchtop-phorplon-meter) |
| product-1321 | Portable Multiparameter Water Quality Meter M310F | M310F | Uji Kualitas Air › Portable Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/portable-multiparameter-water-quality-meter-m310f) |
| product-1322 | Benchtop Multiparameter Water Quality Meter M300F | M300F | Uji Kualitas Air › Benchtop Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/benchtop-multiparameter-water-quality-meter-m300f) |
| product-1323 | Benchtop Conductivity Meter BK-EC3A / BK-EC3B | BK-EC3A / BK-EC3B | Uji Kualitas Air › Benchtop Conductivity Meter | [sumber](https://www.biobase.com/product/benchtop-conductivity-meter-bk-ec3a-bk-ec3b) |
| product-1324 | Portable Conductivity / TDS / Salinity Meter PH-520 / PH-530 / PH-531 / PH-540 | PH-520 / PH-530 / PH-531 / PH-540 | Uji Kualitas Air › Portable Conductivity Meter | [sumber](https://www.biobase.com/product/portable-conductivitytdssalinity-meter) |
| product-1325 | Benchtop Multiparameter Meter PH-PC100 / PH-CD100 / PH-PD100 | PH-PC100 / PH-CD100 / PH-PD100 | Uji Kualitas Air › Benchtop Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/benchtop-multiparameter-meter-ph-pc100-ph-cd100-ph-pd100) |
| product-1326 | Benchtop Multiparameter Water Quality Meter PH-PCD100 | PH-PCD100 | Uji Kualitas Air › Benchtop Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/benchtop-multiparameter-water-quality-meter-ph-pcd100) |
| product-1327 | Benchtop Water Hardness Meter PH-T1000YD | PH-T1000YD | Uji Kualitas Air › Benchtop Water Hardness Meter | [sumber](https://www.biobase.com/product/benchtop-water-hardness-meter-ph-t1000yd) |
| product-1328 | Benchtop Dissolved Oxygen Meter DO400F | DO400F | Uji Kualitas Air › Benchtop Dissolved Oxygen Meter | [sumber](https://www.biobase.com/product/benchtop-dissolved-oxygen-meter-do400f) |
| product-1329 | Benchtop Dissolved Oxygen Meter PH-DO100T | PH-DO100T | Uji Kualitas Air › Benchtop Dissolved Oxygen Meter | [sumber](https://www.biobase.com/product/benchtop-dissolved-oxygen-meter-ph-do100t) |
| product-1330 | Benchtop pH Meter PH-P100 / PH-P100T | PH-P100 / PH-P100T | Uji Kualitas Air › Benchtop pH Meter | [sumber](https://www.biobase.com/product/benchtop-ph-meter-ph-p100-ph-p100t) |
| product-1331 | Portable Dissolved Oxygen Meter DO210E | DO210E | Uji Kualitas Air › Portable Dissolved Oxygen Meter | [sumber](https://www.biobase.com/product/portable-dissolved-oxygen-meter-do210e) |
| product-1332 | Portable Water Hardness Meter PH-1000YD | PH-1000YD | Uji Kualitas Air › Portable Water Hardness Meter | [sumber](https://www.biobase.com/product/portable-water-hardness-meter-ph-1000yd) |
| product-1333 | Pocket pH Tester PH-P302 | PH-P302 | Uji Kualitas Air › Pocket pH Tester | [sumber](https://www.biobase.com/product/pocket-ph-tester-p302) |
| product-1334 | Pocket pH Tester PH-P02 | PH-P02 | Uji Kualitas Air › Pocket pH Tester | [sumber](https://www.biobase.com/product/pocket-ph-tester) |
| product-1335 | Benchtop pH Meter PH200E / PH200EM | PH200E / PH200EM | Uji Kualitas Air › Benchtop pH Meter | [sumber](https://www.biobase.com/product/benchtop-ph-meter-ph200-series) |
| product-1336 | Benchtop pH / Conductivity / Dissolved Oxygen / ORP Meter PH-P16 | PH-P16 | Uji Kualitas Air › Benchtop Multi-parameter Analyzer | [sumber](https://www.biobase.com/product/portable-ph-conductivitydissolved-oxygen-orp-meter) |
| product-1337 | Benchtop pH/ORP/Ion Meter PH-A120 / PH-A130 / PH-A131 | PH-A120 / PH-A130 / PH-A131 | Uji Kualitas Air › Benchtop pH/Ion Meter | [sumber](https://www.biobase.com/product/benchtop-phorpion-meter) |
| product-1338 | Vacuum Aspiration System SAFEVAC | SAFEVAC | Alat Penanganan Cairan › Vacuum Aspiration System | [sumber](https://www.biobase.com/product/vacuum-aspiration-systems) |
| product-1339 | Automatic Titrator BK-PT10 / BK-PT11 | BK-PT10 / BK-PT11 | Instrumen Analitik › Automatic Potentiometric Titrator | [sumber](https://www.biobase.com/product/automatic-titrator-bk-pt10) |
| product-1340 | Karl Fischer Titrator KFT-40VC | KFT-40VC | Instrumen Analitik › Karl Fischer Titrator | [sumber](https://www.biobase.com/product/karl-fischer-titrator-kft-40vc) |
| product-1341 | Potential Titrator Ti-50 | Ti-50 | Instrumen Analitik › Automatic Potentiometric Titrator | [sumber](https://www.biobase.com/product/potential-titrator-ti-50) |
| product-1342 | Potential Titrator Ti-40 / Ti-20 | Ti-40 / Ti-20 | Instrumen Analitik › Potentiometric Titrator | [sumber](https://www.biobase.com/product/biobase-bk-pt4b-bk-pt2-auto-potential-titrator) |
| product-1343 | Electronic Titrator dTrite | dTrite | Alat Penanganan Cairan › Electronic Titrator | [sumber](https://www.biobase.com/product/electronic-titrator) |
| product-1344 | Karl Fischer Titrator KFT-40C | KFT-40C | Instrumen Analitik › Karl Fischer Titrator | [sumber](https://www.biobase.com/product/karl-fischer-titrator) |
| product-1345 | Automatic Titrator BK-PT960 BASIC / BK-PT960 PRO | BK-PT960 BASIC / BK-PT960 PRO | Instrumen Analitik › Automatic Potentiometric Titrator | [sumber](https://www.biobase.com/product/automatic-titrator-bk-pt960) |
| product-1346 | Portable Handheld Turbidimeter BK-T201 / BK-T202 | BK-T201 / BK-T202 | Uji Kualitas Air › Portable Turbidimeter | [sumber](https://www.biobase.com/product/bk-y202-bk-t201a-bk-t202a-portable-handheld-turbidimeter) |
| product-1347 | Benchtop Turbidimeter BK-LT6A / BK-LT6B | BK-LT6A / BK-LT6B | Uji Kualitas Air › Benchtop Turbidimeter | [sumber](https://www.biobase.com/product/benchtop-turbidimeter) |
| product-1348 | Digital Viscometer BKU-1 (Krebs Unit) | BKU-1 | Instrumen Analitik › Stormer Viscometer | [sumber](https://www.biobase.com/product/digital-viscometer-bku-1) |
| product-1349 | Digital Viscometer BDV Series (BDV-1 / BDV-2) | BDV-1A / BDV-1B / BDV-1C / BDV-2A / BDV-2B / BDV-2C | Instrumen Analitik › Rotational Viscometer | [sumber](https://www.biobase.com/product/digital-viscometer-bdv-series) |
| product-1350 | Digital Viscometer BDV-S / BDV-N Series | BDV-1S / BDV-9S / BDV-5S / BDV-8S / BDV-1N / BDV-2N / BDV-3N / BDV-4N | Instrumen Analitik › Rotational Viscometer | [sumber](https://www.biobase.com/product/biobase-bdv-s-bdv-n-seires-digital-viscometer) |
| product-1351 | Automatic Viscometer BDV-5P | BDV-5P | Instrumen Analitik › Capillary Viscometer | [sumber](https://www.biobase.com/product/viscometer-bdv-5p) |
| product-1352 | High-temperature Viscometer BDV-1H / BDV-1HB / BDV-1L / BDV-2H / BDV-2HB / BDV-2L | BDV-1H / BDV-1HB / BDV-1L / BDV-2H / BDV-2HB / BDV-2L | Instrumen Analitik › High-Temperature Viscometer | [sumber](https://www.biobase.com/product/high-temperature-viscometer) |
| product-1353 | Saybolt Viscometer BSV-0623 | BSV-0623 | Instrumen Analitik › Saybolt Viscometer | [sumber](https://www.biobase.com/product/saybolt-viscometer-bsv-0623) |
| product-1354 | Touch Screen Digital Display Viscometer BDV-5SC / BDV-8SC / BDV-9SC | BDV-5SC / BDV-8SC / BDV-9SC | Instrumen Analitik › Rotational Viscometer | [sumber](https://www.biobase.com/product/touch-screen-digital-display-viscometer) |
| product-1355 | Soil Multi-parameter Tester BK-Y6A / BK-Y6PC / BK-Y7PC | BK-Y6A / BK-Y6PC / BK-Y7PC | Instrumen Analitik › Soil Nutrient Tester | [sumber](https://www.biobase.com/product/bk-y6pc-bky7pc-soil-tester-nutrient-content-soil-nutrient-tester) |
| product-1356 | Portable Soil Tensiometer BST Series | BST-15 / BST-30 / BST-45 / BST-60 / BST-90 / BST-120 | Instrumen Analitik › Soil Tensiometer | [sumber](https://www.biobase.com/product/portable-soil-irromerter-tensiometer) |
| product-1357 | Portable Chlorophyll Meter PCM-A / PCM-B2 | PCM-A / PCM-B2 | Instrumen Analitik › Chlorophyll Meter | [sumber](https://www.biobase.com/product/portable-chlorophyll-meter-pcm-b) |
| product-1358 | Portable Leaf Area Meter LAM-A / LAM-B | LAM-A / LAM-B | Instrumen Analitik › Leaf Area Meter | [sumber](https://www.biobase.com/product/portable-leaf-area-meter) |
| product-1359 | Portable Leaf Area Meter LA-B2 | LA-B2 | Instrumen Analitik › Leaf Area Meter | [sumber](https://www.biobase.com/product/portable-leaf-area-meter-la-b) |
| product-1360 | Exhaust Analyzer BK-EA201 / BK-EA301 / BK-EA401 / BK-EA501 | BK-EA201 / BK-EA301 / BK-EA401 / BK-EA501 | Instrumen Analitik › Automobile Exhaust Analyzer | [sumber](https://www.biobase.com/product/automobile-exhaust-analyzer) |
| product-1361 | Automobile Exhaust Analyzer BK-EA500 | BK-EA500 | Instrumen Analitik › Automobile Exhaust Analyzer | [sumber](https://www.biobase.com/product/automobile-exhaust-analyzer-bk-ea500) |
| product-1362 | Leakage Tester BK-ST134 | BK-ST134 | Pengujian Farmasi › Vacuum Leak Tester | [sumber](https://www.biobase.com/product/leakage-tester-bk-st134) |
| product-1363 | Leakage Tester BK-ST130 / BK-ST132 | BK-ST130 / BK-ST132 | Pengujian Farmasi › Vacuum Leak Tester | [sumber](https://www.biobase.com/product/leakage-tester-bk-st132) |
| product-1364 | Gas Collection Hood GCH-08 / GCH-10 / GCH-15 / GCH-20 | GCH-08 / GCH-10 / GCH-15 / GCH-20 | Alat Laboratorium Umum › Kjeldahl Gas Collection Hood | [sumber](https://www.biobase.com/product/gas-collection-hood-gch-10-gch-15-gch-20) |
| product-1365 | Exhaust System Scrubber ES1B | ES1B | Alat Laboratorium Umum › Fume Scrubber | [sumber](https://www.biobase.com/product/exhaust-system-scrubber-es1b) |
| product-1366 | Kjeldahl Digestion Furnace BKD-8B | BKD-8B | Alat Pemanas › Kjeldahl Digester | [sumber](https://www.biobase.com/product/kjeldahl-digestion-furnace-bkd-8b) |
| product-1367 | Fully Automatic Kjeldahl Nitrogen Analyzer BKN-987 / BKN-987A | BKN-987 / BKN-987A | Instrumen Analitik › Kjeldahl Analyzer | [sumber](https://www.biobase.com/product/fully-automatic-kjeldahl-nitrogen-analyzer) |
| product-1368 | Semi Automatic Kjeldahl Nitrogen Analyzer (Kjeldahl Distiller) BKN-983 | BKN-983 | Instrumen Analitik › Kjeldahl Analyzer | [sumber](https://www.biobase.com/product/semi-automatic-kjeldahl-nitrogen-analyzer-kjeldahl-distiller) |
| product-1369 | Semi-Automatic Kjeldahl Nitrogen Analyzer (Kjeldahl Distiller) BKN-200 | BKN-200 | Instrumen Analitik › Kjeldahl Analyzer | [sumber](https://www.biobase.com/product/semi-automatic-kjeldahl-nitrogen-analyzer-kjeldahl-distiller-bkn-200) |
| product-1370 | Fully-automatic Kjeldahl Nitrogen Analyzer AKN-10S | AKN-10S | Instrumen Analitik › Kjeldahl Analyzer | [sumber](https://www.biobase.com/product/fully-automatic-kjeldahl-nitrogen-analyzer-akn-10s) |
| product-1371 | Semi Automatic Kjeldahl Nitrogen Analyzer AKN-01 / AKN-01S | AKN-01 / AKN-01S | Instrumen Analitik › Kjeldahl Analyzer | [sumber](https://www.biobase.com/product/semi-automatic-kjeldahl-nitrogen-analyzer-akn-01-akn-01s) |
| product-1372 | Exhaust System Scrubber ESS-01 | ESS-01 | Alat Laboratorium Umum › Fume Scrubber | [sumber](https://www.biobase.com/product/exhaust-system-scrubber-ess-01) |
| product-1373 | Fully-automatic Kjeldahl Nitrogen Analyzer AKN-10S (Customized) | AKN-10S (Customized) | Instrumen Analitik › Kjeldahl Analyzer | [sumber](https://www.biobase.com/product/fully-automatic-kjeldahl-nitrogen-analyzer-akn-10scustomized) |
| product-1374 | Kjeldahl Nitrogen Analyzer BKN-984 / BKN-110F / BKN-986 | BKN-984 / BKN-110F / BKN-986 | Instrumen Analitik › Kjeldahl Analyzer | [sumber](https://www.biobase.com/product/bkn-986-kjeldahl-apparatus-kjeldahl-nitrogen-analyzer) |
| product-1375 | Gas Collection Hood Exhaust System Scrubber ES402 (GCH-03) | ES402 (GCH-03) | Alat Laboratorium Umum › Fume Scrubber | [sumber](https://www.biobase.com/product/gch-03-gas-collection-hood) |
| product-1376 | Gas Chromatograph BK-GC908 | BK-GC908 | Instrumen Analitik › Gas Chromatograph | [sumber](https://www.biobase.com/product/gas-chromatograph-bk-gc908) |
| product-1377 | Gas Chromatograph BK-GC906 | BK-GC906 | Instrumen Analitik › Gas Chromatograph | [sumber](https://www.biobase.com/product/gas-chromatograph-bk-gc906) |
| product-1378 | Gas Chromatograph BK-GC7820N | BK-GC7820N | Instrumen Analitik › Gas Chromatograph | [sumber](https://www.biobase.com/product/gas-chromatograph-bk-gc7820n) |
| product-1379 | Gas Chromatograph BK-GC900A | BK-GC900A | Instrumen Analitik › Gas Chromatograph | [sumber](https://www.biobase.com/product/gas-chromatograph-bk-gc900a) |
| product-1380 | Gas Chromatograph BK-GC112A | BK-GC112A | Instrumen Analitik › Gas Chromatograph | [sumber](https://www.biobase.com/product/gas-chromatograph-bk-gc112a) |
| product-1381 | High Performance Liquid Chromatography System BK-1800HPLC | BK-1800HPLC | Instrumen Analitik › HPLC System | [sumber](https://www.biobase.com/product/bk-1800hplc-high-performance-liquid-chromatography-system) |
| product-1382 | High Performance Liquid Chromatography System EClassical 3200 | EClassical 3200 | Instrumen Analitik › HPLC System | [sumber](https://www.biobase.com/product/high-performance-liquid-chromatography-system-bk3200) |
| product-1383 | High Performance Liquid Chromatography System EClassical 3100 | EClassical 3100 | Instrumen Analitik › HPLC System | [sumber](https://www.biobase.com/product/high-performance-liquid-chromatography-system-bk3100) |
| product-1384 | High Performance Liquid Chromatography System Agress1100+ | Agress1100+ | Instrumen Analitik › HPLC System | [sumber](https://www.biobase.com/product/high-performance-liquid-chromatography-system-agress1100) |
| product-1385 | High Performance Liquid Chromatography System BK-100HPLC | BK-100HPLC | Instrumen Analitik › HPLC System | [sumber](https://www.biobase.com/product/bk-100hplc-high-performance-liquid-chromatography-system) |
| product-1386 | High Performance Liquid Chromatography System BK-80HPLC | BK-80HPLC | Instrumen Analitik › HPLC System | [sumber](https://www.biobase.com/product/bk-80hplc-high-performance-liquid-chromatography-system) |
| product-1387 | Plant Transpiration Rate Meter PTRM-3080C | PTRM-3080C | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/plant-transpiration-rate-meter-ptrm-3080c) |
| product-1388 | Automatic Seed Counter ASC-C plus | ASC-C plus | Alat Laboratorium Umum › Seed Counter | [sumber](https://www.biobase.com/product/automatic-seed-counter) |
| product-1389 | Plant Culm-strength Meter PCM-1A / PCM-1B | PCM-1A, PCM-1B | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/plant-culm-strength-meter) |
| product-1390 | Plant Transpiration Rate Meter PTRM-1000 | PTRM-1000 | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/plant-transpiration-rate-meter) |
| product-1391 | Plant Root Analysis System RS-RIAS | RS-RIAS | Instrumen Analitik › Root Analysis System | [sumber](https://www.biobase.com/product/plant-root-analysis-system) |
| product-1392 | Plant Photosynthesis Meter PPM-3080D | PPM-3080D | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/plant-photosynthesis-meter-ppm-3080d) |
| product-1393 | Plant Photosynthesis Meter PPM-C | PPM-C | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/plant-photosynthesis-meter) |
| product-1394 | Plant Stem Strength Meter PSM-1 / PSM-2 | PSM-1, PSM-2 | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/plant-stem-strength-meter) |
| product-1395 | Root Scanner RS-A | RS-A | Instrumen Analitik › Root Analysis System | [sumber](https://www.biobase.com/product/root-scanner-rs-a) |
| product-1396 | Leaf Thickness Gauge LTG-1 | LTG-1 | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/leaf-thickness-gauge-ltg-1) |
| product-1397 | Leaf Temperature Gap Meter LTG-A | LTG-A | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/leaf-temperature-gap-meter-ltg-a) |
| product-1398 | Plant Water Potential Analyzer PWP-1 | PWP-1 | Instrumen Analitik › Plant Water Potential Analyzer | [sumber](https://www.biobase.com/product/plant-water-potential-analyzer) |
| product-1399 | Plant Lodging Resistance Tester PLR-1 / PLR-2 | PLR-1, PLR-2 | Instrumen Analitik › Plant Physiology Meter | [sumber](https://www.biobase.com/product/plant-lodging-resistance-tester) |
| product-1400 | Fruit And Vegetable Respirator BK-FVR3051 | BK-FVR3051 | Instrumen Analitik › Fruit & Vegetable Respiration Meter | [sumber](https://www.biobase.com/product/fruit-and-vegetable-respirator-bk-fvr3051) |
| product-1401 | Plant Water Potential Analyzer PWP-II | PWP-II | Instrumen Analitik › Plant Water Potential Analyzer | [sumber](https://www.biobase.com/product/plant-water-potential-analyzer-pwp-ii) |
| product-1402 | Vacuum Seed Counting & Placing Instrument BK-SCP2000 | BK-SCP2000 | Alat Laboratorium Umum › Seed Counter | [sumber](https://www.biobase.com/product/vacuum-seed-counting-placing-instrument) |
| product-1403 | Soil Aggregate Structure Meter SAS-100 | SAS-100 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-aggregate-structure-meter) |
| product-1404 | Soil Conductivity Meter BK-SCM1 | BK-SCM1 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-conductivity-meter) |
| product-1405 | Soil Permeameter BK-SPM55 | BK-SPM55 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-permeameter) |
| product-1406 | Respiratory Metabolism Measuring Instrument RMM-3080E | RMM-3080E | Instrumen Analitik › Soil Respiration Meter | [sumber](https://www.biobase.com/product/respiratory-metabolism-measuring-instrument) |
| product-1407 | Portable Soil Heavy Metal Analyzer SHMA-B | SHMA-B | Instrumen Analitik › XRF Heavy Metal Analyzer | [sumber](https://www.biobase.com/product/portable-soil-heavy-metal-analyzer-shma-b) |
| product-1408 | Soil Auger Kits BK-SAK2 | BK-SAK2 | Alat Laboratorium Umum › Soil Sampler | [sumber](https://www.biobase.com/product/soil-auger-kits) |
| product-1409 | Soil Nutrient Tester BK-Y6AG | BK-Y6AG | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-nutrient-tester) |
| product-1410 | Soil Nutrient Tester BK-Y6AGP | BK-Y6AGP | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-nutrient-tester-bk-y6agp) |
| product-1411 | Soil Compaction Tester SCM-3 | SCM-3 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-compaction-tester-bk-sct3) |
| product-1412 | Soil Relative Density Meter BK-SRM1 | BK-SRM1 | Alat Laboratorium Umum › Soil Density Test Kit | [sumber](https://www.biobase.com/product/soil-relative-density-meter) |
| product-1413 | Non-nuclear Soil Density Meter BK-NDM4 | BK-NDM4 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/non-nuclear-soil-density-meter) |
| product-1414 | Soil Respiration Meter SRM-3051T | SRM-3051T | Instrumen Analitik › Soil Respiration Meter | [sumber](https://www.biobase.com/product/soil-respiration-meter) |
| product-1415 | Soil Compaction Meter SCM-750-II | SCM-750-II | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-compaction-meter) |
| product-1416 | Digital Fruit Sclerometer BK-DFS4 | BK-DFS4 | Instrumen Analitik › Fruit Firmness Tester | [sumber](https://www.biobase.com/product/digital-fruit-sclerometer) |
| product-1417 | Multi-parameter Soil Meter BSM Series | BSM-01, BSM-02, BSM-03, BSM-05 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/multi-parameter-soil-meter) |
| product-1418 | Digital Soil Water Potential Meter BK-SWP2 | BK-SWP2 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/digital-soil-water-potential-meter) |
| product-1419 | Soil Bulk Density Tester BK-SDT4 | BK-SDT4 | Alat Laboratorium Umum › Soil Density Test Kit | [sumber](https://www.biobase.com/product/soil-bulk-density-tester) |
| product-1420 | Soil pH-Moisture Meter BSA-60 / BSA-300 | BSA-60, BSA-300 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-phmoisture-meter) |
| product-1421 | Soil Moisture, Temperature, And Salinity Recorder SMTS-3P | SMTS-3P | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-moisture-temperature-and-salinity-recorder) |
| product-1422 | Soil Compaction Tester BK-SCT750 | BK-SCT750 | Instrumen Analitik › Soil Testing Instrument | [sumber](https://www.biobase.com/product/soil-compaction-tester) |
| product-1423 | Benchtop Thickness Tester BK-THT1 / BK-THT2 | BK-THT1, BK-THT2 | Pengujian Farmasi › Thickness Tester | [sumber](https://www.biobase.com/product/benchtop-thickness-tester) |
| product-1424 | Whiteness Meter BK-WM Series | BK-WM1, BK-WM2, BK-WM2A, BK-WM3, BK-WM3A | Spektroskopi › Whiteness Meter | [sumber](https://www.biobase.com/product/whiteness-meter-bk-wm1-bk-wm2-bk-wm2a-bk-wm3-bk-wm3a) |
| product-1425 | Handheld Thickness Tester BK-THT3 / BK-THT4 | BK-THT3, BK-THT4 | Pengujian Farmasi › Thickness Tester | [sumber](https://www.biobase.com/product/handheld-thickness-tester) |
| product-1426 | Paper Thickness Meter PTM-4 | PTM-4 | Instrumen Analitik › Thickness Tester | [sumber](https://www.biobase.com/product/paper-thickness-meter) |

## Duplikat dilewati

- https://www.biobase.com/product/ti-50-automatic-potential-titrator: model Ti-50 sudah ada sebagai product-1341. Spesifikasinya berbeda; lihat catatan verifikasi.
- https://www.biobase.com/product/exhaust-system-scrubber: model ES1B sudah ada sebagai product-1365. Spesifikasinya berbeda; lihat catatan verifikasi.

## Gambar

- 182 URL gambar resmi (img.waimaoniu.net, JPG) dimuat dengan sukses di browser; tidak ada yang gagal atau beresolusi di bawah 300 px.
- 2 pasang produk memakai foto resmi yang sama di sumber: product-1279 dan product-1284 (Fully Automatic Fat Analyzer standar dan Customized), serta product-1370 dan product-1373 (AKN-10S standar dan Customized). Masing-masing tetap disimpan dengan nama file unik.

## Data yang perlu verifikasi

Nomor `#n` adalah urutan produk di halaman daftar sumber.

- #1 (product-1246) BP-B/P: kolom Repeatability (cs6/cs3) dan Linear (cs4/cs2/cs3) tidak sejajar dengan 9 model, sehingga pemetaan per model ditafsirkan.
- #0 (product-1245) BE-G/N: model "BE100001 GF" dan "BE150001 GF" ditulis dengan spasi di sumber.
- #7 (product-1252) BE Series: 37 model; field model ditulis sebagai seri, dan seluruh kode model dicantumkan di deskripsi.
- #11 (product-1256) BH-B: baris Readability bertuliskan "1mg{cs4} | |" untuk 6 model, sehingga keterbacaan BH5203B/BH6203B tidak jelas. Linear ±0,2 mg lebih kecil dari keterbacaan 1 mg (tidak wajar).
- #10 (product-1255) BE-L: tipe baru "Platform Scale". Ukuran kemasan (225 mm tinggi) tampak tidak sesuai dengan ukuran eksternal (880 mm).
- #16 (product-1261) Semi-micro N-SEM: resolusi BA625N/BA1005N/BA1205N tertulis "0.01/0.1mg (cs7)", padahal model tersebut berentang tunggal.
- #18 (product-1263) BK-CSA: halaman tanpa judul model; model diambil dari tabel. BK-CSA6 memiliki dua kemasan.
- #21 (product-1266) BK-WA1000: tabel "Water Quality Testing Items" kosong di hasil scraping (kemungkinan berupa gambar), sehingga daftar parameter fotometrik tidak tersedia. Halaman berada di subkategori Water Activity Meter, tetapi produknya adalah penganalisis kualitas air.
- #20 (product-1265) BWA-3A/BWA-6: halaman tanpa model di judul. Ukuran kemasan untuk 4 titik (740) lebih kecil dari 3 titik (745).
- #26 (product-1271) COT-280: halaman tanpa daftar fitur.
- #28 (product-1273) BK-DME300SA: judul halaman tanpa model; rentang densitas tertulis "> 1 dan < 1 g/cm³".
- #34 (product-1279) SFA-606 (Customized): pemulihan pelarut ≥ 90%. Tidak ada data dimensi maupun berat.
- #39 (product-1284) SFA-606 vs #34 (product-1279) SFA-606 (Customized): model sama, spesifikasi berbeda (pemulihan pelarut 85% vs 90%, volume cawan 150 vs 250 ml). Keduanya ditambahkan; yang Customized diberi label model "SFA-606 (Customized)".
- #41 (product-1286) Fat Analyzer: judul tanpa model; model BFA-2 diambil dari tabel.
- #42 (product-1287) BFA-1S: pemulihan pelarut tertulis "285%" (kemungkinan ≥85%).
- #46 (product-1291)/#47 (product-1292): judul halaman tanpa model; model diambil dari tabel.
- #48 (product-1293): judul tanpa model; model BMP-2C/BMP-1C diambil dari tabel.
- #51 (product-1296) BMP420: akurasi > 200 °C tertulis "0.7°C (2200°C)" dan resolusi "o.1°C". Layar disebut 8 inci di fitur, tetapi 8,1 inci di tabel. Judul halaman tanpa model.
- #52 (product-1297) Grain Moisture Meter: judul tanpa model; satuan rentang TK100G tidak memakai %. Tidak ada daftar fitur.
- #53 (product-1298) BK-WQA: jumlah kurva "lebih dari 80" di tabel, tetapi fitur menyebut 230 kurva.
- #56 (product-1301)–#61 (product-1306): judul halaman tanpa model; model (PH-900, PH-900P, PH-932, PH-322, PH-810/PH-980, PH-820/PH-821) diambil dari tabel.
- #60 (product-1305): kelengkapan menyebut adaptor DC 9 V, padahal PH-980 memakai adaptor DC 5 V.
- #62 (product-1307): deskripsi konduktivitas memakai satuan "2.00~19.99μS/cm" berulang (kemungkinan mS/cm).
- #63 (product-1308) PH-P310: URL sumber berbunyi "pen-type-phconductivity-meter".
- #70 (product-1315) PHS-25CW/PHS-3BW/PH-210: URL generik /product/benchtop-ph-meter.
- #74 (product-1319) BK-PH: URL berisi "bk-ph3c-bk-ph3e", tabel BK-PH3A/BK-PH3B, dan fitur menyebut "BK-3A/B". Model mengikuti tabel. Rentang ORP di tabel ±1999 mV, sedangkan fitur menyebut ±2000 mV.
- #71 (product-1316)–#73 (product-1318), #75 (product-1320): judul tanpa model (kecuali #75 (product-1320)); model diambil dari tabel.
- #79 (product-1324) PH-520/530/531/540: parameter per model (TDS: 530/540; salinitas: 531/540; resistivitas: 540) ditafsirkan dari colspan tabel. Rentang konduktivitas opsional berbeda dari PH-950.
- #80 (product-1325): berat kotor 2,5/2,3/2,4 kg dipetakan per urutan model. Kolom tabel pH/DO menggunakan colspan yang tidak seragam.
- #89 (product-1334) Pocket pH Tester: judul tanpa model; model PH-P02 diambil dari tabel.
- #90 (product-1335) PH200: halaman tanpa daftar fitur.
- #91 (product-1336) PH-P16: judul menyebut "Benchtop", tetapi URL menyebut "portable". Satuan resistivitas tertulis "MΩ/cm".
- #92 (product-1337) PH-A120/A130/A131: ketersediaan parameter per model ditafsirkan dari simbol •/— di tabel. Varian CN/UK dicatat di informasi pemesanan, bukan sebagai model terpisah.
- **DUPLIKAT DILEWATI #100** "Ti-50 Automatic Potential Titrator" (/product/ti-50-automatic-potential-titrator): model Ti-50 sama dengan #96 (product-1341) "Potential Titrator Ti-50" (/product/potential-titrator-ti-50), sehingga #100 tidak ditambahkan. Spesifikasinya berbeda dan perlu dikonfirmasi: #100 pH 0 – 20 (akurasi ±0,002 pH), mV ±2000 (akurasi ±0,03% atau ±0,2 mV), resolusi buret 1/30000, akurasi buret ±0,020/±0,030 ml, suhu ±0,2 °C; #96 (product-1341) pH 0 – 14 (±0,01 pH), mV ±1999,90, buret ±0,025/±0,035 ml, suhu ±0,3 °C. Kemungkinan generasi berbeda.
- #93 (product-1338) SAFEVAC: kecepatan aspirasi 15 mL/s di fitur vs 17 mL/s di tabel. Diklasifikasikan Alat Penanganan Cairan meski berada di subkategori titrator.
- #97 (product-1342): judul "TI Series", URL memuat "bk-pt4b-bk-pt2", tabel memuat Ti-40/Ti-20. Model mengikuti tabel. Output adaptor Ti-40 "C24V" ditafsirkan 24 V.
- #101 (product-1345) BK-PT960: rentang pH "-20.000PH~+20.000PH" dan resolusi buret "1/150,0000" ditulis sesuai sumber. Teks menyebut buret 15 mL, sedangkan tabel 10 mL.
- #102 (product-1346): judul tanpa model. URL memuat bk-y202/bk-t201a/bk-t202a, sedangkan tabel BK-T201/BK-T202; model mengikuti tabel.
- #106 (product-1350) BDV-S/N: pemetaan spindel dan kemasan per model berdasarkan colspan yang tidak sejajar; akurasi BDV-9S tertulis "±3(FS)".
- #107 (product-1351) BDV-5P: diklasifikasikan "Capillary Viscometer" berdasarkan deskripsi tabung viskositas dan penangas air (sumber tidak menyebut metode secara eksplisit). Galat volume tertulis "±0.5 m".
- #110 (product-1354): judul tanpa model.
- #111 (product-1355): judul tanpa model; URL menyebut BK-Y6PC/BK-Y7PC.
- #112 (product-1356): halaman tanpa fitur; URL berbunyi "irromerter".
- #113 (product-1357), #116 (product-1360): halaman tanpa daftar fitur (#113 (product-1357)) atau judul tanpa model (#116 (product-1360)).
- #114 (product-1358) LAM-B: tersedia versi layar tombol dan layar sentuh dengan kode model yang sama.
- #115 (product-1359) LA-B2: catu daya tertulis "4 section 5 batteries". URL menyebut la-b.
- #118 (product-1362)/#119 (product-1363) Leakage Tester: diklasifikasikan Pengujian Farmasi / Vacuum Leak Tester (uji kebocoran kemasan). Klasifikasi perlu dikonfirmasi.
- #120 (product-1364)/#121 (product-1365): aksesori Kjeldahl, diklasifikasikan Alat Laboratorium Umum. GCH-08 untuk BKD-8B (#122 (product-1366)). Gas collection hood tidak diberi INSTRUMENT_WARRANTY karena merupakan aksesori pasif.
- **DUPLIKAT DILEWATI #131** "Exhaust System Scrubber" (/product/exhaust-system-scrubber): model ES1B sama dengan #121 (product-1365) (/product/exhaust-system-scrubber-es1b), sehingga #131 tidak ditambahkan. Spesifikasinya berbeda: dua inlet 2 × 30 L/menit, botol 1 L, alkali 10 – 25%, ukuran 330 × 350 × 310 mm (versus 18 L/menit dan botol 1,7 L pada #121 (product-1365)). Perlu konfirmasi apakah ini model berbeda dengan kode yang sama.
- #129 (product-1373) AKN-10S (Customized) vs #126 (product-1370) AKN-10S: keduanya ditambahkan. Versi Customized memiliki rentang 0,04 mg; label model "AKN-10S (Customized)".
- #132 (product-1375): judul "GCH-03 Gas Collection Hood", tetapi tabel model ES402. Model ditulis "ES402 (GCH-03)". Tidak ada data daya.
- #123 (product-1367)/#124 (product-1368): judul tanpa model. #124 (product-1368) konsumsi air pendingin tertulis 15 L/menit (model lain 1,5 L/menit).
- #130 (product-1374): judul menyebut BKN-986, sedangkan tabel memuat BKN-984/BKN-110F/BKN-986.
- #133 (product-1376) BK-GC908 dan #135 (product-1378) BK-GC7820N: spesifikasi tabel identik, kecuali BK-GC7820N tidak menyebut EPC 18 kanal di fitur. Keduanya ditambahkan karena model dan URL berbeda.
- #138 (product-1381) – #143 (product-1386) HPLC: setiap halaman berisi beberapa konfigurasi (Type I – V) yang dicatat sebagai satu produk. Pada #139 (product-1382)/#140 (product-1383) URL memuat "bk3200/bk3100", sedangkan nama produk EClassical 3200/3100. #141 (product-1384): opsional di tabel menyebut "O1120+", sedangkan spesifikasi oven O1200+.
- #145 (product-1388): judul halaman "Automatic Seed Counter" tanpa model; model ASC-C plus diambil dari tabel. #146 (product-1389)/#151 (product-1394)/#156 (product-1399)/#147 (product-1390)/#155 (product-1398): judul tanpa model, model diambil dari tabel.
- #149 (product-1392): kelembapan memiliki resolusi "0.01℃" di sumber (kemungkinan salah satuan); tidak dicantumkan.
- #151 (product-1394): berat kotor 20 kg untuk alat genggam (sumber), perlu verifikasi. #156 (product-1399) tabel sumber memakai colspan yang tidak rata; resolusi PLR-1 0,1 N / PLR-2 0,01 N disimpulkan dari urutan kolom.
- #155 (product-1398): dua ukuran kemasan/berat tanpa keterangan; dicatat apa adanya. #153 (product-1396) LTG-1 alat mekanis pointer, tanpa garansi instrumen.
- #159 (product-1402)–#162 (product-1405), #169 (product-1412): judul tanpa model; model diambil dari tabel (BK-SCP2000, SAS-100, BK-SCM1, BK-SPM55, BK-SRM1). #161 (product-1404)/#162 (product-1405) halaman tipis (tanpa fitur).
- #160 (product-1403): "Speed 1350 rpm" berdampingan dengan osilasi 4 – 45 kali/menit di sumber; dicatat apa adanya.
- #166 (product-1409) vs #167 (product-1410): BK-Y6AG dan BK-Y6AGP adalah model berbeda (catu daya, kemasan, layar LCD vs LED); keduanya ditambahkan.
- #168 (product-1411): URL memuat "bk-sct3" tetapi model tabel SCM-3; rentang ketiga "0~000N/cm²" rusak di sumber, tidak dicantumkan.
- #170 (product-1413): ukuran kemasan 190 × 160 × 70 mm dengan berat kotor 8,5 kg (sumber), perlu verifikasi.
- #162 (product-1405), #165 (product-1408), #169 (product-1412): alat pasif/mekanis, tanpa garansi instrumen.
- #171 (product-1414)/#173 (product-1416)/#174 (product-1417)/#175 (product-1418)/#176 (product-1419)/#177 (product-1420)/#178 (product-1421): judul tanpa model; model diambil dari tabel.
- #172 (product-1415) SCM-750-II: akurasi "±0.5‰ FS" (per mil) di sumber, berbeda dengan SCM-3/BK-SCT750 (±0,5% FS); dicatat apa adanya, perlu verifikasi.
- #168 (product-1411) SCM-3, #172 (product-1415) SCM-750-II, #179 (product-1422) BK-SCT750 memiliki spesifikasi yang mirip tetapi model dan halaman berbeda; ketiganya ditambahkan.
- #175 (product-1418): akurasi "±1FS" dan akurasi suhu "±0.5" tanpa satuan di sumber.
- #177 (product-1420): berat kotor 0,5 kg untuk kedua model meskipun kemasan BSA-300 jauh lebih panjang (sumber).
- #174 (product-1417): alokasi kolom tabel (colspan) BSM-01/02/03/05 diinterpretasi: suhu tanah BSM-02/03/05; suhu udara BSM-03/05; kelembapan udara dan titik embun hanya BSM-05.
- #181 (product-1424): alokasi kolom tabel BK-WM diinterpretasi dari colspan; iluminan D65 hanya tercantum untuk BK-WM1.
- #180 (product-1423) – #183 (product-1426) tidak memiliki subkategori di sumber; BK-THT (kapsul) → Pengujian Farmasi, BK-WM → Spektroskopi, PTM-4 → Instrumen Analitik. Halaman #176 (product-1419), #177 (product-1420), #180 (product-1423), #182 (product-1425) tipis.
- #176 (product-1419) dan #183 (product-1426) alat pasif/mekanis, tanpa garansi instrumen.
