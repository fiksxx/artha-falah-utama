import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ACTIVITY_PAGE_DESCRIPTION, ActivityListing } from "@/components/sections/ActivityListing";
import {
  activityPageCount,
  activityPagePath,
  articleEntries,
  baseArticleList,
  parseActivityPage,
} from "@/lib/activity-pagination";
import { activities } from "@/lib/data/activities";
import { createPageMetadata } from "@/lib/seo";

/**
 * /activity/halaman/[halaman] - halaman 2 dst. daftar tulisan (tab "Semua").
 *
 * Dirender statis untuk setiap halaman yang ada; nomor lain menjawab 404
 * (dynamicParams = false). /activity/halaman/1 dialihkan 308 ke /activity oleh
 * aturan umum "/:category/halaman/1" di next.config.mjs.
 * Canonical = URL halaman itu sendiri (setiap halaman berisi daftar berbeda).
 */
export const dynamicParams = false;

/** Jumlah halaman tab "Semua" (tanpa tulisan sorotan, lihat activity-pagination). */
const PAGE_COUNT = activityPageCount(baseArticleList(articleEntries(activities)).length);

type Params = { params: Promise<{ halaman: string }> };

export function generateStaticParams() {
  return Array.from({ length: Math.max(0, PAGE_COUNT - 1) }, (_, index) => ({ halaman: String(index + 2) }));
}

function pageFrom(value: string) {
  const page = parseActivityPage(value);
  return page !== null && page >= 2 && page <= PAGE_COUNT ? page : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = pageFrom((await params).halaman);
  if (page === null) return { title: "Halaman tidak ditemukan", robots: { index: false } };
  return createPageMetadata({
    title: `Panduan & Artikel Alat Laboratorium – Halaman ${page}`,
    description: `Halaman ${page} dari ${PAGE_COUNT}. ${ACTIVITY_PAGE_DESCRIPTION}`,
    path: activityPagePath(page),
  });
}

export default async function ActivityPagedPage({ params }: Params) {
  const page = pageFrom((await params).halaman);
  if (page === null) notFound();
  return <ActivityListing page={page} />;
}
