import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CollectionView } from "@/components/sections/CollectionView";
import {
  collectionMetadata,
  missingCollectionMetadata,
  paginatedParams,
  resolveCollectionPage,
} from "@/lib/collection-route";
import { BRAND_INDEX_PATH } from "@/lib/data/collections";

/** Halaman 2..n landing page brand: /brand/biobase/halaman/2. */
type Props = { params: Promise<{ brand: string; halaman: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return paginatedParams(
    (collection) => collection.kind === "brand",
    (collection, halaman) => ({ brand: collection.slug, halaman }),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand, halaman } = await params;
  const resolved = resolveCollectionPage(`${BRAND_INDEX_PATH}/${brand}`, halaman);
  return resolved ? collectionMetadata(resolved.collection, resolved.page) : missingCollectionMetadata;
}

export default async function BrandCollectionPaged({ params }: Props) {
  const { brand, halaman } = await params;
  const resolved = resolveCollectionPage(`${BRAND_INDEX_PATH}/${brand}`, halaman);
  if (!resolved || resolved.collection.kind !== "brand") notFound();
  return <CollectionView collection={resolved.collection} page={resolved.page} />;
}
