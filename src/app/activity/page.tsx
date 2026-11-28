import { ActivityCard } from "@/components/sections/ActivityCard";
import { ActivityGrid } from "@/components/sections/ActivityGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { toActivityListItem } from "@/lib/activity-meta";
import { withActivityImages } from "@/lib/activity-images";
import { activities } from "@/lib/data/activities";
import { createPageMetadata, jsonLdScript, pageJsonLd } from "@/lib/seo";

/** Dipakai meta description dan JSON-LD halaman agar keduanya selalu sama. */
const PAGE_DESCRIPTION =
  "Panduan dan artikel seputar pemilihan, penggunaan, dan perawatan alat laboratorium, serta dokumentasi kunjungan Artha Labs ke produsen alat laboratorium di China.";

export const metadata = createPageMetadata({
  title: "Panduan & Artikel Alat Laboratorium",
  description: PAGE_DESCRIPTION,
  path: "/activity",
  keywords: [
    "panduan alat laboratorium",
    "cara menggunakan alat laboratorium",
    "cara memilih alat laboratorium",
    "perawatan alat lab",
    "troubleshooting alat laboratorium",
    "penyimpanan reagen",
    "kegiatan perusahaan",
    "factory visit",
    "kunjungan pabrik alat laboratorium",
  ],
});

/**
 * Halaman Activity.
 *
 * Susunan:
 *   1. Hero             : judul halaman + tombol aksi (tanpa panel pendamping).
 *   2. Kunjungan        : dokumentasi company visit & factory visit ke produsen,
 *                         satu kartu per kunjungan (masing-masing punya halaman sendiri).
 *   3. Artikel & panduan: daftar tulisan dengan filter dan pencarian.
 *
 * Kunjungan sengaja tidak diulang di daftar tulisan agar tidak ada kartu yang
 * tampil dua kali di halaman yang sama.
 */
export default function ActivityPage() {
  const pageSchema = pageJsonLd({
    type: "CollectionPage",
    path: "/activity",
    // Sama dengan teks H1 halaman ini.
    name: "Catatan Teknis dan Kegiatan Kami",
    description: PAGE_DESCRIPTION,
  });

  // Gambar sampul & galeri dilengkapi sekali dari daftar PENUH (lihat
  // src/lib/activity-images.ts), lalu dibagi menjadi kunjungan dan tulisan.
  const entries = withActivityImages(activities);
  const visits = entries.filter((activity) => activity.visit);
  const articles = entries.filter((activity) => !activity.visit);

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
        description="Pertanyaan yang paling sering masuk ke tim kami soal pemilihan, penggunaan, dan perawatan alat laboratorium, kami tulis ulang di sini. Ditambah catatan kegiatan yang kami jalankan bersama klien dan mitra."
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
            description="Dokumentasi company visit dan factory visit Artha Labs ke produsen alat laboratorium di China: mengenal produk dan fasilitas produksinya dari dekat, serta membangun hubungan kerja sama langsung dengan produsen."
          />
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visits.map((visit, index) => (
              <li key={visit.id} className="h-full">
                <ActivityCard activity={toActivityListItem(visit)} eager={index < 3} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* Jarak atas dikurangi: kedua section membentuk satu alur (kunjungan -> tulisan). */}
      <Section id="tulisan" tone="soft" width="wide" className="pt-8 lg:pt-10">
        <SectionHeading
          title="Artikel dan Panduan Laboratorium"
          description="Pemilihan, prinsip kerja, penggunaan, dan perawatan alat laboratorium, ditulis ringkas dan praktis."
          className="mb-8"
        />
        {/* Isi artikel (body) dibuang dulu: daftar hanya butuh data kartu. */}
        <ActivityGrid activities={articles.map(toActivityListItem)} />
      </Section>
    </>
  );
}
