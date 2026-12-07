import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ProductViewTracker } from "@/components/analytics/ProductViewTracker";
import { WhatsappLink } from "@/components/analytics/WhatsappLink";
import { FloatingWhatsappContext } from "@/components/layout/FloatingWhatsapp";
import { ProductCard } from "@/components/sections/ProductCard";
import { ProductHeader } from "@/components/sections/ProductHeader";
import { ProductTabs, type ProductTab } from "@/components/sections/ProductTabs";
import { RelatedGuides } from "@/components/sections/RelatedGuides";
import { Button, buttonClasses } from "@/components/ui/Button";
import { DetailTable } from "@/components/ui/DetailTable";
import { Section, SectionHeading } from "@/components/ui/Section";
import { BoxIcon, CheckIcon, MailIcon, WhatsappIcon } from "@/components/ui/icons";
import { getGuidesForProduct } from "@/lib/data/article-catalog-links";
import { getProductCategoryTrail } from "@/lib/data/category-pages";
import { getSeriesComparison, getSeriesSiblings } from "@/lib/data/product-series";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data/products";
import { quoteHref, whatsappInquiryMessage, whatsappQuoteHref, whatsappQuoteMessage } from "@/lib/quote";
import { absoluteUrl, createPageMetadata, jsonLdScript } from "@/lib/seo";
import {
  productJsonLd,
  productMetaDescription,
  productPath,
  productTitle,
} from "@/lib/seo-product";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

/** Semua halaman detail dibuat otomatis dari data - tidak ada halaman hardcoded. */
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

/** Slug produk yang tidak ada langsung dijawab halaman 404 global (Tahap 5E). */
export const dynamicParams = false;

