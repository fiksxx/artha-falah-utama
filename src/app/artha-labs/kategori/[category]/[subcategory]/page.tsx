import { permanentRedirect } from "next/navigation";

import { catalogHref } from "@/lib/catalog";

/**
 * HALAMAN SUBKATEGORI SUDAH DIHAPUS.
 *
 * Penelusuran produk kini terpusat di katalog /artha-labs dengan subkategori
 * sebagai filter. Tautan lama /artha-labs/kategori/<kategori>/<subkategori>
 * dialihkan permanen oleh redirects() di next.config.mjs SEBELUM file ini
 * dijangkau; file ini hanya jaring pengaman dan tidak menampilkan halaman apa pun.
 *
 * Folder src/app/artha-labs/kategori/ boleh dihapus seluruhnya - redirect di
 * next.config.mjs tetap menangani tautan lama.
 */
export default async function LegacySubcategoryRedirect({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category, subcategory } = await params;
  permanentRedirect(catalogHref({ categorySlug: category, subcategorySlug: subcategory }));
}
