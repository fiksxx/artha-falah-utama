import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CATALOG_PATH } from "@/lib/catalog";
import { aboutParagraphs, companyFacts, visionMission } from "@/lib/data/company-profile";
import { createPageMetadata, jsonLdScript, pageJsonLd } from "@/lib/seo";
import { officeLocations } from "@/lib/site";

/**
 * TENTANG KAMI (/tentang-kami)
 * ============================
 *
 * Halaman profil perusahaan, terpisah dari Beranda. Sejak revisi 4 Des 2026
 * hanya dua bagian (atas permintaan pemilik; Tim Kami, Perkembangan &
 * Inovasi, dan tombol "Lihat brand" dihapus):
 *   A. Tentang Arthalabs - identitas, bidang usaha, dan lokasi kantor
 *                          (pusat Parepare + cabang Bandung, dari lib/site.ts)
 *   B. Visi & Misi       - versi RESMI dari pemilik (4 Des 2026 malam),
 *                          teks persis dari lib/data/company-profile.ts
 *
 * Tidak ada informasi rekaan. Butir "Brand: Artha Labs (arthalabs.id)"
 * dihapus atas permintaan pemilik (4 Des 2026 malam).
 */

const PAGE_PATH = "/tentang-kami";
const PAGE_TITLE = "Tentang Kami - Profil CV Artha Falah Utama";
const PAGE_DESCRIPTION =
  "Profil CV Artha Falah Utama (Artha Labs), penyedia reagen, alat laboratorium, dan instrumen laboratorium di Kota Parepare, Sulawesi Selatan untuk seluruh Indonesia.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
});

export default function AboutPage() {
  const schema = pageJsonLd({
    type: "AboutPage",
    path: PAGE_PATH,
    name: "Tentang Artha Labs",
    description: PAGE_DESCRIPTION,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />

      <PageHero
        eyebrow="Tentang Kami"
        title="Tentang Artha Labs"
        description=""
        textWidth="wide"
      />

      <div className="border-b border-line bg-surface">
        <Container width="wide" className="py-4">
          <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]} />
        </Container>
      </div>

      {/* A. TENTANG ARTHALABS */}
      <Section id="tentang-arthalabs" spacing="md" width="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Tentang Arthalabs" title="Penyedia kebutuhan laboratorium" />
            <div className="mt-6 max-w-content space-y-4">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-ink-muted lg:text-[1.0625rem]">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-7">
              <Button href={CATALOG_PATH} size="lg">
                Lihat katalog alat laboratorium
              </Button>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-brand-100 bg-brand-50">
              {/* Foto eksterior kantor (6 Des 2026, dari pemilik). Bingkai 4:3 =
                  rasio asli foto (1448 x 1086), jadi tidak ada bagian bangunan
                  yang terpotong. next/image menyajikan AVIF/WebP sesuai lebar. */}
              <div className="relative aspect-[4/3] bg-surface-strong">
                <Image
                  src="/images/eksterior-kantor-artha.png"
                  alt="Eksterior kantor CV Artha Falah Utama di Parepare"
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
              <dl className="divide-y divide-brand-100 px-5 lg:px-6">
                {companyFacts.map((fact) => (
                  <div key={fact.label} className="grid gap-1 py-3.5 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold text-brand-800">{fact.label}</dt>
                    <dd className="text-sm leading-relaxed text-ink">{fact.value}</dd>
                  </div>
                ))}
                {/* Lokasi kantor: pusat + cabang (satu sumber: officeLocations). */}
                {officeLocations.map((office) => (
                  <div key={office.id} className="grid gap-1 py-3.5 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold text-brand-800">{office.label}</dt>
                    <dd className="text-sm leading-relaxed text-ink">
                      <address className="not-italic">{office.address}</address>
                      <a
                        href={office.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex min-h-[32px] items-center gap-1 font-semibold text-brand-700 underline-offset-4 transition-colors hover:text-brand-900 hover:underline"
                      >
                        Lihat di Google Maps
                        <span className="sr-only">: {office.label} (tab baru)</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      {/* B. VISI & MISI - versi resmi (teks persis dari company-profile.ts)
          Hierarki: H2 "Visi & Misi" -> subjudul "ARAH DAN KOMITMEN KAMI" ->
          H3 Visi (kartu hijau tua) -> H3 Misi (daftar bernomor 1-5). */}
      <Section id="visi-misi" tone="muted" spacing="md" width="wide" className="border-t border-line">
        <header>
          <h2 className="text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-brand-900">
            {visionMission.title}
          </h2>
          <p className="mt-3 flex items-center gap-3 text-[0.8125rem] font-bold tracking-[0.18em] text-accent-700">
            <span aria-hidden="true" className="h-[3px] w-8 shrink-0 rounded-full bg-accent-400" />
            {visionMission.subtitle}
          </p>
        </header>

        {/* Dua baris bertumpuk (bukan dua kolom) agar tidak ada kartu yang
            menyisakan ruang kosong: judul di kiri (>= 1024 px), isi di kanan
            dengan lebar baca nyaman (maks. ~56rem). */}
        <div className="mt-8 space-y-5 lg:mt-10">
          <section
            aria-labelledby="visi-title"
            className="grid gap-3 rounded-2xl bg-brand-900 p-6 text-white sm:p-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10 lg:p-10"
          >
            <h3 id="visi-title" className="text-lg font-semibold text-accent-300 lg:pt-0.5 lg:text-xl">
              {visionMission.visionTitle}
            </h3>
            <p className="max-w-[56rem] text-[clamp(1.0625rem,0.98rem+0.45vw,1.3125rem)] font-medium leading-[1.6] text-white">
              {visionMission.vision}
            </p>
          </section>

          <section
            aria-labelledby="misi-title"
            className="grid gap-3 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10 lg:p-10"
          >
            <h3 id="misi-title" className="text-lg font-semibold text-brand-900 lg:pt-0.5 lg:text-xl">
              {visionMission.missionTitle}
            </h3>
            <ol className="max-w-[56rem] divide-y divide-line">
              {visionMission.missions.map((mission, index) => (
                <li key={mission} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-700 text-sm font-semibold text-white"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-1 text-base leading-relaxed text-ink">{mission}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Section>

      <div className="pt-[3.25rem] lg:pt-20">
        <CtaBand />
      </div>
    </>
  );
}
