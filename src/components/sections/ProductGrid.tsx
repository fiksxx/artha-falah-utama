"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type MouseEvent, useDeferredValue, useEffect, useMemo, useState } from "react";

import { ProductCard } from "@/components/sections/ProductCard";
import { Button } from "@/components/ui/Button";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { ChevronDownIcon, CloseIcon, FilterIcon, SearchIcon } from "@/components/ui/icons";
import { trackEvent } from "@/lib/analytics";
import {
  CATALOG_ANCHOR,
  CATALOG_INDEX_URL,
  CATALOG_PARAM,
  applicationOptionsOf,
  buildSearchIndex,
  filterCatalog,
  orderCatalog,
  sortOptionsFor,
  subcategoriesFor,
  type CatalogCategoryNavItem,
  type CatalogFacets,
  type CatalogItem,
  type CatalogSearchIndex,
  type CatalogSortId as SortId,
} from "@/lib/catalog";
import { DURATION, EASE_SMOOTH } from "@/lib/motion";
import { cn, slugify } from "@/lib/utils";

/**
 * Jumlah kartu produk yang dirender per batch.
 * Harus sama dengan CATALOG_PAGE_SIZE di lib/data/catalog-index.ts.
 */
const PAGE_SIZE = 24;

/**
 * Kunci penyimpanan seed urutan katalog.
 */
const SEED_KEY = "artha-labs-catalog-seed";

/** Seed yang dipakai saat render di server, agar HTML awal selalu sama. */
const SSR_SEED = 1;

/** Jeda sebelum kata kunci pencarian dicatat ke analytics (menunggu user berhenti mengetik). */
const SEARCH_TRACK_DELAY_MS = 800;

/**
 * Jumlah chip subkategori yang tampil sebelum tombol "lainnya" (layar sm ke atas).
 * Di layar kecil semua chip tetap ada dalam satu baris yang bisa digeser.
 */
const SUBCATEGORY_PREVIEW = 8;

/** Gaya tab kategori (Semua / Reagen / Alat Laboratorium). */
const tabClass = (active: boolean) =>
  cn(
    "inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border px-4 text-[0.9375rem] font-semibold transition duration-200 ease-smooth active:translate-y-px motion-reduce:active:translate-y-0 lg:flex lg:w-full lg:justify-between lg:whitespace-normal lg:border-transparent lg:px-3 lg:text-left",
    active
      ? "border-brand-700 bg-brand-700 text-white lg:bg-brand-50 lg:text-brand-900"
      : "border-line-strong bg-surface text-ink hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 lg:hover:border-transparent",
  );

const tabCountClass = (active: boolean) =>
  cn(
    "font-mono text-[0.8125rem] font-medium",
    active ? "text-white/85 lg:text-brand-700" : "text-ink-subtle",
  );

/** Gaya chip subkategori - lebih kecil dari tab agar hierarki kategori tetap jelas. */
const subChipClass = (active: boolean) =>
  cn(
    "inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 text-sm font-medium transition-colors duration-200 ease-smooth lg:flex lg:w-full lg:justify-between lg:whitespace-normal lg:border-transparent lg:px-3 lg:text-left lg:text-[0.9375rem]",
    active
      ? "border-brand-600 bg-brand-50 text-brand-800 lg:font-semibold"
      : "border-line bg-surface text-ink-muted hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 lg:hover:border-transparent",
  );

/** Baris chip: satu baris yang bisa digeser di layar kecil, membungkus di sm ke atas. */
const chipRowClass =
  "-mx-6 flex gap-2 overflow-x-auto px-6 pb-0.5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:flex-col lg:flex-nowrap lg:gap-0.5 [&::-webkit-scrollbar]:hidden";

/**
 * Tautan kategori/subkategori tetap berupa <a href> asli (bisa dirayapi mesin
 * pencari dan dibuka di tab baru). Klik biasa menyaring katalog di tempat;
 * klik dengan tombol pengubah / tombol tengah tetap mengikuti tautan.
 */
