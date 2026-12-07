/**
 * PRODUK ALAT LABORATORIUM YANG DIHAPUS - DESEMBER 2026 (PENYEDERHANAAN KATALOG)
 * ============================================================================
 *
 * 95 produk dihapus karena kombinasi permintaan pasar Indonesia dan kesulitan
 * pengadaan/penanganan yang tidak sebanding (A = permintaan rendah, B = sedang,
 * C = tinggi tetapi penanganan operasional terlalu berat). Tidak ada produk
 * pengganti yang setara, jadi URL-nya menjawab 410 Gone lewat src/middleware.ts
 * (bukan dialihkan ke beranda/kategori, yang akan dianggap soft 404 oleh Google).
 *
 * Inventaris, skor, alasan, dan cadangan data lengkap:
 * docs/archive/penyederhanaan-alat-lab-2026-12/.
 * Memulihkan produk: kembalikan objeknya dari cadangan ke products.ts lalu
 * hapus path-nya dari daftar ini.
 */
export const REMOVED_PRODUCT_PATHS_2026_12: readonly string[] = [
  "/artha-labs/infitek-nir-spectrophotometer-integrating-sphere-sp-lif460", // product-64 · A
  "/artha-labs/infitek-liquid-nir-spectrophotometer-sp-lif430", // product-65 · A
  "/artha-labs/infitek-atomic-absorption-spectrophotometer-sp-iaa320", // product-72 · B
  "/artha-labs/infitek-nir-spectrophotometer-ingaas-detector-sp-lif450", // product-86 · A
  "/artha-labs/infitek-fully-pc-controlled-atomic-absorption-spectrophotometer-sp-iaa4530", // product-102 · B
  "/artha-labs/infitek-double-beam-atomic-absorption-spectrophotometer-sp-iaa320", // product-103 · B
  "/artha-labs/infitek-integrated-flame-graphite-furnace-aas-sp-iaa1800h", // product-104 · B
  "/artha-labs/infitek-graphite-furnace-system-grd-3202", // product-105 · B
  "/artha-labs/infitek-bluetooth-smart-ph-tester-ph-bt10", // product-126 · A
  "/artha-labs/infitek-bluetooth-wireless-dissolved-oxygen-tester-do-bt60", // product-159 · A
  "/artha-labs/infitek-multiparameter-bluetooth-conductivity-tester-con-bt50-series", // product-176 · A
  "/artha-labs/infitek-bluetooth-wireless-orp-tester-orp-bt20", // product-194 · A
  "/artha-labs/infitek-bluetooth-wireless-water-ion-tester-ion-bt30", // product-199 · A
  "/artha-labs/infitek-bluetooth-wireless-water-hardness-tester-had-bt40", // product-204 · A
  "/artha-labs/infitek-horizontal-jacketed-class-n-autoclave-sth-nd-series", // product-287 · A
  "/artha-labs/infitek-horizontal-steam-sterilizer-with-drying-sth-series", // product-296 · A
  "/artha-labs/infitek-pulse-pre-vacuum-class-b-autoclave-stb-apv-series", // product-297 · A
  "/artha-labs/infitek-vertical-pulse-vacuum-class-b-autoclave-stv-apv-series", // product-312 · A
  "/artha-labs/infitek-large-horizontal-pulse-vacuum-steam-sterilizer-sth-ns-series", // product-318 · A
  "/artha-labs/infitek-ducted-fume-hood-with-carbon-filter-fmh-df-series", // product-542 · C
  "/artha-labs/infitek-polypropylene-acid-resistant-fume-hood-fmh-pa-series", // product-543 · C
  "/artha-labs/infitek-3-part-auto-hematology-analyzer-hema-d6190", // product-728 · C
  "/artha-labs/infitek-fully-automatic-biochemistry-analyzer-ba-a-120", // product-729 · C
  "/artha-labs/infitek-5-part-auto-hematology-analyzer-hema-d6052", // product-730 · C
  "/artha-labs/infitek-3-part-auto-hematology-analyzer-hema-d6032", // product-731 · C
  "/artha-labs/infitek-laser-sheath-flow-5-part-hematology-analyzer-hema-d6053", // product-732 · C
  "/artha-labs/infitek-cost-effective-3-part-hematology-analyzer-hema-d6031", // product-733 · C
  "/artha-labs/infitek-automatic-urine-analysis-workstation-ua-s3-120-ua-a3-240", // product-751 · B
  "/artha-labs/infitek-fully-automatic-urine-chemistry-analyzer-ua-a3-240", // product-752 · B
  "/artha-labs/infitek-fully-automatic-urine-sediment-analyzer-ua-s3-120", // product-755 · B
  "/artha-labs/infitek-fully-automatic-biochemistry-analyzer-ba-a-280", // product-773 · C
  "/artha-labs/infitek-high-throughput-automatic-biochemistry-analyzer-ba-a-480", // product-774 · C
  "/artha-labs/infitek-fully-automatic-biochemistry-analyzer-ba-a-380", // product-775 · C
  "/artha-labs/infitek-fully-automatic-biochemistry-analyzer-ba-a-160", // product-777 · C
  "/artha-labs/infitek-electrolyte-analyzer-ea-7-25-series", // product-804 · B
  "/artha-labs/infitek-simple-two-key-electrolyte-analyzer-ea-5-40", // product-805 · B
  "/artha-labs/infitek-fast-electrolyte-analyzer-ea-5-25-series", // product-806 · B
  "/artha-labs/infitek-fully-automatic-coagulation-analyzer-bca-a-4-20", // product-809 · B
  "/artha-labs/infitek-compact-automatic-coagulation-analyzer-bca-a-4-6", // product-810 · B
  "/artha-labs/infitek-fully-automatic-biochemistry-analyzer-ba-a-220", // product-817 · C
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-200", // product-900 · C
  "/artha-labs/biobase-5-part-hematology-analyzer-bk-6500", // product-901 · C
  "/artha-labs/biobase-5-part-hematology-analyzer-bk-6310", // product-902 · C
  "/artha-labs/biobase-5-part-hematology-analyzer-bh-ha610", // product-903 · C
  "/artha-labs/biobase-5-part-auto-hematology-analyzer-bh-ha680", // product-907 · C
  "/artha-labs/biobase-automatic-chemiluminescence-immunoassay-system-bki2200", // product-909 · B
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-280", // product-910 · C
  "/artha-labs/biobase-3-part-hematology-analyzer-bh-ha310", // product-930 · C
  "/artha-labs/biobase-electrolyte-analyzer-bke-series", // product-942 · B
  "/artha-labs/biobase-automated-blood-culture-system-bk-bc-series", // product-947 · B
  "/artha-labs/biobase-automatic-urine-analyzer-bh-qny01-bh-qny02", // product-948 · B
  "/artha-labs/biobase-automated-glycohemoglobin-analyzer-ah-600", // product-953 · B
  "/artha-labs/biobase-automated-glycohemoglobin-analyzer-ah-600pro", // product-954 · B
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-600", // product-957 · C
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-400", // product-958 · C
  "/artha-labs/biobase-automatic-chemiluminescence-immunoassay-system-bki5800", // product-966 · B
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-310", // product-969 · C
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-410", // product-975 · C
  "/artha-labs/biobase-automatic-chemiluminescence-immunoassay-system-bki1100", // product-981 · B
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-2000", // product-982 · C
  "/artha-labs/biobase-automatic-chemistry-analyzer-bk-1200", // product-983 · C
  "/artha-labs/biobase-automatic-chemistry-immunoassay-analyzer-mt8600", // product-989 · C
  "/artha-labs/biobase-horizontal-pulse-vacuum-autoclave-bkq-z150h-z200h-z300h-z360h", // product-1030 · A
  "/artha-labs/biobase-biosafety-autoclave-bkq-b-bl-series", // product-1036 · A
  "/artha-labs/biobase-horizontal-cylindrical-pressure-autoclave-bkq-h-series", // product-1039 · A
  "/artha-labs/biobase-vertical-pulse-vacuum-autoclave-bkq-b50v-bkq-b75v-bkq-b100v", // product-1042 · A
  "/artha-labs/biobase-large-horizontal-autoclave-bkq-z450h-bkq-z650h", // product-1049 · A
  "/artha-labs/biobase-gas-chromatograph-bk-gc908", // product-1376 · B
  "/artha-labs/biobase-gas-chromatograph-bk-gc906", // product-1377 · B
  "/artha-labs/biobase-gas-chromatograph-bk-gc7820n", // product-1378 · B
  "/artha-labs/biobase-gas-chromatograph-bk-gc900a", // product-1379 · B
  "/artha-labs/biobase-gas-chromatograph-bk-gc112a", // product-1380 · B
  "/artha-labs/biobase-high-performance-liquid-chromatography-system-bk-1800hplc", // product-1381 · B
  "/artha-labs/biobase-high-performance-liquid-chromatography-system-eclassical-3200", // product-1382 · B
  "/artha-labs/biobase-high-performance-liquid-chromatography-system-eclassical-3100", // product-1383 · B
  "/artha-labs/biobase-high-performance-liquid-chromatography-system-agress1100", // product-1384 · B
  "/artha-labs/biobase-high-performance-liquid-chromatography-system-bk-100hplc", // product-1385 · B
  "/artha-labs/biobase-high-performance-liquid-chromatography-system-bk-80hplc", // product-1386 · B
  "/artha-labs/biobase-portable-soil-heavy-metal-analyzer-shma-b", // product-1407 · A
  "/artha-labs/biobase-atomic-absorption-spectrophotometer-bk-aa860b-pro", // product-1442 · B
  "/artha-labs/biobase-atomic-absorption-spectrophotometer-bk-aa3618-bk-aa3638-bk-aa3668", // product-1443 · B
  "/artha-labs/biobase-atomic-absorption-spectrophotometer-bk-aa220aes", // product-1444 · B
  "/artha-labs/biobase-atomic-absorption-spectrophotometer-bk-aa180b", // product-1445 · B
  "/artha-labs/biobase-atomic-absorption-spectrophotometer-bk-aa4530f", // product-1446 · B
  "/artha-labs/biobase-atomic-absorption-spectrophotometer-bk-aa320n", // product-1447 · B
  "/artha-labs/biobase-near-infrared-nir-spectrophotometer-bk-s430", // product-1448 · A
  "/artha-labs/biobase-ft-ir-spectrometer-bkft-530a-bkft-530apro", // product-1451 · A
  "/artha-labs/biobase-ft-ir-spectrometer-bkft-20", // product-1489 · A
  "/artha-labs/biobase-atomic-force-microscope-bk-afm1000", // product-1510 · A
  "/artha-labs/biobase-nir-spectrometer-bk-s450", // product-1518 · A
  "/artha-labs/biobase-corpse-refrigerator-bk-xg1-bk-xg6", // product-1696 · A
  "/artha-labs/biobase-automatic-thermal-desorption-instrument-bk-td50a", // product-1850 · B
  "/artha-labs/biobase-automatic-purge-and-trap-device-bk-pt7900d-ii", // product-1870 · B
  "/artha-labs/eppendorf-himac-ultracentrifuge-cp-nx-series-cp100nx-cp90nx-cp80nx", // product-2189 · A
  "/artha-labs/eppendorf-himac-micro-ultracentrifuge-cs-f-nx-series-cs150fnx-cs150nx", // product-2190 · A
];

