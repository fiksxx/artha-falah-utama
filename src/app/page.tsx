import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { CtaBand } from "@/components/sections/CtaBand";
import { HomeCatalogRow } from "@/components/sections/HomeCatalogRow";
import { HomeCategories } from "@/components/sections/HomeCategories";
import { HomeGuides } from "@/components/sections/HomeGuides";
import { HomeHero } from "@/components/sections/HomeHero";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { Section, SectionHeading } from "@/components/ui/Section";
import { testimonials } from "@/lib/data/testimonials";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  ORGANIZATION_ID,
  TITLE_BRAND,
  WEBSITE_ID,
  createPageMetadata,
  jsonLdScript,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  // Beranda memakai judul lengkap (sudah memuat brand) - lihat HOME_TITLE di lib/seo.ts.
  title: TITLE_BRAND,
  absoluteTitle: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

/**
 * Structured data WebSite - hanya di beranda. Membantu Google menentukan nama
 * situs di hasil pencarian. Semua nilai sudah tampil di situs (tidak ada klaim
 * baru). Sengaja TANPA SearchAction: fitur kotak pencarian sitelinks sudah
 * dihentikan Google.
 */
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: TITLE_BRAND,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "id-ID",
  // Tahap S3: penerbit situs = blok Organization di halaman yang sama (layout.tsx).
  publisher: { "@id": ORGANIZATION_ID },
};

/**
 * BERANDA (Desember 2026)
 * =======================
 *
 * Sebelumnya halaman "/" sekaligus menjadi "Tentang Kami". Kini keduanya
 * dipisah: "/" = Beranda (halaman utama), profil lengkap di /tentang-kami.
 * URL "/" tidak berubah, jadi sinyal SEO beranda tetap.
 *
 * Revisi 4 Des 2026: section "Tentang Artha Labs" dan "Mengapa Artha Labs"
 * dihapus (profil cukup di /tentang-kami). Revisi lanjutan 4 Des: brand
 * pindah ke antara hero dan Kategori Produk, Aktivitas & Artikel dikembalikan,
 * pita ajakan dibuat terpusat dengan ruang sendiri.
 *
 *   1. Hero ("Distributor Alat Laboratorium dan Reagen") : teks + carousel foto + 2 tombol kategori
 *   2. Brand yang kami sediakan : marquee logo brand (-> /brand/<slug>)
 *   3. Kartu kategori           : grid asimetris (CategoryBento) -> landing page kategori,
 *                                 langsung di bawah brand (tanpa judul & tanpa
 *                                 "Jenis alat populer" sejak revisi 4 Des sore)
 *   4. Produk dari katalog      : produk aktif urutan katalog
 *   5. Aktivitas & Artikel      : kegiatan + tulisan terbaru (-> /activity/<slug>)
 *   6. Testimoni                : hanya tampil bila datanya ada (saat ini kosong)
 *   7. Pita ajakan (terpusat)   : Kontak / WhatsApp
 *   8. Footer                   : dirender global di layout.tsx
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(websiteJsonLd) }}
      />

      <HomeHero />

      {/* Revisi X (7 Des): latar putih & jarak atas-bawah diatur di BrandMarquee. */}
      <BrandMarquee title="Brand yang kami sediakan" headingId="brand-marquee-home" />

      <HomeCategories />

      <HomeCatalogRow />

      <HomeGuides />

      {testimonials.length > 0 ? (
        <Section id="testimoni" tone="soft" spacing="sm" width="wide">
          <SectionHeading
            title="Testimoni Pelanggan"
            description="Pengalaman pelanggan yang bekerja sama dengan kami."
          />
          <div className="mt-6">
            <TestimonialCarousel />
          </div>
        </Section>
      ) : null}

      <CtaBand layout="center" />
    </>
  );
}
