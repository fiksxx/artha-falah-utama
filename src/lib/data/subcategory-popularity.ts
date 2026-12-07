import type { ProductCategory } from "@/types";

/**
 * URUTAN TAMPIL SUBKATEGORI BERDASARKAN POPULARITAS (Desember 2026)
 * =================================================================
 *
 * Dipakai navigasi katalog (sidebar desktop dan menu "Kategori & subkategori"
 * di layar kecil). HANYA urutan tampilan: nama, slug, URL, dan isi
 * subkategori tidak berubah, dan tidak ada subkategori yang disembunyikan
 * karena urutannya rendah.
 *
 * BUKAN jumlah produk. "Instrumen Analitik" punya produk terbanyak (287) tetapi
 * permintaannya rendah; "Alat Timbang" hanya 30 produk tetapi paling dicari.
 *
 * SUMBER DATA (diurutkan sesuai prioritas pemilik)
 *   1. Data internal (pencarian situs, penjualan, permintaan penawaran):
 *      BELUM ADA. Situs mencatat event GA4 `catalog_search` dan
 *      `click_whatsapp`, tetapi datanya belum diekspor ke repositori.
 *   2. Google Search Console (docs/seo/data/gsc-export-2026-11-30.json,
 *      7 Sep-27 Nov 2026): hanya 609 impresi dan 33 klik untuk seluruh situs,
 *      dan kuerinya didominasi nama/kode produk Merck serta artikel mikroskop.
 *      Terlalu kecil dan terlalu dipengaruhi status indeks (238 halaman
 *      terindeks) untuk menggambarkan permintaan. Tidak dipakai sebagai dasar
 *      urutan; hanya sebagai catatan untuk Reagen Analitik.
 *   3. Analisis pasar alat laboratorium Indonesia, 2 Des 2026
 *      (Claude outputs/lampiran-produk-alat-lab-2026-12.csv): skor permintaan
 *      D (1-5) untuk setiap produk Alat Laboratorium, dari indikator pasar
 *      (kebutuhan lab umum, pengadaan, banyaknya penjual, frekuensi
 *      penggantian). Seluruh 2.391 produk aktif cocok dengan lampiran ini.
 *
 * METODE (Alat Laboratorium)
 *   Skor subkategori = rata-rata skor D dari separuh produknya yang skornya
 *   tertinggi. Ini menggambarkan permintaan terhadap produk inti subkategori,
 *   tanpa terseret oleh varian langka (mis. mikroskop fluoresens) dan tanpa
 *   dipengaruhi banyaknya produk. Skor sama -> rata-rata D seluruh produk.
 *   Tingkat: tinggi >= 4,4 | sedang 3,5-4,4 | rendah < 3,5.
 *
 * METODE (Reagen)
 *   Analisis pasar 2 Des 2026 tidak mencakup reagen, jadi urutannya ESTIMASI
 *   berdasarkan fungsi dan luasnya pemakai: bahan kimia p.a. dipakai hampir
 *   semua lab kimia/QC/pendidikan (dan satu-satunya subkategori reagen yang
 *   muncul di Search Console), rapid test dipakai luas di klinik/lab, lalu
 *   buffer, pewarnaan, histopatologi, dan biologi molekuler yang lebih khusus.
 *
 * MEMPERBARUI
 *   Ubah urutan nama di daftar di bawah (nama = nama subkategori di
 *   categoryTree). Subkategori baru yang belum dicantumkan otomatis tampil di
 *   akhir, urut abjad. Setelah ada data penjualan/RFQ atau GA4 >= 3 bulan,
 *   ganti skor di komentar dengan data tersebut.
 */
