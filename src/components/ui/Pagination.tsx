import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Paginasi yang bisa dirayapi: setiap halaman adalah <a href> asli ke URL
 * tersendiri (/.../halaman/2), bukan tombol JavaScript. Halaman aktif ditandai
 * aria-current="page". Nomor yang ditampilkan dibatasi (lihat visiblePages)
 * agar tetap ringkas di layar kecil.
 */
export function Pagination({
  page,
  pageCount,
  hrefFor,
  label = "Halaman daftar produk",
  className,
}: {
  page: number;
  pageCount: number;
  /** Path untuk halaman ke-n (halaman 1 = path tanpa /halaman/1). */
  hrefFor: (page: number) => string;
  label?: string;
  className?: string;
}) {
  if (pageCount <= 1) return null;

  const numbers = visiblePages(page, pageCount);
  const itemClass =
    "inline-flex h-11 min-w-[44px] items-center justify-center rounded-lg border px-3 text-[0.9375rem] font-semibold transition-colors duration-200";
  const idle = "border-line-strong bg-surface text-ink hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700";

  return (
    <nav aria-label={label} className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" className={cn(itemClass, idle)}>
          Sebelumnya
        </Link>
      ) : null}

      <ol className="flex flex-wrap items-center gap-2">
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
                  className={cn(itemClass, idle)}
                >
                  {value}
                </Link>
              )}
            </li>
          ),
        )}
      </ol>

      {page < pageCount ? (
        <Link href={hrefFor(page + 1)} rel="next" className={cn(itemClass, idle)}>
          Berikutnya
        </Link>
      ) : null}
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
