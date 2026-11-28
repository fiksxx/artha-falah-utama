# Keyword Mapping & Roadmap Konten

Kata kunci di bawah adalah **kandidat berdasarkan katalog aktual**, bukan data volume pencarian. Validasi dengan Search Console (Performance → Queries) setelah 1–2 bulan, lalu sesuaikan.

## 1. Prinsip

- Satu niat pencarian utama per halaman; halaman komersial ≠ artikel.
- Istilah Indonesia dan Inggris dipakai alami (mis. "centrifuge" dan "sentrifus"); nama resmi produk tidak diubah.
- Tidak memakai klaim "distributor resmi", "agen tunggal", "termurah", "terbaik" tanpa bukti.
- Tidak membuat halaman untuk kombinasi brand × kategori secara otomatis, dan tidak membuat halaman per kota.

## 2. Pemetaan halaman

| Niat pencarian | Halaman | Contoh kata kunci kandidat |
| --- | --- | --- |
| Komersial umum | `/` | jual alat laboratorium, supplier alat laboratorium Indonesia, supplier reagen dan alat laboratorium, pengadaan alat laboratorium |
| Kategori | `/alat-laboratorium`, `/reagen`, `/alat-kesehatan` | jual alat laboratorium, jual reagen laboratorium, supplier bahan kimia laboratorium, supplier alat kesehatan |
| Subkategori | `/alat-laboratorium/<subkategori>` | jual centrifuge laboratorium, jual inkubator laboratorium, jual spektrofotometer, jual timbangan laboratorium, jual water bath laboratorium, jual alat uji kualitas air |
| Jenis produk | `/alat-laboratorium/<jenis>` (26 halaman terkurasi) | jual autoclave laboratorium, jual micropipette, jual hotplate magnetic stirrer, jual refrigerated centrifuge, jual oven laboratorium, jual spektrofotometer UV-Vis, jual pH meter, jual rotary evaporator, jual thermal cycler |
| Brand | `/brand/<brand>` | supplier BIOBASE Indonesia, jual alat laboratorium Infitek, jual micropipette Eppendorf, katalog DLAB Scientific, Jeio Tech Indonesia, reagen MERCK |
| Model | `/artha-labs/<produk>` | `[brand] [model]`, `spesifikasi [brand] [model]`, nomor katalog/CAS untuk reagen |
| Informasi | `/activity/<artikel>` | fungsi, cara pakai, cara memilih, perbedaan, perawatan |
| Lokal | `/contact`, data Organization | supplier alat laboratorium Parepare, supplier alat laboratorium Sulawesi Selatan (sesuai alamat & wilayah layanan sebenarnya) |

Jenis produk terkurasi saat ini (dari `TYPE_COLLECTIONS`): autoclave, micropipette, hotplate magnetic stirrer, magnetic stirrer, overhead stirrer, vortex mixer, orbital shaker, dry bath incubator, shaking incubator, CO2 incubator, refrigerated centrifuge, microcentrifuge, oven laboratorium, muffle furnace, spektrofotometer UV-Vis, pH meter, conductivity meter, rotary evaporator, recirculating chiller, thermal cycler & real-time PCR, ultrasonic cleaner, homogenizer, Karl Fischer titrator, microtome, desikator, temperature & humidity chamber.

Kandidat yang **sengaja belum dibuat** karena produknya sedikit atau sudah tercakup subkategori: analytical balance (9 produk, tercakup "Timbangan Laboratorium"), biosafety cabinet (7) & fume hood (7) (tercakup "Biosafety Cabinet, Laminar Flow & Fume Hood"), laboratory freezer/refrigerator (tercakup "Kulkas & Freezer Laboratorium"), hematology/chemistry/coagulation analyzer (tercakup "Alat Laboratorium Klinik"). Buat bila katalognya bertambah.

## 3. Topic cluster

Setiap artikel di cluster menautkan landing page komersialnya lewat blok "Produk terkait di katalog" (`article-catalog-links.ts`), dan landing page menampilkan "Panduan terkait".

