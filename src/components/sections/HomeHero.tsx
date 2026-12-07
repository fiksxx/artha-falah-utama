import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";

import { HeroCarousel, type HeroSlide } from "./HeroCarousel";

/**
 * Hero halaman Beranda - slideshow foto penuh (kiri sampai kanan) dengan teks
 * rata tengah di atasnya.
 *
 * Riwayat singkat (Desember 2026):
 *   VII  - teks kiri + foto kanan (mengikuti referensi), carousel dengan tombol.
 *   VIII - foto hanya berganti otomatis, agak transparan.
 *   IX   - foto memenuhi seluruh lebar hero, copywriting di tengah.
 *   X    - hero diringkas (teks kiri + kartu foto kanan), tombol CTA baru.
 *   XI   - (7 Des, permintaan pemilik) tata letak IX DIKEMBALIKAN: foto penuh,
 *          teks di tengah, tinggi & lapisan terang sama seperti IX. Yang
 *          dipertahankan dari X: desain tombol CTA dan tombol Sebelumnya/
 *          Berikutnya + titik (kini pil kecil di bawah-tengah foto).
 *
 * Keterbacaan teks di atas foto (sama seperti IX): lapisan putih merata 70%
 * di ponsel / 45% mulai 768 px, plus cahaya putih elips di tengah mulai
 * 768 px. Eyebrow brand-900, paragraf ink. Kontras diuji dari piksel foto.
 *
 * Foto (urutan sesuai permintaan pemilik, file tidak diubah sama sekali):
 *   1. /images/beranda-first-section-1.png (1150x639)
 *   2. /images/beranda-first-section-2.png (1154x665)
 *   3. /images/beranda-first-section-3.jpg (2400x1286) - berkas aslinya .jpg
 * `position*` hanya mengatur titik fokus crop (object-position).
 *
 * `.hero-scrim` / `.hero-zoom` tetap ada di globals.css (dipakai PageHero dan
 * CollectionView).
 */
const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/beranda-first-section-1.png",
    alt: "Kunjungan ke ruang pamer produsen alat laboratorium, pengunjung melihat instrumen yang dipajang di meja",
    position: "34% 30%",
    positionWide: "50% 20%",
  },
  {
    src: "/images/beranda-first-section-2.png",
    alt: "Peserta kunjungan melihat biosafety cabinet di ruang pamer produsen alat laboratorium",
    position: "52% 30%",
    positionWide: "50% 25%",
  },
  {
    src: "/images/beranda-first-section-3.jpg",
    alt: "Ilustrasi gedung CV Artha Falah Utama, distributor alat dan bahan laboratorium",
    // Papan nama gedung tidak ditaruh tepat di belakang judul: di ponsel bagian
    // tengah gedung (pintu masuk) yang tampil, di layar lebar papan nama naik
    // ke atas eyebrow (crop dari langit, bukan dari gedung).
    position: "38% 50%",
    positionWide: "50% 100%",
  },
];

/** Cahaya putih elips di tengah hero, di belakang teks (>= 768 px). */
const CENTER_GLOW =
  "radial-gradient(ellipse 62% 72% at 50% 50%, rgb(var(--color-surface) / 0.82) 0%, rgb(var(--color-surface) / 0.6) 55%, rgb(var(--color-surface) / 0) 100%)";

/**
 * Tombol CTA hero (revisi X).
 *   - Ukuran sama: tinggi 48 px, padding 24 px, teks 15 px semibold, sudut 16 px (rounded-xl).
 *     Kedua tombol selalu sama lebar (grid kolom setara), teks tidak patah baris.
 *     (Desain tombol revisi X dipertahankan di revisi XI.)
 *   - Primary "Lihat Alat Laboratorium": hijau brand-600 (lebih segar dari
 *     brand-700), teks putih 5,6:1; hover brand-700.
 *   - Secondary "Lihat Reagen": outline - latar putih, garis & teks hijau;
 *     hover latar hijau sangat muda. Teks brand-700 di atas putih 7,7:1.
 *   - Panah kecil bergeser 2 px saat hover; fokus keyboard: cincin hijau.
 *   - Transisi hanya warna & bayangan (200 ms); mati pada reduced motion.
 */
const ctaBase =
  "group/cta inline-flex h-12 w-full items-center whitespace-nowrap justify-center gap-2 rounded-xl px-6 text-[0.9375rem] font-semibold tracking-[-0.005em] outline-none transition-[background-color,border-color,color,box-shadow] duration-200 ease-smooth focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none";
const ctaPrimary = `${ctaBase} bg-brand-600 text-white shadow-[0_6px_16px_-8px_rgb(var(--color-brand-700)/0.55)] hover:bg-brand-700 hover:shadow-[0_8px_20px_-8px_rgb(var(--color-brand-700)/0.6)] active:bg-brand-800`;
const ctaSecondary = `${ctaBase} border-[1.5px] border-brand-600/70 bg-surface text-brand-700 hover:border-brand-600 hover:bg-brand-50 active:bg-brand-100`;
const ctaArrow =
  "shrink-0 transition-transform duration-200 ease-smooth group-hover/cta:translate-x-0.5 motion-reduce:transform-none";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-surface">
      {/* Foto penuh di belakang teks. */}
      <HeroCarousel
        slides={HERO_SLIDES}
        label="Foto Artha Labs"
        sizes="100vw"
        className="absolute inset-0"
        viewportClassName="h-full w-full"
        controlsClassName="bottom-3 sm:bottom-4"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15] bg-surface/70 md:bg-surface/45" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] hidden md:block"
          style={{ backgroundImage: CENTER_GLOW }}
        />
      </HeroCarousel>

      <Container
        width="wide"
        className="relative flex min-h-[clamp(30rem,62vw,34rem)] items-center justify-center md:min-h-[clamp(30rem,45vw,52rem)]"
      >
        {/* pb lebih besar dari pt: ruang untuk pil kontrol carousel di bawah-tengah. */}
        <div className="mx-auto max-w-[48rem] pb-[5.5rem] pt-14 text-center sm:pb-24 sm:pt-16">
          <p className="flex animate-fade-up items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-900">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
            />
            {siteConfig.shortName}
          </p>

          {/* SEO (Nov 2026): H1 menyebut jenis bisnis secara langsung. */}
          <h1 className="mx-auto mt-4 max-w-[44rem] animate-fade-up text-balance text-[clamp(2rem,1rem+2.6vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-brand-950 [animation-delay:90ms]">
            Distributor <span className="text-brand-700">Alat Laboratorium dan Reagen</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[40rem] animate-fade-up text-base leading-[1.65] text-ink [animation-delay:160ms] md:text-[1.0625rem]">
            Artha Labs adalah penyedia reagen, alat laboratorium, dan instrumen laboratorium dari
            {" "}CV Artha Falah Utama. Telusuri produk per kategori dan brand, lihat spesifikasi
            produk, lalu kirim permintaan penawaran sesuai kebutuhan laboratorium Anda.
          </p>

          {/* < 640 px: bertumpuk selebar konten (mudah ditekan). >= 640 px: 2 kolom sama lebar. */}
          <div className="mx-auto mt-8 grid w-full max-w-[22rem] animate-fade-up gap-3 [animation-delay:240ms] sm:w-fit sm:max-w-none sm:grid-cols-2">
            <Link href="/alat-laboratorium" className={ctaPrimary}>
              Lihat Alat Laboratorium
              <ArrowRightIcon width={16} height={16} className={ctaArrow} />
            </Link>
            <Link href="/reagen" className={ctaSecondary}>
              Lihat Reagen
              <ArrowRightIcon width={16} height={16} className={ctaArrow} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
