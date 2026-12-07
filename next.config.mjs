/**
 * Next.js configuration - CV Artha Falah Utama
 * Target hosting: Vercel
 */

/** Security headers (dipakai di semua route). */
const securityHeaders = [
  // Paksa HTTPS (HSTS). Vercel sudah auto-redirect http -> https, header ini mengunci di sisi browser.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    /**
     * Desember 2026: Image Optimization Vercel (/_next/image) DIMATIKAN.
     * Kuota "Image Optimization - Transformations" habis (5.000/5.000) karena
     * ±2.400 foto produk x banyak lebar x 2 format diproses di Vercel.
     * Sekarang varian WebP dibuat lokal sebelum build oleh
     * scripts/optimize-images.mjs (Sharp) ke public/_img/, dan loader kustom
     * di bawah hanya memilih varian yang sesuai -> 0 transformasi Vercel.
     * next/image tetap dipakai (srcset/sizes, lazy-load, priority, pencegah
     * layout shift). Standar ukuran: src/lib/image-profiles.json.
     */
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [375, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [96, 128, 256, 384],
  },
  /**
   * Jaring aman SEO: halaman /artha-exp sudah DIHAPUS dari project (bukan
   * disembunyikan). Redirect permanen (308) ini hanya menangkap tautan lama
   * atau hasil pencarian Google yang masih mengarah ke sana, lalu
   * mengarahkannya ke katalog Artha Labs supaya pengunjung tidak menemui 404.
   * Revisi 4 Des 2026: tujuan "katalog" kini /alat-laboratorium secara langsung
   * (katalog gabungan /artha-labs dialihkan di src/middleware.ts), sehingga
   * tidak terjadi rantai pengalihan.
   * Boleh dihapus setelah beberapa bulan bila Search Console sudah bersih.
   */
  async redirects() {
    return [
      { source: "/artha-exp", destination: "/alat-laboratorium", permanent: true },
      { source: "/artha-exp/:path*", destination: "/alat-laboratorium", permanent: true },
      /**
       * URL kategori lama /artha-labs/kategori/... dialihkan permanen LANGSUNG
       * ke landing page yang setara (November 2026):
       *   /artha-labs/kategori/alat-laboratorium              -> /alat-laboratorium
       *   /artha-labs/kategori/alat-laboratorium/sentrifugasi -> /alat-laboratorium/sentrifugasi
       * Slug lama = slug landing page (lib/data/category-pages.ts), jadi tidak
       * perlu tabel pemetaan. Hanya slug kategori yang ada yang dicocokkan;
       * yang lain jatuh ke /alat-laboratorium (tidak pernah ke beranda).
       */
      { source: "/artha-labs/kategori", destination: "/alat-laboratorium", permanent: true },
      // Nama perusahaan dikoreksi dari "Hermo" menjadi "Hermle".
      {
        source: "/activity/company-visit-factory-visit-hermo-shanghai-china",
        destination: "/activity/company-visit-factory-visit-hermle-shanghai-china",
        permanent: true,
      },
      /**
       * Desember 2026: kategori "Alat Kesehatan" DIHAPUS (fokus Reagen & Alat
       * Laboratorium). URL lama dialihkan permanen HANYA ke halaman pengganti
       * yang benar-benar relevan:
       *   - analyzer laboratorium klinik -> subkategori baru di Alat Laboratorium
       *   - alat sterilisasi (yang dipertahankan) -> Alat Laboratorium > Sterilisasi
       * Subkategori tanpa pengganti (pemantauan pasien, rehabilitasi) dan produk
       * medis yang dihapus menjawab 410 Gone - lihat src/middleware.ts.
       * Aturan ini harus berada SEBELUM aturan /artha-labs/kategori/... lainnya.
       */
      ...[
        ["alat-laboratorium-klinik", "/alat-laboratorium/instrumen-laboratorium-klinik"],
        ["alat-sterilisasi-medis", "/alat-laboratorium/sterilisasi"],
      ].flatMap(([oldSub, target]) => [
        { source: `/alat-kesehatan/${oldSub}`, destination: target, permanent: true },
        { source: `/alat-kesehatan/${oldSub}/halaman/:page`, destination: target, permanent: true },
        { source: `/artha-labs/kategori/alat-kesehatan/${oldSub}`, destination: target, permanent: true },
      ]),
      // Landing kategori lama: sebagian besar produknya kini di subkategori ini.
      { source: "/alat-kesehatan", destination: "/alat-laboratorium/instrumen-laboratorium-klinik", permanent: true },
      { source: "/alat-kesehatan/halaman/:page", destination: "/alat-laboratorium/instrumen-laboratorium-klinik", permanent: true },
      { source: "/artha-labs/kategori/alat-kesehatan", destination: "/alat-laboratorium/instrumen-laboratorium-klinik", permanent: true },
      {
        source: "/artha-labs/kategori/:category(reagen|alat-laboratorium)/:subcategory",
        destination: "/:category/:subcategory",
        permanent: true,
      },
      {
        source: "/artha-labs/kategori/:category(reagen|alat-laboratorium)",
        destination: "/:category",
        permanent: true,
      },
      { source: "/artha-labs/kategori/:path*", destination: "/alat-laboratorium", permanent: true },
      /**
       * Paginasi: halaman 1 tidak punya URL /halaman/1 - arahkan ke URL koleksi
       * itu sendiri agar tidak ada dua URL untuk isi yang sama.
       */
      { source: "/brand/:brand/halaman/1", destination: "/brand/:brand", permanent: true },
      { source: "/:category/:type/halaman/1", destination: "/:category/:type", permanent: true },
      { source: "/:category/halaman/1", destination: "/:category", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
