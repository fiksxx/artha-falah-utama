import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Section } from "@/components/ui/Section";
import { brands } from "@/lib/data/brands";
import { joinIndonesian } from "@/lib/data/category-pages";
import { BRAND_INDEX_PATH, brandCollections, brandSlug } from "@/lib/data/collections";
import { createPageMetadata, itemListJsonLd, jsonLdScript, pageJsonLd } from "@/lib/seo";

/**
 * Daftar brand: /brand. Menautkan landing page setiap brand yang punya produk
 * di katalog. Brand tanpa produk hanya disebut sebagai teks (tanpa halaman).
 */
const HEADING = "Brand Alat Laboratorium & Reagen";
const DESCRIPTION =
  "Daftar brand alat laboratorium, reagen, dan alat kesehatan di katalog Artha Labs. Pilih brand untuk melihat produk, spesifikasi, dan minta penawaran.";

export const metadata = createPageMetadata({
  title: HEADING,
  description: DESCRIPTION,
  path: BRAND_INDEX_PATH,
});

export default function BrandIndexPage() {
  const withPage = new Set(brandCollections.map((collection) => collection.slug));
  const logoOf = (name: string) => brands.find((brand) => brand.name === name)?.logo;
  const otherBrands = brands.filter((brand) => !withPage.has(brandSlug(brand.name))).map((brand) => brand.name);

  const schemas = [
    pageJsonLd({ type: "CollectionPage", path: BRAND_INDEX_PATH, name: HEADING, description: DESCRIPTION }),
    itemListJsonLd(
      brandCollections.map((collection) => ({ name: collection.label, path: collection.path })),
      { name: HEADING },
    ),
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      ))}

      <section className="border-b border-line bg-surface">
        <Container width="wide" className="py-8 lg:py-12">
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Artha Labs", href: "/artha-labs" },
              { label: "Brand" },
            ]}
          />
          <h1 className="mt-5 max-w-4xl text-[clamp(1.75rem,1.1rem+2.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
            {HEADING}
          </h1>
          <p className="mt-5 max-w-content text-base leading-relaxed text-ink-muted">{DESCRIPTION}</p>
        </Container>
      </section>

      <Section width="wide" spacing="sm">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brandCollections.map((collection) => {
            const logo = logoOf(collection.label);
            return (
              <li key={collection.slug} className="h-full">
                <article className="group/brand relative flex h-full items-center gap-5 rounded-xl border border-line bg-surface p-5 transition-colors duration-200 hover:border-brand-300">
                  {logo ? (
                    <Image
                      src={logo}
                      alt=""
                      width={320}
                      height={160}
                      sizes="96px"
                      className="h-12 w-24 shrink-0 object-contain"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-ink">
                      <Link
                        href={collection.path}
                        className="rounded transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover/brand:text-brand-700"
                      >
                        {collection.label}
                      </Link>
                    </h2>
                    <p className="mt-1 text-sm text-ink-subtle">
                      <span className="font-mono">{collection.products.length}</span> produk
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {otherBrands.length > 0 ? (
          <p className="mt-8 max-w-content text-sm leading-relaxed text-ink-muted">
            Produk dari brand lain yang kami sediakan, seperti {joinIndonesian(otherBrands)}, belum
            tercantum di katalog online. Tanyakan ketersediaannya melalui{" "}
            <Link href="/contact" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
              permintaan penawaran
            </Link>
            .
          </p>
        ) : null}
      </Section>
    </>
  );
}
