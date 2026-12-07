import Link from "next/link";

import { ActivityCard } from "@/components/sections/ActivityCard";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ArrowRightIcon } from "@/components/ui/icons";
import { withActivityImages } from "@/lib/activity-images";
import { toActivityListItem } from "@/lib/activity-meta";
import { activities } from "@/lib/data/activities";

/** Jumlah kartu di beranda: 1 kegiatan terbaru + 3 tulisan terbaru. */
const ARTICLE_COUNT = 3;

/**
 * Beranda - Aktivitas & Artikel (dikembalikan 4 Des 2026).
 *
 * Memakai sistem yang sama dengan halaman /activity: data
 * lib/data/activities.ts (sudah terurut terbaru lebih dulu), sampul dari
 * lib/activity-images.ts, dan kartu ActivityCard (gambar, kategori, tanggal,
 * judul, ringkasan). Tidak ada konten baru - hanya entri yang sudah terbit.
 *
 * Isi: kegiatan perusahaan terbaru (kunjungan) bila ada, lalu tulisan
 * (Insight/Panduan) terbaru, diurutkan kembali berdasarkan tanggal. Setiap
 * kartu menuju /activity/<slug>; tautan "Lihat semua artikel" ke /activity.
 */
export function HomeGuides() {
  const entries = withActivityImages(activities);
  const latestEvent = entries.find((activity) => activity.category === "Kegiatan");
  const latestArticles = entries.filter((activity) => activity.category !== "Kegiatan").slice(0, ARTICLE_COUNT);
  const items = [...(latestEvent ? [latestEvent] : []), ...latestArticles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(toActivityListItem);

  if (items.length === 0) return null;

  return (
    <Section id="aktivitas" spacing="md" width="wide">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          title="Aktivitas & Artikel"
          description="Kegiatan perusahaan serta panduan dan informasi seputar laboratorium dari tim kami."
        />
        <Link
          href="/activity"
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start text-base font-semibold text-brand-700 underline-offset-4 transition-colors duration-200 hover:text-brand-600 hover:underline sm:self-auto"
        >
          Lihat semua artikel
          <ArrowRightIcon
            aria-hidden="true"
            width={16}
            height={16}
            className="transition-transform duration-200 ease-smooth group-hover:translate-x-1 motion-reduce:transform-none"
          />
        </Link>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((activity) => (
          <li key={activity.id} className="h-full">
            <ActivityCard activity={activity} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
