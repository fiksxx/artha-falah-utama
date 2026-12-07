"use client";

import { type FormEvent, type ReactNode, useDeferredValue, useEffect, useMemo, useState } from "react";

import { ProductCard } from "@/components/sections/ProductCard";
import { Button } from "@/components/ui/Button";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { ChevronDownIcon, CloseIcon, FilterIcon, SearchIcon } from "@/components/ui/icons";
import { trackEvent } from "@/lib/analytics";
import {
  CATALOG_INDEX_URL,
  CATALOG_PARAM,
  type CatalogFacets,
  type CatalogItem,
  type CatalogSearchIndex,
  type CatalogSortId,
  type CollectionScope,
  buildSearchIndex,
  filterCatalog,
  inScope,
  sortOptionsFor,
} from "@/lib/catalog";
import { cn, slugify } from "@/lib/utils";

/**
 * PENCARIAN & FILTER DI DALAM SATU HALAMAN KATEGORI (Desember 2026, revisi 4 Des)
 * ==============================================================================
 *
 * KATEGORI = NAVIGASI HALAMAN, FILTER = PENYEMPIT DI DALAM HALAMAN.
 *   - Kategori/subkategori/jenis/brand dipilih lewat tautan (URL berbeda) -
 *     lihat CollectionNav.tsx. Kategori TIDAK pernah menjadi "Filter aktif".
 *   - Filter di sini hanya: Brand, Jenis Produk, Ketersediaan (+ pencarian &
 *     urutan), dan hanya menyaring produk dalam `scope` halaman ini.
 *
 * PROGRESSIVE ENHANCEMENT & SEO
 *   - Tanpa filter, yang tampil adalah `children`: grid produk + paginasi yang
 *     dirender di server (bisa dirayapi Google, tanpa JavaScript).
 *   - Begitu pengunjung mencari / memfilter / mengurutkan, indeks ringan
 *     /data/katalog.json diunduh SEKALI dan hasilnya menggantikan grid server.
 *   - State filter ditulis ke URL (?brand=&jenis=&ketersediaan=&urut=&q=) agar
 *     bisa dibagikan. URL itu ber-canonical ke halaman kategorinya, tidak
 *     pernah ditautkan sebagai <a>, dan tidak masuk sitemap.
 *   - Pindah kategori = membuka URL bersih, sehingga filter lama otomatis
 *     bersih dan tidak pernah membawa filter yang tidak relevan.
 */

/** Jumlah kartu per tambahan "Tampilkan lebih banyak" (= ukuran halaman server). */
const PAGE_SIZE = 24;

/** Jeda sebelum kata kunci pencarian dicatat ke analytics. */
const SEARCH_TRACK_DELAY_MS = 800;

type LoadedIndex = { items: CatalogItem[]; search: CatalogSearchIndex };

type CollectionCatalogProps = {
  /** Cakupan produk halaman ini (lib/data/collections.ts). */
  scope: CollectionScope;
  /** Pilihan filter yang dihitung dari produk halaman ini saja. */
  facets: CatalogFacets;
  /** Nama halaman, mis. "Sentrifugasi" - untuk teks keterangan. */
  label: string;
  /** Filter Brand disembunyikan di halaman brand. */
  showBrandFilter: boolean;
  /** Rentang produk halaman server ini, untuk keterangan hasil tanpa filter. */
  pageInfo: { from: number; to: number; total: number };
  /** Navigasi kategori + subkategori (atau brand) untuk desktop lebar. */
  sidebar?: ReactNode;
  /** Menu dropdown "Kategori & subkategori" untuk layar < 1280 px. */
  mobileNav?: ReactNode;
  /** Grid produk + paginasi dari server (tampil selama tidak ada filter). */
  children: ReactNode;
};

const splitParam = (value: string | null) =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

/** Nilai asli (mis. "DLAB Scientific") dari slug di URL; slug tak dikenal diabaikan. */
const fromSlugs = (options: readonly string[], slugs: readonly string[]) =>
  options.filter((option) => slugs.includes(slugify(option)));

