/**
 * PILOT METADATA (Phase 2, mulai saat deploy setelah 30 Nov 2026)
 * ==============================================================
 *
 * Uji kecil: hanya 3 produk + 2 artikel (artikel diatur lewat `seoTitle` /
 * `metaDescription` di lib/data/guides/function.ts) yang judulnya diubah.
 * Semua halaman lain tetap memakai aturan otomatis dan menjadi pembanding.
 *
 * Alasan pemilihan: halaman ini sudah tampil di Google (tayangan > 0) di
 * posisi 4-17 tetapi CTR 0-4%. Judul baru memakai istilah Indonesia yang
 * dipakai pembeli + pembeda nyata dari data produk (nomor katalog,
 * rentang kapasitas yang tertulis di deskripsi). Tidak ada klaim baru.
 *
 * BASELINE (ekspor GSC "3 bulan terakhir", 7 Sep - 27 Nov 2026, web):
 *   produk dlab-toppette-mechanical-pipette-100-1000-l          28 tayangan, 0 klik, posisi 8,5
 *   produk infitek-dual-purpose-oven-and-incubator-doi-e-series  15 tayangan, 0 klik, posisi 6,7
 *   produk infitek-0-0001g-analytical-balance-ba-e-series         9 tayangan, 0 klik, posisi 4,7
 *   artikel fungsi-mikroskop-cahaya                             26 tayangan, 1 klik, posisi 16,6
 *   artikel fungsi-dan-prinsip-kerja-ph-meter                   18 tayangan, 0 klik, posisi 5,4
 *
 * EVALUASI: bandingkan 28 hari setelah Google meng-crawl ulang halaman
 * (lihat "Terakhir di-crawl" di URL Inspection) dengan baseline per 28 hari,
 * dan dengan kelompok pembanding (produk/artikel lain bertayangan serupa).
 * Tayangan sekecil ini belum signifikan secara statistik: anggap hasilnya
 * indikasi arah, bukan bukti. Bila CTR tidak membaik, kembalikan dengan
 * menghapus entri di bawah (dan field seoTitle/metaDescription artikel).
 * Catat hasilnya di docs/seo/SEO-CHANGELOG.md.
 */
export const PRODUCT_TITLE_PILOT: Readonly<Record<string, string>> = {
  // Kueri GSC: "toppette dlab", "toppette pipettor", "1000 ul pipette"
  "dlab-toppette-mechanical-pipette-100-1000-l": "Mikropipet DLAB TopPette 100-1000 µL (7010101014)",
  // Kueri GSC: "doi e"; kapasitas 30-230 L dari deskripsi produk
  "infitek-dual-purpose-oven-and-incubator-doi-e-series": "Oven & Inkubator Infitek DOI-E Series 30-230 L",
  // Kapasitas 100-220 g dan keterbacaan 0.0001 g dari nama & deskripsi produk
  "infitek-0-0001g-analytical-balance-ba-e-series": "Timbangan Analitik Infitek BA-E 0.0001 g (100-220 g)",
};
