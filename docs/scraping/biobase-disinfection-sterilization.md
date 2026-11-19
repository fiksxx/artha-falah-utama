# Integrasi BIOBASE – Disinfection and Sterilization Equipments

Sumber: https://www.biobase.com/product-list/disinfection-and-sterilization-equipments
Tanggal scraping: 10 November 2026 · Brand: BIOBASE (`brand-03`)

## Ringkasan

| Item | Jumlah |
|---|---|
| Halaman produk ditemukan di kategori sumber (seluruh halaman paginasi) | 61 |
| Produk berhasil ditambahkan ke katalog | 57 (`product-1028` s.d. `product-1084`) |
| Model/varian yang tercakup di 57 produk tersebut | 155 |
| Halaman duplikat yang dilewati | 4 |
| Produk gagal diproses | 0 |
| Duplikat terhadap katalog lama (termasuk 126 produk BIOBASE klinis) | 0 |

Pembagian kategori (berdasarkan fungsi, bukan nama kategori situs sumber):

- **Alat Lab › Sterilisasi** – 27 produk (autoklaf vertikal/horizontal/portable/benchtop/biosafety, hot air sterilizer, glass bead, infrared sterilizer, kabinet UV/ozon).
- **Alat Kesehatan › Alat Sterilisasi Medis** – 24 produk (sterilisator udara UV/plasma/ozon, troli UV, sterilisator H₂O₂, robot disinfeksi, sterilisator tempat tidur, washer disinfector medis, autoklaf CSSD, sterilisator EO, autoklaf + penghancur limbah medis, alat disinfeksi personal).
- **Alat Lab › Alat Laboratorium Umum** – 6 produk (glassware washer laboratorium, pencuci kandang hewan, pencuci botol minum).

## Keputusan varian

Model dalam satu halaman sumber yang berbagi desain dan tabel spesifikasi yang sama (mis. BKQ-B50II s.d. BKQ-B200II) digabung menjadi **satu produk**; nilai per model ditulis berurutan dipisah " / " pada spesifikasi. Halaman sumber berbeda dengan seri berbeda (mis. HAS-T II vs HAS-T I, BKM-K18B vs BKM-K18BE vs BKM-K18N) dijadikan produk terpisah karena spesifikasinya berbeda.

## Perubahan file

- `src/lib/data/products.ts` – 57 produk baru di array terpisah `biobaseDisinfectionSeeds`, digabung setelah `productSeeds` (urutan katalog lama tidak berubah; tidak ada produk lama yang diubah/dihapus).
  Array terpisah diperlukan karena satu array literal berisi ±1.000+ objek memicu galat TypeScript TS2590 ("union type too complex"). Batch berikutnya sebaiknya juga dibuat sebagai array sendiri.
- `src/lib/data/category-pages.ts` – teks pengantar: kategori Alat Kesehatan, subkategori Sterilisasi & Alat Laboratorium Umum diperbarui; pengantar baru untuk subkategori Alat Sterilisasi Medis.
- `scripts/data/biobase-disinfection-assets.json` – manifest 57 gambar resmi.
- `scripts/download-biobase-assets.mjs` – hanya mengunduh gambar; membaca semua `scripts/data/biobase-*-assets.json` (bisa disaring dengan argumen, mis. `disinfection`).

## Aset

Gambar: foto utama galeri resmi (800×800 px; BK-LW P series 640×640 px — tidak tersedia yang lebih besar), disimpan sebagai `public/images/products/product-<id>.jpg`. Seluruh 57 URL gambar sudah diverifikasi dapat dimuat.
Brosur: tidak diunduh (keputusan 10 November 2026), sehingga produk kategori ini tidak menampilkan tombol "Download Brochure".

Jalankan dari root proyek:

```
node scripts/download-biobase-assets.mjs disinfection
```

## Pengujian