export function CollectionCatalog({
  scope,
  facets,
  label,
  showBrandFilter,
  pageInfo,
  sidebar,
  mobileNav,
  children,
}: CollectionCatalogProps) {
  const [query, setQuery] = useState("");
  const [brands, setBrands] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState<CatalogSortId>("katalog");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [urlLoaded, setUrlLoaded] = useState(false);
  const [loaded, setLoaded] = useState<LoadedIndex | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  const deferredQuery = useDeferredValue(query);
  const keyword = deferredQuery.trim();
  const sortOptions = useMemo(() => sortOptionsFor(facets), [facets]);

  const hasFilters = brands.length > 0 || types.length > 0 || availability !== "";
  /** Mode hasil (client): ada pencarian, filter, atau urutan selain bawaan. */
  const isActive = hasFilters || keyword !== "" || sort !== "katalog";

  /* ---------- URL -> state (sekali saat halaman dibuka) ---------- */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialBrands = showBrandFilter ? fromSlugs(facets.brands, splitParam(params.get(CATALOG_PARAM.brand))) : [];
    const initialTypes = fromSlugs(facets.types, splitParam(params.get(CATALOG_PARAM.type)));
    const initialAvailability =
      fromSlugs(facets.availabilities, splitParam(params.get(CATALOG_PARAM.availability)))[0] ?? "";
    const initialSort = params.get(CATALOG_PARAM.sort);
    const initialQuery = (params.get(CATALOG_PARAM.query) ?? "").trim().slice(0, 100);

    if (initialBrands.length > 0) setBrands(initialBrands);
    if (initialTypes.length > 0) setTypes(initialTypes);
    if (initialAvailability) setAvailability(initialAvailability);
    if (initialSort && sortOptions.some((option) => option.id === initialSort)) {
      setSort(initialSort as CatalogSortId);
    }
    if (initialQuery) setQuery(initialQuery);
    setUrlLoaded(true);
  }, [facets, showBrandFilter, sortOptions]);

  /* ---------- state -> URL (tanpa menambah riwayat, path tidak berubah) ---------- */
  useEffect(() => {
    if (!urlLoaded) return;
    const url = new URL(window.location.href);
    const set = (key: string, value: string) => {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    };
    set(CATALOG_PARAM.brand, brands.map(slugify).join(","));
    set(CATALOG_PARAM.type, types.map(slugify).join(","));
    set(CATALOG_PARAM.availability, availability ? slugify(availability) : "");
    set(CATALOG_PARAM.sort, sort === "katalog" ? "" : sort);
    set(CATALOG_PARAM.query, keyword);
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url.href);
  }, [availability, brands, keyword, sort, types, urlLoaded]);

  /* ---------- Indeks katalog: diunduh hanya saat filter/pencarian pertama kali dipakai ---------- */
  useEffect(() => {
    if (!isActive || loaded) return;
    let cancelled = false;
    setLoadFailed(false);
    fetch(CATALOG_INDEX_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<CatalogItem[]>;
      })
      .then((all) => {
        if (cancelled) return;
        const items = all.filter((item) => inScope(item, scope));
        setLoaded({ items, search: buildSearchIndex(items) });
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [isActive, loaded, loadAttempt, scope]);

  const filtered = useMemo(
    () =>
      loaded
        ? filterCatalog(
            loaded.items,
            { query: deferredQuery, brands, types, availabilities: availability ? [availability] : [], sort },
            loaded.search,
          )
        : [],
    [availability, brands, deferredQuery, loaded, sort, types],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [availability, brands, deferredQuery, sort, types]);

  /** Catat pencarian (terutama yang tanpa hasil) setelah pengunjung berhenti mengetik. */
  useEffect(() => {
    if (!loaded || keyword.length < 3) return;
    const timer = setTimeout(() => {
      trackEvent("catalog_search", { search_term: keyword.toLowerCase(), result_count: filtered.length });
    }, SEARCH_TRACK_DELAY_MS);
    return () => clearTimeout(timer);
  }, [filtered.length, keyword, loaded]);

  /* ---------- Filter aktif: HANYA Brand, Jenis Produk, Ketersediaan ---------- */
  const chips: Array<{ key: string; label: string; onRemove: () => void }> = [
    ...brands.map((value) => ({
      key: `brand-${value}`,
      label: `Brand: ${value}`,
      onRemove: () => setBrands(brands.filter((item) => item !== value)),
    })),
    ...types.map((value) => ({
      key: `jenis-${value}`,
      label: `Jenis Produk: ${value}`,
      onRemove: () => setTypes(types.filter((item) => item !== value)),
    })),
    ...(availability
      ? [{ key: "ketersediaan", label: `Ketersediaan: ${availability}`, onRemove: () => setAvailability("") }]
      : []),
  ];

  /** Reset hanya filter pilihan pengunjung - kategori/halaman tidak berubah. */
  const resetFilters = () => {
    setBrands([]);
    setTypes([]);
    setAvailability("");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    // Dengan JavaScript, hasil sudah diperbarui saat mengetik; tanpa JavaScript
    // form GET biasa membuka halaman yang sama dengan ?q=.
    event.preventDefault();
  };

  const paged = filtered.slice(0, visibleCount);
  const remaining = filtered.length - paged.length;
  const showBrand = showBrandFilter && facets.brands.length > 1;
  const showType = facets.types.length > 1;
  const showAvailability = facets.availabilities.length > 1;
  const filterCount = chips.length;

  const hasFilterControls = showBrand || showType || showAvailability;
  const numberID = (value: number) => value.toLocaleString("id-ID");

  return (
    <div>
      {/* ---------- KARTU ALAT: menumpang di tepi bawah pita kepala katalog ----------
          Ponsel   : cari (penuh) -> [Filter] [Urutan] -> panel filter
          Tablet   : cari + urutan -> baris dropdown filter
          >=1280px : cari | Brand | Jenis Produk | Ketersediaan | Urutan (satu baris) */}
      <div className="rounded-2xl border border-line bg-surface p-2.5 shadow-[0_20px_44px_-28px_rgba(7,40,29,0.55)] sm:p-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <form
            role="search"
            method="get"
            onSubmit={onSubmit}
            className="relative order-1 w-full md:w-auto md:min-w-[16rem] md:flex-1"
          >
            <label htmlFor="collection-search" className="sr-only">
              Cari produk di {label}
            </label>
            <SearchIcon
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-700"
            />
            <input
              id="collection-search"
              type="search"
              name={CATALOG_PARAM.query}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari produk, model, brand"
              autoComplete="off"
              maxLength={100}
              className={cn(
                "h-12 w-full rounded-xl border border-transparent bg-surface-muted pl-12 text-base text-ink transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-ink-subtle hover:border-line-strong focus:border-brand-500 focus:bg-surface focus:shadow-[0_0_0_3px_rgb(var(--color-brand-500)/0.15)] focus:outline-none [&::-webkit-search-cancel-button]:hidden",
                query ? "pr-12" : "pr-4",
              )}
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus kata kunci pencarian"
                className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg text-ink-subtle transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700"
              >
                <CloseIcon width={16} height={16} />
              </button>
            ) : null}
          </form>

          {hasFilterControls ? (
            <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="collection-filter-panel"
              className={cn(
                "order-2 inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors duration-200 ease-smooth md:hidden",
                filtersOpen || filterCount > 0
                  ? "border-brand-600 bg-brand-50 text-brand-800"
                  : "border-line-strong bg-surface text-ink hover:border-brand-300",
              )}
            >
              <FilterIcon aria-hidden="true" width={18} height={18} />
              Filter
              {filterCount > 0 ? (
                <span className="grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-brand-700 px-1 text-[0.6875rem] font-bold text-white">
                  {filterCount}
                </span>
              ) : null}
            </button>
          ) : null}

          {/* Filter: Brand / Jenis Produk / Ketersediaan */}
          {hasFilterControls ? (
            <div
              id="collection-filter-panel"
              className={cn(
                "order-4 w-full md:block xl:order-2 xl:w-auto",
                filtersOpen ? "block rounded-xl bg-surface-muted p-2.5 md:bg-transparent md:p-0" : "hidden",
              )}
            >
              <div className="flex flex-col gap-2 sm:gap-2.5 md:flex-row md:flex-wrap md:items-center">
                {showBrand ? (
                  <MultiSelect
                    compact
                    id="filter-brand"
                    label="Brand"
                    placeholder="Semua brand"
                    noun="brand"
                    options={facets.brands}
                    values={brands}
                    onChange={setBrands}
                    searchPlaceholder="Cari brand..."
                    className="md:w-44"
                  />
                ) : null}
                {showType ? (
                  <MultiSelect
                    compact
                    id="filter-type"
                    label="Jenis Produk"
                    placeholder="Semua jenis"
                    noun="jenis"
                    options={facets.types}
                    values={types}
                    onChange={setTypes}
                    searchPlaceholder="Cari jenis produk..."
                    className="md:w-52"
                  />
                ) : null}
                {showAvailability ? (
                  <div className="relative md:w-48">
                    <label htmlFor="filter-availability" className="sr-only">
                      Ketersediaan
                    </label>
                    <select
                      id="filter-availability"
                      value={availability}
                      onChange={(event) => setAvailability(event.target.value)}
                      className={cn(
                        "h-12 w-full cursor-pointer appearance-none truncate rounded-xl border bg-surface pl-3.5 pr-10 text-sm font-medium transition-colors duration-200 focus:border-brand-500 focus:outline-none",
                        availability
                          ? "border-brand-600 bg-brand-50 text-brand-800"
                          : "border-line-strong text-ink hover:border-brand-300 hover:bg-brand-50/60",
                      )}
                    >
                      <option value="">Ketersediaan</option>
                      {facets.availabilities.map((option) => (
                        <option key={option} value={option}>
                          Ketersediaan: {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-subtle"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="relative order-3 min-w-0 flex-1 md:w-44 md:flex-none">
            <label htmlFor="collection-sort" className="sr-only">
              Urutkan produk
            </label>
            <select
              id="collection-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as CatalogSortId)}
              className={cn(
                "h-12 w-full cursor-pointer appearance-none truncate rounded-xl border bg-surface pl-3 pr-8 text-sm font-medium transition-colors duration-200 hover:border-brand-300 focus:border-brand-500 focus:outline-none",
                sort === "katalog" ? "border-line-strong text-ink" : "border-brand-600 bg-brand-50 text-brand-800",
              )}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subtle"
            />
          </div>
        </div>

        {/* Filter aktif: hanya muncul bila ada filter yang dipilih */}
        {chips.length > 0 ? (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-line px-1 pt-2.5">
            <span className="sr-only">Filter aktif:</span>
            {chips.map((chip) => (
              <span
                key={chip.key}
                className="inline-flex min-h-[32px] max-w-full items-center gap-0.5 rounded-full border border-brand-200 bg-brand-50 pl-3 pr-0.5 text-[0.8125rem] font-medium text-brand-800"
              >
                <span className="truncate">{chip.label}</span>
                <button
                  type="button"
                  onClick={chip.onRemove}
                  aria-label={`Hapus filter ${chip.label}`}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors duration-200 hover:bg-brand-100"
                >
                  <CloseIcon width={13} height={13} />
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[32px] items-center px-1.5 text-[0.8125rem] font-semibold text-brand-700 underline-offset-4 transition-colors duration-200 hover:text-brand-600 hover:underline"
            >
              Reset filter
            </button>
          </div>
        ) : null}
      </div>

      {/* ---------- SUBKATEGORI + HASIL ---------- */}
      <div className="mt-5 grid grid-cols-1 gap-y-4 lg:mt-6 xl:grid-cols-[clamp(15rem,17vw,18.5rem)_minmax(0,1fr)] xl:gap-x-[clamp(1.75rem,2.5vw,3rem)]">
        {sidebar}

        <div className="min-w-0">
          {/* < 1280 px: menu "Kategori & subkategori" sebaris dengan keterangan
              hasil (tablet) atau di atasnya (ponsel). >= 1280 px: sidebar. */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
            {mobileNav ? (
              <div className="w-full md:w-[min(26rem,55%)] md:shrink-0 xl:hidden">{mobileNav}</div>
            ) : null}

            {/* ---------- Keterangan hasil (ringkas) ---------- */}
            <p aria-live="polite" className="text-sm text-ink-muted md:text-right xl:text-left">
              {!isActive ? (
                <>
                  Menampilkan{" "}
                  <span className="font-semibold text-ink">
                    {numberID(pageInfo.from)}–{numberID(pageInfo.to)}
                  </span>{" "}
                  dari {numberID(pageInfo.total)} produk {label}
                </>
              ) : !loaded ? (
                loadFailed ? (
                  <>
                    Daftar produk belum berhasil dimuat.{" "}
                    <button
                      type="button"
                      onClick={() => setLoadAttempt((attempt) => attempt + 1)}
                      className="font-semibold text-brand-700 underline-offset-4 hover:underline"
                    >
                      Coba lagi
                    </button>
                  </>
                ) : (
                  "Memuat produk..."
                )
              ) : (
                <>
                  <span className="font-semibold text-ink">{numberID(filtered.length)}</span> produk
                  {hasFilters || keyword ? " cocok" : null} di {label}
                  {keyword ? (
                    <>
                      {" "}untuk &ldquo;<span className="font-semibold text-ink">{keyword}</span>&rdquo;
                    </>
                  ) : null}
                </>
              )}
            </p>
          </div>

          <div className="mt-4">
            {!isActive ? (
              children
            ) : !loaded ? (
              loadFailed ? null : (
                // Kerangka kartu: menjaga tinggi area hasil agar tata letak tidak melompat.
                <ul aria-hidden="true" className="grid-cards [--card-min:min(100%,15rem)]">
                  {Array.from({ length: 8 }, (_, index) => (
                    <li key={index} className="overflow-hidden rounded-xl border border-line bg-surface">
                      <div className="aspect-[5/4] animate-pulse bg-surface-strong motion-reduce:animate-none" />
                      <div className="space-y-2.5 p-4">
                        <div className="h-3 w-1/2 rounded bg-surface-strong" />
                        <div className="h-4 w-5/6 rounded bg-surface-strong" />
                        <div className="h-3 w-1/3 rounded bg-surface-strong" />
                      </div>
                    </li>
                  ))}
                </ul>
              )
            ) : (
              <>
                {filtered.length > 0 ? (
                  <ul className="grid-cards [--card-min:min(100%,15rem)]">
                    {paged.map((product, index) => (
                      <li key={product.id} className="h-full">
                        <ProductCard product={product} eager={index < 2} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="rounded-xl border border-dashed border-line-strong bg-surface-muted px-6 py-12 text-center">
                    <span
                      aria-hidden="true"
                      className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700"
                    >
                      <SearchIcon />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-ink">Produk tidak ditemukan</h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                      Tidak ada produk di {label} yang cocok
                      {keyword ? <> dengan &ldquo;{keyword}&rdquo;</> : null}. Coba kurangi filter atau ubah kata
                      kunci - Anda tetap berada di kategori ini.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      {hasFilters ? (
                        <Button type="button" variant="secondary" onClick={resetFilters}>
                          Reset filter
                        </Button>
                      ) : null}
                      {query ? (
                        <Button type="button" variant="secondary" onClick={() => setQuery("")}>
                          Hapus pencarian
                        </Button>
                      ) : null}
                    </div>
                  </div>
                )}

                {remaining > 0 ? (
                  <div className="mt-8 flex flex-col items-center gap-2.5">
                    <Button type="button" variant="secondary" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                      Tampilkan lebih banyak
                    </Button>
                    <p className="text-sm text-ink-subtle">{numberID(remaining)} produk lainnya belum ditampilkan</p>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
