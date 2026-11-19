# Scraping DLAB — Liquid Handling

- **Sumber kategori:** https://www.dlabsci.com/productList?parentId=f8008cdc071fb9162b2d9fd7a4e57ee0
- **Tanggal:** 13 November 2026
- **Metode:** situs memuat data secara dinamis (Vue). Daftar produk, detail, unduhan dan aksesori diambil dari endpoint JSON yang dipakai halaman itu sendiri (`/app/p/ordinary-product/ma/productListPortal`, `getProductDetailPortal`, `getProductDownloads`, `productParts`) melalui browser, tanpa login dan tanpa melewati pembatasan. Gambar (WebP 1500 px) dan PDF diambil dari URL bertanda tangan OSS yang diberikan situs; SHA-256 tiap file dicocokkan antara browser dan file kerja (140/140 cocok).
- **Brand:** DLAB Scientific (`brand-04`, sudah ada — tidak dibuat brand baru)
- **ID:** product-1910 – product-1956 (array `dlabLiquidHandlingSeeds` di `src/lib/data/products.ts`)
- **Kategori:** Alat Lab › Alat Penanganan Cairan (subkategori yang sudah ada; tidak ada subkategori baru)
- **Gambar:** `public/images/products/product-1910.jpg` … `product-1956.jpg` (JPG 1000 × 1000, latar putih, ±28 KB). **Brosur:** `public/brochures/dlab/` (25 PDF, ±30 MB). **Manifest:** `scripts/data/dlab-liquid-handling-assets.json`.

## Keputusan pengguna (13 Nov 2026)

1. Halaman DLAB yang nomor katalognya identik dengan produk di katalog (termasuk produk ber-brand BIOBASE) **dilewati sebagai duplikat**.
2. **Satu produk per seri**; semua varian volume, nomor katalog, galat sistematik dan galat acak per volume uji dicantumkan di spesifikasi. Lima volume TopPette single-channel yang belum ada ditambahkan per volume mengikuti pola product-01 … product-09.
3. Aksesori **digabung per fungsi** (4 produk aksesori, tanpa `INSTRUMENT_WARRANTY`).
4. Produk berstatus "Coming Soon" di situs ditambahkan dengan availability **Indent**.

## Ringkasan

| Item | Jumlah |
|---|---|
| Subkategori sumber | 10 (Mechanical Pipettes, Electronic Pipette, Pipette Fillers, Pipette Controllers & Pumps, Stepper, Electronic Titrator, Electronic Bottle-Top Dispenser, Bottle-Top Dispenser, Vacuum Aspiration System, Accessories) |
| Produk menurut penghitung situs (`total`) | 76 |
| Halaman produk yang dapat diakses | 74 (2 tidak dikirim server: 1 di Pipette Fillers, 1 di Accessories — kemungkinan belum dipublikasikan) |
| Halaman yang diekstraksi lengkap (detail + unduhan + aksesori) | 74 |
| Baris varian/model di sumber | 273 |
| Produk baru ditambahkan | 47 (38 seri, 5 volume TopPette, 4 grup aksesori) |
| Halaman yang masuk ke produk baru | 65 (39 halaman instrumen + 26 halaman aksesori) |
| Halaman dilewati sebagai duplikat | 9 (+ 9 dari 14 varian TopPette single-channel sudah ada sebagai product-01 … product-09) |
| Gagal diproses | 0 |
| Ketersediaan | Tersedia 41, Indent 6 |

