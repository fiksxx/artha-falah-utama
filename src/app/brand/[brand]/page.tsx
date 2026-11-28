import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CollectionView } from "@/components/sections/CollectionView";
import { collectionMetadata, missingCollectionMetadata, resolveCollectionPage } from "@/lib/collection-route";
import { BRAND_INDEX_PATH, brandCollections } from "@/lib/data/collections";

/**
 * Landing page brand: /brand/biobase. Hanya brand yang punya produk di katalog
 * (brand tanpa produk tidak dibuatkan halaman agar tidak ada halaman kosong).
 */
type Props = { params: Promise<{ brand: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return brandCollections.map((collection) => ({ brand: collection.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const resolved = resolveCollectionPage(`${BRAND_INDEX_PATH}/${brand}`);
  return resolved ? collectionMetadata(resolved.collection, 1) : missingCollectionMetadata;
}

export default async function BrandCollectionPage({ params }: Props) {
  const { brand } = await params;
  const resolved = resolveCollectionPage(`${BRAND_INDEX_PATH}/${brand}`);
  if (!resolved || resolved.collection.kind !== "brand") notFound();
  return <CollectionView collection={resolved.collection} page={1} />;
}
