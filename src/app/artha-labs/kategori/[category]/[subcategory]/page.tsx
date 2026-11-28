import { permanentRedirect } from "next/navigation";

/**
 * URL LAMA /artha-labs/kategori/<kategori>/<subkategori>.
 *
 * Dialihkan permanen oleh redirects() di next.config.mjs ke landing page
 * subkategori (/<kategori>/<subkategori>) SEBELUM file ini dijangkau. File ini
 * hanya jaring pengaman dengan tujuan yang sama.
 */
export default async function LegacySubcategoryRedirect({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category, subcategory } = await params;
  permanentRedirect(`/${encodeURIComponent(category)}/${encodeURIComponent(subcategory)}`);
}