- `tsc --noEmit` (strict) atas seluruh modul data & katalog: lulus.
- Total produk 1.067 (sebelumnya 1.010); BIOBASE 183. Tidak ada ID atau slug ganda.
- Pencarian: "BKQ-B50II", "bkqb50ii", "BKEO2C-135", "glass bead", "washer disinfector", "sterilisator udara" menemukan produk baru; pencarian produk lama (mis. "pipet") tidak berubah.
- Filter: brand BIOBASE (183), BIOBASE + Alat Sterilisasi Medis (24), Alat Lab › Sterilisasi (69), tipe "Benchtop Class B Autoclave" (7); filter brand lama (Infitek 825) tetap.
- Halaman kategori/subkategori: Sterilisasi 69, Alat Laboratorium Umum 53, Alat Sterilisasi Medis 24 (kini mendapat halaman sendiri).

## Daftar produk yang diintegrasikan

| ID | Nama | Model | Kategori | Tipe | Sumber |
|---|---|---|---|---|---|
| product-1028 | Portable Autoclave BKM-P18 / BKM-P24 Series | BKM-P18I / BKM-P18II / BKM-P18III / BKM-P24I / BKM-P24II / BKM-P24III | Alat Lab › Sterilisasi | Portable Autoclave | #0 |
| product-1029 | Vertical Autoclave BKQ-L Series | BKQ-L60 / BKQ-L80 / BKQ-L100 / BKQ-L120 | Alat Lab › Sterilisasi | Vertical Autoclave | #1 |
| product-1030 | Horizontal Pulse Vacuum Autoclave BKQ-Z150H / Z200H / Z300H / Z360H | BKQ-Z150H / BKQ-Z200H / BKQ-Z300H / BKQ-Z360H | Alat Lab › Sterilisasi | Horizontal Pulse Vacuum Autoclave | #2 |
| product-1031 | Vertical Autoclave 50L BKQ-Z50E / BKQ-B50E | BKQ-Z50E / BKQ-B50E | Alat Lab › Sterilisasi | Vertical Autoclave | #3 |
| product-1032 | Table Top Class B Autoclave BKM-Z45B / BKM-Z60B / BKM-Z80B | BKM-Z45B / BKM-Z60B / BKM-Z80B | Alat Lab › Sterilisasi | Benchtop Class B Autoclave | #4 |
| product-1033 | UV Disinfection Trolley ZY-II-ZW65D17W / ZY-II-ZW120D17W / MF-II-ZW30S19W | ZY-II-ZW65D17W / ZY-II-ZW120D17W / MF-II-ZW30S19W | Alat Kesehatan › Alat Sterilisasi Medis | UV Disinfection Trolley | #5 |
| product-1034 | Vertical Autoclave BKQ-B II Series | BKQ-B50II / BKQ-B75II / BKQ-B100II / BKQ-B120II / BKQ-B150II / BKQ-B200II | Alat Lab › Sterilisasi | Vertical Autoclave | #6 |
| product-1035 | Vertical Sterilization Autoclave BKQ-Z I Series | BKQ-Z30I / BKQ-Z50I / BKQ-Z75I / BKQ-Z100I | Alat Lab › Sterilisasi | Vertical Autoclave | #7 |
| product-1036 | Biosafety Autoclave BKQ-B BL Series | BKQ-B50BL / BKQ-B75BL / BKQ-B100BL / BKQ-B120BL | Alat Lab › Sterilisasi | Biosafety Autoclave | #8 |
| product-1037 | Vertical Pressure Autoclave BKQ-B50L / BKQ-B75L | BKQ-B50L / BKQ-B75L | Alat Lab › Sterilisasi | Vertical Autoclave | #9 |
| product-1038 | Vertical Autoclave BKQ-B I Series | BKQ-B50I / BKQ-B75I / BKQ-B100I / BKQ-B120I | Alat Lab › Sterilisasi | Vertical Autoclave | #10 |
| product-1039 | Horizontal Cylindrical Pressure Autoclave BKQ-H Series | BKQ-H150 / BKQ-H200 / BKQ-H300 / BKQ-H400 | Alat Lab › Sterilisasi | Horizontal Autoclave | #11 |
| product-1040 | Washer Disinfector (Lab Automatic Glassware Washer) BKX-CQ Series | BKX-CQS-120 / BKX-CQZ-120 / BKX-CQS-220 / BKX-CQS-320 | Alat Lab › Alat Laboratorium Umum | Automatic Glassware Washer | #12 |
| product-1041 | Lab Automatic Glassware Washer BK-LW P Series | BK-LW100P / BK-LW200Pro / BK-LW300P / BK-LW360 | Alat Lab › Alat Laboratorium Umum | Automatic Glassware Washer | #13 |
| product-1042 | Vertical Pulse Vacuum Autoclave BKQ-B50V / BKQ-B75V / BKQ-B100V | BKQ-B50V / BKQ-B75V / BKQ-B100V | Alat Lab › Sterilisasi | Vertical Class B Autoclave | #14 |
| product-1043 | Hot Air Sterilizer BJPX-SH Series | BJPX-SH23 / BJPX-SH55 / BJPX-SH88 / BJPX-SH105 / BJPX-SH140 / BJPX-SH200 | Alat Lab › Sterilisasi | Hot Air Sterilizer | #15 |
| product-1044 | Atomizing Disinfection Robot BKS-Y-800 | BKS-Y-800 | Alat Kesehatan › Alat Sterilisasi Medis | Disinfection Robot | #16 |
| product-1045 | Ozone UV Sterilization Cabinet BJPX-SVO60 / BJPX-SVO80 | BJPX-SVO60 / BJPX-SVO80 | Alat Lab › Sterilisasi | UV Sterilization Cabinet | #17 |
| product-1046 | UV Sterilization Cabinet BJPX-SVO200 / BJPX-SV200 | BJPX-SVO200 / BJPX-SV200 | Alat Lab › Sterilisasi | UV Sterilization Cabinet | #18 |
| product-1047 | H₂O₂ Nebulizer Sterilizer BKX-G100 | BKX-G100 | Alat Kesehatan › Alat Sterilisasi Medis | Hydrogen Peroxide Sterilizer | #19 |
| product-1048 | UV Air Sterilizer (Mobile) BK-Y / BKB-Y-800 Series | BK-Y-600 / BK-Y-800 / BK-Y-1000 / BK-Y-1300 / BKB-Y-800 | Alat Kesehatan › Alat Sterilisasi Medis | Air Sterilizer | #20 |
| product-1049 | Large Horizontal Autoclave BKQ-Z450H / BKQ-Z650H | BKQ-Z450H / BKQ-Z650H | Alat Lab › Sterilisasi | Horizontal Pulse Vacuum Autoclave | #21 |
| product-1050 | Vertical Autoclave BKQ-B J Series | BKQ-B50J / BKQ-B75J / BKQ-B100J / BKQ-B120J | Alat Lab › Sterilisasi | Vertical Autoclave | #22 |
| product-1051 | Bed Unit Ozone Sterilizer ZY-Y-CY5G | ZY-Y-CY5G | Alat Kesehatan › Alat Sterilisasi Medis | Bed Unit Sterilizer | #23 |
| product-1052 | Table Top Autoclave Class N BKM-K18N / BKM-K23N | BKM-K18N / BKM-K23N | Alat Lab › Sterilisasi | Benchtop Class N Autoclave | #24 |
| product-1053 | UV Air Sterilizer (Mobile) BKB-G-1600 / ZY-Y-800 | BKB-G-1600 / ZY-Y-800 | Alat Kesehatan › Alat Sterilisasi Medis | Air Sterilizer | #25 |
| product-1054 | Hydrogen Peroxide Sterilizer ZY-G-GY15 | ZY-G-GY15 | Alat Kesehatan › Alat Sterilisasi Medis | Hydrogen Peroxide Sterilizer | #26 |
| product-1055 | Table Top Autoclave Class B BKMZA / BKMZB | BKMZA / BKMZB | Alat Lab › Sterilisasi | Benchtop Class B Autoclave | #27 |
| product-1056 | Table Top Full-automatic Glassware Washer BK-LW60 | BK-LW60 | Alat Lab › Alat Laboratorium Umum | Automatic Glassware Washer | #28 |
| product-1057 | Automatic Animal Cage Washer BKCW-1500 / BKCW-1500Z | BKCW-1500 / BKCW-1500Z | Alat Lab › Alat Laboratorium Umum | Animal Cage Washer | #29 |
| product-1058 | Automatic Drinking Bottle Washer BK-CW330 / BK-CW330Z | BK-CW330 / BK-CW330Z | Alat Lab › Alat Laboratorium Umum | Bottle Washer | #30 |
| product-1059 | Washer Disinfector (Double Door) BK-LW220D / BK-LW320D / BK-LW420D | BK-LW220D / BK-LW320D / BK-LW420D | Alat Kesehatan › Alat Sterilisasi Medis | Washer Disinfector | #31 |
| product-1060 | Washer Disinfector BK-LW120 / BK-LW220 / BK-LW320 | BK-LW120 / BK-LW220 / BK-LW320 | Alat Kesehatan › Alat Sterilisasi Medis | Washer Disinfector | #32 |
| product-1061 | Full-automatic Glassware Washer BK-LW200A | BK-LW200A | Alat Lab › Alat Laboratorium Umum | Automatic Glassware Washer | #33 |
| product-1062 | Table Top Autoclave Class N BKX-T18E / BKX-T23E | BKX-T18E / BKX-T23E | Alat Lab › Sterilisasi | Benchtop Class N Autoclave | #34 |
| product-1063 | Glass Bead Sterilizer GBS300-L / GBS300-H | GBS300-L / GBS300-H | Alat Lab › Sterilisasi | Glass Bead Sterilizer | #35 |
| product-1064 | Bed Unit Ozone Sterilizer BKCDW-Y-3G | BKCDW-Y-3G | Alat Kesehatan › Alat Sterilisasi Medis | Bed Unit Sterilizer | #36 |
| product-1065 | Table Top Class B Autoclave BKM-K18B / BKM-Z18B / BKM-K23B / BKM-Z23B | BKM-K18B / BKM-Z18B / BKM-K23B / BKM-Z23B | Alat Lab › Sterilisasi | Benchtop Class B Autoclave | #37 |
| product-1066 | Intelligent Induction Sterilizer U6 | U6 | Alat Kesehatan › Alat Sterilisasi Medis | Hand Sanitizer Dispenser | #38 |
| product-1067 | Hand-held UV Disinfection Stick BK-UVC-01Z | BK-UVC-01Z | Alat Kesehatan › Alat Sterilisasi Medis | UV Disinfection Stick | #39 |
| product-1068 | Household UV Air Sterilizer BK-Y-300 | BK-Y-300 | Alat Kesehatan › Alat Sterilisasi Medis | Air Sterilizer | #40 |
| product-1069 | Mobile Plasma Air Sterilizer BKB-Y-800-D / BK-Y-1000-D / BKB-G-1600-D | BKB-Y-800-D / BK-Y-1000-D / BKB-G-1600-D | Alat Kesehatan › Alat Sterilisasi Medis | Plasma Air Sterilizer | #41 |
| product-1070 | Plasma Air Sterilizer (Wall Mounted) BKZII-B-800-D / 1000-D / 1300-D | BKZII-B-800-D / BKZII-B-1000-D / BKZII-B-1300-D | Alat Kesehatan › Alat Sterilisasi Medis | Plasma Air Sterilizer | #42 |
| product-1071 | Ozone Air Sterilizer BKCY-Y-20G / BKCY-B-20G | BKCY-Y-20G / BKCY-B-20G | Alat Kesehatan › Alat Sterilisasi Medis | Ozone Air Sterilizer | #43 |
| product-1072 | UV Air Sterilizer (Wall Mounted) BKZII-B-800 / 1000 / 1200 / BKS-B-600 | BKZII-B-800 / BKZII-B-1000 / BKZII-B-1200 / BKS-B-600 | Alat Kesehatan › Alat Sterilisasi Medis | Air Sterilizer | #44 |
| product-1073 | Integrated Autoclave with Shredder BK-PS50 | BK-PS50 | Alat Kesehatan › Alat Sterilisasi Medis | Medical Waste Autoclave Shredder | #45 |
| product-1074 | Class B Series Autoclave BKM-K18BE / BKM-K23BE | BKM-K18BE / BKM-K23BE | Alat Lab › Sterilisasi | Benchtop Class B Autoclave | #46 |
| product-1075 | Infrared Sterilizer BK-HM35 / BK-HM15 | BK-HM35 / BK-HM15 | Alat Lab › Sterilisasi | Infrared Loop Sterilizer | #47 |
| product-1076 | Hot Air Sterilizer HAS-T30II / HAS-T70II / HAS-T140II / HAS-T240II | HAS-T30II / HAS-T70II / HAS-T140II / HAS-T240II | Alat Lab › Sterilisasi | Hot Air Sterilizer | #52 |
| product-1077 | Hot Air Sterilizer HAS Series HAS-T50I / HAS-T70I / HAS-T105I / HAS-T200I | HAS-T50I / HAS-T70I / HAS-T105I / HAS-T200I | Alat Lab › Sterilisasi | Hot Air Sterilizer | #53 |
| product-1078 | Plasma Air Sterilizer (Wall Mounted) BK-B-1000-D | BK-B-1000-D | Alat Kesehatan › Alat Sterilisasi Medis | Plasma Air Sterilizer | #54 |
| product-1079 | UV Air Sterilizer (Floor Standing) BK-G-1200 | BK-G-1200 | Alat Kesehatan › Alat Sterilisasi Medis | Air Sterilizer | #55 |
| product-1080 | Air Sterilizer (Wall Mounted) BK-B-600 / BK-B-800 / BK-B-1000 | BK-B-600 / BK-B-800 / BK-B-1000 | Alat Kesehatan › Alat Sterilisasi Medis | Air Sterilizer | #56 |
| product-1081 | Large Steam Autoclave Medical Sterilizing Machine BKQ-D/S Series | BKQ-140 / BKQ-240 / BKQ-350 / BKQ-650 / BKQ-810 / BKQ-990 / BKQ-1200 / BKQ-1500 (varian D, DD, S, SD) | Alat Kesehatan › Alat Sterilisasi Medis | Pulse Vacuum Steam Sterilizer | #57 |
| product-1082 | Portable LED UV Sterilization Bag BK-UVC-01N | BK-UVC-01N | Alat Kesehatan › Alat Sterilisasi Medis | UV Sterilization Bag | #58 |
| product-1083 | Ethylene Oxide (EO) Sterilizer BKEO2C-135 / BKEO2C-225 | BKEO2C-135 / BKEO2C-225 | Alat Kesehatan › Alat Sterilisasi Medis | Ethylene Oxide Sterilizer | #59 |
| product-1084 | Table Top Dental Sterilizer BKM-Z8BII / BKM-Z12BII | BKM-Z8BII / BKM-Z12BII | Alat Lab › Sterilisasi | Benchtop Class B Autoclave | #60 |