function opensLink(event: MouseEvent<HTMLAnchorElement>) {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

/**
 * Filter awal dari URL, mis. ?kategori=alat-laboratorium&subkategori=sentrifugasi.
 * Inilah yang membuat kartu kategori di Tentang Kami, breadcrumb produk, tautan
 * artikel, dan URL lama /artha-labs/kategori/... (dialihkan di next.config.mjs)
 * langsung membuka katalog yang sudah tersaring. Slug yang tidak dikenal
 * diabaikan sehingga katalog tetap tampil tanpa filter, bukan kosong/error.
 */
function filtersFromUrl(
  search: string,
  nav: readonly CatalogCategoryNavItem[],
  brandOptions: readonly string[],
) {
  const params = new URLSearchParams(search);
  // ?brand=biobase,jeio-tech -> nama brand persis seperti di filter Brand.
  const brandSlugs = (params.get(CATALOG_PARAM.brand) ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  const brands = brandOptions.filter((name) => brandSlugs.includes(slugify(name)));
  const categorySlug = params.get(CATALOG_PARAM.category)?.trim().toLowerCase() ?? "";
  const subcategorySlugs = (params.get(CATALOG_PARAM.subcategory) ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  const category = nav.find((item) => item.slug === categorySlug);
  // Subkategori dicari di kategori terpilih; tanpa kategori, di seluruh katalog.
  const scope = category ? [category] : nav;
  const matches = scope.flatMap((item) =>
    item.subcategories
      .filter((entry) => subcategorySlugs.includes(entry.slug))
      .map((entry) => ({ category: item.category, name: entry.name })),
  );

  // Hanya subkategori tanpa kategori: kategori ikut dipilih bila semuanya satu induk.
  const parents = [...new Set(matches.map((match) => match.category))];
  const categories = category ? [category.category] : parents.length === 1 ? parents : [];

  return {
    categories,
    subcategories: [...new Set(matches.map((match) => match.name))],
    brands,
  };
}

/** Tulis filter kategori/subkategori aktif ke URL (tanpa menambah riwayat browser). */
function writeFiltersToUrl(
  categories: readonly string[],
  subcategories: readonly string[],
  brands: readonly string[],
  nav: readonly CatalogCategoryNavItem[],
) {
  const url = new URL(window.location.href);
  const category = categories.length === 1 ? nav.find((item) => item.category === categories[0]) : undefined;
  const scope = category ? [category] : nav;
  const subcategorySlugs = [
    ...new Set(
      subcategories.flatMap((name) =>
        scope.flatMap((item) => item.subcategories.filter((entry) => entry.name === name)),
      ).map((entry) => entry.slug),
    ),
  ];

  if (category) url.searchParams.set(CATALOG_PARAM.category, category.slug);
  else url.searchParams.delete(CATALOG_PARAM.category);
  if (subcategorySlugs.length > 0) url.searchParams.set(CATALOG_PARAM.subcategory, subcategorySlugs.join(","));
  else url.searchParams.delete(CATALOG_PARAM.subcategory);
  if (brands.length > 0) url.searchParams.set(CATALOG_PARAM.brand, brands.map(slugify).join(","));
  else url.searchParams.delete(CATALOG_PARAM.brand);

  if (url.href !== window.location.href) {
    window.history.replaceState(window.history.state, "", url.href);
  }
}

type LoadedIndex = {
  items: CatalogItem[];
  search: CatalogSearchIndex;
  /** Opsi filter "Aplikasi" (ribuan entri - sengaja tidak dikirim bersama HTML). */
  applications: string[];
};

type ProductGridProps = {
  /** Batch pertama (urutan seed SSR) - dirender di server, tampil sebelum indeks dimuat. */
  initialItems: CatalogItem[];
  /** Pilihan filter, dihitung di server dari data produk. */
  facets: CatalogFacets;
  /** Navigasi kategori & subkategori (tautannya = URL katalog tersaring), dari server. */
  categoryNav: CatalogCategoryNavItem[];
  /** Jumlah seluruh produk di katalog. */
  total: number;
};

/** Daftar opsi kosong selama indeks belum dimuat. */
const NO_OPTIONS: string[] = [];

/** Indeks kosong untuk kartu awal (pencarian belum dipakai sebelum indeks dimuat). */
const EMPTY_SEARCH_INDEX: CatalogSearchIndex = new Map();

/**
 * Katalog produk dengan filter & pencarian.
 *
 * CATATAN PERFORMA: data katalog lengkap TIDAK dibundel ke JavaScript halaman.
 * 24 kartu pertama datang dari server (props), lalu indeks ringan
 * (/data/katalog.json) diunduh di belakang layar setelah halaman tampil.
 * Filter, pencarian, urutan, dan "Tampilkan lebih banyak" memakai indeks itu;
 * bila pengunjung sudah berinteraksi sebelum indeks siap, tampil keterangan
 * "Memuat katalog lengkap...".
 */
export function ProductGrid({ initialItems, facets, categoryNav, total }: ProductGridProps) {
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [subcategories, setSubcategories] = useState<string[]>([]);
  const [brandNames, setBrandIds] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [applications, setApplications] = useState<string[]>([]);
  const [availabilities, setAvailabilities] = useState<string[]>([]);
  const [sort, setSort] = useState<SortId>("katalog");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showAllSubcategories, setShowAllSubcategories] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [seed, setSeed] = useState(SSR_SEED);
  const [seedReady, setSeedReady] = useState(false);
  const [loaded, setLoaded] = useState<LoadedIndex | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  /**
   * true setelah filter awal dari URL dipasang. Berupa state (bukan ref) agar
   * penulisan URL baru berjalan pada render BERIKUTNYA, setelah filter dari URL
   * benar-benar aktif - parameter URL tidak sempat terhapus sesaat.
   */
  const [urlLoaded, setUrlLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  /** Pasang filter kategori/subkategori dari URL saat katalog pertama kali dibuka. */
  useEffect(() => {
    const initial = filtersFromUrl(window.location.search, categoryNav, facets.brands);
    if (initial.categories.length > 0) setCategories(initial.categories);
    if (initial.subcategories.length > 0) setSubcategories(initial.subcategories);
    if (initial.brands.length > 0) setBrandIds(initial.brands);

    // Datang dari tautan berfilter tanpa #katalog (mis. URL lama yang dialihkan):
    // langsung tampilkan katalognya, bukan hero halaman.
    const hasFilter =
      initial.categories.length > 0 ||
      initial.subcategories.length > 0 ||
      initial.brands.length > 0;
    if (hasFilter && window.location.hash === "") {
      document.getElementById(CATALOG_ANCHOR)?.scrollIntoView({ block: "start" });
    }
    setUrlLoaded(true);
  }, [categoryNav, facets.brands]);

  /** URL selalu mencerminkan kategori/subkategori/brand aktif, jadi bisa dibagikan. */
  useEffect(() => {
    if (!urlLoaded) return;
    writeFiltersToUrl(categories, subcategories, brandNames, categoryNav);
  }, [categories, subcategories, brandNames, categoryNav, urlLoaded]);

  useEffect(() => {
    let next = SSR_SEED;

    try {
      const stored = window.sessionStorage.getItem(SEED_KEY);
      if (stored) {
        next = Number(stored) || SSR_SEED;
      } else {
        next = Math.floor(Math.random() * 1_000_000) + 1;
        window.sessionStorage.setItem(SEED_KEY, String(next));
      }
    } catch {
      next = SSR_SEED;
    }

    setSeed(next);
    setSeedReady(true);
  }, []);

  /** Unduh indeks katalog setelah halaman tampil (diulang bila "Coba lagi"). */
  useEffect(() => {
    let cancelled = false;
    setLoadFailed(false);

    fetch(CATALOG_INDEX_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<CatalogItem[]>;
      })
      .then((items) => {
        if (cancelled) return;
        setLoaded({
          items,
          search: buildSearchIndex(items),
          applications: applicationOptionsOf(items),
        });
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [loadAttempt]);

  /** Sebelum indeks siap, katalog = kartu awal dari server (urutan seed SSR). */
  const catalog = useMemo(
    () => (loaded ? orderCatalog(seed, loaded.items) : initialItems),
    [loaded, initialItems, seed],
  );

  const subcategoryOptions = useMemo(
    () => subcategoriesFor(facets, categories),
    [facets, categories],
  );

  /** Kategori yang sedang dibuka lewat tab (katalog hanya memakai satu kategori sekaligus). */
  const activeCategory =
    categories.length === 1
      ? categoryNav.find((item) => item.category === categories[0])
      : undefined;

  /** Chip subkategori: milik kategori aktif, atau seluruh subkategori saat "Semua". */
  const subcategoryChips = useMemo(
    () =>
      activeCategory
        ? activeCategory.subcategories
        : categoryNav
            .flatMap((item) => item.subcategories)
            .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "id")),
    [activeCategory, categoryNav],
  );

  const collapsedSubcategoryCount = showAllSubcategories
    ? 0
    : subcategoryChips.filter(
        (entry, index) => index >= SUBCATEGORY_PREVIEW && !subcategories.includes(entry.name),
      ).length;

  const categoryLabel = (value: string) =>
    categoryNav.find((item) => item.category === value)?.label ?? value;

  const selectCategory = (value: string | null) => {
    setCategories(value ? [value] : []);
  };

  const brandOptions = facets.brands;
  /** Urut harga hanya ditawarkan bila ada produk dengan harga publik. */
  const sortOptions = useMemo(() => sortOptionsFor(facets), [facets]);
  const applicationOptions = loaded?.applications ?? NO_OPTIONS;

  const keyword = query.trim();

  /**
   * Penyaringan memakai nilai yang "tertunda", bukan nilai input langsung.
   * Kolom pencarian tetap merespons seketika saat diketik, sementara React
   * boleh menunda perhitungan daftar produk yang berat - ketikan tidak lagi
   * terasa tersendat pada katalog besar.
   */
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(
    () =>
      filterCatalog(
        catalog,
        {
          query: deferredQuery,
          categories,
          subcategories,
          brands: brandNames,
          types,
          applications,
          availabilities,
          sort,
        },
        loaded?.search ?? EMPTY_SEARCH_INDEX,
      ),
    [
      applications,
      availabilities,
      brandNames,
      catalog,
      categories,
      deferredQuery,
      loaded,
      sort,
      subcategories,
      types,
    ],
  );

  /**
   * Catat kata kunci pencarian ke analytics setelah pengunjung berhenti
   * mengetik. Yang paling berguna dari laporan ini adalah pencarian yang
   * menghasilkan nol produk - itu petunjuk langsung produk apa yang dicari
   * orang tetapi belum ada di katalog.
   */
  useEffect(() => {
    // Jumlah hasil baru bermakna setelah indeks katalog lengkap dimuat.
    if (!loaded) return;
    const term = deferredQuery.trim();
    if (term.length < 3) return;

    const timer = setTimeout(() => {
      trackEvent("catalog_search", {
        search_term: term.toLowerCase(),
        result_count: filtered.length,
      });
    }, SEARCH_TRACK_DELAY_MS);

    return () => clearTimeout(timer);
  }, [deferredQuery, filtered.length, loaded]);

  useEffect(() => {
    setSubcategories((current) => {
      const next = current.filter((item) => subcategoryOptions.includes(item));
      return next.length === current.length ? current : next;
    });
  }, [subcategoryOptions]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [applications, availabilities, brandNames, categories, deferredQuery, sort, subcategories, types]);

  const paged = filtered.slice(0, visibleCount);
  /** Sebelum indeks siap, kartu awal = batch pertama dari seluruh katalog. */
  const resultCount = loaded ? filtered.length : total;
  const remainingCount = resultCount - paged.length;
  const hasMore = remainingCount > 0;

  const chips: Array<{ key: string; label: string; onRemove: () => void }> = [];

  if (keyword !== "") {
    chips.push({
      key: "query",
      label: `Pencarian: ${keyword}`,
      onRemove: () => setQuery(""),
    });
  }

  const pushChips = (
    prefix: string,
    values: string[],
    setValues: (next: string[]) => void,
  ) => {
    values.forEach((value) => {
      chips.push({
        key: `${prefix}-${value}`,
        label: value,
        onRemove: () => setValues(values.filter((item) => item !== value)),
      });
    });
  };

  categories.forEach((value) => {
    chips.push({
      key: `kategori-${value}`,
      label: categoryLabel(value),
      onRemove: () => setCategories(categories.filter((item) => item !== value)),
    });
  });
  pushChips("subkategori", subcategories, setSubcategories);
  pushChips("brand", brandNames, setBrandIds);
  pushChips("jenis", types, setTypes);
  pushChips("aplikasi", applications, setApplications);
  pushChips("stok", availabilities, setAvailabilities);

  const activeFilterCount = chips.length;
  const isFiltered = activeFilterCount > 0;
  /** Hanya tab kategori yang aktif (tanpa pencarian/filter lain). */
  const onlyCategory = Boolean(activeCategory) && activeFilterCount === 1;
  const scopeText = activeCategory ? ` di ${activeCategory.label}` : "";

  /**
   * Pengunjung sudah memakai filter/pencarian/urutan/"Tampilkan lebih banyak"
   * sebelum indeks katalog selesai dimuat: hasil belum bisa dihitung.
   */
  const waitingForIndex =
    !loaded && (isFiltered || sort !== "katalog" || visibleCount > PAGE_SIZE);

  const resetFilters = () => {
    setQuery("");
    setCategories([]);
    setSubcategories([]);
    setBrandIds([]);
    setTypes([]);
    setApplications([]);
    setAvailabilities([]);
    setVisibleCount(PAGE_SIZE);
  };

  const toggleValue = (
    value: string,
    values: string[],
    setValues: (next: string[]) => void,
  ) => {
    setValues(
      values.includes(value) ? values.filter((item) => item !== value) : [...values, value],
    );
  };

  return (
    <div>
      {/* PENCARIAN - kontrol utama katalog, tepat di bawah judul (Tahap R3B) */}
      <div className="rounded-xl border border-line bg-surface-muted p-2">
          <div className="relative">
          <label htmlFor="product-search" className="sr-only">
            Cari produk
          </label>
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-subtle"
          />
          <input
            id="product-search"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              activeCategory
                ? `Cari di ${activeCategory.label}: nama, model, brand...`
                : "Nama produk, model, brand, atau kata kunci..."
            }
            autoComplete="off"
            className="h-14 w-full rounded-lg border border-line-strong bg-surface pl-12 pr-12 text-base text-ink transition-colors duration-200 placeholder:text-ink-subtle hover:border-brand-300 focus:border-brand-500 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-md text-ink-subtle transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700"
            >
              <CloseIcon width={16} height={16} />
            </button>
          ) : null}
        </div>

      </div>

      {/* Kategori di sisi kiri (lg ke atas) atau baris yang bisa digeser (layar kecil),
          lalu filter + daftar produk. Tautan kategori tetap <a href> asli. */}
      <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-5 lg:mt-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <nav
          id="kategori"
          aria-label="Kategori produk"
          className="min-w-0 scroll-mt-24 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-1"
        >
          <p className="hidden text-[0.9375rem] font-semibold text-ink lg:block">Kategori</p>
          <ul className={cn(chipRowClass, "lg:mt-3")}>
            <li className="shrink-0 lg:shrink">
              <button
                type="button"
                onClick={() => selectCategory(null)}
                aria-pressed={!activeCategory}
                className={tabClass(!activeCategory)}
              >
                Semua
                <span className={tabCountClass(!activeCategory)}>{total}</span>
              </button>
            </li>
            {categoryNav.map((item) => {
              const isActive = activeCategory?.category === item.category;
              return (
                <li key={item.category} className="shrink-0 lg:shrink">
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(event) => {
                      if (opensLink(event)) return;
                      event.preventDefault();
                      selectCategory(item.category);
                    }}
                    className={tabClass(isActive)}
                  >
                    {item.label}
                    <span className={tabCountClass(isActive)}>{item.count}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {subcategoryChips.length > 0 ? (
            <ul
              aria-label="Subkategori"
              className={cn(chipRowClass, "mt-3 lg:mt-4 lg:border-t lg:border-line lg:pt-3")}
            >
              {subcategoryChips.map((entry, index) => {
                const isActive = subcategories.includes(entry.name);
                const collapsed =
                  !showAllSubcategories && index >= SUBCATEGORY_PREVIEW && !isActive;
                const label = (
                  <>
                    {entry.name}
                    <span className="font-mono text-[0.8125rem] text-ink-subtle">
                      {entry.count}
                    </span>
                  </>
                );

                return (
                  <li key={entry.name} className={cn("shrink-0 lg:shrink", collapsed && "sm:hidden")}>
                    <a
                      href={entry.href}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(event) => {
                        if (opensLink(event)) return;
                        event.preventDefault();
                        toggleValue(entry.name, subcategories, setSubcategories);
                      }}
                      className={subChipClass(isActive)}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
              {subcategoryChips.length > SUBCATEGORY_PREVIEW &&
              (showAllSubcategories || collapsedSubcategoryCount > 0) ? (
                <li className="hidden shrink-0 sm:block lg:shrink">
                  <button
                    type="button"
                    onClick={() => setShowAllSubcategories((open) => !open)}
                    aria-expanded={showAllSubcategories}
                    className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-brand-700 lg:px-3 underline-offset-4 transition-colors duration-200 hover:text-brand-600 hover:underline"
                  >
                    {showAllSubcategories
                      ? "Ringkas subkategori"
                      : `+${collapsedSubcategoryCount} subkategori lainnya`}
                  </button>
                </li>
              ) : null}
            </ul>
          ) : null}

        </nav>

        <div className="min-w-0">
          {/* Jumlah hasil + urutan (+ tombol filter di layar kecil) */}
          <div className="flex flex-wrap items-center gap-3">
          <p aria-live="polite" className="min-w-0 basis-full text-[0.9375rem] text-ink-muted sm:flex-1 sm:basis-auto">
            {waitingForIndex ? (
              loadFailed ? (
                <>
                  Katalog lengkap belum berhasil dimuat.{" "}
                  <button
                    type="button"
                    onClick={() => setLoadAttempt((attempt) => attempt + 1)}
                    className="font-semibold text-brand-700 underline-offset-4 transition-colors duration-200 hover:text-brand-600 hover:underline"
                  >
                    Coba lagi
                  </button>
                </>
              ) : (
                "Memuat katalog lengkap..."
              )
            ) : hasMore ? (
              <>
                Menampilkan <span className="font-semibold text-ink">{paged.length}</span> dari{" "}
                {resultCount} produk
                {isFiltered && !onlyCategory ? " yang cocok" : null}
                {scopeText}
              </>
            ) : isFiltered ? (
              onlyCategory ? (
                <>
                  <span className="font-semibold text-ink">{resultCount}</span> produk{scopeText}
                </>
              ) : (
                <>
                  <span className="font-semibold text-ink">{resultCount}</span> produk cocok
                  {scopeText || ` dari ${total} produk`}
                </>
              )
            ) : (
              <>
                <span className="font-semibold text-ink">{total}</span> produk ditemukan
              </>
            )}
          </p>

          <label htmlFor="product-sort" className="sr-only">
            Urutkan
          </label>
          <select
            id="product-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortId)}
            className="h-11 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-3 text-[0.9375rem] text-ink transition-colors duration-200 hover:border-brand-300 focus:border-brand-500 focus:outline-none sm:w-56 sm:flex-none"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>


          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            aria-controls="product-filter-panel"
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors duration-200 ease-smooth lg:hidden",
              filtersOpen || activeFilterCount > 0
                ? "border-accent-400 bg-accent-50 text-accent-700"
                : "border-line-strong bg-surface text-ink-muted hover:border-brand-300 hover:text-brand-700",
            )}
          >
            <FilterIcon aria-hidden="true" width={18} height={18} />
            Filter
            {activeFilterCount > 0 ? (
              <span className="grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-brand-700 px-1 text-[0.6875rem] font-bold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
          </div>

          {/* Filter lainnya: selalu tampil di desktop, dibuka lewat tombol "Filter" di layar kecil */}
          <div
            id="product-filter-panel"
            className={cn("lg:block", filtersOpen ? "block" : "hidden")}
          >
            <div className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
              <MultiSelect
                id="filter-brand"
                label="Brand"
                placeholder="Semua brand"
                noun="brand"
                options={brandOptions}
                values={brandNames}
                onChange={setBrandIds}
                searchPlaceholder="Cari brand..."
              />
              <MultiSelect
                id="filter-type"
                label="Jenis produk"
                placeholder="Semua jenis"
                noun="jenis"
                options={facets.types}
                values={types}
                onChange={setTypes}
                searchPlaceholder="Cari jenis produk..."
              />
              <MultiSelect
                id="filter-application"
                label="Aplikasi"
                placeholder="Semua aplikasi"
                noun="aplikasi"
                options={applicationOptions}
                values={applications}
                onChange={setApplications}
                searchPlaceholder="Cari bidang penggunaan..."
              />
              {/* Ketersediaan: dropdown satu pilihan. Nilai & logika filter tidak berubah
                  (state tetap berupa daftar, kosong = semua ketersediaan). */}
              <div>
                <label
                  htmlFor="filter-availability"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle"
                >
                  Ketersediaan
                </label>
                <div className="relative mt-2.5">
                  <select
                    id="filter-availability"
                    value={availabilities[0] ?? ""}
                    onChange={(event) =>
                      setAvailabilities(event.target.value ? [event.target.value] : [])
                    }
                    className={cn(
                      "h-12 w-full cursor-pointer appearance-none truncate rounded-lg border bg-surface pl-3.5 pr-10 text-[0.9375rem] transition-colors duration-200 focus:border-brand-500 focus:outline-none",
                      availabilities.length > 0
                        ? "border-brand-500 text-ink"
                        : "border-line-strong text-ink-muted hover:border-brand-300",
                    )}
                  >
                    <option value="">Semua ketersediaan</option>
                    {facets.availabilities.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-subtle"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Chip Filter Aktif */}
          {isFiltered ? (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                Filter aktif
              </span>
              {chips.map((chip) => (
                <ActiveFilterChip
                  key={chip.key}
                  label={chip.label}
                  onRemove={chip.onRemove}
                  removeLabel={`Hapus filter ${chip.label}`}
                />
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-700 underline-offset-4 transition-colors duration-200 hover:text-brand-600 hover:underline"
              >
                Hapus semua filter
              </button>
            </div>
          ) : null}

      {/* Grid Produk */}
      <ul
        aria-busy={waitingForIndex || undefined}
        className={cn(
          "mt-6 grid gap-6 transition-opacity duration-200 sm:grid-cols-2 xl:grid-cols-3",
          waitingForIndex && "opacity-60",
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {paged.map((product, index) => (
            <motion.li
              key={product.id}
              layout={!prefersReducedMotion && seedReady}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: DURATION.fast, ease: EASE_SMOOTH }}
              className="group h-full"
            >
              <ProductCard product={product} eager={index < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* Tampilkan Lebih Banyak */}
      {hasMore && !waitingForIndex ? (
        <div className="mt-8 flex flex-col items-center gap-2.5">
          <Button type="button" variant="secondary" onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}>
            Tampilkan lebih banyak
          </Button>
          <p className="text-sm text-ink-subtle">
            {remainingCount} produk lainnya belum ditampilkan
          </p>
        </div>
      ) : null}

      {/* Tampilan Kosong */}
      {filtered.length === 0 && !waitingForIndex ? (
        <div className="mt-4 rounded-xl border border-line bg-surface-muted px-6 py-14 text-center">
          <span
            aria-hidden="true"
            className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700"
          >
            <SearchIcon />
          </span>
          <h3 className="mt-4 text-lg font-semibold text-ink">Produk tidak ditemukan</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            Coba kurangi filter yang aktif atau ubah kata kunci pencarian Anda.
          </p>
          <Button type="button" variant="secondary" className="mt-6" onClick={resetFilters}>
            Hapus semua filter
          </Button>
        </div>
      ) : null}
        </div>
      </div>
    </div>
  );
}

function ActiveFilterChip({
  label,
  onRemove,
  removeLabel,
}: {
  label: string;
  onRemove: () => void;
  removeLabel: string;
}) {
  return (
    <span className="inline-flex min-h-[36px] max-w-full items-center gap-1.5 rounded-lg border border-accent-300 bg-accent-50 pl-3 pr-1.5 text-sm font-medium text-accent-700">
      <span className="truncate">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-accent-700 transition-colors duration-200 hover:bg-accent-200 hover:text-accent-700"
      >
        <CloseIcon width={14} height={14} />
      </button>
    </span>
  );
}