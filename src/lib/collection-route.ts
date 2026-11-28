import type { Metadata } from "next";

import {
  type Collection,
  collectionPageCount,
  collectionPagePath,
  collections,
  getCollectionByPath,
} from "@/lib/data/collections";
import { META_DESCRIPTION_MAX, createPageMetadata, truncateAtWord } from "@/lib/seo";

/**
 * PEMBANTU ROUTE LANDING PAGE KOLEKSI
 * ===================================
 *
 * Dipakai file route di src/app/[kategori]/..., src/app/brand/... agar setiap
 * route cukup beberapa baris. Seluruh URL dibangun dari lib/data/collections.ts.
 */

/** Nomor halaman dari segmen URL. null bila bukan bilangan bulat ≥ 2. */
export function parsePageParam(value: string): number | null {
  if (!/^[0-9]+$/.test(value)) return null;
  const page = Number(value);
  return page >= 2 ? page : null;
}

/** Koleksi + halaman yang valid, atau null (-> 404). */
export function resolveCollectionPage(path: string, pageParam?: string) {
  const collection = getCollectionByPath(path);
  if (!collection) return null;
  if (pageParam === undefined) return { collection, page: 1 };

  const page = parsePageParam(pageParam);
  if (page === null || page > collectionPageCount(collection)) return null;
  return { collection, page };
}

/** Metadata satu halaman koleksi (canonical = URL halaman itu sendiri). */
export function collectionMetadata(collection: Collection, page: number): Metadata {
  const pageCount = collectionPageCount(collection);
  const paged = page > 1;

  return createPageMetadata({
    title: paged ? `${collection.title} – Halaman ${page}` : collection.title,
    description: paged
      ? truncateAtWord(
          `Halaman ${page} dari ${pageCount}. ${collection.description}`,
          META_DESCRIPTION_MAX,
        )
      : collection.description,
    path: collectionPagePath(collection, page),
    noindex: !collection.indexable,
  });
}

/** Metadata untuk URL koleksi yang tidak ada (dipakai sebelum notFound()). */
export const missingCollectionMetadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

/** Parameter statis halaman 2..n untuk koleksi yang memenuhi `filter`. */
export function paginatedParams<T>(
  filter: (collection: Collection) => boolean,
  toParams: (collection: Collection, page: string) => T,
): T[] {
  return collections.filter(filter).flatMap((collection) =>
    Array.from({ length: collectionPageCount(collection) - 1 }, (_, index) =>
      toParams(collection, String(index + 2)),
    ),
  );
}
