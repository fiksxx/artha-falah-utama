# Scraping DLAB — Semua Kategori (selain Liquid Handling)

- **Sumber:** https://www.dlabsci.com/products dan https://www.dlabsci.com/productList?parentId=f8008cdc071fb9162b2d9fd7a4e57ee0
- **Tanggal:** 13 November 2026
- **Metode:** sama dengan batch Liquid Handling (`docs/scraping/dlab-liquid-handling.md`): endpoint JSON yang dipakai halaman situs (`categoryPortalList`, `productListPortal`, `getProductDetailPortal`, `getProductDownloads`, `productParts`) dibaca melalui browser tanpa login. Gambar WebP 1500 px dan PDF diambil dari URL OSS bertanda tangan yang diberikan situs; SHA-256 diverifikasi.
- **Brand:** DLAB Scientific (`brand-04`). **ID baru:** product-1957 – product-2097 (array `dlabCatalogSeeds1` dan `dlabCatalogSeeds2` di `src/lib/data/products.ts`). Harga `DEFAULT_PRICE`; `INSTRUMENT_WARRANTY` hanya untuk instrumen, tidak untuk grup aksesori.
- **Aturan (keputusan pengguna):** halaman dengan nomor katalog/kode model identik dengan produk yang sudah ada (termasuk BIOBASE) dilewati sebagai duplikat; satu produk per seri; aksesori digabung per fungsi; "Coming Soon" → availability Indent.
- **Gambar:** `public/images/products/product-1957.jpg` … `product-2097.jpg` (JPG 1000 × 1000, latar putih). **Brosur:** `public/brochures/dlab/` (82 PDF baru pada tahap ini). **Manifest:** `scripts/data/dlab-all-categories-assets.json`.

## Ringkasan per kategori

| Kategori | Penghitung situs | Halaman dapat diakses | Produk ditambahkan (instrumen / grup aksesori) | Halaman masuk produk baru | Halaman dilewati (duplikat) | Gagal |
|---|---|---|---|---|---|---|
| Liquid Handling | 76 | 74 | 0 baru (batch sebelumnya: 47 produk product-1910–1956) | – | 74 diperiksa ulang, tidak ada perubahan di situs | 0 |
| Thermal Control | 73 | 73 | 22 (17 / 5) | 72 | 1 | 0 |
| Stirring&Heating | 171 | 167 | 38 (33 / 5) | 119 | 48 | 0 |
| Distilling | 34 | 32 | 14 (13 / 1) | 29 | 3 | 0 |
| Centrifuges | 68 | 68 | 20 (19 / 1) | 64 | 4 | 0 |
| Shaker&Mixing | 87 | 83 | 16 (14 / 2) | 44 | 39 | 0 |
| PCR | 4 | 3 | 3 (3 / 0) | 3 | 0 | 0 |
| Electrophoresis | 10 | 10 | 10 (10 / 0) | 10 | 0 | 0 |
| Spectrophotometer | 10 | 10 | 10 (10 / 0) | 10 | 0 | 0 |
| Electrochemistry | 8 | 8 | 8 (8 / 0) | 8 | 0 | 0 |
| **Total 9 kategori** | 465 | 454 | 141 | 359 | 95 | 0 |

Selisih penghitung situs vs halaman yang dapat diakses (Liquid Handling 2, Stirring & Heating 4, Distilling 2, Shaker & Mixing 4, PCR 1) adalah produk yang dihitung situs tetapi tidak dikirim oleh endpoint daftar produk (kemungkinan belum dipublikasikan); tidak ada halaman yang dapat dibuka untuk produk tersebut.

## Liquid Handling — pemeriksaan ulang

- 74 halaman dibandingkan dengan hasil batch sebelumnya: daftar, spesifikasi dan unduhan identik; tidak ada produk baru.
- product-01 … product-09 (TopPette single-channel lama): nomor katalog, rentang volume, inkremen, volume uji, galat sistematik dan galat acak cocok dengan situs (hanya beda format desimal). Informasi yang kurang hanya brosur → `brochureUrl` diisi `/brochures/dlab/dlab-toppette-leaflet.pdf` (brosur resmi halaman TopPette yang sama). Field lain dan ID tidak diubah.
- Catatan sumber: galat acak TopPette 2–20 µL pada volume 20 µL tertulis "±0,08 µL ±0,04%" di situs (kemungkinan salah ketik); katalog mengikuti sumber.

## Anomali sumber yang dicatat

- HM100-Pro versi mekanis dan magnetis memakai nomor katalog yang sama di situs.
- Halaman #146 adalah halaman ganda HB105-S1 (#83).
- DMS5-120: daya output motor tertulis 600 W.
- Tanpa nomor katalog di situs: OS-T400-Plus, D-500, DG1616/R, DM1424/1224, DM0306, DM0436E, DM0612, MS-H-Pro+, DHP7-550, RE100-CV, SK-O180-C, semua spektrofotometer (10) dan semua seri meter elektrokimia (8).
- Nama varian DCP-5/17/20, DEP-600HC dan DMX-T6 Ultra memuat "Coming Soon" → availability Indent atau dicatat di produk seri.
- TC1000-S+: deskripsi menyebut gradien, tabel spesifikasi tidak → fungsi gradien tidak diklaim.
- TC2000-G2: baris "User defined file system" berisi teks rentang gradien.
- SP-V1100 dan SP-UV1000: deskripsi umum (190–1100 nm, lampu deuterium) berbeda dengan tabel spesifikasi → katalog mengikuti tabel.
- SP-UV2101 bernama "Visible" tetapi tabel mencantumkan lampu deuterium dan 190–1100 nm.
- SP-UV3101/3102: brosur di halaman berjudul SP-UV3102 (dipakai untuk keduanya).
- DL-SUB03+ dan DMX-T6 Ultra: tidak ada brosur di situs.

## Pengujian

- `tsc --noEmit` lulus; uji katalog lulus untuk product-1957–2050 dan product-2051–2097: ID/slug/nama/model unik, brandId brand-04, file gambar dan brosur ada, deskripsi, keyword, kebijakan garansi, tanpa karakter μ/℃, pencarian nama/keyword/nomor katalog, filter tipe dan subkategori, halaman subkategori.
- Produk lama: snapshot sebelum/sesudah identik, kecuali `brochureUrl` pada product-01 … product-09 (disengaja).
- Total katalog: 2080 produk (DLAB 197).

## Inventaris halaman sumber (454 halaman)

