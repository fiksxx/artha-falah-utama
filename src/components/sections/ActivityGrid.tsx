"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { type MouseEvent, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";

import { ActivityCard } from "@/components/sections/ActivityCard";
import { Button } from "@/components/ui/Button";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";
import { Pagination } from "@/components/ui/Pagination";
import {
  activityCategories,
  activityCategoryDescription,
  guideTopicDescription,
  guideTopics,
  type ActivityListItem,
} from "@/lib/activity-meta";
import {
  ACTIVITY_PATH,
  activityPageCount,
  activityPagePath,
  activityPageSlice,
  baseArticleList,
  featuredArticle,
  parseActivityPage,
} from "@/lib/activity-pagination";
import { DURATION, EASE_SMOOTH } from "@/lib/motion";
import { normalizeText, slugify } from "@/lib/utils";
import type { ActivityCategory, ActivityTopic } from "@/types";

type Filter = ActivityCategory | "Semua";
type TopicFilter = ActivityTopic | "Semua topik";

type ActivityGridProps = {
  /**
   * Seluruh entri Activity (terurut terbaru), SUDAH dilengkapi gambar sampul
   * lokal (lihat src/lib/activity-images.ts) dan TANPA isi artikel (lihat
   * ActivityListItem). Dihitung sekali di Server Component pemanggil
   * (src/app/activity/page.tsx) lalu dioper ke sini - komponen ini "use client"
   * sehingga tidak bisa membaca berkas gambar sendiri.
   *
   * CATATAN PERFORMA: komponen ini sengaja tidak mengimpor lib/data/activities.ts
   * agar isi seluruh artikel tidak ikut diunduh sebagai JavaScript. Data kartu
   * di sini ringkas (tanpa isi artikel); yang DIRENDER hanya kartu halaman aktif
   * (12), bukan seluruh tulisan.
   */
  activities: ActivityListItem[];
  /**
   * Halaman tab "Semua" yang dirender server untuk URL ini
   * (1 = /activity, n = /activity/halaman/n). Lihat lib/activity-pagination.ts.
   */
  page: number;
};

/**
 * URL tampilan berfilter (selalu di /activity; canonical tetap /activity).
 * Contoh: /activity?kategori=panduan&topik=cara-penggunaan&halaman=2
 */
function filteredUrl(state: { filter: Filter; topic: TopicFilter; query: string; page: number }) {
  const params = new URLSearchParams();
  if (state.filter !== "Semua") params.set("kategori", slugify(state.filter));
  if (state.topic !== "Semua topik") params.set("topik", slugify(state.topic));
  if (state.query.trim()) params.set("q", state.query.trim());
  if (state.page > 1) params.set("halaman", String(state.page));
  const search = params.toString();
  return search ? `${ACTIVITY_PATH}?${search}` : ACTIVITY_PATH;
}

/**
 * Pilihan filter dan indeks pencarian - dari daftar entri. Dihitung sekali per
 * daftar (useMemo), bukan tiap ketikan. (6 Des 2026: angka jumlah tulisan pada
 * tab kategori & topik dihapus atas permintaan pemilik.)
 */
function buildActivityIndex(list: readonly ActivityListItem[]) {
  /** Kategori yang benar-benar dipakai minimal satu entri - filter tidak pernah kosong. */
  const usedCategories = activityCategories.filter((category) =>
    list.some((activity) => activity.category === category),
  );
  /** Topik Panduan yang sudah punya minimal satu artikel. */
  const usedTopics = guideTopics.filter((topic) =>
    list.some((activity) => activity.topic === topic),
  );

  const filters: readonly Filter[] = ["Semua", ...usedCategories];
  const topicFilters: readonly TopicFilter[] = ["Semua topik", ...usedTopics];

  /**
   * Indeks pencarian: judul, ringkasan, kategori, topik Panduan, lokasi, dan tag
   * (tag memuat nama alat, mis. "Micropipette", "pH meter").
   */
  const searchIndex: ReadonlyMap<string, string> = new Map(
    list.map((activity) => [
      activity.id,
      normalizeText(
        [
          activity.title,
          activity.excerpt,
          activity.category,
          activity.topic ?? "",
          activity.location ?? "",
          ...(activity.tags ?? []),
        ].join(" "),
      ),
    ]),
  );

  return { filters, topicFilters, searchIndex };
}

/**
 * Daftar konten Activity.
 *
 * Susunannya mengikuti cara orang membaca halaman semacam ini: satu tulisan
 * sorotan di paling atas, lalu alat bantu menemukan (kategori + pencarian),
 * baru daftar selengkapnya. Kartu sorotan hanya muncul pada tampilan "Semua"
 * tanpa kata kunci - begitu pengunjung memilih kategori atau mencari, mereka
 * sedang menelusuri sesuatu yang spesifik, jadi daftar langsung disajikan
 * tanpa perantara dan tanpa ada entri yang tampil dua kali.
 */
