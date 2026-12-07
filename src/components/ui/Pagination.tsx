import Link from "next/link";
import type { MouseEvent } from "react";

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Paginasi yang bisa dirayapi: setiap halaman adalah <a href> asli ke URL
 * tersendiri (/.../halaman/2), bukan tombol JavaScript. Halaman aktif ditandai
 * aria-current="page". Nomor yang ditampilkan dibatasi (lihat visiblePages)
 * agar tetap ringkas di layar kecil.
 *
 * Opsi tambahan (Des 2026, dipakai halaman Aktivitas; katalog tidak berubah):
 *   - showDisabledEnds: "Sebelumnya" / "Berikutnya" tetap tampil tetapi
 *     nonaktif (aria-disabled) di halaman pertama / terakhir.
 *   - compactLabels: di bawah 640 px tombol ujung hanya berupa panah (teks
 *     tetap dibacakan pembaca layar) agar satu baris muat di 320 px.
 *   - onNavigate: dipanggil saat tautan diklik - untuk paginasi di browser
 *     (tampilan berfilter). Tautan tetap punya href asli.
 */
export function Pagination({
  page,
  pageCount,
  hrefFor,
  label = "Halaman daftar produk",
  className,
  showDisabledEnds = false,
  compactLabels = false,
  onNavigate,
}: {
  page: number;
  pageCount: number;
  /** Path untuk halaman ke-n (halaman 1 = path tanpa /halaman/1). */
  hrefFor: (page: number) => string;
  label?: string;
  className?: string;
  showDisabledEnds?: boolean;
  compactLabels?: boolean;
  onNavigate?: (page: number, event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  if (pageCount <= 1) return null;

  const numbers = compactLabels ? visiblePagesCompact(page, pageCount) : visiblePages(page, pageCount);
  const itemClass = cn(
    "inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border text-[0.9375rem] font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
    compactLabels ? "min-w-[40px] px-2.5 sm:min-w-[44px] sm:px-3" : "min-w-[44px] px-3",
  );
  const gap = compactLabels ? "gap-1.5 sm:gap-2" : "gap-2";
  const idle = "border-line-strong bg-surface text-ink hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700";
  const disabled = "cursor-not-allowed border-line bg-surface-muted text-ink-subtle";
  const clickFor = (target: number) =>
    onNavigate ? (event: MouseEvent<HTMLAnchorElement>) => onNavigate(target, event) : undefined;

  const endLabel = (text: string, direction: "prev" | "next") => {
    const Icon = direction === "prev" ? ArrowLeftIcon : ArrowRightIcon;
    if (!compactLabels) return text;
    return (
      <>
        {direction === "prev" ? <Icon aria-hidden="true" width={16} height={16} /> : null}
        <span className="sr-only sm:not-sr-only">{text}</span>
        {direction === "next" ? <Icon aria-hidden="true" width={16} height={16} /> : null}
      </>
    );
  };

  const prev =
    page > 1 ? (
      <Link href={hrefFor(page - 1)} rel="prev" onClick={clickFor(page - 1)} className={cn(itemClass, idle)}>
        {endLabel("Sebelumnya", "prev")}
      </Link>
    ) : showDisabledEnds ? (
      <span aria-disabled="true" className={cn(itemClass, disabled)}>
        {endLabel("Sebelumnya", "prev")}
      </span>
    ) : null;

  const next =
    page < pageCount ? (
      <Link href={hrefFor(page + 1)} rel="next" onClick={clickFor(page + 1)} className={cn(itemClass, idle)}>
        {endLabel("Berikutnya", "next")}
      </Link>
    ) : showDisabledEnds ? (
      <span aria-disabled="true" className={cn(itemClass, disabled)}>
        {endLabel("Berikutnya", "next")}
      </span>
    ) : null;

  return (
    <nav aria-label={label} className={cn("flex flex-wrap items-center justify-center", gap, className)}>
      {prev}

      <ol className={cn("flex flex-wrap items-center justify-center", gap)}>
        {numbers.map((value, index) =>
          value === null ? (
            <li key={`gap-${index}`} aria-hidden="true" className="px-1 text-ink-subtle">
              …
            </li>
          ) : (
            <li key={value}>
              {value === page ? (
                <span
                  aria-current="page"
                  className={cn(itemClass, "border-brand-700 bg-brand-700 text-white")}
                >
                  {value}
                </span>
              ) : (
                <Link
                  href={hrefFor(value)}
                  aria-label={`Halaman ${value}`}
                  onClick={clickFor(value)}
                  className={cn(itemClass, idle)}
                >
                  {value}
                </Link>
              )}
            </li>
          ),
        )}
      </ol>

      {next}
    </nav>
  );
}

/**
 * Nomor halaman yang ditampilkan; null = celah "…".
 *
 * Halaman pertama, terakhir, dan dua halaman di kiri-kanan halaman aktif.
 * Untuk koleksi lebih dari 20 halaman, beberapa halaman kelipatan 10 (mis.
 * 20, 40, 60, ...; maksimal sekitar lima) ikut ditampilkan sebagai lompatan, sehingga halaman mana pun tercapai dalam
 * beberapa klik (penting bagi crawler pada kategori dengan ratusan halaman).
 */
function visiblePages(page: number, pageCount: number): Array<number | null> {
  if (pageCount <= 9) return Array.from({ length: pageCount }, (_, index) => index + 1);

  const around = new Set([1, pageCount]);
  for (let value = page - 2; value <= page + 2; value += 1) around.add(value);
  if (page <= 4) [2, 3, 4, 5].forEach((value) => around.add(value));
  if (page >= pageCount - 3) [pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1].forEach((value) => around.add(value));
  if (pageCount > 20) {
    // Maks. ±5 lompatan: tiap 10 halaman (≤ 60 halaman), tiap 20 (≤ 120), dst.
    const step = 10 * Math.ceil(pageCount / 60);
    for (let value = step; value < pageCount; value += step) around.add(value);
  }

  const sorted = [...around].filter((value) => value >= 1 && value <= pageCount).sort((a, b) => a - b);
  const result: Array<number | null> = [];
  sorted.forEach((value, index) => {
    const previous = sorted[index - 1];
    if (previous !== undefined && value - previous > 1) result.push(null);
    result.push(value);
  });
  return result;
}

/**
 * Versi ringkas (compactLabels): maksimal ±7 butir - halaman pertama,
 * terakhir, dan satu halaman di kiri-kanan halaman aktif, dengan "…" di
 * celahnya. Sampai 7 halaman semua nomor tampil.
 */
function visiblePagesCompact(page: number, pageCount: number): Array<number | null> {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);

  const shown = new Set([1, pageCount, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((value) => shown.add(value));
  if (page >= pageCount - 2) [pageCount - 3, pageCount - 2, pageCount - 1].forEach((value) => shown.add(value));

  const sorted = [...shown].filter((value) => value >= 1 && value <= pageCount).sort((a, b) => a - b);
  const result: Array<number | null> = [];
  sorted.forEach((value, index) => {
    const previous = sorted[index - 1];
    if (previous !== undefined && value - previous > 1) result.push(null);
    result.push(value);
  });
  return result;
}
