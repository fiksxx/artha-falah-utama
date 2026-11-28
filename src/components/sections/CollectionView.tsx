import Link from "next/link";

import { WhatsappLink } from "@/components/analytics/WhatsappLink";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/sections/ProductCard";
import { RelatedGuides } from "@/components/sections/RelatedGuides";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Pagination } from "@/components/ui/Pagination";
import { Section, SectionHeading } from "@/components/ui/Section";
import { MailIcon, WhatsappIcon } from "@/components/ui/icons";
import { getGuidesForProducts } from "@/lib/data/article-catalog-links";
import {
  BRAND_INDEX_PATH,
  COLLECTION_PAGE_SIZE,
  type Collection,
  brandLinksWithin,
  brandSubcategoryLinks,
  childCollectionsOf,
  collectionPageCount,
  collectionPageItems,
  collectionPagePath,
  refinementsOf,
} from "@/lib/data/collections";
import { absoluteUrl, itemListJsonLd, jsonLdScript, pageJsonLd } from "@/lib/seo";
import { productPath } from "@/lib/seo-product";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * LANDING PAGE KOLEKSI PRODUK
 * ===========================
 *
 * Dipakai halaman kategori, subkategori, jenis produk, dan brand (lihat
 * lib/data/collections.ts). Komponen server murni: tidak menambah JavaScript
 * di browser selain yang sudah dipakai kartu produk.
 *
 *   Breadcrumb -> H1 + pengantar (halaman 1) -> tautan penyaring
 *   -> grid kartu produk (ProductCard yang sama dengan katalog)
 *   -> paginasi <a href> asli -> panduan terkait -> ajakan penawaran
 *
 * Pencarian & filter lengkap tetap di katalog /artha-labs; tombol "Saring di
 * katalog" membukanya dalam keadaan sudah tersaring ke koleksi ini.
 */

const KIND_LABEL: Record<Collection["kind"], string> = {
  category: "Kategori produk",
  subcategory: "Subkategori produk",
  type: "Jenis produk",
  brand: "Brand",
};

const chipClass =
  "inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm font-medium text-ink-muted transition-colors duration-200 ease-smooth hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700";

function breadcrumbFor(collection: Collection, page: number): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Artha Labs", href: "/artha-labs" },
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

function ChipGroup({
  title,
  links,
  nofollow = false,
}: {
  title: string;
  links: Array<{ label: string; href: string; count: number }>;
  /** true untuk tautan ke katalog tersaring (URL ber-parameter, canonical /artha-labs). */
  nofollow?: boolean;
}) {
  if (links.length === 0) return null;
  return (
    <div>
      <h2 className="text-[0.9375rem] font-semibold text-ink">{title}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} rel={nofollow ? "nofollow" : undefined} className={chipClass}>
              {link.label}
              <span className="font-mono text-[0.8125rem] text-ink-subtle">{link.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CollectionView({ collection, page }: { collection: Collection; page: number }) {
  const pageCount = collectionPageCount(collection);
  const items = collectionPageItems(collection, page);
  const offset = (page - 1) * COLLECTION_PAGE_SIZE;
  const total = collection.products.length;
  const isFirstPage = page === 1;
  const currentPath = collectionPagePath(collection, page);

  const toLinks = (list: Collection[]) =>
    list.map((item) => ({ label: item.label, href: item.path, count: item.products.length }));

  const refinements = toLinks(refinementsOf(collection));
  const popularTypes =
    collection.kind === "category" && collection.category
      ? toLinks(childCollectionsOf(collection.category.slug).filter((item) => item.kind === "type" && item.indexable))
      : [];
  const brandLinks = brandLinksWithin(collection);
  const brandCategoryLinks = brandSubcategoryLinks(collection);
  const guides = isFirstPage ? getGuidesForProducts(collection.products) : [];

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

      <section className="border-b border-line bg-surface">
        <Container width="wide" className="py-8 lg:py-12">
          <Breadcrumb items={breadcrumbFor(collection, page)} />

          <p className="mt-5 text-[0.9375rem] font-semibold text-brand-700">
            {KIND_LABEL[collection.kind]}
          </p>
          <h1 className="mt-2 max-w-4xl text-[clamp(1.75rem,1.1rem+2.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
            {collection.heading}
          </h1>

          {isFirstPage ? (
            <div className="mt-5 max-w-content space-y-3">
              {collection.intro.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-ink-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-base text-ink-muted">
              Halaman {page} dari {pageCount}.{" "}
              <Link href={collection.path} className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                Kembali ke halaman pertama
              </Link>
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact" size="lg">
              <MailIcon aria-hidden="true" width={18} height={18} />
              Minta Penawaran
            </Button>
            <Link
              href={collection.catalogHref}
              rel="nofollow"
              className={buttonClasses("secondary", "lg")}
            >
              Saring di katalog
            </Link>
          </div>

          {refinements.length > 0 || popularTypes.length > 0 || brandLinks.length > 0 || brandCategoryLinks.length > 0 ? (
            <div className="mt-8 space-y-6 border-t border-line pt-6">
              <ChipGroup
                title={collection.kind === "category" ? "Subkategori" : "Jenis terkait"}
                links={refinements}
              />
              <ChipGroup title="Jenis alat populer" links={popularTypes} />
              <ChipGroup title="Saring per brand" links={brandLinks} nofollow />
              <ChipGroup title={`Produk ${collection.label} per subkategori`} links={brandCategoryLinks} nofollow />
            </div>
          ) : null}
        </Container>
      </section>

      <Section width="wide" spacing="sm">
        <p aria-live="polite" className="text-[0.9375rem] text-ink-muted">
          Menampilkan{" "}
          <span className="font-semibold text-ink">
            {offset + 1}–{offset + items.length}
          </span>{" "}
          dari {total} produk
        </p>

        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product, index) => (
            <li key={product.id} className="h-full">
              <ProductCard
                product={product}
                eager={index < 2}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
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
      </Section>

      {guides.length > 0 ? (
        <Section width="wide" spacing="sm" className="border-t border-line">
          <SectionHeading title="Panduan terkait" />
          <RelatedGuides guides={guides} className="mt-6 max-w-4xl" />
        </Section>
      ) : null}

      <Section width="wide" spacing="sm" className={cn(guides.length === 0 && "pt-0")}>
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