export function ActivityGrid({ activities, page }: ActivityGridProps) {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<Filter>("Semua");
  const [activeTopic, setActiveTopic] = useState<TopicFilter>("Semua topik");
  const [query, setQuery] = useState("");
  /** Halaman tampilan berfilter (kategori/topik/pencarian), dikelola di browser. */
  const [clientPage, setClientPage] = useState(1);
  const [urlLoaded, setUrlLoaded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { filters, topicFilters, searchIndex } = useMemo(() => buildActivityIndex(activities), [activities]);
  const featuredActivity = useMemo(() => featuredArticle(activities), [activities]);
  const baseList = useMemo(() => baseArticleList(activities), [activities]);

  /** Penyaringan memakai nilai "tertunda" agar ketikan tetap ringan saat daftar besar. */
  const deferredQuery = useDeferredValue(query);
  const needle = normalizeText(deferredQuery);
  const isSearching = needle !== "";

  /** Filter topik hanya berlaku di dalam kategori Panduan. */
  const showTopics = activeFilter === "Panduan" && topicFilters.length > 2;
  const topicFilter = showTopics ? activeTopic : "Semua topik";

  const matches = useMemo(
    () =>
      activities.filter((activity) => {
        if (activeFilter !== "Semua" && activity.category !== activeFilter) return false;
        if (topicFilter !== "Semua topik" && activity.topic !== topicFilter) return false;
        if (!isSearching) return true;
        return searchIndex.get(activity.id)?.includes(needle) ?? false;
      }),
    [activities, activeFilter, topicFilter, isSearching, needle, searchIndex],
  );

  /**
   * Dua mode paginasi:
   *  - "Semua" tanpa topik/pencarian = halaman SERVER (/activity, /activity/halaman/n):
   *    tulisan sorotan di atas halaman 1, grid = daftar tanpa sorotan.
   *  - Berfilter = paginasi di browser atas hasil filter, mulai dari halaman 1
   *    setiap kali filter berubah. Tidak ada halaman kosong (nomor dijepit).
   */
  const isFiltered = activeFilter !== "Semua" || topicFilter !== "Semua topik" || isSearching;
  const pagedList = isFiltered ? matches : baseList;
  const pageCount = activityPageCount(pagedList.length);
  const currentPage = isFiltered ? Math.min(Math.max(clientPage, 1), pageCount) : Math.min(page, pageCount);
  const paged = activityPageSlice(pagedList, currentPage);
  const showFeatured = !isFiltered && currentPage === 1 && Boolean(featuredActivity);

  /* Baca status filter dari URL sekali saat dibuka (?kategori=&topik=&q=&halaman=). */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const kategori = params.get("kategori");
    const topik = params.get("topik");
    const nextFilter = filters.find((option) => slugify(option) === kategori);
    const nextTopic = topicFilters.find((option) => slugify(option) === topik);
    if (nextFilter) setActiveFilter(nextFilter);
    if (nextFilter === "Panduan" && nextTopic) setActiveTopic(nextTopic);
    const q = params.get("q");
    if (q) setQuery(q);
    setClientPage(parseActivityPage(params.get("halaman")) ?? 1);
    setUrlLoaded(true);
    // Sengaja hanya sekali saat dibuka.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*
   * Tulis status filter ke URL (replaceState, tanpa memuat ulang). Hanya di
   * /activity (halaman 1); di /activity/halaman/n URL tidak diubah.
   */
  useEffect(() => {
    if (!urlLoaded || page !== 1) return;
    const next = isFiltered
      ? filteredUrl({ filter: activeFilter, topic: topicFilter, query: deferredQuery, page: currentPage })
      : ACTIVITY_PATH;
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [urlLoaded, page, isFiltered, activeFilter, topicFilter, deferredQuery, currentPage]);

  /** Gulir ke awal daftar - hanya bila awal daftar sudah terlewat (di atas layar). */
  const scrollToList = () => {
    const element = rootRef.current;
    if (!element || element.getBoundingClientRect().top >= 0) return;
    element.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  };

  const selectCategory = (next: Filter) => {
    if (next === activeFilter && activeTopic === "Semua topik") return;
    // Di /activity/halaman/n: pindah kategori = kembali ke halaman pertama (/activity).
    if (page > 1) {
      router.push(next === "Semua" ? `${ACTIVITY_PATH}#tulisan` : `${filteredUrl({ filter: next, topic: "Semua topik", query: "", page: 1 })}#tulisan`);
      return;
    }
    setActiveFilter(next);
    setActiveTopic("Semua topik");
    setClientPage(1);
  };

  const selectTopic = (next: TopicFilter) => {
    setActiveTopic(next);
    setClientPage(1);
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    setClientPage(1);
  };

  /** Paginasi berfilter: pindah halaman di browser lalu gulir ke awal daftar. */
  const goToClientPage = (target: number, event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setClientPage(target);
    scrollToList();
  };

  const resetAll = () => {
    selectCategory("Semua");
    setQuery("");
    setClientPage(1);
  };

  /** Keterangan di bawah filter: topik bila dipilih, kalau tidak kategori. */
  const helperText =
    topicFilter !== "Semua topik"
      ? guideTopicDescription[topicFilter]
      : activeFilter === "Semua"
        ? "Catatan teknis serta panduan pemilihan, penggunaan, dan perawatan alat laboratorium."
        : activityCategoryDescription[activeFilter];

  return (
    <div ref={rootRef} className="scroll-mt-24">
      {showFeatured && featuredActivity ? (
        <div className="mb-6 lg:mb-8">
          <ActivityCard activity={featuredActivity} variant="featured" eager />
        </div>
      ) : null}

      {/* Alat bantu menemukan: kategori di kiri, pencarian di kanan */}
      <div
        className={
          showFeatured
            ? "flex flex-col gap-5 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between"
            : "flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
        }
      >
        <FilterTabs
          label="Filter kategori konten"
          options={filters}
          value={activeFilter}
          onChange={selectCategory}
        />

        <div className="relative w-full lg:w-80">
          <label htmlFor="activity-search" className="sr-only">
            Cari tulisan
          </label>
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-subtle"
          />
          <input
            id="activity-search"
            type="text"
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            placeholder="Cari topik atau alat..."
            autoComplete="off"
            className="h-11 w-full rounded-lg border border-line-strong bg-surface pl-11 pr-11 text-[0.9375rem] text-ink transition-colors duration-200 placeholder:text-ink-subtle hover:border-brand-300 focus:border-brand-500 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => changeQuery("")}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-md text-ink-subtle transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700"
            >
              <CloseIcon width={16} height={16} />
            </button>
          ) : null}
        </div>
      </div>

      {/* Filter tingkat dua: topik Panduan. Muncul hanya saat kategori Panduan dipilih. */}
      {showTopics ? (
        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-line bg-surface-muted/70 p-4 sm:flex-row sm:items-start sm:gap-4">
          <p className="shrink-0 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle">
            Topik
          </p>
          <FilterTabs
            label="Filter topik panduan"
            options={topicFilters}
            value={topicFilter}
            onChange={selectTopic}
            size="sm"
          />
        </div>
      ) : null}

      {/* Keterangan kategori/topik + jumlah hasil */}
      <div className="mt-4 flex flex-col gap-1 text-sm text-ink-subtle sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <p className="max-w-xl leading-relaxed">{helperText}</p>
        <p aria-live="polite" className="shrink-0">
          <span className="font-semibold text-ink">{matches.length}</span> tulisan
          {isSearching ? <> untuk &ldquo;{deferredQuery.trim()}&rdquo;</> : null}
          {pageCount > 1 ? (
            <>
              {" · "}Halaman {currentPage} dari {pageCount}
            </>
          ) : null}
        </p>
      </div>

      <ul className="grid-cards mt-8 [--card-min:18rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          {paged.map((activity, index) => (
            <motion.li
              key={activity.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: DURATION.fast, ease: EASE_SMOOTH }}
              className="h-full"
            >
              <ActivityCard activity={activity} eager={index < 3 && !showFeatured} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* Paginasi (6 Des 2026, menggantikan "Tampilkan lebih banyak"): 12 tulisan
          per halaman. Mode "Semua" = tautan <a href> ke halaman server
          /activity/halaman/n (bisa dirayapi); mode berfilter = paginasi di
          browser (tautan tetap ber-href ke URL berfilter). Tidak tampil bila
          hasil cukup satu halaman. */}
      <Pagination
        page={currentPage}
        pageCount={pageCount}
        hrefFor={(target) =>
          isFiltered
            ? page === 1
              ? filteredUrl({ filter: activeFilter, topic: topicFilter, query: deferredQuery, page: target })
              : "#tulisan"
            : `${activityPagePath(target)}#tulisan`
        }
        onNavigate={isFiltered ? goToClientPage : undefined}
        label="Halaman daftar tulisan"
        showDisabledEnds
        compactLabels
        className="mt-10"
      />

      {matches.length === 0 ? (
        <div className="mt-8 rounded-xl border border-line bg-surface-muted px-6 py-14 text-center">
          <span
            aria-hidden="true"
            className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700"
          >
            <SearchIcon />
          </span>
          <h3 className="mt-4 text-lg font-semibold text-ink">Tulisan tidak ditemukan</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            {isSearching
              ? "Coba kata kunci lain, atau pilih kategori yang berbeda."
              : "Belum ada tulisan pada kategori ini."}
          </p>
          <Button type="button" variant="secondary" className="mt-6" onClick={resetAll}>
            Tampilkan semua tulisan
          </Button>
        </div>
      ) : null}
    </div>
  );
}