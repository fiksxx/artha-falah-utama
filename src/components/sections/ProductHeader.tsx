import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, DownloadIcon, MailIcon } from "@/components/ui/icons";
import { CATALOG_PATH } from "@/lib/catalog";
import { getProductCategoryTrail } from "@/lib/data/category-pages";
import {
  brandCollectionPath,
  categoryCollectionPath,
  subcategoryCollectionPath,
  typeCollectionForProduct,
} from "@/lib/data/collections";
import { priceLabel, publicPrice } from "@/lib/pricing";
import { quoteHref } from "@/lib/quote";
import { catalogNumberAliases } from "@/lib/catalog-number";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

/**
 * Header halaman detail produk (Tahap R4): latar terang, tanpa foto gedung.
 * Fokusnya foto produk dan tombol penawaran; gayanya mengikuti kartu produk
 * (foto utuh di ubin abu muda, brand hijau, model huruf mono).
 * Desktop: [ gambar ] | [ informasi ]. Mobile: gambar -> informasi -> CTA.
 */
export function ProductHeader({ product }: { product: Product }) {
  const trail = getProductCategoryTrail(product);
  /** Landing page jenis produk (mis. /alat-laboratorium/autoclave) bila ada. */
  const typeCollection = typeCollectionForProduct(product);
  const subcategoryPath =
    trail.category && trail.subcategory
      ? subcategoryCollectionPath(trail.category.slug, trail.subcategory.slug)
      : undefined;

  // Ringkasan spesifikasi kunci. Semuanya dari data produk, tidak ada teks tetap.
  // `href` = tautan kontekstual ke landing page yang relevan (bila ada).
  const meta: Array<{ label: string; value: string; mono?: boolean; href?: string }> = [
    { label: "Brand", value: product.brand, href: brandCollectionPath(product.brand) },
    {
      label: "Model",
      // Nomor katalog Merck juga ditampilkan dalam penulisan tanpa titik
      // (1.00030 -> 100030) yang lazim dipakai pembeli; nilai aslinya tidak diubah.
      value: [product.model, ...catalogNumberAliases(product)].join(" / "),
      mono: true,
    },
    {
      label: "Kategori",
      value: trail.category?.label ?? product.category,
      href: trail.category ? categoryCollectionPath(trail.category.slug) : undefined,
    },
    { label: "Subkategori", value: product.subcategory, href: subcategoryPath },
    { label: "Jenis Produk", value: product.productType, href: typeCollection?.path },
    { label: "Ketersediaan", value: product.availability },
  ];

  return (
    <section className="border-b border-line bg-surface">
      <Container width="wide" className="py-8 lg:py-12">
        {/* Breadcrumb: Beranda / Kategori / Subkategori / Produk (Des 2026: tanpa
            "Artha Labs" karena katalog gabungan /artha-labs sudah dialihkan).
            Kategori & subkategori menuju landing page-nya (lib/data/collections.ts),
            yang langsung menampilkan produk. */}
        <Breadcrumb
          items={[
            { label: "Beranda", href: "/" },
            ...(trail.category
              ? [{ label: trail.category.label, href: categoryCollectionPath(trail.category.slug) }]
              : []),
            ...(trail.category && trail.subcategory
              ? [
                  {
                    label: trail.subcategory.name,
                    href: subcategoryCollectionPath(trail.category.slug, trail.subcategory.slug),
                  },
                ]
              : []),
            { label: product.name },
          ]}
        />

        <Link
          href={
            trail.category && trail.subcategory
              ? subcategoryCollectionPath(trail.category.slug, trail.subcategory.slug)
              : trail.category
                ? categoryCollectionPath(trail.category.slug)
                : CATALOG_PATH
          }
          className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-600"
        >
          <ArrowLeftIcon aria-hidden="true" />
          Kembali ke {trail.subcategory?.name ?? trail.category?.label ?? "katalog"}
        </Link>

        <div className="mt-4 grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Gambar produk - tampil utuh (object-contain) di ubin abu muda */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl bg-surface-muted p-6 sm:p-10">
              <div className="relative h-full w-full">
                {/* TODO: ganti dengan konten asli */}
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>

          {/* Informasi produk + CTA */}
          <div className="lg:col-span-6">
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[0.9375rem]">
              <span className="font-semibold text-brand-700">{product.brand}</span>
              <span className="break-words font-mono text-sm text-ink-subtle">{product.model}</span>
            </p>

            <h1 className="mt-3 text-[clamp(1.75rem,1.1rem+2.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              {product.name}
            </h1>

            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {/* HARGA - harga publik (Rp...) atau "Harga berdasarkan penawaran" bila
                  produk tidak punya harga publik. Logika di lib/pricing.ts. */}
              <span
                className={cn(
                  "font-semibold text-ink",
                  publicPrice(product.price) !== null ? "text-2xl" : "text-lg",
                )}
              >
                {priceLabel(product.price)}
              </span>
              {/* Status stok - warna hanya pendukung, statusnya tetap tertulis */}
              <span className="inline-flex items-center gap-2 text-[0.9375rem] text-ink-muted">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 rounded-full",
                    product.availability === "Tersedia" ? "bg-brand-500" : "bg-accent-500",
                  )}
                />
                {product.availability}
              </span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {/* nofollow: /contact?product=... adalah formulir ber-parameter (canonical /contact). */}
              <Button href={quoteHref(product)} variant="primary" size="lg" rel="nofollow">
                <MailIcon aria-hidden="true" width={18} height={18} />
                Minta Penawaran
              </Button>
              {/* Tombol brosur hanya tampil bila produk benar-benar punya file PDF */}
              {product.brochureUrl ? (
                <Button
                  href={product.brochureUrl}
                  variant="secondary"
                  size="lg"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <DownloadIcon aria-hidden="true" width={18} height={18} />
                  Download Brochure
                </Button>
              ) : (
                <Button href={trail.category ? categoryCollectionPath(trail.category.slug) : CATALOG_PATH} variant="secondary" size="lg">
                  Lihat Katalog
                </Button>
              )}
              {/* Dokumen PDF tambahan (opsional), memakai gaya tombol brosur yang sama */}
              {product.documents?.map((doc) => (
                <Button
                  key={doc.url}
                  href={doc.url}
                  variant="secondary"
                  size="lg"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <DownloadIcon aria-hidden="true" width={18} height={18} />
                  {doc.label}
                </Button>
              ))}
            </div>

            <dl className="mt-8 grid gap-x-10 border-t border-line sm:grid-cols-2">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                >
                  <dt className="shrink-0 text-sm text-ink-subtle">{item.label}</dt>
                  <dd
                    className={cn(
                      "min-w-0 break-words text-right text-sm font-medium text-ink",
                      item.mono && "font-mono font-normal",
                    )}
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="text-brand-700 underline-offset-4 transition-colors duration-200 hover:text-brand-600 hover:underline"
                      >
                        {item.value}
                      </Link>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
