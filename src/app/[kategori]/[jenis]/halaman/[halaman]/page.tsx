import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CollectionView } from "@/components/sections/CollectionView";
import {
  collectionMetadata,
  missingCollectionMetadata,
  paginatedParams,
  resolveCollectionPage,
} from "@/lib/collection-route";

/** Halaman 2..n subkategori / jenis produk: /alat-laboratorium/sentrifugasi/halaman/2. */
type Props = { params: Promise<{ kategori: string; jenis: string; halaman: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return paginatedParams(
    (collection) => collection.kind === "subcategory" || collection.kind === "type",
    (collection, halaman) => ({
      kategori: collection.category?.slug ?? "",
      jenis: collection.slug,
      halaman,
    }),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori, jenis, halaman } = await params;
  const resolved = resolveCollectionPage(`/${kategori}/${jenis}`, halaman);
  return resolved ? collectionMetadata(resolved.collection, resolved.page) : missingCollectionMetadata;
}

export default async function SubcollectionPaged({ params }: Props) {
  const { kategori, jenis, halaman } = await params;
  const resolved = resolveCollectionPage(`/${kategori}/${jenis}`, halaman);
  if (!resolved) notFound();
  return <CollectionView collection={resolved.collection} page={resolved.page} />;
}