## Duplikat yang dilewati
- Sumber #48 Floor Type Plasma Air Sterilizer BKB-G-1600-D → sudah tercakup di product-1069. Perbedaan data: umur generator plasma "≥ 8000 h" (vs 30.000 h di #41), berat bersih 40 kg (vs 41,8 kg), berat kotor 45,5 kg (vs 47,7 kg), catu daya AC220V±22V 50Hz.
- Sumber #49 UV Air Sterilizer (Wall Mounted) BKS-B-600 → sudah tercakup di product-1072 (data intensitas radiasi UV dan fungsi opsional dari #49 ditambahkan ke product-1072).
- Sumber #50 UV Disinfection Trolley OLB-UDT1 → halaman duplikat dari #5 (product-1033). Halaman #50 memberi spesifikasi OLB-UDT1 (30 m³, 107 µW/cm², lampu 30 W × 2, umur 1000 h, lengan 960 mm, timer 0–120 menit, kemasan 1060 × 220 × 310 mm, 7 kg) yang berbeda dari tabel di #5 (MF-II-ZW30S19W). Perlu konfirmasi apakah OLB-UDT1 model tersendiri.
- Sumber #51 UV Air Sterilizer ZY-Y-800 → sudah tercakup di product-1053. Perbedaan data: kemasan 295 × 440 × 1120 mm (vs 1082 mm); tambahan: lampu UV 3 × 55 W umur ≥ 1000 h (vs ≥ 5000 h di #25), intensitas UV rata-rata 222,4 µW/cm², waktu kerja 120 menit, kebocoran ozon "< 0,003 µW/cm²" (satuan tidak konsisten).

