# Rencana Konten 3–6 Bulan (Des 2026 – Mei 2027)

Prinsip: setiap konten harus berbasis data nyata (datasheet resmi, pengalaman instalasi,
pertanyaan pelanggan yang benar-benar masuk). Tidak ada halaman generik massal, tidak ada
konten AI tanpa penyuntingan ahli. Volume pencarian TIDAK TERSEDIA; prioritas diambil dari
bukti GSC, katalog, dan celah topik.

## Audit artikel (52 artikel, TERUKUR)

- 8 artikel pernah tampil di Google (78 tayangan, 1 klik); 44 belum pernah tampil.
- Kluster yang sudah menghasilkan tayangan: **mikroskop** (fungsi, cara pakai), **pH meter**,
  **mikropipet** (cara pakai), **centrifuge** (cara pakai), troubleshooting pengukuran.
- 3 artikel Kegiatan (factory visit Infitek, BIOBASE, Hermle) — bukti hubungan dengan
  pabrikan; perkuat dengan foto & detail nyata.

## Kluster topik

| Kluster | Artikel yang ada | Landing tujuan | Celah (kandidat) |
|---|---|---|---|
| Mikropipet | 6 (memilih, cara pakai, single/multi, merawat, troubleshooting, tip) | `/alat-laboratorium/micropipette` | Kalibrasi gravimetri mikropipet (butuh prosedur tim teknis) |
| pH meter & kualitas air | 7 (5 pH, conductivity, DO) | `/alat-laboratorium/ph-meter`, `/uji-kualitas-air` | Kalibrasi conductivity meter sudah ada; DO meter ada |
| Centrifuge | 4 | `/alat-laboratorium/sentrifugasi` | Konversi RPM↔RCF — cek dulu apakah sudah dibahas di "Memilih sentrifus: RCF..." |
| Autoklaf & sterilisasi | 3 | `/alat-laboratorium/autoclave` | Cara memilih autoklaf (kelas N/S/B) |
| Inkubator & oven | 2 | `/alat-laboratorium/inkubator`, `/oven-laboratorium` | **Perbedaan oven dan inkubator** (katalog punya DOI-E dual purpose — kueri "doi e" tercatat) |
| Biosafety | 0 | `/alat-laboratorium/biosafety-laminar-flow` | Perbedaan biosafety cabinet, laminar air flow, fume hood |
| Spektrofotometri | 2 | `/alat-laboratorium/spektrofotometer-uv-vis` | Cara memilih spektrofotometer |
| Reagen | 2 | `/reagen`, `/brand/merck` | Membaca CoA & grade (EMSURE, LiChrosolv) — dari dokumen Merck resmi |
| Pengadaan | 3 (membeli, spesifikasi, di luar spesifikasi) | `/contact` | Dokumen yang disiapkan untuk pengadaan instansi (hanya fakta proses Artha Labs) |

## Jadwal

| Bulan | Konten | Ukuran keberhasilan |
|---|---|---|
| Des 2026 | Evaluasi pilot metadata (5 URL) hari ke-28; enrichment 20 produk teratas antrean (mulai MERCK) dari datasheet resmi | CTR pilot vs pembanding; skor konten ≥ 80 |
| Jan 2027 | Artikel "Perbedaan oven dan inkubator"; "Perbedaan BSC, LAF, fume hood" | Terindeks ≤ 14 hari; tayangan > 0 |
| Feb 2027 | 1 studi kasus instalasi (dengan izin); enrichment 30 produk BIOBASE/Jeio yang mulai bertayangan | Tautan masuk pihak ketiga ≥ 1 |
| Mar 2027 | "Cara memilih autoklaf" | — |
| Apr 2027 | Evaluasi kluster: artikel tanpa tayangan 90 hari → perbarui atau gabungkan (redirect 301 ke artikel kluster) | Rasio artikel bertayangan ≥ 50% |
| Mei 2027 | Kandidat landing jenis berbasis data GSC (Kjeldahl, Dissolution Tester) bila kuerinya muncul | Hanya bila ≥ 3 produk & ada kueri |

## Halaman industri — syarat sebelum dibuat

Hanya bila tersedia minimal: (1) daftar produk yang benar-benar dipakai di industri itu
(dari data penjualan/instalasi), (2) satu studi kasus nyata atau pengalaman layanan, (3)
regulasi/standar yang dirujuk dengan sumber resmi. Tanpa itu, halaman industri hanya
mengulang katalog (berisiko doorway).