## Inventaris 74 halaman sumber

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 0 | HiPette-LTS Fully Autoclavable Manual 12-Channel Adjustable Color-Coded Pipette(Coming Soon) | Mechanical Pipettes | 5 | Ditambahkan → product-1910 | [sumber](https://www.dlabsci.com/productDetail?id=497fa01efde20ee4ecc553a02ebd584c) |
| 1 | HiPette-LTS Fully Autoclavable Manual 8-Channel Adjustable Colorful Pipette(Coming Soon) | Mechanical Pipettes | 5 | Ditambahkan → product-1911 | [sumber](https://www.dlabsci.com/productDetail?id=2fcec6b1e46a161398f0aab647958d14) |
| 2 | Mi-Pette New Generation Colorful Fully Autoclavable 12-Channel Adjustable Pipette | Mechanical Pipettes | 4 | Ditambahkan → product-1912 | [sumber](https://www.dlabsci.com/productDetail?id=5ed4cf1437c5334ded63d179a8d17ef5) |
| 3 | Mi-Pette New Generation Colorful Fully Autoclavable 8-Channel Adjustable Pipette | Mechanical Pipettes | 4 | Ditambahkan → product-1913 | [sumber](https://www.dlabsci.com/productDetail?id=d8b3fa4c8ce9f6ec13759bc7f9b6b182) |
| 4 | Mi-Pette-LTS New Generation Colorful Fully Autoclavable Adjustable Pipette | Mechanical Pipettes | 9 | Ditambahkan → product-1914 | [sumber](https://www.dlabsci.com/productDetail?id=9984eecd631cc3cf7d037612f0002458) |
| 5 | Mi-Pette New Generation Colorful Fully Autoclavable Adjustable Pipette | Mechanical Pipettes | 9 | Ditambahkan → product-1915 | [sumber](https://www.dlabsci.com/productDetail?id=f1e676545c644995ee7f13365a2955a0) |
| 6 | E-Pette Electronic Pipette（Coming soon） | Electronic Pipette | 9 | Ditambahkan → product-1935 | [sumber](https://www.dlabsci.com/productDetail?id=b1ecae2e14a01b6122fe063934551fcd) |
| 7 | dTrite-S Electronic Titration（Coming soon） | Electronic Titrator | 3 | Ditambahkan → product-1945 | [sumber](https://www.dlabsci.com/productDetail?id=5778f70afe88066ed93d76e513fa2b7c) |
| 8 | dFlow-Pro Electronic Bottle-Top Dispenser（Coming soon） | Electronic Bottle-Top Dispenser | 3 | Ditambahkan → product-1946 | [sumber](https://www.dlabsci.com/productDetail?id=edea87f9f07565d4d430d6303e08492f) |
| 9 | DispensMate-HF Hydrofluoric Acid Bottle -Top Dispenser | Bottle-Top Dispenser | 1 | Ditambahkan → product-1949 | [sumber](https://www.dlabsci.com/productDetail?id=f4ed1b87d48fbf3d60d10aab88e3f7b4) |
| 10 | HiPette Fully Autoclavable Manual 16-Channel Adjustable Color-Coded Pipette(Coming soon) | Mechanical Pipettes | 2 | Ditambahkan → product-1916 | [sumber](https://www.dlabsci.com/productDetail?id=94f92e6f651ae6413f31719cffb837fd) |
| 11 | HiPette Fully Autoclavable Manual 12-Channel Adjustable Color-Coded Pipette | Mechanical Pipettes | 5 | Ditambahkan → product-1917 | [sumber](https://www.dlabsci.com/productDetail?id=6b78bb312f351325255b4e3355c488fa) |
| 12 | Mini TopPette Pipette | Pipette Controllers & Pumps | 6 | Ditambahkan → product-1941 | [sumber](https://www.dlabsci.com/productDetail?id=35f479819d5ca7b96034c79298c44c27) |
| 13 | dTrite-Pro Electronic Titration | Electronic Titrator | 3 | Ditambahkan → product-1944 | [sumber](https://www.dlabsci.com/productDetail?id=3ec20ed77323c94de9c303258bb7528b) |
| 14 | HiPette-LTS Light feel manual adjustable  color pipette | Mechanical Pipettes | 8 | Ditambahkan → product-1919 | [sumber](https://www.dlabsci.com/productDetail?id=ba12522e7b39573480e380e01217d3f7) |
| 15 | HiPette Fully Autoclavable Manual 8-Channel  Adjustable Colorful Pipette | Mechanical Pipettes | 5 | Ditambahkan → product-1918 | [sumber](https://www.dlabsci.com/productDetail?id=1fe897d27ab0c13b8443148a03095f68) |
| 16 | HiPette Colorful Fully Autoclavable Mechanical Pipette | Mechanical Pipettes | 13 | Ditambahkan → product-1920 | [sumber](https://www.dlabsci.com/productDetail?id=9e9076304c3c67c198f5c4c9a22903c8) |
| 17 | Color sensor（17900541） | Accessories | 1 | Digabung → product-1953 | [sumber](https://www.dlabsci.com/productDetail?id=a44e18bcfa8e3bb22e061a773817e06b) |
| 18 | Bluetooth printer (thermal)（17900518） | Accessories | 1 | Digabung → product-1953 | [sumber](https://www.dlabsci.com/productDetail?id=a5af60184d77b57470e8316812dc479a) |
| 19 | pH meter（17900616） | Accessories | 1 | Digabung → product-1953 | [sumber](https://www.dlabsci.com/productDetail?id=34d35c2bcff5b7e9dd27860c258c351f) |
| 20 | Refill Funnel（17900433） | Accessories | 1 | Digabung → product-1953 | [sumber](https://www.dlabsci.com/productDetail?id=65e89250d176ab47cd3d001fbf115200) |
| 21 | Liquid Refill Funnel（17001680） | Accessories | 1 | Digabung → product-1953 | [sumber](https://www.dlabsci.com/productDetail?id=2a35136641caf0e6a7d84690f15db644) |
| 22 | Refill Support Base（17001681） | Accessories | 1 | Digabung → product-1953 | [sumber](https://www.dlabsci.com/productDetail?id=ab9f24bafda6f8510189379e83af9bb7) |
| 23 | Reagent Bottle Base Holder（17001682） | Accessories | 1 | Digabung → product-1953 | [sumber](https://www.dlabsci.com/productDetail?id=59cbbf2a8dd111b6cc0411fecb6108cc) |
| 24 | TopPette Adjustable Volume Mechanical Pipettes | Mechanical Pipettes | 14 | Sebagian: 9 varian sudah ada (product-01 … product-09); 5 varian baru → product-1930, product-1931, product-1932, product-1933, product-1934 | [sumber](https://www.dlabsci.com/productDetail?id=a0075af93de504ee54c3ad79c61ed3ab) |
| 25 | DispensMate-Pro Premium Bottle-Top Dispenser | Bottle-Top Dispenser | 6 | Ditambahkan → product-1948 | [sumber](https://www.dlabsci.com/productDetail?id=dc1e2c5a4232eac5a1a6733ea04c21ad) |
| 26 | dTrite  Electronic Burette | Electronic Titrator | 1 | DUPLIKAT — product-1343 (BIOBASE Electronic Titrator dTrite) — Cat. No. 7017100001 identik | [sumber](https://www.dlabsci.com/productDetail?id=8e995d4f786c3bff23e1eb0af4d6c8ef) |
| 27 | dFlow  Electronic Bottle-Top  Dispenser | Electronic Bottle-Top Dispenser | 1 | DUPLIKAT — product-1605 (BIOBASE Electronic Bottle-Top Dispenser DFIow) — Cat. No. 7012300001 identik | [sumber](https://www.dlabsci.com/productDetail?id=7a8cd5c07cffd3ee1b785b4c195449ba) |
| 28 | SafeVac Vacuum-Controlled Aspiration System 4L | Vacuum Aspiration System | 1 | Ditambahkan → product-1950 | [sumber](https://www.dlabsci.com/productDetail?id=60da1334c9e65713193696a092c6170e) |
| 29 | StepMate Stepper | Stepper | 7 | DUPLIKAT — product-1602 (BIOBASE StepMate Stepper) — Cat. No. tip 17900032–17900038 identik | [sumber](https://www.dlabsci.com/productDetail?id=cc373f5e4da0a571842671fb16d39a3b) |
| 30 | dPette+ Multi-functional 8-channel Electronic Pipette | Electronic Pipette | 4 | Ditambahkan → product-1936 | [sumber](https://www.dlabsci.com/productDetail?id=e58d3979b51a9d9e989ecd8003e88bf7) |
| 31 | Levo Plus Pipette Filler | Pipette Fillers | 1 | Ditambahkan → product-1938 | [sumber](https://www.dlabsci.com/productDetail?id=c5e64ff09016d354dcf1b770c0243a1a) |
| 32 | Levo E Pipette Pump | Pipette Controllers & Pumps | 1 | Ditambahkan → product-1940 | [sumber](https://www.dlabsci.com/productDetail?id=f319d0f39255d830c901dcc551d149c6) |
| 33 | HiPette Fully Autoclavable Mechanical Pipette | Mechanical Pipettes | 12 | Ditambahkan → product-1921 | [sumber](https://www.dlabsci.com/productDetail?id=30a2739319b876adf2ee0c9b0ee9e92e) |
| 34 | EcoVac Economical Vacuum Aspirator 2L | Vacuum Aspiration System | 1 | Ditambahkan → product-1951 | [sumber](https://www.dlabsci.com/productDetail?id=33f13993dd88d3b38cfa8012b895c6f2) |
| 35 | DispensMate Bottle-Top Dispenser | Bottle-Top Dispenser | 6 | Ditambahkan → product-1947 | [sumber](https://www.dlabsci.com/productDetail?id=5f83de44572c54e21975cd0234455ffd) |
| 36 | dPette+ Multi functional Electronic Pipette | Electronic Pipette | 4 | DUPLIKAT — product-1615 (BIOBASE Electronic Pipette) — Cat. No. 7016201001–7016201004 identik | [sumber](https://www.dlabsci.com/productDetail?id=73d2330b101909cb3c5c416060d503bd) |
| 37 | Levo Pipette Controller | Pipette Controllers & Pumps | 1 | Ditambahkan → product-1939 | [sumber](https://www.dlabsci.com/productDetail?id=e27d62bc18a36918ebed2c2d908c38d2) |
| 38 | MicroPette Plus Fully Autoclavable Adjustable Volume Mechanical Pipette | Mechanical Pipettes | 14 | Ditambahkan → product-1922 | [sumber](https://www.dlabsci.com/productDetail?id=60d30d703cd4c6fd856703c5643380fe) |
| 39 | MicroPette Plus Fully Autoclavable Fixed Volume Mechanical Pipette | Mechanical Pipettes | 12 | Ditambahkan → product-1923 | [sumber](https://www.dlabsci.com/productDetail?id=716913c39a030a2fcb9fd71bc6f643c9) |
| 40 | dPette Simple Electronic Pipette | Electronic Pipette | 4 | Ditambahkan → product-1937 | [sumber](https://www.dlabsci.com/productDetail?id=f273330165216644bbc8cf92e6d994d7) |
| 41 | MicroPette Plus 8-channel Adjustable Volume Mechanical Pipettes(magnetic suction model) | Mechanical Pipettes | 7 | Ditambahkan → product-1924 | [sumber](https://www.dlabsci.com/productDetail?id=18d197819d7a641d95f2cac2d3b59ca4) |
| 42 | Mini Pipette（Premium Model） | Pipette Controllers & Pumps | 8 | Ditambahkan → product-1942 | [sumber](https://www.dlabsci.com/productDetail?id=0aedb83a9736e67a0d66ae6bd59b640e) |
| 43 | MicroPette Plus 12-channel Adjustable Volume Mechanical Pipettes(magnetic suction model) | Mechanical Pipettes | 4 | Ditambahkan → product-1925 | [sumber](https://www.dlabsci.com/productDetail?id=bb1e284c1aae25225b9c522400e4228c) |
| 44 | SmartVac Bench top compact vacuum aspirator 1L | Vacuum Aspiration System | 2 | Ditambahkan → product-1952 | [sumber](https://www.dlabsci.com/productDetail?id=04c57f9f5c9d39321d1cc2362336399a) |
| 45 | MicroPette Plus 8-channel Adjustable Volume Mechanical  Pipettes | Mechanical Pipettes | 3 | Ditambahkan → product-1926 | [sumber](https://www.dlabsci.com/productDetail?id=a86a7ce406ed33e829dce7ef6ef48a89) |
| 46 | MicroPette Plus 12-channel Adjustable Volume Mechanical  Pipettes | Mechanical Pipettes | 4 | Ditambahkan → product-1927 | [sumber](https://www.dlabsci.com/productDetail?id=c77d8bc08435faeafe651d075fc2ecbf) |
| 47 | TopPette 8-channel Adjustable Volume Mechanical Pipettes(magnetic suction model) | Mechanical Pipettes | 7 | DUPLIKAT — product-1619 (BIOBASE TopPette 8-Channel) — 4 dari 7 Cat. No. identik (7030103204/206/208/212); 7030103209 & 7030103240 (Coming Soon) dan 7030103211 (50–200 µL) belum ada di katalog — PERLU KEPUTUSAN | [sumber](https://www.dlabsci.com/productDetail?id=f6c86d8e05509fad9295b218be977c64) |
| 48 | TopPette 12-channel Adjustable Volume Mechanical Pipettes | Mechanical Pipettes | 3 | DUPLIKAT — product-1616 (BIOBASE TopPette / MicroPette Plus 12-Channel) — Cat. No. 7030104204/206/212 identik | [sumber](https://www.dlabsci.com/productDetail?id=7d86e737fe25b3ba4982825bb1385caa) |
| 49 | TopPette 8-channel Adjustable Volume Mechanical Pipettes | Mechanical Pipettes | 3 | Ditambahkan → product-1929 | [sumber](https://www.dlabsci.com/productDetail?id=16ff092bba57fa5f48df280bf0950795) |
| 50 | TopPette 12-channel Adjustable Volume Mechanical Pipettes(magnetic suction model) | Mechanical Pipettes | 6 | DUPLIKAT — product-1616 — 4 dari 6 Cat. No. identik (7030104204/206/208/212); 7030104209 & 7030104240 (Coming Soon) belum ada di katalog — PERLU KEPUTUSAN | [sumber](https://www.dlabsci.com/productDetail?id=bf758996548b02c48c450c5b66e24325) |
| 51 | MicroPette Plus UV Resistance Fully Autoclavable Mechanical Pipette | Mechanical Pipettes | 4 | Ditambahkan → product-1928 | [sumber](https://www.dlabsci.com/productDetail?id=de895d955d3fb5651c797af2b8b59699) |
| 52 | Mini Pipette （Standard Model） | Pipette Controllers & Pumps | 10 | Ditambahkan → product-1943 | [sumber](https://www.dlabsci.com/productDetail?id=da79a9646383bb870dd2818517c86abf) |
| 53 | Linear Stand（7030000085） | Accessories | 1 | DUPLIKAT — product-1612 (BIOBASE Pipette Stand Round / Linear) — Cat. No. 7030000085 identik | [sumber](https://www.dlabsci.com/productDetail?id=48e4d6230f233331e041c528f408d22f) |
| 54 | Round Stand（7030000084） | Accessories | 1 | DUPLIKAT — product-1612 — Cat. No. 7030000084 identik | [sumber](https://www.dlabsci.com/productDetail?id=71bddaf39785fd039f6dab8f79a80fab) |
| 55 | 8-channel tip detrusion adapter（17600105） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=ed15b686ab32b40f13543a5c586a673a) |
| 56 | 8 channel needle（17100360） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=566c18b72c02c6b4bec1032461d21354) |
| 57 | Single needle （Ø2.5mm, 40mm）（17100602） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=aeb9569c6a4dfbb9a91d19a858e6eca3) |
| 58 | Single needle （Ø2.5mm, 120mm）（17100603） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=fb11fd4f34999bc4e13b963cdd74b2d8) |
| 59 | Single needle （Ø1.5mm, 40mm）（17100556） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=010894ff93e5e7eeb44cb579fba2c917) |
| 60 | Single needle （Ø1.5mm, 120mm）（17100557） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=0b0df5a319a8df27d43e66f9617dd4af) |
| 61 | tip detrusion adapter 200μL tip（17100578） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=8226016f5e3c61e49e3dcf37e4c01db7) |
| 62 | tip detrusion adapter 1mL tip（17900150） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=d7a780d61ee101893797249b0c2bdb7f) |
| 63 | SafeVac Handle bracket（17900127） | Accessories | 1 | Digabung → product-1954 | [sumber](https://www.dlabsci.com/productDetail?id=a42c93edc12f8aeda84815ce27e98ff0) |
| 64 | S40,  Adapter(17400135) | Accessories | 1 | Digabung → product-1955 | [sumber](https://www.dlabsci.com/productDetail?id=b365972c952e4e643966d10b69d51f3d) |
| 65 | GL45,adapter（17100553） | Accessories | 1 | Digabung → product-1955 | [sumber](https://www.dlabsci.com/productDetail?id=618694eda07e26e60a23fdfbadc5fb63) |
| 66 | GL32, Adapter（17400131） | Accessories | 1 | Digabung → product-1955 | [sumber](https://www.dlabsci.com/productDetail?id=70f06b8c65ca33b235d9bd3ad2eb5eae) |
| 67 | GL38, Adapter(17400132) | Accessories | 1 | Digabung → product-1955 | [sumber](https://www.dlabsci.com/productDetail?id=e1133599cd2464f472a17844e5e76cf1) |
| 68 | GL25,Adapter(17400133) | Accessories | 1 | Digabung → product-1955 | [sumber](https://www.dlabsci.com/productDetail?id=921e39d1786dd25372e047ef1dd6c8fe) |
| 69 | GL28, Adapter(17400134) | Accessories | 1 | Digabung → product-1955 | [sumber](https://www.dlabsci.com/productDetail?id=19f4760d4fc95e2ec914d3240cf83006) |
| 70 | Hydrophobic filter 0.45μm（17000762） | Accessories | 1 | Digabung → product-1956 | [sumber](https://www.dlabsci.com/productDetail?id=68f04703ac61daf9b835e18ddb54de26) |
| 71 | Silicone adapter-Levo Plus | Accessories | 1 | Digabung → product-1956 | [sumber](https://www.dlabsci.com/productDetail?id=5fd5555c13043b13aee2917aaa4809d9) |
| 72 | Silicone adapter-Levo | Accessories | 1 | Digabung → product-1956 | [sumber](https://www.dlabsci.com/productDetail?id=56a1779586b9f48bc84b86d3cd4cd4b2) |
| 73 | 3μm replaceable  Hydrophobic filter（17000760） | Accessories | 1 | Digabung → product-1956 | [sumber](https://www.dlabsci.com/productDetail?id=0491f7c66a84e782fa4b5c7b714829d0) |

## Daftar produk baru

| ID | Nama | Model / Cat. No. | Jenis | Ketersediaan | Brosur |
|---|---|---|---|---|---|
| product-1910 | DLAB HiPette-LTS 12-Channel Adjustable Pipette | HiPette-LTS 12-Channel (Cat. No. 7030654004 / 7030654006 / 7030654008 / 7030654009 / 7030654040) | Manual Pipette | Indent | dlab-hipette-lts-leaflet.pdf |
| product-1911 | DLAB HiPette-LTS 8-Channel Adjustable Pipette | HiPette-LTS 8-Channel (Cat. No. 7030653004 / 7030653006 / 7030653008 / 7030653009 / 7030653040) | Manual Pipette | Indent | dlab-hipette-lts-leaflet.pdf |
| product-1912 | DLAB Mi-Pette 12-Channel Adjustable Pipette | Mi-Pette 12-Channel (Cat. No. 7090304004 / 7090304006 / 7090304008 / 7090304040) | Manual Pipette | Tersedia | dlab-mi-pette-8-12-channel-leaflet.pdf |
| product-1913 | DLAB Mi-Pette 8-Channel Adjustable Pipette | Mi-Pette 8-Channel (Cat. No. 7090303004 / 7090303006 / 7090303008 / 7090303040) | Manual Pipette | Tersedia | dlab-mi-pette-8-12-channel-leaflet.pdf |
| product-1914 | DLAB Mi-Pette-LTS Single-Channel Adjustable Pipette | Mi-Pette-LTS (Cat. No. 7090301001 / 7090301004 / 7090301005 / 7090301006 / 7090301008 / 7090301009 / 7090301014 / 7090301045 / 7090301044) | Manual Pipette | Tersedia | dlab-mi-pette-mi-pette-lts-leaflet.pdf |
| product-1915 | DLAB Mi-Pette Single-Channel Adjustable Pipette | Mi-Pette (Cat. No. 7090301001 / 7090301004 / 7090301005 / 7090301006 / 7090301008 / 7090301009 / 7090301014 / 7090301045 / 7090301044) | Manual Pipette | Tersedia | dlab-mi-pette-mi-pette-lts-leaflet.pdf |
| product-1916 | DLAB HiPette 16-Channel Adjustable Pipette | HiPette 16-Channel (Cat. No. 7030605052 / 7030605053) | Manual Pipette | Indent | dlab-hipette-12-16-channel-leaflet.pdf |
| product-1917 | DLAB HiPette 12-Channel Adjustable Pipette | HiPette 12-Channel (Cat. No. 7030604004 / 7030604006 / 7030604008 / 7030604009 / 7030604040) | Manual Pipette | Tersedia | dlab-hipette-12-16-channel-leaflet.pdf |
| product-1918 | DLAB HiPette 8-Channel Adjustable Pipette | HiPette 8-Channel (Cat. No. 7030603004 / 7030603006 / 7030603008 / 7030603009 / 7030603040) | Manual Pipette | Tersedia | dlab-hipette-8-channel-leaflet.pdf |
| product-1919 | DLAB HiPette-LTS Light Feel Single-Channel Adjustable Pipette | HiPette-LTS (Cat. No. 7030651001 / 7030651004 / 7030651005 / 7030651006 / 7030651008 / 7030651009 / 7030651040 / 7030651014) | Manual Pipette | Tersedia | dlab-hipette-lts-leaflet.pdf |
| product-1920 | DLAB HiPette Colorful Fully Autoclavable Mechanical Pipette | HiPette Colorful (Cat. No. 7030601001 / 7030601004 / 7030601005 / 7030601006 / 7030601008 / 7030601009 / 7030601040 / 7030601014 / 7030601045 / 7030601044 / 7030640001 / 7030641004 / 7030641005) | Manual Pipette | Tersedia | dlab-hipette-colorful-leaflet.pdf |
| product-1921 | DLAB HiPette Fully Autoclavable Mechanical Pipette | HiPette (Cat. No. 7030511001 / 7030511004 / 7030511005 / 7030511006 / 7030511008 / 7030511009 / 7030511040 / 7030511014 / 7030511043 / 7030511045 / 7030511033 / 7030511044) | Manual Pipette | Tersedia | — (tidak ada di situs) |
| product-1922 | DLAB MicroPette Plus Fully Autoclavable Adjustable Volume Pipette | MicroPette Plus (Cat. No. 7030301001 / 7030301004 / 7030301005 / 7030301006 / 7030301008 / 7030301009 / 7030301011 / 7030301014 / 7030301016 / 7030301017 / 7041301245 / 7041301244 / 7030301047 / 7030341005) | Manual Pipette | Tersedia | dlab-micropette-plus-leaflet.pdf |
| product-1923 | DLAB MicroPette Plus Fully Autoclavable Fixed Volume Pipette | MicroPette Plus Fixed (Cat. No. 7030302018 / 7030302019 / 7030302020 / 7030302021 / 7030302022 / 7030302023 / 7030302024 / 7030302025 / 7030302026 / 7030302027 / 7030302028 / 7030302029) | Manual Pipette | Tersedia | dlab-micropette-plus-leaflet.pdf |
| product-1924 | DLAB MicroPette Plus 8-Channel Adjustable Volume Pipette (Magnetic Suction Model) | MicroPette Plus 8-Channel magnetic suction (Cat. No. 7041303004 / 7041303006 / 7041303008 / 7041303009 / 7041303040 / 7041303012 / 7041303014) | Manual Pipette | Tersedia | — (tidak ada di situs) |
| product-1925 | DLAB MicroPette Plus 12-Channel Adjustable Volume Pipette (Magnetic Suction Model) | MicroPette Plus 12-Channel magnetic suction (Cat. No. 7041304004 / 7041304006 / 7041304008 / 7041304012) | Manual Pipette | Tersedia | — (tidak ada di situs) |
| product-1926 | DLAB MicroPette Plus 8-Channel Adjustable Volume Pipette | MicroPette Plus 8-Channel (Cat. No. 7030303004 / 7030303006 / 7030303012) | Manual Pipette | Tersedia | dlab-micropette-plus-leaflet.pdf |
| product-1927 | DLAB MicroPette Plus 12-Channel Adjustable Volume Pipette | MicroPette Plus 12-Channel (Cat. No. 7030304004 / 7030304006 / 7041304008 / 7030304012) | Manual Pipette | Tersedia | dlab-micropette-plus-leaflet.pdf |
| product-1928 | DLAB MicroPette Plus UV Resistance Fully Autoclavable Multichannel Pipette | MicroPette Plus UV Resistance 8/12-Channel (Cat. No. tidak dicantumkan) | Manual Pipette | Tersedia | — (tidak ada di situs) |
| product-1929 | DLAB TopPette 8-Channel Adjustable Volume Pipette | TopPette 8-Channel (Cat. No. 7010103004 / 7010103006 / 7010103012) | Manual Pipette | Tersedia | dlab-toppette-leaflet.pdf |
| product-1930 | DLAB TopPette Mechanical Pipette 200-1000 µL | TopPette (Cat. No. 7010101016) | Mikropipet Manual | Tersedia | dlab-toppette-leaflet.pdf |
| product-1931 | DLAB TopPette Mechanical Pipette 500-5000 µL (0.5-5 mL) | TopPette (Cat. No. 7010101045) | Makropipet Manual | Tersedia | dlab-toppette-leaflet.pdf |
| product-1932 | DLAB TopPette Mechanical Pipette 1000-10000 µL (1-10 mL) | TopPette (Cat. No. 7010101044) | Makropipet Manual | Tersedia | dlab-toppette-leaflet.pdf |
| product-1933 | DLAB TopPette Mechanical Pipette 2000-10000 µL (2-10 mL) | TopPette (Cat. No. 7010101033) | Makropipet Manual | Tersedia | dlab-toppette-leaflet.pdf |
| product-1934 | DLAB TopPette Mechanical Pipette 2000-20000 µL (2-20 mL) | TopPette (Cat. No. 7010101047) | Makropipet Manual | Tersedia | dlab-toppette-leaflet.pdf |
| product-1935 | DLAB E-Pette Electronic Pipette | E-Pette (9 rentang volume, 0,5–10 µL s.d. 1000–20000 µL) | Electronic Pipette | Indent | dlab-e-pette-leaflet.pdf |
| product-1936 | DLAB dPette+ 8-Channel Multi-Functional Electronic Pipette | dPette+ 8-Channel (Cat. No. 7036202001 / 7036202002 / 7036202005 / 7036202003) | Electronic Pipette | Tersedia | dlab-dpette-plus-8-channel-leaflet.pdf |
| product-1937 | DLAB dPette Simple Electronic Pipette | dPette (Cat. No. 7016301001 / 7016301002 / 7016301003 / 7016301004) | Electronic Pipette | Tersedia | dlab-dpette-plus-dpette-leaflet.pdf |
| product-1938 | DLAB Levo Plus Pipette Filler | Levo Plus (Cat. No. 7061100102) | Pipette Controller | Tersedia | dlab-levo-plus-leaflet.pdf |
| product-1939 | DLAB Levo Pipette Controller | Levo (Cat. No. 7033201000) | Pipette Controller | Tersedia | dlab-levo-leaflet.pdf |
| product-1940 | DLAB Levo E Pipette Pump | Levo E (2 / 5 / 10 / 25 mL; nomor katalog tidak dicantumkan) | Pipette Controller | Tersedia | dlab-mini-pipette-levo-e-leaflet.pdf |
| product-1941 | DLAB Mini TopPette Fixed Volume Pipette | Mini TopPette (Cat. No. 7050102018 / 7050102019 / 7050102022 / 7050102023 / 7050102024 / 7050102030) | Manual Pipette | Tersedia | — (tidak ada di situs) |
| product-1942 | DLAB Mini Pipette (Premium Model) | Mini Pipette Premium Model (Cat. No. 7050912021 / 7050912022 / 7050912031 / 7050912037 / 7050912023 / 7050912024 / 7050912030) | Manual Pipette | Tersedia | dlab-mini-pipette-levo-e-leaflet.pdf |
| product-1943 | DLAB Mini Pipette (Standard Model) | Mini Pipette Standard Model (Cat. No. 7050902019 / 7050902020 / 7050902021 / 7050902035 / 7050902022 / 7050902039 / 7050902031 / 7050902023 / 7050902024) | Manual Pipette | Tersedia | dlab-mini-pipette-levo-e-leaflet.pdf |
| product-1944 | DLAB dTrite-Pro Electronic Titrator | dTrite-Pro (Cat. No. 7037110051 / 7037110002 / 7037110003) | Electronic Titrator | Tersedia | dlab-dtrite-pro-leaflet.pdf |
| product-1945 | DLAB dTrite-S Electronic Titrator | dTrite-S (Cat. No. 7037100251 / 7037100202 / 7037100203) | Electronic Titrator | Indent | dlab-dtrite-s-leaflet.pdf |
| product-1946 | DLAB dFlow-Pro Electronic Bottle-Top Dispenser | dFlow-Pro (Cat. No. 7021100051 / 7021100002 / 7021100003) | Bottle Top Dispenser | Indent | dlab-dflow-pro-leaflet.pdf |
| product-1947 | DLAB DispensMate Bottle-Top Dispenser | DispensMate (Cat. No. 7032100101 / 7032100102 / 7032100103 / 7032200104 / 7032100106 / 7032100107) | Bottle Top Dispenser | Tersedia | dlab-dispensmate-leaflet.pdf |
| product-1948 | DLAB DispensMate-Pro Premium Bottle-Top Dispenser | DispensMate-Pro (Cat. No. 7032111001 / 7032111002 / 7032111003 / 7032111004 / 7032111005 / 7032111006) | Bottle Top Dispenser | Tersedia | dlab-dispensmate-pro-leaflet.pdf |
| product-1949 | DLAB DispensMate-HF Hydrofluoric Acid Bottle-Top Dispenser | DispensMate-HF (Cat. No. 7032111302) | Bottle Top Dispenser | Tersedia | dlab-dispensmate-hf-leaflet.pdf |
| product-1950 | DLAB SafeVac Vacuum-Controlled Aspiration System 4L | SafeVac (Cat. No. 7035100000) | Vacuum Aspiration System | Tersedia | dlab-safevac-leaflet.pdf |
| product-1951 | DLAB EcoVac Economical Vacuum Aspirator 2L | EcoVac (Cat. No. 7035200001) | Vacuum Aspiration System | Tersedia | dlab-ecovac-leaflet.pdf |
| product-1952 | DLAB SmartVac Benchtop Compact Vacuum Aspirator 1L | SmartVac (Cat. No. 7035300002 brushless / 7035301002 brushed) | Vacuum Aspiration System | Tersedia | dlab-smartvac-leaflet.pdf |
| product-1953 | DLAB dTrite-Pro Titrator Accessories | Aksesori dTrite-Pro (Cat. No. 17900541 / 17900518 / 17900616 / 17900433 / 17001680 / 17001681 / 17001682) | Electronic Titrator Accessory | Tersedia | dlab-dtrite-pro-leaflet.pdf |
| product-1954 | DLAB SafeVac Aspiration Adapters, Needles & Handle Bracket | Aksesori SafeVac (Cat. No. 17600105 / 17100360 / 17100602 / 17100603 / 17100556 / 17100557 / 17100578 / 17900150 / 17900127) | Vacuum Aspiration Accessory | Tersedia | dlab-safevac-leaflet.pdf |
| product-1955 | DLAB Bottle-Top Dispenser Bottle Adapters (S40 / GL25–GL45) | Adaptor botol (Cat. No. 17400135 / 17100553 / 17400131 / 17400132 / 17400133 / 17400134) | Bottle Top Dispenser Accessory | Tersedia | dlab-dispensmate-leaflet.pdf |
| product-1956 | DLAB Levo Pipette Controller Filters & Silicone Adapters | Aksesori Levo (Cat. No. 17000762 / 17000760; silicone adapter Levo Plus / Levo) | Pipette Controller Accessory | Tersedia | dlab-levo-plus-leaflet.pdf |

## Brosur, leaflet dan dokumen

Diambil dari tab unduhan setiap halaman produk (tipe "Products leaflet" dan "FAQ"). 27 PDF yang dirujuk produk yang ditambahkan diunduh; dua pasang identik menurut SHA-256 (Mi-Pette = Mi-Pette-LTS; Mini Pipette = Levo E) sehingga disimpan sekali → **25 file**. Leaflet dTrite, dFlow dan StepMate tidak diunduh karena produknya dilewati sebagai duplikat. Semua PDF terbuka (pdfinfo/pdftoppm); qpdf melaporkan peringatan struktur minor pada 8 file asli (operasi tetap berhasil, isi tidak diubah). Label tombol memakai komponen yang sudah ada ("Download Brochure"); dua tabel kompatibilitas DispensMate dan leaflet Levo tampil sebagai tombol dokumen tambahan.

| File | Judul di situs | Halaman | Ukuran | SHA-256 (12) | URL sumber |
|---|---|---|---|---|---|
| dlab-dflow-pro-leaflet.pdf | Products leaflet: dFlow-Pro | 4 | 1.13 MB | 0db02ffcba94 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/6d267e04808d4cbdaad9e93edc462c6c.pdf |
| dlab-dispensmate-glass-piston-compatibility-table.pdf | FAQ: Compatibility Table for Glass Piston Model | 4 | 0.45 MB | 14b1b592bd8f | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2025-07-25/861bf4f47c0b48759f4951667ff399e3.pdf |
| dlab-dispensmate-hf-leaflet.pdf | Products leaflet: DispensMate-HF | 1 | 0.16 MB | 22cba50e782f | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/f903d168afe44cd7b19fbd5c16b32848.pdf |
| dlab-dispensmate-leaflet.pdf | Products leaflet: DispensMate | 1 | 0.63 MB | c478556c80d1 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/439da1bff6f24a5c90d608d0cfdf537c.pdf |
| dlab-dispensmate-pro-leaflet.pdf | Products leaflet: DispensMate-Pro | 1 | 0.28 MB | 55927b00733e | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/d0bfad2f40df4bbaa94df3302d36437f.pdf |
| dlab-dispensmate-ptfe-piston-compatibility-table.pdf | FAQ: Compatibility Table for PTFE Piston Model | 4 | 0.26 MB | c4e9bd5d2ce2 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2025-07-25/480baea5c73b412ea46018fcdd4d9cdd.pdf |
| dlab-dpette-plus-8-channel-leaflet.pdf | Products leaflet: dPette+ 8-channel Electronic Pipette | 4 | 0.62 MB | 84084382eaa6 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2025-12-12/7995bcc3d2f541f58fe3132234554e62.pdf |
| dlab-dpette-plus-dpette-leaflet.pdf | Products leaflet: dPette+&dPette | 4 | 0.85 MB | 01ef711c74a8 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/bc6327affedb468bb13e03713ff5fc08.pdf |
| dlab-dtrite-pro-leaflet.pdf | Products leaflet: dTrite-Pro | 4 | 1.17 MB | 27fff66f1c65 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/a3cabfb3ab9a435e8e56ca0b35f51f11.pdf |
| dlab-dtrite-s-leaflet.pdf | Products leaflet: dTrite-S | 3 | 0.60 MB | c9b9297171fd | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/96fcc42b625a40e8bc1e9e631b11cfe9.pdf |
| dlab-e-pette-leaflet.pdf | Products leaflet: E-Pette | 2 | 0.21 MB | ad9389cad5fe | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/c1f6917e4c604ff6a63dce2fda8fb42b.pdf |
| dlab-ecovac-leaflet.pdf | Products leaflet: EcoVac | 2 | 0.42 MB | dcd101d8b4f3 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/ec39001f8fc0417ca42543f60b414ab0.pdf |
| dlab-hipette-12-16-channel-leaflet.pdf | Products leaflet: HiPette12&16 | 2 | 0.34 MB | a0e8fa6aac77 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/5ac2615d76ed4330b4366a440ea844c9.pdf |
| dlab-hipette-8-channel-leaflet.pdf | Products leaflet: HiPette 8-Channel | 2 | 0.28 MB | d234feb9b2a1 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-04-09/30b0dfb1a4554111b0587c8f3ff42357.pdf |
| dlab-hipette-colorful-leaflet.pdf | Products leaflet: HiPette Colorful | 4 | 0.89 MB | 0af07817833b | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/ca0be782ef5546af805bf319952564ce.pdf |
| dlab-hipette-lts-leaflet.pdf | Products leaflet: HiPette-LTS | 4 | 0.93 MB | 882937c24550 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/8307a39998ae4d98ad1024731435489f.pdf |
| dlab-levo-leaflet.pdf | Products leaflet: Levo | 1 | 0.40 MB | 19fc243384be | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/7dc4415914c144a98e2ed8dbfbf80706.pdf |
| dlab-levo-plus-leaflet.pdf | Products leaflet: LevoPlus | 2 | 0.45 MB | ced388171122 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/2d87af8a153342158ab602a5e9091d59.pdf |
| dlab-mi-pette-8-12-channel-leaflet.pdf | Products leaflet: Mi-Pette 8&12 | 3 | 0.51 MB | 24a09b5ec7a4 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/9cbeb41f236349fb9c52300ad314cb41.pdf |
| dlab-mi-pette-mi-pette-lts-leaflet.pdf | Products leaflet: Mi-Pette-LTS | 5 | 17.87 MB | 88ab1bb601de | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/7738a21b36164da888518447d6fe08de.pdf<br>http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/96fbca3f644b42cf96dc2578a25b1dbb.pdf |
| dlab-micropette-plus-leaflet.pdf | Products leaflet: MicroPette Plus | 4 | 0.58 MB | 44a31797a6e6 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/ba68fd006d7448a7aaa1503a6b5f7623.pdf |
| dlab-mini-pipette-levo-e-leaflet.pdf | Products leaflet: LevoE | 1 | 0.51 MB | a131131bcf2d | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/259bfc2e3421423388978382a7665aaf.pdf<br>http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/1185b4f27fb0476d97e42a53f4e78000.pdf |
| dlab-safevac-leaflet.pdf | Products leaflet: SafeVac | 2 | 0.42 MB | a2b3a725cec3 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/be2f5e56ffd14dfba7ba9262b6a6770e.pdf |
| dlab-smartvac-leaflet.pdf | Products leaflet: Smart Vac | 1 | 0.22 MB | 6cd1382a91af | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/45c7e1c41c8349c79f8accaab774eb05.pdf |
| dlab-toppette-leaflet.pdf | Products leaflet: TopPette | 4 | 0.92 MB | faafa58913a0 | http://main-file-hk.oss-cn-hongkong.aliyuncs.com/2026-08-28/cbf3e46c8d954ed9aa6918597ce77ea2.pdf |

Produk tanpa brosur (tidak ada unduhan di situs): product-1921 HiPette Fully Autoclavable, product-1924/1925 MicroPette Plus 8/12-Channel magnetic suction, product-1928 MicroPette Plus UV Resistance, product-1941 Mini TopPette. Tombol default "Lihat Katalog" tampil.

## Perbedaan situs vs leaflet dan data yang perlu verifikasi

- **Mi-Pette & Mi-Pette-LTS (product-1914, 1915):** leaflet resmi mengoreksi dua salah ketik situs — 5–50 µL @5 µL galat sistematik ±0,5 µL/±10% (situs ±1,0%) dan 500–5000 µL @500 µL ±40 µL/±8,0% (situs ±1,6%); nilai leaflet yang dipakai. Halaman Mi-Pette-LTS memakai Cat. No. 7090301001… yang **sama persis** dengan Mi-Pette — PERLU VERIFIKASI kode pemesanan. File leaflet keduanya identik.
- **HiPette 12-Channel (product-1917):** 10–100 µL @100 µL galat acak situs "±10.5%" → leaflet ±0,5% (dipakai). **HiPette-LTS 12-Channel (product-1910)** memuat salah ketik yang sama (±10,5%) dan 5–50 µL @5 µL tanpa persen; **HiPette-LTS 8-Channel (product-1911)** 30–300 µL @30 µL tanpa persen. Leaflet berjudul "HiPette-LTS" hanya berisi tabel HiPette single-channel, jadi nilai LTS multichannel ditulis sesuai situs — PERLU VERIFIKASI.
- **HiPette 16-Channel (product-1916):** kenaikan 1–20 µL: situs 0,1 µL, leaflet 0,01 µL — keduanya dicantumkan.
- **E-Pette (product-1935):** belum ada nomor katalog; baris 1000–20000 µL identik dengan 500–10000 µL dan beberapa nilai µL/% tidak konsisten — ditulis sesuai sumber, PERLU VERIFIKASI.
- **dPette+ 8-Channel (product-1936):** varian 30–300 µL mencantumkan volume uji terendah 15 µL.
- **MicroPette Plus (product-1922):** 2–20 µL @20 µL "±0,18 µL ±1,90%" (seharusnya ≈0,9%), 5–50 µL @25 µL "±0,0225 µL", 500–5000 µL (7041301245) @500 µL memakai nilai baris 1000–5000 µL — ditulis sesuai sumber, PERLU VERIFIKASI. Kenaikan 2000–20000 µL tertulis "100" tanpa satuan (juga TopPette product-1934).
- **MicroPette Plus 12-Channel (product-1927):** Cat. No. 7041304008 juga dipakai model magnetic suction (product-1925).
- **MicroPette Plus 8-Channel magnetic (product-1924):** 20–200 µL @20 µL galat acak "±0,32 µL ±0,60%" (≈1,6%); dua varian Coming Soon.
- **dTrite-Pro (product-1944):** situs menaruh kecepatan aspirasi/dispensing di kolom "Volume Accuracy"; kecepatan, layar TFT 4,3" 800×480 dan tabel akurasi kerja diambil dari leaflet. Leaflet juga mencantumkan aksesori 17001679 Liquid Refill Base dan 18900909 Universal electrode stand yang tidak punya halaman produk (dicatat di product-1953).
- **dFlow-Pro (product-1946):** Bluetooth/WiFi, baterai, memori, layar, antarmuka PC, berat 1,2 kg dan akurasi kerja hanya ada di leaflet; leaflet menulis "max transfer volume 25 mL" juga untuk ukuran 10 mL — PERLU VERIFIKASI.
- **dTrite-S (product-1945):** akurasi kerja dari leaflet (situs kosong).
- **SmartVac (product-1952):** daya situs "DC2V" → leaflet DC 12 V, 1,0 A; baterai 2000 mAh dan adaptor standar dari leaflet.
- **Levo Plus (product-1938):** berat situs 200 g, leaflet 208 g; leaflet menyebut baterai litium yang dapat diganti. Cat. No. DLAB 7061100102 berbeda dengan BIOBASE Levo Plus (product-1610: 7062110200 / 7061200102) — kemungkinan produk sama, PERLU VERIFIKASI.
- **Levo E (product-1940):** tabel situs 2/10/25 mL; fitur dan leaflet 2/5/10/25 mL; kode warna berbeda. Tidak ada Cat. No.
- **Mini Pipette Standard (product-1943):** warna 25 µL (situs Green, leaflet Dark Green) dan 200 µL (situs Dark green, leaflet Grayish green) berbeda. **Premium:** volume 300 tertulis tanpa satuan di tabel situs.
- **Mini TopPette & Mini Pipette:** situs menaruhnya di subkategori "Pipette Controllers & Pumps"; menurut fungsinya (pipet volume tetap) diklasifikasikan sebagai Manual Pipette.
- **DispensMate (product-1947):** fitur menyebut 4 rentang (0,5–50 mL), tabel memuat 6 varian. Cat. No. DLAB 70321xxxxx berbeda dengan BIOBASE DispensMate (product-1606: 70121xxxxx) — PERLU VERIFIKASI.
- **DispensMate-HF (product-1949):** sumber menyebut "6 adaptor" tetapi mencantumkan 5.
- **SafeVac (product-1950):** Cat. No. DLAB 7035100000 berbeda dengan BIOBASE SAFEVAC (product-1338: 7015100000) meski spesifikasi sama — PERLU VERIFIKASI.
- **MicroPette Plus UV Resistance (product-1928):** tidak ada nomor katalog di situs.
- **Klaim sertifikasi** (CE, UKCA, FCC, ICES, RoHS, CB, cTUVus, ISO 9001/13485) ditulis "menurut sumber" sesuai halaman produk.
- **Aksesori yang nomornya juga muncul di produk lama:** adaptor GL38/GL25/GL28 (17400132–17400134) tercantum di daftar aksesori BIOBASE product-1606/1608, filter 17000762 di product-1610. Tidak ada produk aksesori tersendiri, jadi bukan duplikat.
- **Hak penggunaan:** situs DLAB tidak mencantumkan izin redistribusi gambar/PDF. Gambar dan leaflet di-host ulang sebagai materi distributor; sebaiknya konfirmasi ke DLAB/distributor resmi.

## Pengujian

- `tsc --noEmit` dan build emit lolos tanpa error.
- `test15`: 47 produk baru; total katalog 1939; tidak ada ID/slug/nama ganda; brand DLAB Scientific (filter brand = 56 produk, 9 lama + 47 baru); kategori/subkategori benar; semua gambar, brosur dan dokumen ada; jumlah kanal di nama = spesifikasi; urutan galat sistematik sebelum galat acak; tidak ada karakter µ Yunani; kebijakan garansi (aksesori tanpa garansi); pencarian nama, model, kata kunci dan nomor katalog; filter jenis produk dan availability (Indent = 6).
- 1892 produk lama identik (isi dan urutan) dengan snapshot sebelum merge; tes HERMLE (`test14`) tetap lolos.
- Seri otomatis: TopPette 200–1000 µL tertaut ke product-01 … product-08, volume mL tertaut ke product-09; HiPette 8/12/16, Mi-Pette 8/12, HiPette-LTS 8/12 dan MicroPette Plus 8/12 saling tertaut.