## Data yang perlu verifikasi lebih lanjut
- product-1028 Portable Autoclave: fitur menyebut pemanasan "listrik atau LPG", tabel menyebut "coal or electricity"; label model tabel "BKM-24I" (kemungkinan BKM-P24I).
- product-1029 BKQ-L: konsumsi daya hanya 3 nilai untuk 4 model.
- product-1033 UV Disinfection Trolley: judul menyebut OLB-UDT1, tabel spesifikasi memakai MF-II-ZW30S19W.
- product-1034 BKQ-B II: konsumsi daya 5 nilai untuk 6 model.
- product-1038 BKQ-B I: konsumsi daya hanya 2 nilai untuk 4 model.
- product-1039 BKQ-H: konsumsi daya 2 nilai untuk 4 model.
- product-1041 BK-LW P: konsumsi air 3 nilai untuk 4 model; pompa cuci BK-LW100P tertulis "295/min" tanpa satuan L.
- product-1042 BKQ-B V: konsumsi daya, dimensi luar & kemasan hanya 2 nilai untuk 3 model.
- product-1048 UV Air Sterilizer (Mobile): kebocoran UV hanya 3 nilai untuk 5 model.
- product-1050 BKQ-B J: konsumsi daya 2 nilai untuk 4 model; berat kotor (104–142 kg) jauh di atas berat bersih (64–88 kg), sama dengan seri BKQ-B I/II — perlu dikonfirmasi.
- product-1059 & product-1060 Washer Disinfector: baris daya pemanas dan daya maksimum berisi 5 nilai untuk 3 model (kemungkinan opsi 5 kW/15 kW) — perlu dikonfirmasi.
- product-1066 Intelligent Induction Sterilizer U6: deskripsi menyebut alkohol < 75%, tetapi catatan di bawah tabel menyebut "hydrogen peroxide disinfectant"; deskripsi memakai alkohol.
- product-1069 Mobile Plasma Air Sterilizer: konsumsi daya 2 nilai untuk 3 model.
- product-1072 UV Air Sterilizer (Wall Mounted): kebocoran O₃ tertulis dalam satuan "mg/cm3" di sumber (kemungkinan mg/m³) — ditulis apa adanya.
- product-1073 BK-PS50: fitur menyebut kebisingan ≤ 70 dB, tabel menyebut ≤ 65 dB.
- product-1075 Infrared Sterilizer: baris "Setting Time" di sumber berisi nilai suhu (400/620/840 °C) — ditampilkan sebagai "Pengaturan suhu".
- product-1078 BK-B-1000-D: satuan konsentrasi plasma di sumber tertulis "ions/m³ … m³"; ditampilkan sebagai ion/m³.
- product-1080 BK-B seri: residu O₃ dan ukuran kemasan hanya 2 nilai untuk 3 model.
- product-1081 BKQ-D/S: baris BKQ-350D-B s/d SD-B tidak mencantumkan volume dan ukuran chamber (sel tabel kosong) — dibiarkan kosong. Arti akhiran D/DD/S/SD tidak dijelaskan di sumber (daya DD/SD jauh lebih besar, kemungkinan dengan generator uap internal) — perlu konfirmasi.
- product-1082 BK-UVC-01N: panjang gelombang 253,7 nm untuk LED UVC tertulis apa adanya; label "Lamp Size 250×200×160 mm" kemungkinan ukuran tas.
- product-1083 BKEO2C: halaman sumber tidak menyediakan brosur PDF.
- product-1084 BKM-Z8BII: ukuran chamber tertulis "φ170*31 Omm" (salah ketik) — ditulis Ø170 × 310 mm.