export const SUBCATEGORY_POPULARITY: Record<ProductCategory, readonly string[]> = {
  "Alat Lab": [
    // Permintaan tinggi (skor >= 4,4)
    "Alat Timbang", // 5,00 - timbangan analitik & presisi
    "Alat Penanganan Cairan", // 5,00 - mikropipet, pipette controller
    "Mikroskopi", // 4,86 - mikroskop biologi/pendidikan & stereo
    "Alat Pencampur", // 4,82 - magnetic/hotplate stirrer, vortex, shaker
    "Alat Laboratorium Umum", // 4,76 - labware, pompa vakum, ultrasonic cleaner
    "Alat Pemanas", // 4,55 - oven, hot plate, dry bath
    "Uji Kualitas Air", // 4,44 - pH meter, pocket tester, konduktivitas
    // Permintaan sedang (3,5-4,4)
    "Sentrifugasi", // 4,07
    "Water Bath", // 4,00 (rata-rata 4,00)
    "Pemurnian Air", // 4,00 (rata-rata 4,00)
    "Pendinginan & Penyimpanan", // 4,00 (rata-rata 3,73)
    "Biosafety & Laminar Flow", // 4,00 (rata-rata 3,64)
    "Inkubator", // 3,88
    "Sterilisasi", // 3,79
    "Spektroskopi", // 3,68
    // Permintaan lebih rendah / khusus (< 3,5)
    "Persiapan Sampel", // 3,23
    "Instrumen Analitik", // 3,11
    "Alat Pendingin & Pengering Beku", // 3,03
    "Peralatan Keselamatan Kerja", // 3,00 (rata-rata 2,89)
    "Pengujian Farmasi", // 3,00 (rata-rata 2,88)
    "Instrumen Laboratorium Klinik", // 2,75
  ],
  // ESTIMASI - belum ada skor permintaan untuk reagen (lihat keterangan di atas).
  Reagen: [
    "Reagen Analitik",
    "Reagen Diagnostik",
    "Buffer & Larutan",
    "Reagen Pewarnaan",
    "Bahan Kimia Laboratorium",
    "Reagen Biologi Molekuler",
    "Media Kultur",
  ],
};

/**
 * Urutan halaman jenis alat di dalam subkategorinya (slug halaman jenis),
 * dengan metode skor yang sama. Skor sama -> urutan kurasi semula.
 * Jenis yang tidak tercantum tampil di akhir dalam urutan semula.
 */
export const TYPE_POPULARITY: readonly string[] = [
  "micropipette", // 5,00
  "hotplate-magnetic-stirrer", // 5,00
  "magnetic-stirrer", // 5,00
  "vortex-mixer", // 5,00
  "oven-laboratorium", // 5,00
  "ph-meter", // 5,00
  "orbital-shaker", // 4,00
  "dry-bath-incubator", // 4,00
  "muffle-furnace", // 4,00
  "conductivity-meter", // 4,00
  "microcentrifuge", // 4,00
  "rotary-evaporator", // 4,00
  "ultrasonic-cleaner", // 4,00
  "desikator", // 4,00
  "spektrofotometer-uv-vis", // 4,00
  "autoclave", // 4,00
  "overhead-stirrer", // 3,00
  "homogenizer", // 3,00
  "refrigerated-centrifuge", // 3,00
  "shaking-incubator", // 3,00
  "co2-incubator", // 3,00
  "temperature-humidity-chamber", // 3,00
  "recirculating-chiller", // 3,00
  "thermal-cycler-pcr", // 3,00
  "karl-fischer-titrator", // 3,00
  "microwave-digestion-system", // 2,00
  "microtome", // 2,00
];

/** Peringkat sebuah nilai dalam daftar; yang tidak tercantum di akhir. */
function rankIn(list: readonly string[], value: string) {
  const index = list.indexOf(value);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

/**
 * Urutkan subkategori satu kategori berdasarkan popularitas.
 * Yang tidak tercantum di SUBCATEGORY_POPULARITY tampil di akhir, urut abjad.
 * Mengembalikan array baru (array asal tidak diubah).
 */
export function sortSubcategoriesByPopularity<T>(
  category: ProductCategory,
  items: readonly T[],
  nameOf: (item: T) => string,
): T[] {
  const order = SUBCATEGORY_POPULARITY[category] ?? [];
  return [...items].sort(
    (a, b) =>
      rankIn(order, nameOf(a)) - rankIn(order, nameOf(b)) ||
      nameOf(a).localeCompare(nameOf(b), "id"),
  );
}

/** Urutkan halaman jenis alat berdasarkan TYPE_POPULARITY (stabil untuk yang tidak tercantum). */
export function sortTypesByPopularity<T>(items: readonly T[], slugOf: (item: T) => string): T[] {
  return [...items].sort((a, b) => rankIn(TYPE_POPULARITY, slugOf(a)) - rankIn(TYPE_POPULARITY, slugOf(b)));
}
