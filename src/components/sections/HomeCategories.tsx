import Image from "next/image";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { categoryHref, categoryPages } from "@/lib/data/category-pages";
import { typeCollections } from "@/lib/data/collections";

/**
 * Foto kartu per kategori (kunci = slug kategori). File lokal di
 * /public/images. Mengganti foto cukup dengan menimpa berkasnya (rasio 16:10,
 * mis. 1600 x 1000 px) atau mengubah `src` di bawah.
 */
const PANEL_PHOTO: Record<string, { src: string; alt: string; position: string }> = {
  "alat-laboratorium": {
    src: "/images/activities/activity-15.png",
    alt: "Teknisi bersarung tangan menyetel komponen instrumen laboratorium",
    position: "object-[50%_45%]",
  },
  reagen: {
    src: "/images/gambar-reagen.png",
    alt: "Botol reagen dan bahan kimia laboratorium",
    position: "object-[50%_60%]",
  },
  "alat-kesehatan": {
    src: "/images/gambar-alat-kesehatan.jpg",
    alt: "Autoklaf CSSD, chemistry analyzer, dan hematology analyzer untuk fasilitas kesehatan",
    position: "object-center",
  },
};

/**
 * Tentang Kami - "Jual Reagen, Alat Laboratorium, dan Alat Kesehatan".
 *
 * Ketiga kategori tampil sebagai kartu yang SERAGAM dan ringkas:
 * foto -> judul -> deskripsi -> "Buka Katalog". Urutan: kategori dengan produk
 * terbanyak lebih dulu. Statistik jumlah produk/subkategori sengaja tidak
 * ditampilkan.
 *
 * SELURUH KARTU DAPAT DIKLIK dan membuka landing page kategori
 * (/<slug>, mis. /alat-laboratorium) yang langsung menampilkan produk. Caranya sama dengan ActivityCard: tautan pada judul diberi
 * overlay `after:` yang menutupi kartu, sehingga hanya ada SATU tautan per
 * kartu (tanpa anchor bersarang). "Buka Katalog" hanya tampilan tombol.
 *
 * Teks deskripsi diambil dari `intro` di lib/data/category-pages.ts.
 *
 * Tata letak:
 *   Desktop (lg) : tiga kolom, foto di atas.
 *   Tablet (md)  : satu kolom, foto di kiri dan isi di kanan.
 *   Mobile       : satu kolom, foto di atas.
 */
export function HomeCategories() {
  const pages = [...categoryPages].sort((a, b) => b.products.length - a.products.length);
  /** 12 jenis produk dengan produk terbanyak. */
  const popularTypes = typeCollections
    .filter((item) => item.indexable)
    .sort((a, b) => b.products.length - a.products.length)
    .slice(0, 12);

  return (
    <Section id="lini-bisnis" spacing="md" width="wide">
      <SectionHeading
        title="Jual Reagen, Alat Laboratorium, dan Alat Kesehatan"
      />

      <Reveal stagger className="mt-9 grid gap-6 lg:grid-cols-3">
        {pages.map((page) => {
          const photo = PANEL_PHOTO[page.slug];
          const headingId = `kategori-${page.slug}`;

          return (
            <RevealItem key={page.slug} className="h-full">
              <article
                aria-labelledby={headingId}
                className="group/cat relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 ease-smooth hover:-translate-y-[3px] hover:border-brand-300 focus-within:border-brand-300 motion-reduce:transform-none md:flex-row lg:flex-col"
              >
                {photo ? (
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-surface-strong md:aspect-auto md:min-h-[240px] md:basis-[40%] lg:aspect-[16/10] lg:min-h-0 lg:basis-auto">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 40vw, 33vw"
                      className={`object-cover transition-transform duration-500 ease-smooth group-hover/cat:scale-[1.03] motion-reduce:transform-none ${photo.position}`}
                    />
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3
                    id={headingId}
                    className="text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-ink"
                  >
                    <Link
                      href={categoryHref(page)}
                      aria-label={`${page.label}: buka katalog`}
                      className="rounded transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover/cat:text-brand-700"
                    >
                      {page.label}
                    </Link>
                  </h3>

                  <p className="mt-3 text-[0.9375rem] leading-[1.65] text-ink-muted">{page.intro}</p>

                  {/* Tampilan tombol saja - seluruh kartu sudah menjadi tautan */}
                  <div className="mt-auto pt-6">
                    <span
                      aria-hidden="true"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line-strong bg-surface px-5 text-center text-[0.9375rem] font-semibold text-ink transition duration-200 ease-smooth group-hover/cat:border-brand-300 group-hover/cat:bg-brand-50 group-hover/cat:text-brand-700 sm:w-auto"
                    >
                      Buka Katalog
                      <ArrowRightIcon
                        width={16}
                        height={16}
                        className="transition-transform duration-200 ease-smooth group-hover/cat:translate-x-1 motion-reduce:transform-none"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </RevealItem>
          );
        })}
      </Reveal>

      {/* Jenis alat populer - tautan teks ringkas ke landing page jenis produk
          (lib/data/collections.ts). Hanya jenis yang layak diindeks. */}
      {popularTypes.length > 0 ? (
        <nav aria-labelledby="jenis-populer" className="mt-8 border-t border-line pt-6">
          <h3 id="jenis-populer" className="text-[0.9375rem] font-semibold text-ink">
            Jenis alat populer
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {popularTypes.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-line bg-surface px-3.5 text-sm font-medium text-ink-muted transition-colors duration-200 ease-smooth hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </Section>
  );
}
