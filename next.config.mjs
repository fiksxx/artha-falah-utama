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
    // Format modern otomatis + lazy-load bawaan next/image
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [96, 128, 256, 384],
  },
  /**
   * Jaring aman SEO: halaman /artha-exp sudah DIHAPUS dari project (bukan
   * disembunyikan). Redirect permanen (308) ini hanya menangkap tautan lama
   * atau hasil pencarian Google yang masih mengarah ke sana, lalu
   * mengarahkannya ke katalog Artha Labs supaya pengunjung tidak menemui 404.
   * Boleh dihapus setelah beberapa bulan bila Search Console sudah bersih.
   */
  async redirects() {
    return [
      { source: "/artha-exp", destination: "/artha-labs", permanent: true },
      { source: "/artha-exp/:path*", destination: "/artha-labs", permanent: true },
      /**
       * URL kategori lama /artha-labs/kategori/... dialihkan permanen LANGSUNG
       * ke landing page yang setara (November 2026):
       *   /artha-labs/kategori/alat-laboratorium              -> /alat-laboratorium
       *   /artha-labs/kategori/alat-laboratorium/sentrifugasi -> /alat-laboratorium/sentrifugasi
       * Slug lama = slug landing page (lib/data/category-pages.ts), jadi tidak
       * perlu tabel pemetaan. Hanya tiga slug kategori yang ada yang dicocokkan;
       * yang lain jatuh ke /artha-labs (tidak pernah ke beranda).
       */
      { source: "/artha-labs/kategori", destination: "/artha-labs", permanent: true },
      // Nama perusahaan dikoreksi dari "Hermo" menjadi "Hermle".
      {
        source: "/activity/company-visit-factory-visit-hermo-shanghai-china",
        destination: "/activity/company-visit-factory-visit-hermle-shanghai-china",
        permanent: true,
      },
      {
        source: "/artha-labs/kategori/:category(reagen|alat-laboratorium|alat-kesehatan)/:subcategory",
        destination: "/:category/:subcategory",
        permanent: true,
      },
      {
        source: "/artha-labs/kategori/:category(reagen|alat-laboratorium|alat-kesehatan)",
        destination: "/:category",
        permanent: true,
      },
      { source: "/artha-labs/kategori/:path*", destination: "/artha-labs", permanent: true },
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