/**
 * TAHAP 2 - FINALISASI DAFTAR VERIFIKASI (DESEMBER 2026)
 * 113 produk: alat kesehatan/IVD (di luar fokus Alat Laboratorium & Reagen)
 * dan alat sangat berat/berinfrastruktur khusus dengan permintaan rendah-sedang.
 * Tanpa pengganti setara -> 410. Cadangan: docs/archive/finalisasi-verifikasi-2026-12/.
 */
export const REMOVED_PRODUCT_PATHS_2026_12_B: readonly string[] = [
  "/artha-labs/infitek-hydrogen-peroxide-plasma-sterilizer-stv-series", // product-289 · Alkes
  "/artha-labs/infitek-industrial-glassware-washer-and-dryer-with-printer-lwd-420m", // product-326 · Logistik
  "/artha-labs/infitek-large-pilot-scale-rotary-evaporator-50l-rev-1050ii", // product-341 · Logistik
  "/artha-labs/infitek-100-total-exhaust-class-ii-type-b2-biosafety-cabinet-bsc-iib2-series", // product-553 · Logistik
  "/artha-labs/infitek-large-capacity-floor-standing-refrigerated-centrifuge-cfgr-6y", // product-606 · Logistik
  "/artha-labs/infitek-blood-gel-card-centrifuge-cfg-4y-series", // product-618 · Alkes
  "/artha-labs/infitek-platelet-oscillating-incubator-poi-series-5-60-bags", // product-735 · Alkes
  "/artha-labs/infitek-large-platelet-oscillating-incubator-200-260-bags-poi-80", // product-736 · Alkes
  "/artha-labs/infitek-no-frost-platelet-oscillating-incubator-poi-5-poi-10", // product-737 · Alkes
  "/artha-labs/infitek-platelet-oscillating-incubator-40-120-bags-poi-40", // product-739 · Alkes
  "/artha-labs/infitek-smart-blood-collection-monitor-bcm-12-series", // product-742 · Alkes
  "/artha-labs/infitek-electric-operating-table-orb-x1n", // product-744 · Alkes
  "/artha-labs/infitek-semi-automatic-urine-analyzer-ua-sa-200", // product-753 · Alkes
  "/artha-labs/infitek-ai-computer-vision-urine-analyzer-ua-sa-300", // product-754 · Alkes
  "/artha-labs/infitek-blood-bag-tube-sealer-slm-t2008", // product-756 · Alkes
  "/artha-labs/infitek-manual-blood-plasma-extractor-pex-ii", // product-758 · Alkes
  "/artha-labs/infitek-circulating-water-bath-plasma-thawer-ptm-1wc", // product-761 · Alkes
  "/artha-labs/infitek-dry-type-plasma-thawer-ptm-1dy", // product-762 · Alkes
  "/artha-labs/infitek-swing-type-plasma-thawing-box-ptm-1sk", // product-763 · Alkes
  "/artha-labs/infitek-portable-platelet-incubator-poi-3", // product-764 · Alkes
  "/artha-labs/infitek-point-of-care-dry-biochemistry-analyzer-ba-pa-120", // product-776 · Alkes
  "/artha-labs/infitek-semi-automatic-biochemistry-analyzer-ba-sa-100d", // product-778 · Alkes
  "/artha-labs/infitek-semi-auto-biochemistry-analyzer-with-coagulation-ba-sa-100c", // product-779 · Alkes
  "/artha-labs/infitek-automatic-esr-analyzer-40-channels-esra-40", // product-793 · Alkes
  "/artha-labs/infitek-automatic-esr-analyzer-20-channels-esra-20", // product-794 · Alkes
  "/artha-labs/infitek-compact-automatic-esr-analyzer-10-channels-esra-10", // product-795 · Alkes
  "/artha-labs/infitek-semi-auto-biochemistry-analyzer-ba-sa-100", // product-796 · Alkes
  "/artha-labs/infitek-semi-auto-biochemistry-analyzer-ba-sa-100b", // product-799 · Alkes
  "/artha-labs/infitek-blood-gas-and-electrolyte-analyzer-bga-95-8", // product-802 · Alkes
  "/artha-labs/infitek-blood-gas-analyzer-bga-95-4", // product-803 · Alkes
  "/artha-labs/infitek-poct-immunofluorescence-quantitative-analyzer-ifa-s1000", // product-807 · Alkes
  "/artha-labs/infitek-dry-immunofluorescence-analyzer-ifa-j1000d", // product-808 · Alkes
  "/artha-labs/infitek-semi-auto-coagulation-analyzer-4-channel-bca-sa-4-24s", // product-811 · Alkes
  "/artha-labs/infitek-semi-auto-coagulation-analyzer-bca-sa-2-16s", // product-812 · Alkes
  "/artha-labs/infitek-single-channel-semi-auto-coagulation-analyzer-bca-sa-1-6s", // product-813 · Alkes
  "/artha-labs/infitek-heavy-duty-water-oscillation-plasma-thawer-ptm-2p-ws", // product-816 · Alkes
  "/artha-labs/infitek-medical-pvc-tube-sealer-slm-tii", // product-821 · Alkes
  "/artha-labs/biobase-semi-auto-chemistry-analyzer-biobase-silver", // product-906 · Alkes
  "/artha-labs/biobase-auto-esr-analyzer-bk-esr20e", // product-935 · Alkes
  "/artha-labs/biobase-fluorescence-immunoassay-analyzer-bkp2000", // product-938 · Alkes
  "/artha-labs/biobase-urine-analyzer-bh-ny01", // product-939 · Alkes
  "/artha-labs/biobase-blood-gas-and-chemistry-analyzer-pt2000-pro-pt2000-x5-pro", // product-949 · Alkes
  "/artha-labs/biobase-portable-blood-gas-and-chemistry-analyzer-ga1200", // product-950 · Alkes
  "/artha-labs/biobase-blood-gas-analyzer-pt1000", // product-951 · Alkes
  "/artha-labs/biobase-blood-coagulation-analyzer-bk-ca02-bk-ca04", // product-970 · Alkes
  "/artha-labs/biobase-fluorescence-immunoassay-analyzer-bkp1000", // product-971 · Alkes
  "/artha-labs/biobase-semi-auto-chemistry-analyzer-biobase-claire", // product-972 · Alkes
  "/artha-labs/biobase-urine-analyzer-bh-ny01s", // product-973 · Alkes
  "/artha-labs/biobase-auto-esr-analyzer-bk-esr20pro-bk-esr40pro", // product-977 · Alkes
  "/artha-labs/biobase-portable-fluorescence-immunoassay-analyzer-bkp500", // product-991 · Alkes
  "/artha-labs/biobase-washer-disinfector-lab-automatic-glassware-washer-bkx-cq-series", // product-1040 · Logistik
  "/artha-labs/biobase-automatic-animal-cage-washer-bkcw-1500-bkcw-1500z", // product-1057 · Logistik
  "/artha-labs/biobase-washer-disinfector-bk-lw120-bk-lw220-bk-lw320", // product-1060 · Alkes
  "/artha-labs/biobase-stacked-large-capacity-shaking-incubator-bjpx-sdw-series", // product-1090 · Logistik
  "/artha-labs/biobase-large-capacity-vertical-type-shaking-incubator-bjpx-sl220-li", // product-1114 · Logistik
  "/artha-labs/biobase-gel-card-incubator-bjpx-sk24", // product-1115 · Alkes
  "/artha-labs/biobase-gel-card-incubator-bk-rc24", // product-1116 · Alkes
  "/artha-labs/biobase-large-capacity-vertical-type-shaking-incubator-double-door-double-layer-bjpx-sl220-lii", // product-1117 · Logistik
  "/artha-labs/biobase-platelet-incubator-bjpx-sp03", // product-1128 · Alkes
  "/artha-labs/biobase-co2-climate-incubator-bjpx-ca500-ca1000-ca1500-series", // product-1130 · Logistik
  "/artha-labs/biobase-climate-incubator-bjpx-a1000ci-bjpx-a1500ci", // product-1135 · Logistik
  "/artha-labs/biobase-high-and-low-temperature-test-chamber-bjpx-hl-series", // product-1137 · Logistik
  "/artha-labs/biobase-platelet-incubator-bjpx-sp05-sp08-sp10-sp18-sp36", // product-1138 · Alkes
  "/artha-labs/biobase-horizontal-shaking-incubator-bjpx-sw10-sw10-l-sw20-sw20-l", // product-1145 · Logistik
  "/artha-labs/biobase-formaldehyde-emission-test-chamber-bjpx-fe801-3", // product-1151 · Logistik
  "/artha-labs/biobase-blood-bag-centrifuge-bkc-vl8rd-i", // product-1167 · Alkes
  "/artha-labs/biobase-immune-blood-centrifuge-bkc-tb4g", // product-1171 · Alkes
  "/artha-labs/biobase-gel-card-centrifuge-bkc-tlct4y", // product-1172 · Alkes
  "/artha-labs/biobase-gel-card-centrifuge-bkc-tl4g", // product-1197 · Alkes
  "/artha-labs/biobase-blood-bag-centrifuge-bkc-vl8rd", // product-1198 · Alkes
  "/artha-labs/biobase-immune-blood-centrifuge-bkc-tl4ce", // product-1201 · Alkes
  "/artha-labs/biobase-medical-floor-centrifuge-with-refrigeration-bkc-bb6-customized", // product-1215 · Alkes
  "/artha-labs/biobase-blood-bag-bank-centrifuge-bkc-bb6-bkc-bb6a-bkc-bb7", // product-1236 · Alkes
  "/artha-labs/biobase-blood-bag-bank-centrifuge-bkc-bb8", // product-1237 · Alkes
  "/artha-labs/biobase-gel-card-centrifuge-bkc-gc12-bkc-gc24", // product-1238 · Alkes
  "/artha-labs/biobase-blood-bag-tube-sealer-bk-hsi-bk-hsii", // product-1705 · Alkes
  "/artha-labs/biobase-high-frequency-heat-sealer-bjpx-pr-bjpx-pr-ii", // product-1706 · Alkes
  "/artha-labs/biobase-handheld-blood-bag-tube-sealer-bk-hs01", // product-1707 · Alkes
  "/artha-labs/biobase-electric-steam-generator-bk-zfq-96-bk-zfq-120", // product-1764 · Logistik
  "/artha-labs/biobase-oxygen-production-system-bszy-3-bszy-6-bszy-10", // product-1766 · Logistik
  "/artha-labs/biobase-formaldehyde-climate-chamber-bk-fcc1000", // product-1838 · Logistik
  "/artha-labs/biobase-microwave-vacuum-dryer-bk-mvd60", // product-1839 · Logistik
  "/artha-labs/biobase-automatic-washing-and-dewatering-machine-bk-wd30fa-bk-wd50fa", // product-1840 · Logistik
  "/artha-labs/biobase-handmade-rock-wool-cleanroom-panel", // product-1849 · Logistik
  "/artha-labs/biobase-handmade-pu-cleanroom-panel", // product-1852 · Logistik
  "/artha-labs/biobase-handmade-magnesium-oxysulfide-cleanroom-panel", // product-1853 · Logistik
  "/artha-labs/biobase-handmade-aluminum-honeycomb-cleanroom-panel", // product-1854 · Logistik
  "/artha-labs/biobase-handmade-silicon-rock-cleanroom-panel", // product-1855 · Logistik
  "/artha-labs/biobase-handmade-single-double-side-glass-magnesite-wool-cleanroom-panel", // product-1856 · Logistik
  "/artha-labs/biobase-mechanized-pu-cleanroom-panel", // product-1857 · Logistik
  "/artha-labs/biobase-mechanized-magnesium-oxysulfide-cleanroom-panel", // product-1858 · Logistik
  "/artha-labs/biobase-mechanized-silicon-rock-cleanroom-panel", // product-1859 · Logistik
  "/artha-labs/biobase-mechanized-rock-wool-cleanroom-panel", // product-1860 · Logistik
  "/artha-labs/biobase-laboratory-wastewater-treatment-system-bk-sfs200", // product-1868 · Logistik
  "/artha-labs/eppendorf-himac-centrifuge-cr30nx-high-speed", // product-2188 · Logistik
  "/artha-labs/allsheng-td2-12-gel-card-centrifuge", // product-2335 · Alkes
  "/artha-labs/allsheng-td2-24-gel-card-centrifuge", // product-2336 · Alkes
  "/artha-labs/allsheng-k37-24-gel-card-incubator", // product-2337 · Alkes
  "/artha-labs/jeiotech-th-g-800-temperature-humidity-chamber", // product-2463 · Logistik
  "/artha-labs/jeiotech-th-g-1000-temperature-humidity-chamber", // product-2464 · Logistik
  "/artha-labs/jeiotech-th-g-1500-temperature-humidity-chamber", // product-2465 · Logistik
  "/artha-labs/jeiotech-th-kh-180-temperature-humidity-chamber", // product-2466 · Logistik
  "/artha-labs/jeiotech-th-kh-300-temperature-humidity-chamber", // product-2467 · Logistik
  "/artha-labs/jeiotech-th-kh-408-temperature-humidity-chamber", // product-2468 · Logistik
  "/artha-labs/jeiotech-th3-tg-800-temperature-humidity-chamber", // product-2487 · Logistik
  "/artha-labs/jeiotech-th3-tg-1000-temperature-humidity-chamber", // product-2488 · Logistik
  "/artha-labs/jeiotech-th3-tg-1500-temperature-humidity-chamber", // product-2489 · Logistik
  "/artha-labs/jeiotech-th3-dg-150-temperature-humidity-chamber", // product-2492 · Logistik
  "/artha-labs/jeiotech-th3-dg-300-temperature-humidity-chamber", // product-2493 · Logistik
  "/artha-labs/jeiotech-th3-dg-400-temperature-humidity-chamber", // product-2494 · Logistik
  "/artha-labs/jeiotech-tc3-tg-800-heating-cooling-chamber", // product-2746 · Logistik
  "/artha-labs/jeiotech-tc3-tg-1000-heating-cooling-chamber", // product-2747 · Logistik
  "/artha-labs/jeiotech-tc3-tg-1500-heating-cooling-chamber", // product-2748 · Logistik
];
