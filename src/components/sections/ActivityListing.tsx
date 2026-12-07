import { ActivityCard } from "@/components/sections/ActivityCard";
import { ActivityGrid } from "@/components/sections/ActivityGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { toActivityListItem } from "@/lib/activity-meta";
import { withActivityImages } from "@/lib/activity-images";
import { activityPagePath, articleEntries } from "@/lib/activity-pagination";
import { activities } from "@/lib/data/activities";
import { jsonLdScript, pageJsonLd } from "@/lib/seo";

/** Dipakai meta description dan JSON-LD halaman agar keduanya selalu sama. */
export const ACTIVITY_PAGE_DESCRIPTION =
  "Panduan dan artikel seputar pemilihan, penggunaan, dan perawatan alat laboratorium, serta dokumentasi kunjungan Artha Labs ke produsen alat laboratorium di China.";

/**
 * Halaman Activity - dipakai /activity (halaman 1) dan /activity/halaman/[n].
 *
 * Susunan:
 *   1. Hero             : judul halaman + tombol aksi (tanpa panel pendamping).
 *   2. Kunjungan        : dokumentasi company visit & factory visit ke produsen
 *                         (HANYA halaman 1).
 *   3. Artikel & panduan: daftar tulisan dengan filter, pencarian, dan
 *                         paginasi 12 per halaman (lib/activity-pagination.ts).
 *
 * Kunjungan sengaja tidak diulang di daftar tulisan agar tidak ada kartu yang
 * tampil dua kali di halaman yang sama.
 */
export function ActivityListing({ page }: { page: number }) {
  const pageSchema = pageJsonLd({
    type: "CollectionPage",
    path: activityPagePath(page),
    // Sama dengan teks H1 halaman ini (+ nomor halaman untuk halaman 2 dst.).
    name: page > 1 ? `Catatan Teknis dan Kegiatan Kami - Halaman ${page}` : "Catatan Teknis dan Kegiatan Kami",
    description: ACTIVITY_PAGE_DESCRIPTION,
  });

  // Gambar sampul & galeri dilengkapi sekali dari daftar PENUH (lihat
  // src/lib/activity-images.ts), lalu dibagi menjadi kunjungan dan tulisan.
  const entries = withActivityImages(activities);
  // Kunjungan hanya di halaman 1 agar tidak berulang di setiap halaman paginasi.
  const visits = page === 1 ? entries.filter((activity) => activity.visit) : [];
  const articles = articleEntries(entries);

  return (
    <>
      {/* Jenis halaman untuk mesin pencari (Tahap S4) - tidak menampilkan apa pun. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(pageSchema) }}
      />

      <PageHero
        eyebrow="Aktivitas"
        // @ts-expect-error: PageHero aslinya menerima string, kita paksa kirim ReactNode agar bisa pakai warna
        title={
          <>
            Catatan Teknis <span className="text-brand-300">dan Kegiatan Kami</span>
          </>
        }
        description=""
        actions={
          <>
            <Button href="#tulisan" variant="accent" size="lg">
              Jelajahi tulisan
            </Button>

            <Button href="/contact" variant="inverted" size="lg">
              Tanya tim kami
            </Button>
          </>
        }
        // Tanpa panel pendamping: teks hero memakai lebar penuh agar tetap seimbang.
        textWidth="wide"
        // Latar sama dengan halaman /artha-labs (Tahap R5A), bukan foto gedung.
        backgroundSrc="/images/artha-labs-hero.png"
      />

      {visits.length > 0 ? (
        // Jarak bawah dikurangi agar menyatu dengan section tulisan di bawahnya.
        <Section id="kunjungan" width="wide" spacing="md" className="pb-8 lg:pb-10">
          <SectionHeading
            title="Kunjungan ke Produsen Alat Laboratorium"
          />
          <ul className="grid-cards mt-8 [--card-min:18rem]">
            {visits.map((visit, index) => (
              <li key={visit.id} className="h-full">
                <ActivityCard activity={toActivityListItem(visit)} eager={index < 3} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* Jarak atas dikurangi: kedua section membentuk satu alur (kunjungan -> tulisan). */}
      <Section
        id="tulisan"
        tone="soft"
        width="wide"
        className={visits.length > 0 ? "scroll-mt-20 pt-8 lg:pt-10" : "scroll-mt-20"}
      >
        <SectionHeading
          title="Artikel dan Panduan Laboratorium"
          description="Pemilihan, prinsip kerja, penggunaan, dan perawatan alat laboratorium, ditulis ringkas dan praktis."
          className="mb-8"
        />
        {/* Isi artikel (body) dibuang dulu: daftar hanya butuh data kartu. */}
        <ActivityGrid activities={articles.map(toActivityListItem)} page={page} />
      </Section>
    </>
  );
}
