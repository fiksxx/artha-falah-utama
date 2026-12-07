import Image from "next/image";

import { WhatsappLink } from "@/components/analytics/WhatsappLink";
import { Container } from "@/components/layout/Container";
import { CollectionCatalog } from "@/components/sections/CollectionCatalog";
import { CollectionNavMenu, CollectionSidebar } from "@/components/sections/CollectionNav";
import { ProductCard } from "@/components/sections/ProductCard";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Pagination } from "@/components/ui/Pagination";
import { Section } from "@/components/ui/Section";
import { MailIcon, WhatsappIcon } from "@/components/ui/icons";
import {
  BRAND_INDEX_PATH,
  COLLECTION_PAGE_SIZE,
  type Collection,
  collectionFacets,
  collectionPageCount,
  collectionPageItems,
  collectionPagePath,
} from "@/lib/data/collections";
import { absoluteUrl, itemListJsonLd, jsonLdScript, pageJsonLd } from "@/lib/seo";
import { productPath } from "@/lib/seo-product";
import { siteConfig } from "@/lib/site";

/**
 * LANDING PAGE KOLEKSI PRODUK
 * ===========================
 *
 * Template TUNGGAL untuk semua halaman kategori, subkategori, jenis produk,
 * dan brand (lihat lib/data/collections.ts). Yang berbeda antar-halaman hanya
 * data koleksinya (URL, judul, deskripsi, produk, metadata, breadcrumb).
 *
 *   Katalog Produk Artha Labs (langsung di bagian atas halaman):
 *     pita hijau ringkas: breadcrumb, label, H1 (tanpa deskripsi & pemilih kategori)
 *     kartu alat (cari + filter + urutan) yang menumpang di tepi bawah pita
 *     navigasi kategori + subkategori + jenis alat (NAVIGASI, URL berbeda; tanpa "Semua")
 *     pencarian + urutan + filter Brand / Jenis Produk / Ketersediaan (DI DALAM halaman)
 *     grid kartu produk server + paginasi <a href> asli (bisa dirayapi)
 *   -> ajakan penawaran
 *
 * Revisi 4 Des 2026 (malam): pita atas memakai foto latar + lapisan gelap
 * seperti hero halaman Aktivitas; section "Panduan terkait <kategori>"
 * dihapus dari halaman katalog (artikelnya tetap ada di /activity).
 *
 * Revisi UI 4 Des 2026: section pengantar panjang (paragraf, jumlah produk,
 * daftar brand, "Jenis alat populer") dihapus atas permintaan pemilik.
 *
 * Revisi 4 Des 2026: katalog gabungan /artha-labs dihapus (dialihkan ke
 * /alat-laboratorium), sehingga tidak ada lagi tombol "Saring di katalog".
 */

/**
 * Foto latar pita katalog: foto ruang pamer Artha Falah Utama yang juga dipakai
 * hero Aktivitas (public/images/artha-labs-hero.png), dikonversi ke WebP
 * (1024 x 549 px, ±70 KB, dari PNG 782 KB). next/image menyajikan
 * AVIF/WebP sesuai lebar layar.
 */
const CATALOG_HERO_IMAGE = "/images/katalog-hero.webp";

function breadcrumbFor(collection: Collection, page: number): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: "Beranda", href: "/" },
  ];

  if (collection.kind === "brand") {
    items.push({ label: "Brand", href: BRAND_INDEX_PATH });
  } else if (collection.kind !== "category" && collection.category) {
    items.push({ label: collection.category.label, href: `/${collection.category.slug}` });
    if (collection.kind === "type" && collection.subcategory) {
      items.push({
        label: collection.subcategory.name,
        href: `/${collection.category.slug}/${collection.subcategory.slug}`,
      });
    }
  }

  if (page > 1) {
    items.push({ label: collection.label, href: collection.path });
    items.push({ label: `Halaman ${page}` });
  } else {
    items.push({ label: collection.label });
  }
  return items;
}

