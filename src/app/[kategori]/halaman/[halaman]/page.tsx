import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CollectionView } from "@/components/sections/CollectionView";
import {
  collectionMetadata,
  missingCollectionMetadata,
  paginatedParams,
  resolveCollectionPage,
} from "@/lib/collection-route";

/** Halaman 2..n landing page kategori: /alat-laboratorium/halaman/2. */
type Props = { params: Promise<{ kategori: string; halaman: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return paginatedParams(
    (collection) => collection.kind === "category",
    (collection, halaman) => ({ kategori: collection.slug, halaman }),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori, halaman } = await params;
  const resolved = resolveCollectionPage(`/${kategori}`, halaman);
  return resolved ? collectionMetadata(resolved.collection, resolved.page) : missingCollectionMetadata;
}

export default async function CategoryCollectionPaged({ params }: Props) {
  const { kategori, halaman } = await params;
  const resolved = resolveCollectionPage(`/${kategori}`, halaman);
  if (!resolved || resolved.collection.kind !== "category") notFound();
  return <CollectionView collection={resolved.collection} page={resolved.page} />;
}
