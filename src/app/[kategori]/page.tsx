import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CollectionView } from "@/components/sections/CollectionView";
import { collectionMetadata, missingCollectionMetadata, resolveCollectionPage } from "@/lib/collection-route";
import { categoryCollections } from "@/lib/data/collections";

/**
 * Landing page kategori: /alat-laboratorium, /reagen. (/alat-kesehatan dihapus
 * Desember 2026 - dialihkan di next.config.mjs.)
 * Daftar kategori & isinya dari lib/data/collections.ts. Slug lain -> 404
 * (dynamicParams = false), sehingga segmen dinamis di root tidak menangkap
 * URL sembarang.
 */
type Props = { params: Promise<{ kategori: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryCollections.map((collection) => ({ kategori: collection.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const resolved = resolveCollectionPage(`/${kategori}`);
  return resolved ? collectionMetadata(resolved.collection, 1) : missingCollectionMetadata;
}

export default async function CategoryCollectionPage({ params }: Props) {
  const { kategori } = await params;
  const resolved = resolveCollectionPage(`/${kategori}`);
  if (!resolved || resolved.collection.kind !== "category") notFound();
  return <CollectionView collection={resolved.collection} page={1} />;
}
