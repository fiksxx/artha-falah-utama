import { ACTIVITY_PAGE_DESCRIPTION, ActivityListing } from "@/components/sections/ActivityListing";
import { ACTIVITY_PATH } from "@/lib/activity-pagination";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Panduan & Artikel Alat Laboratorium",
  description: ACTIVITY_PAGE_DESCRIPTION,
  path: ACTIVITY_PATH,
});

/**
 * /activity - halaman 1 daftar tulisan (tab "Semua"). Halaman berikutnya:
 * /activity/halaman/[halaman]. Isi & susunan: components/sections/ActivityListing.tsx.
 */
export default function ActivityPage() {
  return <ActivityListing page={1} />;
}