### Thermal Control

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 74 | CT4-Pro 4℃ Thermostatic Ice Box | Thermo Mix | 1 | Ditambahkan → product-1957 | [sumber](https://www.dlabsci.com/productDetail?id=ebd6d7d1a36a4dc6ba7fc3097a398262) |
| 75 | Mechanical fixation Block types（18900242） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=ca972e84af0d679d8b68c9786677fa4d) |
| 76 | Mechanical fixation Block types（18900241） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=2eebaedbb11656ca2723a9b585f40680) |
| 77 | Magnetic Block types(18900874) | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=17c13843b9e120053ec760c18776387b) |
| 78 | Block types（18900877） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=f955ba96144199bcb9b012ec7c3400c3) |
| 79 | HCM100-Pro Thermo Mix（Mechanical fixation） | Thermo Mix | 1 | Ditambahkan → product-1958 | [sumber](https://www.dlabsci.com/productDetail?id=98f7279c34d406cc052471bf539b1e1a) |
| 80 | HCM100-Pro Thermo Mix（Magnetic） | Thermo Mix | 1 | Ditambahkan → product-1959 | [sumber](https://www.dlabsci.com/productDetail?id=a5d811187fd38da2d032d0d7021fcbfb) |
| 81 | MiniHCL 100 Mini Dry Bath | Mini Dry Bath | 1 | Ditambahkan → product-1965 | [sumber](https://www.dlabsci.com/productDetail?id=a8b6703904c7e2f614b7c9cae9559050) |
| 82 | HB105-S2 LED Digital Double Modules Dry Bath | Dry Bath | 1 | Ditambahkan → product-1969 | [sumber](https://www.dlabsci.com/productDetail?id=d08b2aa7d5e38cd095be29385b528770) |
| 83 | HB105-S1 LED Digital Single Modules Dry Bath | Dry Bath | 1 | Ditambahkan → product-1968 | [sumber](https://www.dlabsci.com/productDetail?id=627c67741ad3cc22634ae16a1333eda3) |
| 84 | HM100-pro Thermo Mix（Mechanical fixation） | Thermo Mix | 1 | Ditambahkan → product-1960 | [sumber](https://www.dlabsci.com/productDetail?id=5d854d3a6abdb671ddaf1a998270f039) |
| 85 | HM100-pro Thermo Mix（Magnetic） | Thermo Mix | 1 | Ditambahkan → product-1961 | [sumber](https://www.dlabsci.com/productDetail?id=06309f34ecda388bfcade197d999ec51) |
| 86 | MiniHC 100 Mini Dry Bath | Mini Dry Bath | 1 | Ditambahkan → product-1966 | [sumber](https://www.dlabsci.com/productDetail?id=7f093a7696fdb4a62ce17be6407e4965) |
| 87 | HC110-Pro  Thermo Control（Magnetic） | Thermo Mix | 1 | Ditambahkan → product-1962 | [sumber](https://www.dlabsci.com/productDetail?id=070fbb4d2a032010654b62e491a061c1) |
| 88 | MiniH 100 Mini Dry Bath | Mini Dry Bath | 1 | Ditambahkan → product-1967 | [sumber](https://www.dlabsci.com/productDetail?id=c95d97240e0b71bed2293d5f0feeb75b) |
| 89 | HB150-S1 LED Digital Single Modules Dry Bath | Dry Bath | 1 | Ditambahkan → product-1970 | [sumber](https://www.dlabsci.com/productDetail?id=6aac20e494692f21a32e1e2d1de07e84) |
| 90 | H100-Pro Thermo Control（Mechanical fixation） | Thermo Mix | 1 | Ditambahkan → product-1963 | [sumber](https://www.dlabsci.com/productDetail?id=d5caa2c1300038142d1613a193dfa07c) |
| 91 | H100-Pro Thermo Control（Magnetic） | Thermo Mix | 1 | Ditambahkan → product-1964 | [sumber](https://www.dlabsci.com/productDetail?id=f4f4dad579d39ef08b48c777acb6895c) |
| 92 | HB150-S2 LED Digital Double Modules Dry Bath | Dry Bath | 1 | Ditambahkan → product-1971 | [sumber](https://www.dlabsci.com/productDetail?id=cf4a7347c784639c6adf930f97d4eb84) |
| 93 | HB120-S/SC LED Digital Dry Bath | Dry Bath | 2 | Ditambahkan → product-1972 | [sumber](https://www.dlabsci.com/productDetail?id=4280407f642a5e86d214a461f5f542b8) |
| 94 | HB60-S LED Digital Dry Bath | Dry Bath | 1 | Ditambahkan → product-1973 | [sumber](https://www.dlabsci.com/productDetail?id=b1a1f005c2ddb56c81de1309ad34d26b) |
| 95 | Magnetic Block  types（18900401） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=142aef42d220d9b4905388cb1f08e511) |
| 96 | Magnetic Block types（18900402） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=c060912338a61eb76751b34c5c1e87c2) |
| 97 | Magnetic Block types（18900403） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=e4bc231e0ff063408eac87b467ae8312) |
| 98 | Magnetic Block types（18900404） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=02b0d61adabb0833c9e687e531c0b780) |
| 99 | Magnetic Block types（18900405） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=081d83e9661b88ba4a9ca0d4bf82516d) |
| 100 | Magnetic Block types（18900406） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=737e43d6b9496cb24ba1fa601c44207c) |
| 101 | Magnetic Block types（18900407） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=26f6125c0a34388b8e2f17ee7d62f5e8) |
| 102 | Magnetic Block types（18900420） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=573802098d1da4efc62a9eec9fe2618d) |
| 103 | Magnetic Block types（18900423） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=faf6d8c25d45fd2440045d14910ee943) |
| 104 | Mechanical fixation Block types（18900344） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=00a3c34cd14bbf49b38470dab6ecb1cb) |
| 105 | Mechanical fixation Block types（18900343） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=4651be68568d65f43be06cce82b527db) |
| 106 | Mechanical fixation Block types（18900345） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=115ce8e8b4b72405e0f1549ab43dd681) |
| 107 | Mechanical fixation Block types（18900637） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=a2cd0331e7a19a079ce2a2ff2bab5d55) |
| 108 | Mechanical fixation Block types（18900638） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=2145d69fe279f278840ff4acc1068f01) |
| 109 | Mechanical fixation Block types（18900349） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=e41aeb9061cbb14e0efe5f84170444f7) |
| 110 | Mechanical fixation Block types（18900350） | Accessories | 1 | Digabung → product-1975 | [sumber](https://www.dlabsci.com/productDetail?id=13e7243ac7507813576570f9bb24fde8) |
| 111 | Block types(18900218) | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=013d4c8b843e9f08439023caa202a600) |
| 112 | Thin Block  types（18900274） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=be30e827cc1743e8fbae908fe457b951) |
| 113 | Block types（18900219） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=a8e94cb2b12e8e5afa333d314af05023) |
| 114 | Thin Block types（18900275） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=5fcaf8061a2e1d29069b1ea6a47dbaa9) |
| 115 | Block types（18900253） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=c8670077f1b7324bf76ced05eae5b255) |
| 116 | Thin Block types（18900276） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=48b09a348366efd9f062c49fc064e9f5) |
| 117 | Block types（18900220） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=8ee5c566b9dcdeeb9af64d14a2dbad9e) |
| 118 | Thin Block types（18900277） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=52900390b515847064e8191f2a46082f) |
| 119 | Block types（18900221） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=f8f20b681c1c479e999e6ea7017010fb) |
| 120 | Block types（18900222） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=a6198d24178754d36bbfaca3206684bb) |
| 121 | Block types（18900224） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=6941e0b8a0c8631472bac963bfffbe92) |
| 122 | Thin Block types（18900278） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=1e4fec96739da8e71e9ad0f9776450da) |
| 123 | Block types（18900223） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=14e7b952e80bc4cb571a0f4ea8ba2538) |
| 124 | Thin Block types（18900279） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=9e5428a411bc0bb9ba526111212da1bd) |
| 125 | Block types（18900546） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=cdc88d74be6708316dbc351d4c952280) |
| 126 | Thin Block types (18900504） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=16610a85900c6c15af2a6ccb2ca7c366) |
| 127 | Block types（18900459） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=9ea9f2541f80fecd9b4728b91a20085d) |
| 128 | Block types（18900460） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=2a3df1b511aa7f1c0b23e52c19ec0293) |
| 129 | Block types（18900461） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=5b66c61ea103cfb1cf01c717d3ee97b5) |
| 130 | Block types（18900462） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=d08662be9f4ce67923412f6118f706f0) |
| 131 | Block types（18900463） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=5cbd19f3d979c6493bad20d7d26ac941) |
| 132 | Block types（18900464） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=217150cbb274ed3e5ebc55e92541b600) |
| 133 | Block types（18900465） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=5d407b05b233a13f7ea74200b08df306) |
| 134 | Block types（18900522） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=ba6089330bd868ae19539acda08d620a) |
| 135 | Block types（18900523） | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=6ecacb543087854922a772c9e987099c) |
| 136 | Block types（18900414） | Accessories | 1 | Digabung → product-1978 | [sumber](https://www.dlabsci.com/productDetail?id=92d285105bc5874cfeb3e4cf85e2945d) |
| 137 | Block types（18900415） | Accessories | 1 | Digabung → product-1978 | [sumber](https://www.dlabsci.com/productDetail?id=89db911614ce83fff5f7427205b54584) |
| 138 | Block types（18900416） | Accessories | 1 | Digabung → product-1978 | [sumber](https://www.dlabsci.com/productDetail?id=f0231c7e9a14699533214e7908bae30d) |
| 139 | Block types（18900428） | Accessories | 1 | Digabung → product-1978 | [sumber](https://www.dlabsci.com/productDetail?id=ba7212e17e7dc93c62954d60defbb68c) |
| 140 | Block types（18900417） | Accessories | 1 | Digabung → product-1978 | [sumber](https://www.dlabsci.com/productDetail?id=d70cf7af64750438005dc82e82452237) |
| 141 | Block types（18900426） | Accessories | 1 | Digabung → product-1978 | [sumber](https://www.dlabsci.com/productDetail?id=ddc2e65258493083e3a74ac330aedfe8) |
| 142 | Block types（18900427） | Accessories | 1 | Digabung → product-1978 | [sumber](https://www.dlabsci.com/productDetail?id=03eaa32f9c58b28c22d02d659ed550ee) |
| 143 | Aluminum beads (18900520) | Accessories | 1 | Digabung → product-1977 | [sumber](https://www.dlabsci.com/productDetail?id=a75a05fe36c8ddb8dc651bf4c0ba6216) |
| 144 | Block types（18900746） | Accessories | 1 | Digabung → product-1974 | [sumber](https://www.dlabsci.com/productDetail?id=58202d007da22dfea196430a1e2d28dc) |
| 145 | Block types（18900818） | Accessories | 1 | Digabung → product-1976 | [sumber](https://www.dlabsci.com/productDetail?id=74e73878b438de9089456ffe61586e33) |
| 146 | HB105-S1 LED Digital Single Modules Dry Bath(Optional) | Dry Bath | 1 | Halaman ganda di situs (#83, nomor katalog sama) → product-1968 | [sumber](https://www.dlabsci.com/productDetail?id=cbc4a4081886e0881e7d1f04e8d1f127) |

### Stirring&Heating

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 147 | DMS7 LCD Digital 7-Inch Magnetic Stirrer with Timer | Magnetic Stirrers | 1 | Ditambahkan → product-1979 | [sumber](https://www.dlabsci.com/productDetail?id=682236353028894c98e2ffb48b49cf7c) |
| 148 | MS7-H280-G LCD Digital Control 7-Inch Infrared Heating Magnetic（Coming soon） | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1989 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=937d901c5551d49f2ded184858ec51a2) |
| 149 | MS-H380-F100/250/500/1000/2000  LCD Digital Magnetic Stirrer Heating Mantle | Magnetic Hotplate Stirrer | 5 | Ditambahkan → product-2000 | [sumber](https://www.dlabsci.com/productDetail?id=e54774985f38c30de31d3119a1129fae) |
| 150 | OS-T400-Plus Overhead stirrer | Overhead Stirrer | 1 | Ditambahkan → product-2008 | [sumber](https://www.dlabsci.com/productDetail?id=efd9eab75b23278f852f34768b206d40) |
| 151 | OS-T40-Plus/OS-T60-Plus LCD Digital Timed Overhead Stirrer | Overhead Stirrer | 2 | Ditambahkan → product-2009 | [sumber](https://www.dlabsci.com/productDetail?id=82a30b00dafb14f97f9a6bd24baffea3) |
| 152 | DMS4 LCD Glass Ceramic Magnetic Stirrer with Timer | Magnetic Stirrers | 1 | Ditambahkan → product-1980 | [sumber](https://www.dlabsci.com/productDetail?id=d546fddac3f55672838c4c24f78f9a82) |
| 153 | DMS5  LCD Magnetic Stirrer with Timer | Magnetic Stirrers | 1 | Ditambahkan → product-1981 | [sumber](https://www.dlabsci.com/productDetail?id=f70b1813644568c3fa02b0aaa4673c19) |
| 154 | DHP4-550 LCD Glass Ceramic Hotplate with Timer | Hotplate | 1 | Ditambahkan → product-2004 | [sumber](https://www.dlabsci.com/productDetail?id=e2036e02e7abea446c865b6cd8185938) |
| 155 | DMS5-280/120 LED Heating Magnetic Stirrer | Magnetic Hotplate Stirrer | 2 | Ditambahkan → product-1990 | [sumber](https://www.dlabsci.com/productDetail?id=ec900b8ce5da45888710daf779cf6d61) |
| 156 | DMS4-550 LCD Glass Ceramic Heating Magnetic Stirrer with Timer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1991 | [sumber](https://www.dlabsci.com/productDetail?id=b27e75e8b74d4e3c73933fbcaf256f81) |
| 157 | DMS5-340M LCD Strong Magnetic Heating Magnetic Stirrer with Timer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1992 | [sumber](https://www.dlabsci.com/productDetail?id=772df4327cbea5235d163d3f41f27893) |
| 158 | DMS5-340 LCD Heating Magnetic Stirrer with Timer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1993 | [sumber](https://www.dlabsci.com/productDetail?id=faeeb58823603a514c83b2a01a94697a) |
| 159 | DMS7-550M LCD Glass Ceramic Heating Magnetic Stirrer with Timer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1994 | [sumber](https://www.dlabsci.com/productDetail?id=41477bcab2b68ae5aadbd9b4addb148a) |
| 160 | TB-H240-V1 Constant temperature bath | Constant temperature bath | 1 | Ditambahkan → product-2003 | [sumber](https://www.dlabsci.com/productDetail?id=b9eb94713d9dbac5d358f382347b7579) |
| 161 | MS-H220-V3/MS-H220-V5 LCD Digital  Heating Magnetic  Stirring Bath | Magnetic Hotplate Stirrer | 2 | Ditambahkan → product-2002 | [sumber](https://www.dlabsci.com/productDetail?id=3fc7caf9ea084a38548093a1692eaf99) |
| 162 | 4/6 Channel LCD Digital Magnetic Stirrer | Magnetic Stirrers | 2 | Ditambahkan → product-1982 | [sumber](https://www.dlabsci.com/productDetail?id=efe851b59970a18e5d772eb8e3670bec) |
| 163 | 4/6 Channel LCD Digital Hotplate Magnetic Stirrer | Magnetic Hotplate Stirrer | 2 | Duplikat → product-1847 (BIOBASE Multi-position Hotplate Magnetic Stirrer MS-H280-S4 ) | [sumber](https://www.dlabsci.com/productDetail?id=3fc6c7c078ed7913c1bda7b0b22e4095) |
| 164 | MS-H-ProM LCD Digital Enhanced Magnetic  Hotplate Stirrer with Timer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1995 | [sumber](https://www.dlabsci.com/productDetail?id=83dd0ced00f8b865f66d0ed050153dc1) |
| 165 | Temperature sensor with Teflon coating（new）(18902340) | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=d90385fd43481dc68cacdca769668d9f) |
| 166 | Square heating module（18204552） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=a62b115cf4bd9fa8836c763b8c2cf2f5) |
| 167 | Square heating module（18204550） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=2a090bb2233f24fb1d226649a1ce15bc) |
| 168 | Square heating module（18204548） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=815f770888af723d095beadeb6f4bca3) |
| 169 | Square heating module（18204546） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=476137aa4ebb0092c7560f09c6cef8f2) |
| 170 | Square heating module（18204544） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=4317576a21914711ac9acf3bb8cdf40f) |
| 171 | Square heating module（18204542） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=46e2bd289e0ab5053ee10bc9120e5abc) |
| 172 | Square heating module（18204540） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=a406951d765d11ac91b637c403a35938) |
| 173 | DHP7-550 LCD Digital 7-Inch Timed Heating Hotplate | Hotplate | 1 | Ditambahkan → product-2005 | [sumber](https://www.dlabsci.com/productDetail?id=08c64e9df7d75e7a9792fbea6d167d01) |
| 174 | LCD Digital Magnetic Stirrer with Electric Heating Mantle | Magnetic Hotplate Stirrer | 8 | Ditambahkan → product-2001 | [sumber](https://www.dlabsci.com/productDetail?id=c0070d4869fff3f9ad8a6a08be2c62df) |
| 175 | OS20-Pro LCD Digital Overhead Stirrer | Overhead Stirrer | 1 | Duplikat → product-1783 (BIOBASE Overhead Stirrer OS40-S / OS20-S / OS40-Pro / OS20-P) | [sumber](https://www.dlabsci.com/productDetail?id=3722847a4c2f93a042bd64b5a28bbf10) |
| 176 | MS-S Magnetic Stirrer | Magnetic Stirrers | 1 | Duplikat → product-1746 (BIOBASE Magnetic Stirrer MS-S / MS-PA / MS-PB) | [sumber](https://www.dlabsci.com/productDetail?id=4a235406395d6d017c0c11b488fe32ab) |
| 177 | HP500-Pro LCD Digital Hotplate | Hotplate | 1 | Ditambahkan → product-2006 | [sumber](https://www.dlabsci.com/productDetail?id=93db44f093c6f4a96e432579fb94ec2b) |
| 178 | MS10-H500-Pro LCD Digital Magnetic Hotplate Stirrer With 10 Inch Ceramic Plate | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1996 | [sumber](https://www.dlabsci.com/productDetail?id=d65f7e2867727ae608dcbb400449d096) |
| 179 | OS40-Pro LCD Digital Overhead Stirrer | Overhead Stirrer | 1 | Duplikat → product-1783 (BIOBASE Overhead Stirrer OS40-S / OS20-S / OS40-Pro / OS20-P) | [sumber](https://www.dlabsci.com/productDetail?id=a2499d7a68dc103386d78807df20581d) |
| 180 | MS7-S 7" Square Magnetic Stirrer | Magnetic Stirrers | 1 | Ditambahkan → product-1983 | [sumber](https://www.dlabsci.com/productDetail?id=5f80eeab4d3045c79388b563d822a514) |
| 181 | MS7-H550-Pro LCD Digital Magnetic Hotplate Stirrer With 7 Inch Ceramic Plate | Magnetic Hotplate Stirrer | 1 | Duplikat → product-1752 (BIOBASE Hotplate Magnetic Stirrer MS Series (MS7-H550 / MS-H) | [sumber](https://www.dlabsci.com/productDetail?id=786ba59856d3f4a730ed61354f1989c5) |
| 182 | HP550-S LED Hotplate | Hotplate | 1 | Duplikat → product-1679 (BIOBASE Glass Ceramic Hot Plate HP550-S) | [sumber](https://www.dlabsci.com/productDetail?id=5eeba8dde3f247d6482ad60f022cc3df) |
| 183 | Reaction block for 2000ml（18900260） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=e77791ab9ae7d79edeac0d887e41c4dd) |
| 184 | Reaction block for 1000ml（18900259） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=b7134dc3556f13b7690e4f03bd84252a) |
| 185 | OS70-Pro LCD Digital Overhead Stirrer | Overhead Stirrer | 1 | Ditambahkan → product-2010 | [sumber](https://www.dlabsci.com/productDetail?id=56144b02174082f21a3b920992f50666) |
| 186 | MS6-Pro LCD Digital Magnetic Stirrer | Magnetic Stirrers | 1 | Ditambahkan → product-1984 | [sumber](https://www.dlabsci.com/productDetail?id=1c9defc01b8c50f520f857f0b39627e5) |
| 187 | HP380-Pro LCD Digital Hotplate | Hotplate | 1 | Ditambahkan → product-2007 | [sumber](https://www.dlabsci.com/productDetail?id=451832e9c05e133c5f1ee9f1523f1348) |
| 188 | MS7-H550-S LED Magnetic Hotplate Stirrer  With 7 Inch Ceramic Plate | Magnetic Hotplate Stirrer | 1 | Duplikat → product-1752 (BIOBASE Hotplate Magnetic Stirrer MS Series (MS7-H550 / MS-H) | [sumber](https://www.dlabsci.com/productDetail?id=c5893a9f1c4236e3c74182d29b67b705) |
| 189 | OS20-S LED Overhead Stirrer | Overhead Stirrer | 1 | Duplikat → product-1783 (BIOBASE Overhead Stirrer OS40-S / OS20-S / OS40-Pro / OS20-P) | [sumber](https://www.dlabsci.com/productDetail?id=8883ebc92b666116734fd85a6d501315) |
| 190 | MS-PA LED Digital Magnetic Stirrer | Magnetic Stirrers | 1 | Duplikat → product-1746 (BIOBASE Magnetic Stirrer MS-S / MS-PA / MS-PB) | [sumber](https://www.dlabsci.com/productDetail?id=70d4312209a3993bbd7881ef3771ab06) |
| 191 | MS-H-ProA LCD Digital Magnetic Hotplate Stirrer | Magnetic Hotplate Stirrer | 1 | Duplikat → product-1752 (BIOBASE Hotplate Magnetic Stirrer MS Series (MS7-H550 / MS-H) | [sumber](https://www.dlabsci.com/productDetail?id=bb367d06e0d1228c0c82288e63b594f1) |
| 192 | OS40-S LED Overhead Stirrer | Overhead Stirrer | 1 | Duplikat → product-1783 (BIOBASE Overhead Stirrer OS40-S / OS20-S / OS40-Pro / OS20-P) | [sumber](https://www.dlabsci.com/productDetail?id=90943e313a363a838b46902118b613b5) |
| 193 | MS-H-Pro+ LCD Digital Magnetic Hotplate Stirrer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1997 | [sumber](https://www.dlabsci.com/productDetail?id=83c8d7442d802a78e36419a3d641836f) |
| 194 | MS-PB Magnetic Stirrer | Magnetic Stirrers | 1 | Duplikat → product-1746 (BIOBASE Magnetic Stirrer MS-S / MS-PA / MS-PB) | [sumber](https://www.dlabsci.com/productDetail?id=63943cbb99f172e4ce05f7120cf71a6e) |
| 195 | MS-T-S15 15-Position magnetic stirrer | Magnetic Stirrers | 1 | Ditambahkan → product-1985 | [sumber](https://www.dlabsci.com/productDetail?id=d6d34be2d3b76748f83f916b2866c3a1) |
| 196 | MS-M-S10 10-Position Magnetic Stirrer | Magnetic Stirrers | 1 | Duplikat → product-1744 (BIOBASE Multi-Position Magnetic Stirrer MS-M-S10 / MS-H-S10 ) | [sumber](https://www.dlabsci.com/productDetail?id=d0b4c7126324f2a896f40beef089e263) |
| 197 | MS-H-S Security Analog Magnetic Hotplate stirrer | Magnetic Hotplate Stirrer | 1 | Duplikat → product-1752 (BIOBASE Hotplate Magnetic Stirrer MS Series (MS7-H550 / MS-H) | [sumber](https://www.dlabsci.com/productDetail?id=2e9b829f7fce946a62f6abbf979f5874) |
| 198 | FlatSpin Ultra-flat Compact Magnetic Stirrer | Magnetic Stirrers | 1 | Ditambahkan → product-1986 | [sumber](https://www.dlabsci.com/productDetail?id=becf781b05a8a6b07f34fa5fff7cd040) |
| 199 | MS-H380-Pro LCD Digital Magnetic Hotplate Stirrer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1998 | [sumber](https://www.dlabsci.com/productDetail?id=842cc4454b7b4b8ffcfe2906b1e1c4e0) |
| 200 | EcoStir Square Plate Magnetic Stirrer | Magnetic Stirrers | 1 | Ditambahkan → product-1987 | [sumber](https://www.dlabsci.com/productDetail?id=85b02f8396dd65111b4ac59f1a3b9735) |
| 201 | MS-H280-Pro LED Digital Magnetic Hotplate Stirrer | Magnetic Hotplate Stirrer | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=a49576ab25cb7cb817d156c88f99d2a2) |
| 202 | EcoStir Economical Magnetic Stirrer | Magnetic Stirrers | 1 | Ditambahkan → product-1988 | [sumber](https://www.dlabsci.com/productDetail?id=1eb82395b0d7b4c6e5a0bfc6224aeb5a) |
| 203 | MS-H-S10 10-Position Magnetic  Hotplate Stirrer | Magnetic Hotplate Stirrer | 1 | Duplikat → product-1744 (BIOBASE Multi-Position Magnetic Stirrer MS-M-S10 / MS-H-S10 ) | [sumber](https://www.dlabsci.com/productDetail?id=0dc7c3cb543d0bab5a4fa90204cf1563) |
| 204 | MS-H-PROT LCD Digital Magnetic Hotplate Stirrer with Timer | Magnetic Hotplate Stirrer | 1 | Duplikat → product-1752 (BIOBASE Hotplate Magnetic Stirrer MS Series (MS7-H550 / MS-H) | [sumber](https://www.dlabsci.com/productDetail?id=ffe48366a513559b971e99314f322a69) |
| 205 | MS-H340-S4 LCD 4-Channel Digital Magnetic Hotplate Stirrer | Magnetic Hotplate Stirrer | 1 | Ditambahkan → product-1999 | [sumber](https://www.dlabsci.com/productDetail?id=719fd5e340c78dba61030c78bb698918) |
| 206 | D-160 Handheld Homogenizer | Homogenizers | 1 | Duplikat → product-1640 (BIOBASE Homogenizer D-160/5 / D-160/10) | [sumber](https://www.dlabsci.com/productDetail?id=d762021d24c50e7601b7abb1dcbf5703) |
| 207 | Water Bath or Oil Bath（18900801） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=c6f3fcf7c3dd10ed04324bbf42b4e540) |
| 208 | Water Bath or Oil Bath（18900800） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=a8c9c74ab90a47916a04f756d35749e0) |
| 209 | Water Bath or Oil Bath（18900799） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=99600339d46da66e5611cc9d744cdc1c) |
| 210 | Water Bath or Oil Bath（18900798） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=917a9981b3786c36bcfd3f44ccfbd835) |
| 211 | Support clamp of PT1000 Vertical bar length（18902044） | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=aa6722d528db01c4e1b561558756d325) |
| 212 | Glass Stirrer bar，Round（18901499） | Accessories | 1 | Digabung → product-2012 | [sumber](https://www.dlabsci.com/productDetail?id=27b7a35f0b2d521b00f9f394d86c6fa9) |
| 213 | Golden quarter pie (18900049) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=bdbab09643f9554432de84fed3d6da47) |
| 214 | Green quarter pie (18900048) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=0dc8d4335c86e5c97225f07597dbed71) |
| 215 | Black quarter pie (18900005) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=6a8d1918941d282402a0909544f27a80) |
| 216 | Blue quarter pie（18900004） | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=611430d56b47410c9d9b86b7a1f5ebf7) |
| 217 | Purple quarter pie (18900003) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=d2c80aaea2639f5f91e2ff6618fba191) |
| 218 | Red quarter pie (18900002) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=848d9fba2d08769b8895f3543d8f5bee) |
| 219 | Blue Fixed ring（18900065） | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=04d70835bca4ddae3dda5afbf2f7aea5) |
| 220 | Blue carrying plate (18900001) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=407dd1b58f2b18b31647a47255601e84) |
| 221 | Reaction block for 500mL round bottom flask (18101009) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=37d1777791bc6d706be0ad7b3b06e895) |
| 222 | Reaction block for 250mL round bottom flask (18101008) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=b3ad5c45e8476eceee4f4f736394672f) |
| 223 | Reaction block for 100mL round bottom flask (18101007) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=246cff45fc2106b13a28133a1abe8ded) |
| 224 | Reaction block for 50mL round bottom flask（18101006） | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=f257785350dd6e90b9af39d1280fefdf) |
| 225 | F101 protective cover (18900019) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=37f1cadf4f7271a2c931e39b57f49069) |
| 226 | PT1000-B (18900136) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=2e7c921c05e63d8503b6afdbb30d7183) |
| 227 | PT1000-A (18901898) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=b69a0cf0ac38f1f42b6b6ae6ee336b72) |
| 228 | Universal Plate Stand（18900605） | Accessories | 1 | Duplikat → product-1783 (BIOBASE Overhead Stirrer OS40-S / OS20-S / OS40-Pro / OS20-P) | [sumber](https://www.dlabsci.com/productDetail?id=d1a13fb4ac4ed9e18203a8baa6107f35) |
| 229 | Grand Plate Stand（18900497） | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=222761e8e81d9fd20635f2d3463b80db) |
| 230 | Propeller stirrer (18900071) | Accessories | 1 | Duplikat → product-1783 (BIOBASE Overhead Stirrer OS40-S / OS20-S / OS40-Pro / OS20-P) | [sumber](https://www.dlabsci.com/productDetail?id=6d6f7ebb4cda0d8780982de3a4c2200e) |
| 231 | Paddle stirrer (18900073) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=29aa9190addd689ed65f51280730af01) |
| 232 | Straight stirrer (18900072) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=71e5f3eb579491d0201831748b64b9d5) |
| 233 | Centrifugal stirrer (18900074) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=cba713aa6d0153e5298503b2ff0b0674) |
| 234 | Paddle stirrer (18900077) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=ea0bed8cf2afc298ba0b043eb8ad44ad) |
| 235 | Paddle stirrer (18900075) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=47497ce30bbc368090a90888f0c923ca) |
| 236 | Straight stirrer (18900076) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=fccc6b98b6b423a0549fb5074aeb4350) |
| 237 | Centrifugal stirrer (18900078) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=a4c7802ec4d70c593a264a9ee835325a) |
| 238 | Flat-blade stirrer (18900625) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=f085edac8e334791b0f4365610dbd0ce) |
| 239 | Anchor stirrer（18900627） | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=ce307d40482a55acd5dcab29d78a9448) |
| 240 | Radial-flow stirrer（ 18900626） | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=d031fb0ac0cec9f512e0d86c86fd3793) |
| 241 | Spiral stirrer（18900628） | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=350f55e2ab85e57393dd38e2e3188e73) |
| 242 | Grand dissolving stirrer (18900500) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=fafe01a1395ac7a5a56c011b25f7768a) |
| 243 | Grand anchor stirrer（18900498） | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=1ac5b7c6f16bace1e6fe92ae0c15b43b) |
| 244 | Grand paddle stirrer (18900499) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=4395503a7b00538847ce2a11ad8cc11e) |
| 245 | Grand propeller stirrer（18900478） | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=4247f2a3da194c1ff8e97be71997d44c) |
| 246 | Set of Overhead Stirrer tools (18900743) | Accessories | 1 | Digabung → product-2013 | [sumber](https://www.dlabsci.com/productDetail?id=703302d27ec3615d0c1b74d712298db7) |
| 247 | stirrer bar，cross（18900693） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=83566c3f9ff4003ca699b0a8954c2540) |
| 248 | stirrer bar，cross（18900694） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=f4e350bc04c622c03087f3bbb1d44514) |
| 249 | stirrer bar，cross（18900695） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=2c1d33046df8f001e0cd93fc95c4dba0) |
| 250 | stirrer bar，cross（18900696） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=1851165c7d2b85cd8210d106e221facc) |
| 251 | stirrer bar，cross（18900697） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=36b81964fa6c8d8d609cdd12a98f013f) |
| 252 | stirrer bar，cross（18900698） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=fa54631c56fc53ced320df31daf07cc1) |
| 253 | Stirrer bar，Triangular prism（18900699） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=6e1925a269b3de59e7de9e292da8530d) |
| 254 | Stirrer bar，Triangular prism（18900700） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=53edd004707e1a56861e4907c9b713c5) |
| 255 | Stirrer bar，Triangular prism（18900701） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=58fc90090f5c677097f57e16531a6ec0) |
| 256 | Stirrer bar，Triangular prism（18900702） | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=6a5377cfd6d2bd0c8f38dd76630d5b8b) |
| 257 | Stirrer bar，Gear shape (18900703) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=826ce18e7e847b4e2c7d096ed8dd831a) |
| 258 | Stirrer bar，Gear shape (18900704) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=cca6da20d8bfc0d09ca73b991e0c0a91) |
| 259 | Stirrer bar，Gear shape (18900705) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=d41a913beb21d6510129e148e4c74903) |
| 260 | Stirrer bar，ellipse (18900706) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=d5f92deb9b6dcb28f35c4e360f8806aa) |
| 261 | Stirrer bar，ellipse (18900707) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=6e003a51768e89a5e8db4e03ea85d8d5) |
| 262 | Stirrer bar，ellipse (18900708) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=4a31fdf2363c8705c839176d1a9b1519) |
| 263 | Stirrer bar，ellipse (18900709) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=de46fb710204d62faed040c7fa8923b1) |
| 264 | Stirrer bar，ellipse (18900710) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=e71c6b531be14858ca4ee8e33c1f7451) |
| 265 | Stirrer bar，ellipse (18900711) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=cb283a49ef336bf84a9365f5daad22a9) |
| 266 | Stirrer bar，ellipse (18900712) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=6b95587b87b779e8025920324376b06f) |
| 267 | Stirrer bar，slide round (18900713) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=ae60a7f829b2cb10cb6f2cb80d5ea43c) |
| 268 | Stirrer bar，slide round (18900714) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=cd6bdcc07ec17d4c18e7581599008622) |
| 269 | Stirrer bar，slide round (18900715) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=63b53bf9818b22d65bf7aee1171d05d0) |
| 270 | Stirrer bar，slide round (18900716) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=63a6c52d499b240b7030e03163212271) |
| 271 | Stirrer bar，slide round (18900717) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=b85f8d6e811296926af67f38c225af99) |
| 272 | Stirrer bar，slide round (18900718) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=5feb404c90e75058e8145402fbb29d9f) |
| 273 | Stirrer bar，slide round (18900719) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=ab4a36374d41c108647a488268ea93b9) |
| 274 | Stirrer bar，Eight prism (18900720) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=3fc5e7fd3947d558b0b462f89b4e84c2) |
| 275 | Stirrer bar，Eight prism (18900721) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=12aae4eb36e1be4552d5143cdc1cdf34) |
| 276 | Stirrer bar，Eight prism (18900722) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=917b28cf97cfa2ad4c7d876170a84501) |
| 277 | Stirrer bar，Eight prism (18900723) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=3977d7caaf16b5f3513f7b34c3fa298d) |
| 278 | Stirrer bar，Eight prism (18900724) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=8eceb22e94e3e4a9851c9354180c1c4b) |
| 279 | Stirrer bar， round (18900006) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=eec0a833e15ddf339192681ba28fab74) |
| 280 | Stirrer bar， round (18900007) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=b967365bf95319056dbc45985db095c9) |
| 281 | Stirrer bar， round (18900008) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=13bb6dc6716ea533c0b46268237b7abf) |
| 282 | Stirrer bar， round (18900009) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=3ba601fe5cdd0020a35529bdc6c9f01c) |
| 283 | Stirrer bar， round (18900011) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=e76605880c7fa861ffd8f25d619caa84) |
| 284 | Stirrer bar， round (12500005) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=b1bd53c7a3889aacd3727d7ad0975823) |
| 285 | Stirrer bar， round (12500004) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=b22c00405fc59fe3f8a51b58bdeae742) |
| 286 | Stirrer bar， round (18900013) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=15f5023651af04d97e2119178cbcbd44) |
| 287 | Stirrer bar， round (18900014) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=513c5d88c0edd142f0c5cae898a32f00) |
| 288 | Stirrer bar， round (18900725) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=c18a350fe2edf6ae311bdbf8c1c832b6) |
| 289 | Stirrer bar， round (18900726) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=a313715e223c145989e55e48d2e8aaec) |
| 290 | Stirrer bar， round (18900727) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=f989615209cf7fa1f54f15db4bc6dc63) |
| 291 | RS 1 Set of magnetic stirring bars (18900731) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=5b057f184337f68f904f8d35d7744c7f) |
| 292 | RS 2 Set of magnetic stirring bars (18900732) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=a593f32887a20fd44701a8df13f490a8) |
| 293 | Stirrer bar，crown (18900728) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=98ed3db97df56302d784c7cbbe903fa5) |
| 294 | Stirrer bar remover (18900015) | Accessories | 1 | Duplikat → product-1743 (BIOBASE Magnetic Stirrer Optional Accessories) | [sumber](https://www.dlabsci.com/productDetail?id=4555f9980b8d1d5601ebd735d599801b) |
| 295 | Stirrer bar remover (18900610) | Accessories | 1 | Digabung → product-2014 | [sumber](https://www.dlabsci.com/productDetail?id=b62346a706572864e66810f49105c3db) |
| 296 | HB100(18900831) | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=a94e1fadcb5972a5f482b228700aad3d) |
| 297 | HB250(18900832） | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=9d222b7d368bc5898da473f0a96210cb) |
| 298 | HB500(18900833) | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=260d2d763fe817ec10f2ad1cd9c12870) |
| 299 | HB1000(18900834) | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=fb5e02f14b4468173e5d5b68b9281b38) |
| 300 | HF100(18900827) | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=a6c41e968fc1b34088d9b1b2236ce11e) |
| 301 | HF250(18900828) | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=27cbabf39449fdbba1afb8b4d51fb018) |
| 302 | HF500(18900829) | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=9a4bb9852779d9f46c67e8c16f224c42) |
| 303 | HF1000(18900830) | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=4fd6da22f2bb3cb55b46ceb8f5ed9302) |
| 304 | 10inch Magnetic Stirrer transparent safety shield（18900741） | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=312069ff4ae4f7d43b17cf6277cd92f4) |
| 305 | 7 inch Magnetic Stirrer transparent safety shield（18900740） | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=482de69f5c4058b8230acc02c04b5943) |
| 306 | 5 inch Magnetic Stirrer transparent safety shield（18900739） | Accessories | 1 | Digabung → product-2015 | [sumber](https://www.dlabsci.com/productDetail?id=4a6e9d116109d110cb9244d184c347fb) |
| 307 | DS-160/5（18900543） | Accessories | 1 | Duplikat → product-1640 (BIOBASE Homogenizer D-160/5 / D-160/10) | [sumber](https://www.dlabsci.com/productDetail?id=5682de5e0da49adb837d37e120a02fee) |
| 308 | DS-160/7（18900815） | Accessories | 1 | Digabung → product-2016 | [sumber](https://www.dlabsci.com/productDetail?id=6424cd0fcf8838354fa66bd42b5bfc80) |
| 309 | DS-160/10（18900544） | Accessories | 1 | Duplikat → product-1640 (BIOBASE Homogenizer D-160/5 / D-160/10) | [sumber](https://www.dlabsci.com/productDetail?id=e7258c0db756c0355838f3584c4ffd58) |
| 310 | D-500 High Shear Homogenizer | Homogenizers | 1 | Ditambahkan → product-2011 | [sumber](https://www.dlabsci.com/productDetail?id=e497fc7bee77d235ef3320fb7ba5a849) |
| 311 | DS-500/1（18201331） | Accessories | 1 | Digabung → product-2016 | [sumber](https://www.dlabsci.com/productDetail?id=9431d7c91e0a1965d73c4179bdeb5fb2) |
| 312 | DS-500/2（18201332） | Accessories | 1 | Digabung → product-2016 | [sumber](https://www.dlabsci.com/productDetail?id=c0ef9d2296d1b0b056c6ce0897478fba) |
| 313 | DS-500/5（18900117） | Accessories | 1 | Digabung → product-2016 | [sumber](https://www.dlabsci.com/productDetail?id=4028902e481a109e7f4595c160f22a99) |

### Distilling

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 314 | RE100-CV Controlled Rotary Evaporator（Coming soon） | Digital Rotary Evaporator | 1 | Ditambahkan → product-2017 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=5cfb0e3e60cfca6414466b8bd94376d3) |
| 315 | DUC-10 High Precision Chiller（Coming Soon） | Low-Temperature Cooling Circulator | 1 | Ditambahkan → product-2024 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=b5eed368b0abb956f547fda5fdc62f55) |
| 316 | DCP-20 Low-Temperature Cooling Circulator | Low-Temperature Cooling Circulator | 1 | Ditambahkan → product-2027 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=703d3dc6a675b731389eb669164edf0e) |
| 317 | DCP-17 Low-Temperature Cooling Circulator | Low-Temperature Cooling Circulator | 1 | Ditambahkan → product-2026 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=1e1b9e732de318928b697c5ab968fb02) |
| 318 | DCP-5 Low-Temperature Cooling Circulator | Low-Temperature Cooling Circulator | 1 | Ditambahkan → product-2025 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=9a427be6f35e8f75aaf55212c92aea3b) |
| 319 | VC100 Vacuum Controller | Vacuum Controller | 1 | Ditambahkan → product-2028 | [sumber](https://www.dlabsci.com/productDetail?id=e3fd4ca2cb068fefcabd14711a9f1dc9) |
| 320 | RE200- Pro 20L Industrial Digital Rotary Evaporator | Digital Rotary Evaporator | 1 | Ditambahkan → product-2018 | [sumber](https://www.dlabsci.com/productDetail?id=1e9c87b0c355cdb01df17cb3e506ac04) |
| 321 | RE100-Pro Digital Rotary Evaporator | Digital Rotary Evaporator | 1 | Duplikat → product-1633 (BIOBASE "RE 100-Pro", model sama) | [sumber](https://www.dlabsci.com/productDetail?id=af49ca15961c2b317a492233121c0311) |
| 322 | RE100-S LED Digital Rotary Evaporator | Digital Rotary Evaporator | 1 | Ditambahkan → product-2019 | [sumber](https://www.dlabsci.com/productDetail?id=27f0d871447c3c46cb7160ffc0a16486) |
| 323 | RE500-E Pilot Scale Digital Control Rotary Evaporator | Digital Rotary Evaporator | 1 | Ditambahkan → product-2020 | [sumber](https://www.dlabsci.com/productDetail?id=1e7c2fa03eea668b0997c36cec60f70c) |
| 324 | RE1000-E Pilot Scale Digital Control Rotary Evaporator | Digital Rotary Evaporator | 1 | Ditambahkan → product-2021 | [sumber](https://www.dlabsci.com/productDetail?id=c4d817360c4d4ef2494565e1a8e532a1) |
| 325 | RE2000-E Pilot Scale Digital Control Rotary Evaporator | Digital Rotary Evaporator | 1 | Ditambahkan → product-2022 | [sumber](https://www.dlabsci.com/productDetail?id=f72817a12b730f1637aff9793d226a6a) |
| 326 | RE5000-E Pilot Scale Digital Control Rotary Evaporator | Digital Rotary Evaporator | 1 | Ditambahkan → product-2023 | [sumber](https://www.dlabsci.com/productDetail?id=36edf1ea2b6ad51d4ac0aac50f937424) |
| 327 | Regulator /Moisture（18900186） | Accessories | 1 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=74c82bea66b117c913535cb306d97c95) |
| 328 | C410 Chemistry-design diapharm pump | Vacuum Controller | 1 | Ditambahkan → product-2029 | [sumber](https://www.dlabsci.com/productDetail?id=03709c4b5590ff7492a764f0a3ca5b50) |
| 329 | Evaporation flask clip(red)（18900190） | Accessories | 1 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=8664610db7d06f96f857e3cb19b5e5dc) |
| 330 | Evaporation flask clip(green)（18900188） | Accessories | 1 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=be76a9af0498df7f3282e40b56a44c42) |
| 331 | Glassware-Evaporating flask | Accessories | 15 | Duplikat → product-1633 (BIOBASE Rotary Evaporator (New Design) RE 100-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=96c3e444290a8a317cab8fa5362e4cb0) |
| 332 | Glassware-Receiving flask | Accessories | 6 | Duplikat → product-1633 (BIOBASE Rotary Evaporator (New Design) RE 100-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=dbc9e275eaf0ac7f4d970d146ee5eb7d) |
| 333 | Glassware-Foam brake | Accessories | 2 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=ea55f971da5afb2206c718c52551e986) |
| 334 | Glassware-Distilling spider with 5 flasks(without flask) | Accessories | 2 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=d4a764ae732755a337970c44abb3a6ff) |
| 335 | Glassware-Glass axis tube | Accessories | 4 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=5699416ec9b2776a09075b8e8964c3d9) |
| 336 | Glassware-Connector | Accessories | 6 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=991655770b4cbbb93219b0f0121cf297) |
| 337 | Rotary Evaporator transparent  safety shield（18900744） | Accessories | 1 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=7e1739027c4bc8ed0b5ee5f7c4b2ff7d) |
| 338 | Flask holder-90mm(18204228) | Accessories | 1 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=60ad9721d06622631c437676ad947a65) |
| 339 | Rotary Evaporator  transparent safety shield-RE100-S（18204182） | Accessories | 1 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=f835951b29cb72e85126b6ab2311f269) |
| 340 | Evaporating flask | Accessories | 4 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=242ebf28001c6648b7502eb37ac9785b) |
| 341 | Receiving flask | Accessories | 4 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=8dac6fad5013ea3592803b2422f987d0) |
| 342 | Three way bottle | Accessories | 2 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=ca2589ae32e65330007c1a4fcc3f7e40) |
| 343 | Rotation Axis | Accessories | 2 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=85ccc80ce9cdd6d135a3dd56fa1c5d08) |
| 344 | Secondary condenser | Accessories | 3 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=a02f84e3b667737c9e173479a6df94c7) |
| 345 | Main condenser | Accessories | 4 | Digabung → product-2030 | [sumber](https://www.dlabsci.com/productDetail?id=6c4ce8f6304c35f4add28a5245bc7907) |

### Centrifuges

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 346 | D1008C Low Speed Centrifuge（Coming Soon） | Palm Micro Centrifuges | 2 | Ditambahkan → product-2032 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=3997c5abf6135cab3da595eac8813d2a) |
| 347 | D1524 High-speed Micro Centrifuge | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2034 | [sumber](https://www.dlabsci.com/productDetail?id=e292e68c1543f882f63694f30b191428) |
| 348 | DG1616R High Speed Refrigerated Centrifuge | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2038 | [sumber](https://www.dlabsci.com/productDetail?id=165beb60c17491a310fe1c3219ae5c4c) |
| 349 | DM0306 Low Speed centrifuge | Low-speed Centrifuges | 1 | Ditambahkan → product-2042 | [sumber](https://www.dlabsci.com/productDetail?id=165566779d6fc56bb6cef8b8a2b4ace1) |
| 350 | DG1616 High Speed Centrifuge | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2039 | [sumber](https://www.dlabsci.com/productDetail?id=0638ebc049f620ccaec73c17dc3dd35e) |
| 351 | A8-2P+A2-PCR8P+A2×5-0.5P（19202137） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=415d9da7541738d6538ce6d2ac5df8ec) |
| 352 | SR200（19400154） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=daaf2f8e3dcbe728d56b8d7376ae9fea) |
| 353 | AE6-50（19400290） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=32f16dc634a43d96b5d2bbadf447f20b) |
| 354 | A12-10P（19400289） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=12241f78e9f3daebfe10226962113b66) |
| 355 | AH6-15P（19400291） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=632a656e4538836db96f84c6125d2d62) |
| 356 | DM0612 Low-Speed Centrifuge（Coming Soon） | Low-speed Centrifuges | 1 | Ditambahkan → product-2049 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=cde39e0b4735ca719e0c229866d3dc40) |
| 357 | D2012S High Speed Micro Centrifuges | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2035 | [sumber](https://www.dlabsci.com/productDetail?id=092fa12d3025c6366bbcf4568e46eca8) |
| 358 | DM0412 Low Speed Centrifuge | Low-speed Centrifuges | 2 | Ditambahkan → product-2043 | [sumber](https://www.dlabsci.com/productDetail?id=b9e9d9e4c5b0b0b5bf11195f56fb30b4) |
| 359 | D2012 Plus High Speed Micro Centrifuges | High Speed Micro-Centrifuges | 1 | Duplikat → product-1240 (BIOBASE Mini High Speed Centrifuge D2012 plus) | [sumber](https://www.dlabsci.com/productDetail?id=6c4bc1f2734c7682a92c087c3006f290) |
| 360 | DM0424 Low Speed Centrifuge | Low-speed Centrifuges | 1 | Ditambahkan → product-2044 | [sumber](https://www.dlabsci.com/productDetail?id=a2322b1bb41dfe2554fb9872e882976f) |
| 361 | D1524R High Speed Refrigerated Centrifuge | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2037 | [sumber](https://www.dlabsci.com/productDetail?id=5a63e7aab3b4f8f52926059a70b5ab8a) |
| 362 | DM0408 Low Speed Centrifuge | Low-speed Centrifuges | 1 | Ditambahkan → product-2045 | [sumber](https://www.dlabsci.com/productDetail?id=7fd43e9133694a85d4464d86b37b03f8) |
| 363 | D3024 High Speed Centrifuge | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2036 | [sumber](https://www.dlabsci.com/productDetail?id=ab667b6ba5ef25d62ee359ae426a3bf8) |
| 364 | DM1424 High Speed Centrifuge | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2040 | [sumber](https://www.dlabsci.com/productDetail?id=61bcdb77ac7dea621e5026d890c90863) |
| 365 | DM0506 Low Speed Centrifuge | Low-speed Centrifuges | 1 | Ditambahkan → product-2046 | [sumber](https://www.dlabsci.com/productDetail?id=80d408a35b56eacc84e887b35c96576f) |
| 366 | DM1224 High Speed Centrifuge | High Speed Micro-Centrifuges | 1 | Ditambahkan → product-2041 | [sumber](https://www.dlabsci.com/productDetail?id=439b6a3971a7aea669665ab12f68f6b7) |
| 367 | DM0636 Low Speed Centrifuge | Low-speed Centrifuges | 1 | Ditambahkan → product-2047 | [sumber](https://www.dlabsci.com/productDetail?id=e26e910abb707bb938d886597f27945a) |
| 368 | DM0436E Low Speed Centrifuge | Low-speed Centrifuges | 1 | Ditambahkan → product-2048 | [sumber](https://www.dlabsci.com/productDetail?id=934fd6afdaa6b6d7916bde06f10cdc8f) |
| 369 | A18-2P（19400158） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=52310687ba6c04acd0373d378b9aae1f) |
| 370 | A4-PCR8（19400157） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=fe5b7700e87a4f4cbb2d50f618accce8) |
| 371 | A6-5VP（19400156） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=fe5c54a722f7f06d76bcb7d43d34aaaf) |
| 372 | A10P15 Adapters | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=08287b047c98738e0d261d74bb22d658) |
| 373 | Plug | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=fcbbe4ba2cb8014f7837d40c882bd895) |
| 374 | D1008 Low Speed Centrifuge | Palm Micro Centrifuges | 2 | Ditambahkan → product-2031 | [sumber](https://www.dlabsci.com/productDetail?id=0bc7ce2ef94f8801af71e23b794532e8) |
| 375 | A4-PCR8P （19201165） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=756b4846a2df0514aab7a7cf5511326f) |
| 376 | A8-2P（19201164） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=2616bf8a536deb74cbb823f0dcf8fdf3) |
| 377 | SA02P2（19400029） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=6ecb26a6ed2026598a074c02e049362d) |
| 378 | SA05P2（19400026） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=63ac2d1ea7f8c3264bc85849babf04a2) |
| 379 | A12-2P（19400010） | Accessories | 1 | Duplikat → product-1240 (BIOBASE Mini High Speed Centrifuge D2012 plus) | [sumber](https://www.dlabsci.com/productDetail?id=667fbe1bbeac53afea902126148200df) |
| 380 | A02P2（19500001） | Accessories | 1 | Duplikat → product-1240 (BIOBASE Mini High Speed Centrifuge D2012 plus) | [sumber](https://www.dlabsci.com/productDetail?id=0a81f67acbf85f21aea099a17a30c299) |
| 381 | A05P2（19500002） | Accessories | 1 | Duplikat → product-1240 (BIOBASE Mini High Speed Centrifuge D2012 plus) | [sumber](https://www.dlabsci.com/productDetail?id=b35455cd1a1e304d7cc690c0b66d0920) |
| 382 | AS24-2（19400069） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=bfa1a415a2f79c265f1e32bdcc13775e) |
| 383 | AS18-5   (round bottom)（19400073） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=edc5c4d80f9934da23038ef33485b2d7) |
| 384 | AS12-5V (cone bottom)（19400070） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=98e138f3e54fbe778040064c6143e3a1) |
| 385 | AS36-05（19400071） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=cafd20d1c1a489def0852520a7698383) |
| 386 | AS4-PCR8（19400072） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=e0292af32724a4333764101f5122a3bd) |
| 387 | A02P05（19500003） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=3167e957ac9c8b912e930736e0dac3cc) |
| 388 | A12-10P (round bottom)（19400068） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=ca1933bd51e9513a1ff9986df51a3ff0) |
| 389 | S6-15（19400082） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=dd6c6739cce64693d05f7fdb200d27ad) |
| 390 | S4-50（19400100） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=9e718a9765785d4e8e82aca1fa92a8d0) |
| 391 | A24-15P(19400101) | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=7c1b18f4b1556d4f401b4409d69c7511) |
| 392 | A8-15P（19400084） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=e3f0a6a6ffed5fd2cafc5a430e57d538) |
| 393 | A15P30（19500024） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=ea9401926f0c3d762f7daf86952c96ab) |
| 394 | A15P22 （19500021） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=ba404ab1761319cc978f6237a6f9c72a) |
| 395 | A5P17 （19500022） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=c51403752ba36de1d39d4865d84ffa43) |
| 396 | A2P17(Optional)（19500023） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=41f59730442344276d88f64b6328a534) |
| 397 | A6-50P (round bottom）（19100197） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=6a9eb0b944df03e837ccfaa486d20364) |
| 398 | S2-MP（19400062） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=7429d9853720c4b0a483075c28e5f58b) |
| 399 | AS12-PCR8（19400036） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=a27f4f0fca3949d3c5fcc39c023f6999) |
| 400 | AS30-2（19400034） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=0871d613bf217a6aa1dbe66c00186513) |
| 401 | AS60-2（19400037） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=be34bc28fedda34556a337c40363f302) |
| 402 | AS6-50V (cone bottom)（19400038） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=fdb3969a875c5ca07446ebb7a21ff5f4) |
| 403 | AS18-5V (cone bottom)（19400035） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=ed32e5fac8c315a8a5dd78c5fc7e3e36) |
| 404 | A8-50 (round bottom)（19400039） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=7f5de17d41fbd463b8626b4f4d2705cf) |
| 405 | A30-15 (round bottom)（19400040） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=158709f501fcf992f8a6e120cde28185) |
| 406 | SE4-100 (Standard accessory)（19400041） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=3013d307b0958c9d6b9f64bcb3e55d21) |
| 407 | 19400045 | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=160c89c677502b424e94790bc57aae6e) |
| 408 | 19400044 | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=acd72023c760117091bcf988c9fd62b1) |
| 409 | 19400043 | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=31e3e3ddff6037eb5580de2f31d0cb94) |
| 410 | 19400042 | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=e6dd8c5ff59391ad77891472afdb27a9) |
| 411 | FA12-2P(19400134) | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=389686bb0e1b5e45806b7263e3ddedae) |
| 412 | AC24（19400047） | Accessories | 1 | Digabung → product-2050 | [sumber](https://www.dlabsci.com/productDetail?id=809435eb55fe4802ebe20054c109b186) |
| 413 | D1012UA High Speed Micro Centrifuges | Palm Micro Centrifuges | 1 | Ditambahkan → product-2033 | [sumber](https://www.dlabsci.com/productDetail?id=3778700c40e463826d05957eda6d2ade) |

### Shaker&Mixing

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 414 | DMX-T6 Ultra Ultra-Quiet Smart Roller Mixer (Coming Soon) | Tube Rollers/Rotators/Rocking Rotators | 1 | Ditambahkan → product-2064 (Indent) | [sumber](https://www.dlabsci.com/productDetail?id=ea11819f9418e1dcd818da9428f287dc) |
| 415 | SK-O180-C Remote-Controlled Smart Destaining Shaker | Shakers | 1 | Ditambahkan → product-2055 | [sumber](https://www.dlabsci.com/productDetail?id=c319d943f28767adb6a3282df33b4fd1) |
| 416 | MX-S+ Digital Vortex Mixer | Vortex Mixers | 1 | Ditambahkan → product-2051 | [sumber](https://www.dlabsci.com/productDetail?id=3f1f3350f33338c747b6e8f5bd3561a9) |
| 417 | MX-Pro Infrared Digital Vortex Mixer | Vortex Mixers | 1 | Ditambahkan → product-2052 | [sumber](https://www.dlabsci.com/productDetail?id=ee000d59e449d208a7d9980b45e2cc49) |
| 418 | VT1.4 Ampoule/Tube accessories（18204566） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=f4c7b6c445403ecae09caf247c6124fb) |
| 419 | VT1.5 Erlenmeyer flask attachment（18204561） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=c9b28219e675167f3cf88856e4f2c996) |
| 420 | SK-O330-Pro Large Multifunctional Orbital Decolorizing Shaker | Shakers | 1 | Duplikat → product-1797 (BIOBASE Orbital and Linear Shaker SK-O330-Pro / SK-L330-Pro ) | [sumber](https://www.dlabsci.com/productDetail?id=7ecc197b90ad66a7eb1256362a74e104) |
| 421 | MX-RD-Pro LCD Digital Tube Rotator | Tube Rollers/Rotators/Rocking Rotators | 2 | Duplikat → product-1648 (BIOBASE Rotating Mixer BK-RD20 / MX-RD-E / MX-RD-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=b52d4ebc6488422d8b22fc445531a258) |
| 422 | MX-M Microplate Mixer | Microplate Mixers | 1 | Duplikat → product-1649 (BIOBASE Microplate Mixer MX-M) | [sumber](https://www.dlabsci.com/productDetail?id=17eae7f806177a203149e9a079ba93c4) |
| 423 | MX-S Variable speed Vortex Mixer | Vortex Mixers | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=b0d66c6eb9af57017104c3eec8bc2243) |
| 424 | SK-O180-Pro Multifunctional Orbital Decolorizing Shaker | Shakers | 1 | Duplikat → product-1797 (BIOBASE Orbital and Linear Shaker SK-O330-Pro / SK-L330-Pro ) | [sumber](https://www.dlabsci.com/productDetail?id=3b974da7e677559995efffd647007daa) |
| 425 | MX-RL-Pro LCD Digital Tube Rotator, Horizontal | Tube Rollers/Rotators/Rocking Rotators | 2 | Duplikat → product-1647 (BIOBASE Vertical Rotating Mixer BK-RL20 / MX-RL-E / MX-RL-Pr) | [sumber](https://www.dlabsci.com/productDetail?id=0e354bf90fedaf77fa3f242ae2984d15) |
| 426 | MX-F Fixed speed Vortex Mixer | Vortex Mixers | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=448638228114e22658e67300959cf98f) |
| 427 | VT1.3.12 Large Platform Multi-Specimen Test Tube Adapter | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=afc239638a0df603a36002ea4491845f) |
| 428 | SK-O330-M Orbital Decolorizing Shaker | Shakers | 1 | Ditambahkan → product-2056 | [sumber](https://www.dlabsci.com/productDetail?id=d675d7464d761d8253b154fd10fec03d) |
| 429 | MX-RD-E Effective affordable mixing | Tube Rollers/Rotators/Rocking Rotators | 1 | Duplikat → product-1648 (BIOBASE Rotating Mixer BK-RD20 / MX-RD-E / MX-RD-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=14b54963477569a6877a8ed2dfb2f398) |
| 430 | MX-E Economic Vortex Mixer | Vortex Mixers | 1 | Ditambahkan → product-2053 | [sumber](https://www.dlabsci.com/productDetail?id=417a4735e700c0bde6a89727497fe8fb) |
| 431 | SK-O180-S Intelligent Decolorizing Shaker (Multi-functional） | Shakers | 1 | Duplikat → product-1758 (BIOBASE Orbital Shaker SK-O180-S) | [sumber](https://www.dlabsci.com/productDetail?id=4b8b837ef2e27a5a99bf1e2bef06295d) |
| 432 | SK-L180-S Intelligent Linear Decolorizing Shaker | Shakers | 1 | Ditambahkan → product-2057 | [sumber](https://www.dlabsci.com/productDetail?id=724995ab4ed7ad477384cc15c476c238) |
| 433 | SK-O180-S Intelligent Decolorizing Shaker（Basic model） | Shakers | 1 | Duplikat → product-1758 (BIOBASE Orbital Shaker SK-O180-S) | [sumber](https://www.dlabsci.com/productDetail?id=8a457dd25e9324743e19696353150139) |
| 434 | MX-RL-E Economical Rotator | Tube Rollers/Rotators/Rocking Rotators | 1 | Duplikat → product-1647 (BIOBASE Vertical Rotating Mixer BK-RL20 / MX-RL-E / MX-RL-Pr) | [sumber](https://www.dlabsci.com/productDetail?id=5e29aa7f87f38866b7788383aaa87f80) |
| 435 | MX-C Cell Disruptor | Vortex Mixers | 1 | Ditambahkan → product-2054 | [sumber](https://www.dlabsci.com/productDetail?id=a058c91a546eb571029947a7b367346c) |
| 436 | SK-L330-Pro Large Multifunctional Linear Decolorizing Shaker | Shakers | 1 | Duplikat → product-1797 (BIOBASE Orbital and Linear Shaker SK-O330-Pro / SK-L330-Pro ) | [sumber](https://www.dlabsci.com/productDetail?id=af19c062e68dcd2768fd78e3f7992934) |
| 437 | SK-R30S-E Short Deck Rocking Rotator | Tube Rollers/Rotators/Rocking Rotators | 1 | Ditambahkan → product-2060 | [sumber](https://www.dlabsci.com/productDetail?id=65080c261b6a257a2fb8d3da025bcfda) |
| 438 | SK-L180-Pro Multifunctional Linear Decolorizing Shaker | Shakers | 1 | Duplikat → product-1797 (BIOBASE Orbital and Linear Shaker SK-O330-Pro / SK-L330-Pro ) | [sumber](https://www.dlabsci.com/productDetail?id=43bc917d03e1dde6f18723e1b0653360) |
| 439 | SK-R30L-E Long Deck Rocking Rotator | Tube Rollers/Rotators/Rocking Rotators | 1 | Ditambahkan → product-2061 | [sumber](https://www.dlabsci.com/productDetail?id=a6d73491b50c8cc367c7246eb7a83476) |
| 440 | SK-R330-Pro Large Multifunctional Transference Rocking  Shaker | Shakers | 1 | Duplikat → product-1820 (BIOBASE 3D and Rocking Shaker SK-D3309-Pro / SK-R330-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=f29f2f06b51567debc59ca4930631c9f) |
| 441 | SK-R30D-E Long Deck Double Layer Rocking Rotator | Tube Rollers/Rotators/Rocking Rotators | 1 | Ditambahkan → product-2062 | [sumber](https://www.dlabsci.com/productDetail?id=e92514883e8a53a47f5ae78fed6c1c9c) |
| 442 | SK-R1807-S Intelligent Transference Decolorizing Shaker | Shakers | 1 | Ditambahkan → product-2058 | [sumber](https://www.dlabsci.com/productDetail?id=9c2feb7fc2cb7462a89f255b51ed763f) |
| 443 | MX-T6-Pro LCD Digital Tube Roller | Tube Rollers/Rotators/Rocking Rotators | 1 | Duplikat → product-1650 (BIOBASE Laboratory Roller Mixer MX-T6-S / MX-T6-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=3111fd5761809d888cf2a90f211c134d) |
| 444 | SK-D1810-S Intelligent 3D Shaker | Shakers | 1 | Ditambahkan → product-2059 | [sumber](https://www.dlabsci.com/productDetail?id=312a8fcdc71d342fe3620041020907ff) |
| 445 | SK-D3309-Pro Large Multifunctional 3D Shaker | Shakers | 1 | Duplikat → product-1820 (BIOBASE 3D and Rocking Shaker SK-D3309-Pro / SK-R330-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=9e7bea63cf5fa4660079a3a5dbe852e6) |
| 446 | MX-T6-S+ Standard tube roller | Tube Rollers/Rotators/Rocking Rotators | 1 | Ditambahkan → product-2063 | [sumber](https://www.dlabsci.com/productDetail?id=22c1e00d7156245f1605611335079522) |
| 447 | VT1.1 Standard top(Default) （18900034） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=28197b5d6fcafca63dd611595729f1be) |
| 448 | VT1.2 Tube holding rod （18900044 ） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=d840b13b52646a2710e59c77eb28eac7) |
| 449 | VT1.3 Universal top plate（18900505） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=83a06e4d34b876266701222863a41c70) |
| 450 | VT1.3.1 tube adapter（18900020） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=2f83488a2f67d8a744cf869bd3db9a4f) |
| 451 | VT1.3.3 tube adapter（18900022） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=a27885f28568259381c20d90c8bb63f4) |
| 452 | VT1.3.4 tube adapter（18900023） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=73ab8d7bd87c3088f0c5f9dfc8efe607) |
| 453 | VT1.3.5 tube adapter（.18900024） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=a7753e6f1a6fe3ea4a427c862a2798b8) |
| 454 | VT1.3.7 vacuum chuck（18900158） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=389b129be5b7b03ae424d16f774301cb) |
| 455 | PS1.1 Universal top plate（18900067） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=6d800b8757c0f6cedcd2b15e75b6d96e) |
| 456 | PS1.0 Microplate clamp（18204342） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=8d18da67899563390ff12828f65dcafb) |
| 457 | PS1.3 Double microplate clamps（18204341） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=0d5cd617805a0a7d704646dc3f019db9) |
| 458 | VT1.3.2 tube adapter（18900021） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=873163f591c735f097ae0318d9aa40e3) |
| 459 | VT1.3.6 Platform pad（18900043） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=06f9d55781f63a39c71f0f890ebbaa23) |
| 460 | Disk Accessories Type-1（18900160） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=063cb7175b402b0416e221cec368dec5) |
| 461 | Disk Accessories Type-2（18900161） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=78d3ceee923685d03fd74038f8ca561f) |
| 462 | Disk Accessories Type-3（18900162） | Accessories （Mixer） | 1 | Duplikat → product-1648 (BIOBASE Rotating Mixer BK-RD20 / MX-RD-E / MX-RD-Pro) | [sumber](https://www.dlabsci.com/productDetail?id=c32158c18726d5d78763d326f969916c) |
| 463 | Disk support rods（18900140） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=d0434915e4e67258104df4b0e30ba16c) |
| 464 | Rotisserie Accessory Type-1（18900142） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=6cf581cab9f7c6ab10b021595af98966) |
| 465 | Rotisserie Accessory Type-2（18900143） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=496cb3cb300c0653bcec07bfe6f50de2) |
| 466 | Rotisserie Accessory Type-3(18900144) | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=67e9ad7b1f317ddd09b52146fd6f1ada) |
| 467 | Rotisserie Accessory Type-4 （18900145） | Accessories （Mixer） | 1 | Duplikat → product-1647 (BIOBASE Vertical Rotating Mixer BK-RL20 / MX-RL-E / MX-RL-Pr) | [sumber](https://www.dlabsci.com/productDetail?id=345004e4457dffe88ff308cbb8ce3eab) |
| 468 | Rotisserie Accessory Type-5（18900146） | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=ba935e4df6757cf208dcd976b7d60156) |
| 469 | Rotisserie Accessory Type-6（18900147） | Accessories （Mixer） | 1 | Duplikat → product-1647 (BIOBASE Vertical Rotating Mixer BK-RL20 / MX-RL-E / MX-RL-Pr) | [sumber](https://www.dlabsci.com/productDetail?id=e5d20dab4490d62daf141a4d9079a1c8) |
| 470 | Plastic Clips | Accessories （Mixer） | 1 | Digabung → product-2065 | [sumber](https://www.dlabsci.com/productDetail?id=0ed98319e0c318ef93c733dfd933f031) |
| 471 | Silicone mattress for 16(18202835) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=047cc67b457afcf47ee61e412dba1539) |
| 472 | SK330.5(18900155) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=ab9634e5bc02d771e974b255d389297e) |
| 473 | Silicone mattress for 10(18202852) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=724d15b68e974b00833f7b71f2a86d1a) |
| 474 | Silicone mattress for 6(18202846) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=923b0c043bb61c22514786fb1694818f) |
| 475 | Silicone mattress for 4(18202853) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=034157ea2303af1925ef091ffead3dac) |
| 476 | SK180.4(18900185) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=140e5c0a05e545c3962a9e63b5511385) |
| 477 | SK-O330-M(18900869) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=e67de34153eb9c6f1522c3c3c7726668) |
| 478 | SK330.1(18900027) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=b0a6fd764c365a52dd5a48a556f4ea51) |
| 479 | SK330.3(18900040) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=d63c1708c547cecded0bea26ff6ee923) |
| 480 | SK180.1(18900025) | Accessories（shakers） | 1 | Duplikat → product-1758 (BIOBASE Orbital Shaker SK-O180-S) | [sumber](https://www.dlabsci.com/productDetail?id=767e77b71ffb789d79550a697f85d97d) |
| 481 | SK180.3(18900038) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=8cfbd8262c1966a45f5cbb81086c4cbc) |
| 482 | Bar for SK330.1(18900036) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=cd76aa0e83cb0b9bce9343fe7f16b970) |
| 483 | Bar for SK180.1(18900037) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=a351c2513118463862e171651c872367) |
| 484 | Connect sticks  for double dishes shaker(18900280) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=9cd98f9158898629ea17ea374df5553a) |
| 485 | SK330.2(18900028) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=a8e0ba870ce29c9bf200f0560e240b77) |
| 486 | SK180.2(18900026) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=138d3fd9c81307ad5db6428c0f00674c) |
| 487 | Fixing clip for  flask volume  25mL(18900029) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=63a3a668d6ab7edb17939ec9f7d923d7) |
| 488 | Fixing clip for  flask volume  50mL(18900030) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=c64e0f15dd1eed3ceba08104a8f85629) |
| 489 | Fixing clip for  flask volume  100mL(18900031) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=19906fc29c1c77b451cc8493b09869fb) |
| 490 | Fixing clip for  flask volume  200/250mL(18900032) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=96da1285f1a4381d4c02b1ed426fb198) |
| 491 | Fixing clip for  flask volume  500mL(18900033) | Accessories（shakers） | 1 | Digabung → product-2066 | [sumber](https://www.dlabsci.com/productDetail?id=6c6ad2fbc8ffaecb38ea5e0ce9945c61) |
| 492 | VT1.3.11 Various Specification tube adapter (18900862) | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=6c33f77cc402bdf9c980777a99cb1c01) |
| 493 | VT1.3.10 tube adapter（18900855） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=9189410c4987278e72eee83bc3bacfcf) |
| 494 | VT1.3.9 PCR tube adapter（18204185） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=06b7cecd1beec89b38196dd9869ab0da) |
| 495 | PS1.2 Microplate clamp（18204340） | Accessories （Mixer） | 1 | Duplikat → product-1649 (BIOBASE Microplate Mixer MX-M) | [sumber](https://www.dlabsci.com/productDetail?id=2372173b046d2d1014f86fc140424061) |
| 496 | VT1.3.8 tube adapter（18900395） | Accessories （Mixer） | 1 | Duplikat → product-1637 (BIOBASE Vortex Mixer MX-S / MX-F) | [sumber](https://www.dlabsci.com/productDetail?id=628bb88565fff139586276e295802215) |

### PCR

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 497 | TC1000-S+ Thermal Cycler Standard | Thermal Cycler | 1 | Ditambahkan → product-2067 | [sumber](https://www.dlabsci.com/productDetail?id=efbb17b7459c6bc739644b387467889f) |
| 498 | TC1000-G-Pro Thermal Cycler Gradient | Thermal Cycler | 1 | Ditambahkan → product-2068 | [sumber](https://www.dlabsci.com/productDetail?id=46f1b0913a2e4c69fb38748a73a654fe) |
| 499 | TC2000-G1/G2/G3 Thermal Cycler Gradient | Thermal Cycler | 3 | Ditambahkan → product-2069 | [sumber](https://www.dlabsci.com/productDetail?id=bc82e047e1722f684b4c335f35bcdf91) |

### Electrophoresis

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 500 | DEP-600/600HC/300/300HC Electrophoresis power supplies | Electrophoresis power supplies | 4 | Ditambahkan → product-2070 | [sumber](https://www.dlabsci.com/productDetail?id=22b98e1e2492300a816adcf9644d9672) |
| 501 | DL-Mini01 Vertical electrophoresis tank (double plate) | electrophoresis tank | 1 | Ditambahkan → product-2071 | [sumber](https://www.dlabsci.com/productDetail?id=a2c88fbf2e25a9221ead59f5bd97651c) |
| 502 | DL-Mini04 Vertical electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2072 | [sumber](https://www.dlabsci.com/productDetail?id=5cadfb10be1e060aa99cbd090486af3f) |
| 503 | DL-ZY02 Transfer electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2073 | [sumber](https://www.dlabsci.com/productDetail?id=ed9b1a3ba69d4ac33c0f22503970c1bf) |
| 504 | DL-ZY03 Transfer electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2074 | [sumber](https://www.dlabsci.com/productDetail?id=ddbb170496ca9671427127785e4010d1) |
| 505 | DL-ZY04 Transfer electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2075 | [sumber](https://www.dlabsci.com/productDetail?id=ff2c5bea58ebfc5c538cdaa92d04facc) |
| 506 | DL-SUB01 Horizontal electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2076 | [sumber](https://www.dlabsci.com/productDetail?id=886ffb5a6d298a3f20abb28529d9bdb0) |
| 507 | DL-SUB02 Multi-functional horizontal electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2077 | [sumber](https://www.dlabsci.com/productDetail?id=9bbc5cf4fed2ba59d17ec50c700df7e5) |
| 508 | DL-SUB03 Multi-functional horizontal electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2078 | [sumber](https://www.dlabsci.com/productDetail?id=11821b10f4a5b05bd3733262f49878db) |
| 509 | DL-SUB03+ Multi-functional blue light integrated horizontal electrophoresis tank | electrophoresis tank | 1 | Ditambahkan → product-2079 | [sumber](https://www.dlabsci.com/productDetail?id=1e24e58879a5385379c37450f29859d8) |

### Spectrophotometer

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 510 | SP-V1000 Visible Spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2080 | [sumber](https://www.dlabsci.com/productDetail?id=28499a8f044f36ab0d22a16d10c3292a) |
| 511 | SP-UV1000 UV-visible Spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2081 | [sumber](https://www.dlabsci.com/productDetail?id=237201f6f1f025fc368fc41ea96eaee0) |
| 512 | SP-V1100 Visible Spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2082 | [sumber](https://www.dlabsci.com/productDetail?id=e289973c717ee55639557fe0a43adb46) |
| 513 | SP-UV1100 UV-visible Spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2083 | [sumber](https://www.dlabsci.com/productDetail?id=d792f80fe222774de1f398a0fec80fda) |
| 514 | SP-UV2101 Touch screen single beam  Visible spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2084 | [sumber](https://www.dlabsci.com/productDetail?id=e44875b6ec0540d7aa1b3ea65a644b30) |
| 515 | SP-UV2102 Touch screen single beam UV  Vis spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2085 | [sumber](https://www.dlabsci.com/productDetail?id=7aa49e9bcd6b55f4fa743dd49375d25a) |
| 516 | SP-UV3101 Touch screen double beam  UV Vis spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2086 | [sumber](https://www.dlabsci.com/productDetail?id=cd835dd3d3e94ceaea59fab71e011664) |
| 517 | SP-UV3102 Touch screen double beam  UV Vis spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2087 | [sumber](https://www.dlabsci.com/productDetail?id=f27ddefabbe15c2c02b51498567c4213) |
| 518 | SP-XUV5101 Touch screen xenon lamp double  beam UV Vis spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2088 | [sumber](https://www.dlabsci.com/productDetail?id=3d2f1d87fb62bb835e3b672df7119dcb) |
| 519 | SP-XUV5102 Touch screen xenon lamp  double beam UV Vis  spectrophotometer | Spectrophotometer | 1 | Ditambahkan → product-2089 | [sumber](https://www.dlabsci.com/productDetail?id=fcdc10c5f2220756713abfca30f3db1f) |

### Electrochemistry

| # | Halaman sumber | Subkategori sumber | Varian | Status | URL |
|---|---|---|---|---|---|
| 520 | Pocket Testers | Pocket Testers | 4 | Ditambahkan → product-2090 | [sumber](https://www.dlabsci.com/productDetail?id=008478bb23aa4edcc6a758cbe5d49c8b) |
| 521 | Pocket Testers(Bluetooth) | Pocket Testers | 4 | Ditambahkan → product-2091 | [sumber](https://www.dlabsci.com/productDetail?id=d019f34c47b5156c0429ba19200671cd) |
| 522 | Portable Meters(Single parameter) | Portable Meters | 5 | Ditambahkan → product-2092 | [sumber](https://www.dlabsci.com/productDetail?id=877d5bd2c59c78570bda0e9cbfbb3da3) |
| 523 | Portable Meters(Multi parameter) | Portable Meters | 5 | Ditambahkan → product-2093 | [sumber](https://www.dlabsci.com/productDetail?id=0df38887794ab845ae4152736a08fa5b) |
| 524 | BENCHTOP-Classical series（Single parameter） | Benchtop Analyzer | 3 | Ditambahkan → product-2094 | [sumber](https://www.dlabsci.com/productDetail?id=04e3eff88985e94563a859096864caf3) |
| 525 | BENCHTOP-Classical series（Multi parameter） | Benchtop Analyzer | 4 | Ditambahkan → product-2095 | [sumber](https://www.dlabsci.com/productDetail?id=919783424321176a13a9d0ef37cb6bd9) |
| 526 | BENCHTOP - Touch screen（Single parameter） | Benchtop Analyzer | 3 | Ditambahkan → product-2096 | [sumber](https://www.dlabsci.com/productDetail?id=878c1e97e2daa7f66ec5c6146b099689) |
| 527 | BENCHTOP - Touch screen（Multi parameter） | Benchtop Analyzer | 4 | Ditambahkan → product-2097 | [sumber](https://www.dlabsci.com/productDetail?id=b14a029be313365f5f50a09abdb99b84) |
