import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CollectionView } from "@/components/sections/CollectionView";
import { collectionMetadata, missingCollectionMetadata, resolveCollectionPage } from "@/lib/collection-route";
import { collections } from "@/lib/data/collections";

/**
 * Landing page subkategori (/alat-laboratorium/sentrifugasi) dan jenis produk
 * terkurasi (/alat-laboratorium/autoclave). Keduanya berbagi segmen URL yang
 * sama; lib/data/collections.ts menolak build bila ada slug yang bentrok.
 */
type Props = { params: Promise<{ kategori: string; jenis: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collections
    .filter((collection) => collection.kind === "subcategory" || collection.kind === "type")
    .map((collection) => ({
      kategori: collection.category?.slug ?? "",
      jenis: collection.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori, jenis } = await params;
  const resolved = resolveCollectionPage(`/${kategori}/${jenis}`);
  return resolved ? collectionMetadata(resolved.collection, 1) : missingCollectionMetadata;
}

export default async function SubcollectionPage({ params }: Props) {
  const { kategori, jenis } = await params;
  const resolved = resolveCollectionPage(`/${kategori}/${jenis}`);
  if (!resolved) notFound();
  return <CollectionView collection={resolved.collection} page={1} />;
}