export function CollectionView({ collection, page }: { collection: Collection; page: number }) {
  const pageCount = collectionPageCount(collection);
  const items = collectionPageItems(collection, page);
  const offset = (page - 1) * COLLECTION_PAGE_SIZE;
  const total = collection.products.length;
  const currentPath = collectionPagePath(collection, page);

  const whatsappMessage = `Halo Artha Labs, saya ingin meminta penawaran untuk ${collection.label}. Halaman: ${absoluteUrl(collection.path)}`;
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const schemas = [
    pageJsonLd({
      type: "CollectionPage",
      path: currentPath,
      name: collection.heading,
      description: collection.description,
    }),
    itemListJsonLd(
      items.map((product) => ({ name: product.name, path: productPath(product) })),
      { name: collection.heading, offset },
    ),
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }}
        />
      ))}

      {/* KATALOG PRODUK ARTHA LABS (revisi UI 4 Des 2026)
          1. Pita atas ringkas: breadcrumb, label, dan H1 di atas foto latar
             (CATALOG_HERO_IMAGE) dengan lapisan gelap `hero-scrim` - pendekatan
             yang sama dengan hero halaman Aktivitas, ditambah lapisan tipis
             `bg-brand-950/15` karena pita ini lebih pendek (teks lebih dekat
             ke bagian foto yang terang). Tanpa animasi zoom.
          2. Kartu alat (cari, filter, urutan) MENUMPANG di tepi bawah pita.
          3. Navigasi kategori & subkategori (sidebar / dropdown) + hasil + paginasi.
          Kategori = navigasi halaman (URL berbeda), filter = penyempit di dalam
          halaman ini (CollectionCatalog). Meta description, canonical, dan
          structured data tidak berubah. */}
      <section id="katalog" className="bg-surface pb-[3.25rem] lg:pb-20">
        <div className="relative isolate overflow-hidden bg-brand-950 text-white">
          {/* Dekoratif: alt kosong. `fill` + object-cover = tanpa distorsi; tinggi
              pita ditentukan isi teks sehingga tidak ada pergeseran layout. */}
          <Image
            src={CATALOG_HERO_IMAGE}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[74%_40%] sm:object-[center_42%]"
          />
          <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-950/15" />

          <Container width="full" className="pb-[4.5rem] pt-5 sm:pb-[5rem] lg:pb-[5.5rem] lg:pt-7">
            <Breadcrumb tone="invert" items={breadcrumbFor(collection, page)} />
            <p className="mt-4 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-300 lg:mt-5">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
              Katalog Produk Artha Labs
            </p>
            <h1 className="mt-2.5 text-balance text-[clamp(1.75rem,0.9rem+2.1vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white [text-shadow:0_1px_18px_rgb(var(--color-brand-950)/0.45)]">
              {collection.heading}
            </h1>
          </Container>
        </div>

        <Container width="full" className="relative z-10 -mt-12 sm:-mt-14">
          <CollectionCatalog
            scope={collection.scope}
            facets={collectionFacets(collection)}
            label={collection.label}
            showBrandFilter={collection.kind !== "brand"}
            pageInfo={{ from: offset + 1, to: offset + items.length, total }}
            sidebar={<CollectionSidebar collection={collection} />}
            mobileNav={<CollectionNavMenu collection={collection} />}
          >
            <ul className="grid-cards [--card-min:min(100%,15rem)]">
              {items.map((product, index) => (
                <li key={product.id} className="h-full">
                  <ProductCard product={product} eager={index < 2} />
                </li>
              ))}
            </ul>

            <Pagination
              page={page}
              pageCount={pageCount}
              hrefFor={(value) => collectionPagePath(collection, value)}
              label={`Halaman ${collection.label}`}
              className="mt-10"
            />
          </CollectionCatalog>
        </Container>
      </section>

      <Section width="full" spacing="sm" className="pt-0 lg:pt-0">
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-ink">Butuh penawaran {collection.label}?</h2>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              Kirim daftar kebutuhan Anda melalui formulir atau WhatsApp untuk mendapatkan penawaran.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href="/contact" size="lg">
              <MailIcon aria-hidden="true" width={18} height={18} />
              Minta Penawaran
            </Button>
            <WhatsappLink
              href={whatsappHref}
              location={`collection_${collection.kind}`}
              className={buttonClasses("secondary", "lg")}
            >
              <WhatsappIcon aria-hidden="true" width={18} height={18} />
              WhatsApp
            </WhatsappLink>
          </div>
        </div>
      </Section>
    </>
  );
}
