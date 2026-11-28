import { permanentRedirect } from "next/navigation";

/**
 * URL LAMA /artha-labs/kategori/<kategori>.
 *
 * Dialihkan permanen oleh redirects() di next.config.mjs ke landing page
 * kategori (/<kategori>) SEBELUM file ini dijangkau. File ini hanya jaring
 * pengaman dengan tujuan yang sama.
 */
export default async function LegacyCategoryRedirect({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  permanentRedirect(`/${encodeURIComponent(category)}`);
}
