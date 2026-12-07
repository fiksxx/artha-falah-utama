import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google";

import { Analytics } from "@/components/analytics/Analytics";
import { FloatingWhatsapp } from "@/components/layout/FloatingWhatsapp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SkipLink } from "@/components/layout/SkipLink";
import { BRAND_INDEX_PATH, brandCollections, categoryCollections } from "@/lib/data/collections";
import { HOME_DESCRIPTION, HOME_TITLE, TITLE_TEMPLATE, jsonLdScript, organizationJsonLd } from "@/lib/seo";
import { googleSiteVerification, siteConfig } from "@/lib/site";

import "./globals.css";

// Font utama situs (judul + isi). Variable font: satu file untuk semua ketebalan.
const fontSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  // Preload subset latin saja agar CLS & LCP tetap kecil
  fallback: ["system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
});

// Hanya untuk nomor model, kode katalog, dan angka (kelas `font-mono`).
// Tidak di-preload karena tidak dipakai di layar pertama.
const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
  preload: false,
  fallback: ["ui-monospace", "Consolas", "Menlo", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // Judul halaman = "<judul halaman> | Artha Labs" lewat `title.template`.
  // `default` dipakai bila sebuah route tidak menetapkan judulnya sendiri, dan
  // sama dengan judul beranda. Nilai keduanya diatur di satu tempat: lib/seo.ts.
  title: { default: HOME_TITLE, template: TITLE_TEMPLATE },
  description: HOME_DESCRIPTION,
  applicationName: siteConfig.name,
  generator: "Next.js",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Meta google-site-verification hanya dicetak bila variabelnya diisi.
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Nilai token `brand-900`. Meta tag browser tidak bisa membaca CSS variable,
  // jadi hex-nya ditulis langsung - perbarui bila warna brand di globals.css berubah.
  themeColor: "#0B3929",
  colorScheme: "light",
};

/**
 * Halaman katalog per kategori & brand (termasuk subkategori, jenis, dan
 * paginasinya) memakai Container "full"; navbar & footer ikut melebar di sana.
 */
const fullWidthPaths = [
  ...categoryCollections.map((item) => item.path),
  ...brandCollections.map((item) => item.path),
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${fontSans.variable} ${fontMono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <SkipLink />
        {/* Semua halaman kategori, brand, dan detail produk (/artha-labs/<slug>)
            termasuk menu katalog "Arthalabs". */}
        <Navbar
          sectionPaths={{
            "/alat-laboratorium": [
              ...categoryCollections.map((item) => item.path),
              BRAND_INDEX_PATH,
              "/artha-labs",
            ],
          }}
          fullWidthPaths={fullWidthPaths}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer fullWidthPaths={fullWidthPaths} />

        {/* Tombol WhatsApp mengambang (satu untuk seluruh situs). Di luar
            template.tsx agar posisinya tidak ikut animasi pindah halaman. */}
        <FloatingWhatsapp whatsappNumber={siteConfig.contact.whatsappNumber} />

        {/* Structured data organisasi untuk SEO */}
        <script
          type="application/ld+json"
          // Konten JSON-LD dibuat di server dari konfigurasi internal (bukan input user)
          dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }}
        />

        {/* Seluruh script pengukuran dikumpulkan di satu komponen */}
        <Analytics />
      </body>
    </html>
  );
}