/*
 * Title, meta description, dan JSON-LD produk dihasilkan di lib/seo-product.ts
 * (satu sistem untuk ribuan produk - lihat docs/seo/SEO-GUIDE.md).
 */

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return createPageMetadata({
      title: "Produk tidak ditemukan",
      description: "Produk yang Anda cari tidak tersedia di katalog Artha Labs.",
      path: `/artha-labs/${slug}`,
    });
  }

  return createPageMetadata({
    title: productTitle(product),
    description: productMetaDescription(product),
    path: productPath(product),
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const paragraphs = product.description ?? [];
  const highlights = product.highlights ?? [];
  const packaging = product.packaging ?? [];
  const specifications = product.specifications ?? [];
  const additionalGroups = product.additionalInformation ?? [];
  const relatedProducts = getRelatedProducts(product);
  /** Artikel panduan yang dipasangkan dengan jenis produk ini (Tahap S5). */
  const guides = getGuidesForProduct(product);
  /** Model/varian lain dari seri yang sama (Tahap S6). */
  const seriesSiblings = getSeriesSiblings(product);
  /** Perbedaan spesifikasi antaranggota seri (null bila tidak ada kolom pembeda). */
  const seriesComparison = getSeriesComparison(product);

  const trail = getProductCategoryTrail(product);
  const productUrl = absoluteUrl(productPath(product));
  /** Pesan WhatsApp terisi otomatis: nama, brand, model, tautan produk (tanpa harga). */
  const whatsappHref = whatsappQuoteHref(
    siteConfig.contact.whatsappNumber,
    whatsappQuoteMessage({
      name: product.name,
      brand: product.brand,
      model: product.model,
      productUrl,
    }),
  );

  /*
   * TAB 1 - Detail Produk: deskripsi, poin penting, dan tabel spesifikasi.
   * Spesifikasi tidak lagi menjadi tab tersendiri: pengunjung langsung melihat
   * deskripsi lalu tabel spesifikasinya dalam satu layar gulir.
   */
  const hasHighlights = highlights.length > 0;
  const detailPanel = (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={cn("min-w-0", hasHighlights ? "lg:col-span-8" : "lg:col-span-12")}>
        {paragraphs.length > 0 ? (
          <div className="max-w-content space-y-4">
            {/* TODO: ganti dengan konten asli */}
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>
        ) : (
          <InfoNote>
            Deskripsi lengkap produk ini belum tersedia di katalog. Tim kami dapat mengirimkan
            penjelasan produk bersama penawaran.
          </InfoNote>
        )}

        {/* Spesifikasi - tabel wajib, tampil langsung di bawah deskripsi */}
        <div className="mt-10 max-w-4xl border-t border-line pt-8">
          <h3 className="text-heading font-semibold text-ink">Spesifikasi</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Data teknis lengkap produk ini.
          </p>
          {specifications.length > 0 ? (
            <div className="mt-4">
              <DetailTable
                items={specifications}
                caption={`Spesifikasi Teknis ${product.name}`}
                labelHeader="Spesifikasi"
                valueHeader="Keterangan"
              />
            </div>
          ) : (
            <InfoNote>
              Spesifikasi Teknis produk ini belum tercatat di katalog, sehingga tidak kami tampilkan
              agar informasinya tetap akurat. Kirim permintaan penawaran dan tim kami akan
              melampirkan datasheet resmi dari brand.
            </InfoNote>
          )}
        </div>
      </div>

      {hasHighlights ? (
        <aside className="min-w-0 lg:col-span-4">
          <div className="rounded-xl border border-line bg-surface-muted p-6">
            <h4 className="text-base font-semibold text-ink">
              Poin Penting
            </h4>
            <ul className="mt-4 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                  <span aria-hidden="true" className="mt-0.5 shrink-0 text-accent-500">
                    <CheckIcon width={18} height={18} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}
    </div>
  );

  /* TAB 2 - Informasi Tambahan: packaging + grup informasi lain */
  const hasAdditional = packaging.length > 0 || additionalGroups.length > 0;
  const additionalPanel = hasAdditional ? (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {packaging.length > 0 ? (
        <div className="min-w-0 lg:col-span-7">
          <h3 className="text-heading font-semibold text-ink">Informasi packaging</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Rincian isi kemasan, dimensi, dan bobot pengiriman produk ini.
          </p>
          <div className="mt-4">
            <DetailTable
              items={packaging}
              caption={`Informasi packaging ${product.name}`}
              labelHeader="Packaging"
              valueHeader="Keterangan"
            />
          </div>
        </div>
      ) : null}

      {additionalGroups.length > 0 ? (
        <div className={packaging.length > 0 ? "min-w-0 space-y-6 lg:col-span-5" : "min-w-0 space-y-6 lg:col-span-8"}>
          {additionalGroups.map((group) => (
            <div key={group.id} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="text-base font-semibold text-ink">{group.title}</h3>
              {group.bullets && group.bullets.length > 0 ? (
                <ul className="mt-3 space-y-2.5">
                  {group.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                      <span aria-hidden="true" className="mt-0.5 shrink-0 text-accent-500">
                        <CheckIcon width={18} height={18} />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
              {group.items && group.items.length > 0 ? (
                <dl className="mt-3 divide-y divide-line">
                  {group.items.map((item) => (
                    <div key={item.label} className="grid gap-1 py-2.5 sm:grid-cols-2">
                      <dt className="text-sm font-semibold text-ink">{item.label}</dt>
                      <dd className="text-sm leading-relaxed text-ink-muted">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {group.note ? (
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{group.note}</p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  ) : (
    <div className="max-w-3xl">
      <InfoNote>
        Informasi packaging, fitur, garansi, dan sertifikasi produk ini belum tersedia di katalog.
        Kami akan melampirkan keterangan lengkapnya pada dokumen penawaran.
      </InfoNote>
    </div>
  );

  const tabs: ProductTab[] = [
    { id: "detail", label: "Detail Produk", content: detailPanel },
    { id: "tambahan", label: "Informasi Tambahan", content: additionalPanel },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(productJsonLd(product)) }}
      />

      {/* GA4 view_item (tanpa harga). Tidak merender apa pun. */}
      <ProductViewTracker
        item={{
          item_id: product.id,
          item_name: product.name,
          item_brand: product.brand,
          item_category: trail.category?.label ?? product.category,
          item_category2: product.subcategory,
          item_category3: product.productType,
        }}
      />

      {/* Tombol WhatsApp mengambang (layout.tsx) memakai pesan berisi produk ini. */}
      <FloatingWhatsappContext
        itemId={product.id}
        message={whatsappInquiryMessage({
          name: product.name,
          brand: product.brand,
          model: product.model,
          productUrl,
        })}
      />

      <ProductHeader product={product} />

      {/* INFORMASI PRODUK - 2 tab compact: detail (deskripsi + spesifikasi) dan informasi tambahan */}
      <Section width="wide">
        <SectionHeading title="Informasi Produk" />
        <ProductTabs tabs={tabs} className="mt-8" />

        {/* CTA ringkas - tetap satu design system, tidak memakai banner besar */}
        <div className="mt-12 flex flex-col gap-4 rounded-xl border border-line bg-surface-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-xl font-semibold text-ink">Butuh penawaran produk ini?</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              Subjek dan pesan akan otomatis terisi sesuai produk yang Anda buka.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href={quoteHref(product)} size="lg" rel="nofollow">
              <MailIcon aria-hidden="true" width={18} height={18} />
              Minta Penawaran
            </Button>
            {/* Pesan WhatsApp sudah berisi nama, brand, model, dan tautan produk. */}
            <WhatsappLink
              href={whatsappHref}
              location="product_cta"
              itemId={product.id}
              className={buttonClasses("secondary", "lg")}
            >
              <WhatsappIcon aria-hidden="true" width={18} height={18} />
              Tanya via WhatsApp
            </WhatsappLink>
          </div>
        </div>
      </Section>

      {/* MODEL LAIN DALAM SERI - hanya tampil bila produk ini punya model seseri */}
      {seriesSiblings.length > 0 ? (
        <Section width="wide" spacing="sm" className="border-t border-line">
          <SectionHeading title="Model lain dalam seri ini" />
          {seriesComparison ? (
            <SeriesComparisonTable comparison={seriesComparison} seriesName={product.name} />
          ) : (
            <ul className="mt-6 max-w-4xl border-t border-line-strong">
              {seriesSiblings.map((item) => (
                <li key={item.id} className="border-b border-line-strong">
                  <Link
                    href={`/artha-labs/${item.slug}`}
                    className="group/item flex min-h-[56px] flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                  >
                    <span className="text-lg font-semibold leading-snug text-ink transition-colors duration-200 group-hover/item:text-brand-700">
                      {item.name}
                    </span>
                    <span className="break-words font-mono text-sm text-ink-subtle">{item.model}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
      ) : null}

      {/* PANDUAN TERKAIT - hanya tampil bila ada artikel untuk jenis produk ini */}
      {guides.length > 0 ? (
        <Section width="wide" spacing="sm" className="border-t border-line">
          <SectionHeading title="Panduan terkait" />
          <RelatedGuides guides={guides} className="mt-6 max-w-4xl" />
        </Section>
      ) : null}

      {/* RELATED PRODUCTS - hanya tampil bila ada produk lain yang relevan */}
      {relatedProducts.length > 0 ? (
        <Section tone="muted" width="wide" spacing="sm">
          <SectionHeading title="Produk Terkait" />
          <ul className="grid-cards mt-8 [--card-min:16rem]">
            {relatedProducts.map((item) => (
              <li key={item.id} className="h-full">
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}

/**
 * Tabel perbandingan seri: nama model + maks. 3 spesifikasi yang berbeda
 * antaranggota (diambil dari tabel spesifikasi masing-masing produk). Baris
 * produk yang sedang dibuka ditandai, baris lain menaut ke halamannya.
 * Gaya mengikuti DetailTable agar tetap satu design system.
 */
function SeriesComparisonTable({
  comparison,
  seriesName,
}: {
  comparison: NonNullable<ReturnType<typeof getSeriesComparison>>;
  seriesName: string;
}) {
  return (
    <div className="scrollbar-soft mt-6 max-w-5xl overflow-x-auto overflow-y-hidden rounded-xl border border-line bg-surface">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <caption className="sr-only">Perbandingan {seriesName} dengan model lain dalam seri yang sama</caption>
        <thead>
          <tr className="bg-surface-muted text-ink">
            <th scope="col" className="px-4 py-3 text-sm font-semibold sm:px-5">
              Model
            </th>
            {comparison.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 text-sm font-semibold sm:px-5">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map((row) => (
            <tr
              key={row.product.id}
              aria-current={row.current ? "page" : undefined}
              className={row.current ? "bg-brand-50/60" : "transition-colors duration-200 hover:bg-brand-50/60"}
            >
              <th scope="row" className="break-words border-t border-line px-4 py-3 align-top font-semibold text-ink sm:px-5">
                {row.current ? (
                  <span>
                    {row.product.name}
                    <span className="mt-0.5 block text-xs font-normal text-ink-subtle">Produk ini</span>
                  </span>
                ) : (
                  <Link
                    href={`/artha-labs/${row.product.slug}`}
                    className="text-ink underline-offset-4 transition-colors duration-200 hover:text-brand-700 hover:underline"
                  >
                    {row.product.name}
                  </Link>
                )}
              </th>
              {row.values.map((value, index) => (
                <td
                  key={comparison.columns[index]}
                  className="break-words border-t border-line px-4 py-3 align-top leading-relaxed text-ink-muted sm:px-5"
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Catatan netral saat sebuah field data belum tersedia - bukan pesan error. */
function InfoNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 flex items-start gap-3.5 rounded-xl border border-line bg-surface-muted p-5">
      <span
        aria-hidden="true"
        className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"
      >
        <BoxIcon width={18} height={18} />
      </span>
      <p className="text-sm leading-relaxed text-ink-muted">{children}</p>
    </div>
  );
}