| Landing page | Artikel yang sudah ada |
| --- | --- |
| `/alat-laboratorium/autoclave` | Jenis autoklaf dan fungsinya; Cara menggunakan autoklaf; Perawatan rutin autoklaf |
| `/alat-laboratorium/micropipette` | Cara memilih micropipette; Cara menggunakan micropipette; Single vs multi channel; Merawat micropipette; Troubleshooting volume/menetes; Memilih mikropipet & tip |
| `/alat-laboratorium/sentrifugasi` | Jenis-jenis centrifuge; Cara menggunakan centrifuge; Memilih sentrifus (RCF, rotor); Centrifuge bergetar |
| `/alat-laboratorium/ph-meter` | Cara memilih; Cara menggunakan; Fungsi & prinsip kerja; Kalibrasi sulit; Merawat elektroda |
| `/alat-laboratorium/alat-timbang` | Cara menggunakan timbangan analitik; Analytical vs precision balance; Timbangan tidak stabil; Kelas anak timbang |
| `/alat-laboratorium/spektrofotometer-uv-vis` | Fungsi spektrofotometer UV-Vis; Cara menggunakan |
| `/alat-laboratorium/inkubator` | Cara memilih incubator; Cara menggunakan incubator |
| `/alat-laboratorium/water-bath` | Cara memilih; Cara menggunakan |
| `/reagen/reagen-analitik` | Memilih reagen berdasarkan grade; Menyimpan reagen |

## 4. Roadmap artikel baru (prioritas)

Diperiksa terhadap 52 artikel yang ada; topik yang sudah tercakup tidak diulang. Setiap artikel teknis wajib merujuk manual produsen, SDS, atau standar; tidak ada prosedur keselamatan berdasarkan asumsi.

| Prioritas | Topik | Landing page tujuan | Catatan |
| --- | --- | --- | --- |
| 1 | Perbedaan centrifuge biasa dan refrigerated centrifuge | `/alat-laboratorium/refrigerated-centrifuge` | Belum ada artikel khusus |
| 1 | Perbedaan oven laboratorium dan incubator | `/alat-laboratorium/oven-laboratorium` | Belum ada |
| 1 | Perbedaan hotplate stirrer dan magnetic stirrer | `/alat-laboratorium/hotplate-magnetic-stirrer` | Artikel yang ada membahas cara pakai aman, bukan perbedaan |
| 1 | Perbedaan biosafety cabinet dan laminar air flow (+ kelas BSC) | `/alat-laboratorium/biosafety-laminar-flow` | Rujuk EN 12469 / NSF 49 |
| 2 | Perbedaan water bath dan circulating water bath | `/alat-laboratorium/water-bath` | Perluas artikel "Cara memilih water bath" bila lebih tepat |
| 2 | Spektrofotometer single beam vs double beam | `/alat-laboratorium/spektrofotometer-uv-vis` | Bisa jadi bagian artikel fungsi UV-Vis |
| 2 | Fungsi rotary evaporator | `/alat-laboratorium/rotary-evaporator` | Belum ada |
| 2 | Prinsip kerja Karl Fischer titrator | `/alat-laboratorium/karl-fischer-titrator` | Belum ada |
| 2 | Panduan memilih laboratory freezer / ULT freezer | `/alat-laboratorium/pendinginan-penyimpanan` | Belum ada |
| 3 | Faktor yang memengaruhi harga autoclave | `/alat-laboratorium/autoclave` | Tanpa angka harga yang tidak bisa diverifikasi |
| 3 | Daftar peralatan laboratorium uji kualitas air | `/alat-laboratorium/uji-kualitas-air` | |
| 3 | Panduan pengadaan alat laboratorium untuk universitas | `/alat-laboratorium` | Melengkapi artikel "Faktor sebelum membeli" |
| 3 | Daftar alat laboratorium kimia & mikrobiologi beserta fungsinya | `/alat-laboratorium` | |

Artikel yang belum tertaut ke katalog dan bisa ditautkan bila relevan: "Panduan perawatan dan kalibrasi alat laboratorium", "Alat gelas ukur", "Membaca spesifikasi alat laboratorium" (lihat `linkedArticleSlugs`).
