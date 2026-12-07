import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { ArrowRightIcon } from "@/components/ui/icons";
import { type BentoShape, type BentoTone, type HomeCategoryTile, homeCategoryTiles } from "@/lib/data/home-categories";
import { cn } from "@/lib/utils";

/**
 * KATEGORI PRODUK - GRID ASIMETRIS (beranda, Desember 2026)
 * =========================================================
 *
 * Komponen server murni (tanpa JavaScript di browser). Susunan grid diatur di
 * CSS (.category-bento di globals.css) memakai grid-template-areas, sehingga
 * kartu berukuran bervariasi tetap mengikuti aliran grid dan responsif tanpa
 * posisi absolut.
 *
 * Setiap kartu adalah SATU tautan <a> ke landing page kategori/subkategori
 * yang sudah ada (bisa dirayapi, dibuka di tab baru, dan difokus keyboard).
 * Interaksi: latar sedikit berubah, gambar membesar halus, dan panah muncul di
 * pojok kanan atas saat hover/fokus. Semua efek mati pada prefers-reduced-motion.
 *
 * Gambar produk memakai next/image (lazy-load, ukuran responsif, format
 * AVIF/WebP otomatis). Kotaknya berukuran tetap relatif terhadap kartu, jadi
 * tidak ada pergeseran tata letak (CLS) saat gambar dimuat.
 */

/**
 * Warna kartu = identitas CV Artha Falah Utama.
 *
 * Revisi XI (7 Des 2026, permintaan pemilik): kembali ke HIJAU TUA sebagai
 * warna utama kartu (bukan hijau muda seperti revisi X), tetapi lebih lembut
 * daripada brand-700/900 sebelumnya - tidak mendekati hitam, saturasi seimbang.
 * Variasi terang (mint, putih, hijau transparan) tetap seperti semula agar
 * grid tidak monoton. Tanpa teal.
 *
 *   green : #1E6B4E (30 107 78)  - sebelumnya brand-700 #165F44; hover #195E44
 *   deep  : #175440 (23 84 64)   - sebelumnya brand-900 #0B3929; hover #134836
 *   tint  : hijau brand transparan 9% (pH Meter & Uji Air, Timbangan) + garis 20%
 *   mint  : brand-50 #F0F9F4     white : putih bergaris
 *   photo : foto reagen + gradasi #175440 (95% -> 80% -> 25%), sebelumnya brand-950
 *   cta   : gradasi #175440 -> #1E6B4E, sebelumnya gradasi brand-950
 *
 * Kontras judul putih: di atas #1E6B4E 6,4:1, di atas #175440 8,8:1; judul
 * brand-900 di atas kartu terang > 11:1 (WCAG AA). Ikon panah emas (accent-400)
 * di kartu hijau tua, hijau di kartu terang.
 */
const TONE: Record<BentoTone, { card: string; title: string; sub: string; arrow: string }> = {
  green: {
    card: "bg-[#1E6B4E] hover:bg-[#195E44]",
    title: "text-white",
    sub: "text-white/85",
    arrow: "bg-accent-400 text-brand-950",
  },
  deep: {
    card: "bg-[#175440] hover:bg-[#134836]",
    title: "text-white",
    sub: "text-white/85",
    arrow: "bg-accent-400 text-brand-950",
  },
  mint: {
    card: "border border-brand-100 bg-brand-50 hover:border-brand-300 hover:bg-brand-100",
    title: "text-brand-900",
    sub: "text-ink-muted",
    arrow: "bg-brand-700 text-white",
  },
  tint: {
    // Hijau brand transparan: latar 9%, garis 20%; hover sedikit lebih pekat.
    card: "border border-brand-600/20 bg-brand-600/[0.09] hover:border-brand-600/35 hover:bg-brand-600/[0.15]",
    title: "text-brand-900",
    sub: "text-ink-muted",
    arrow: "bg-brand-700 text-white",
  },
  white: {
    card: "border border-line bg-surface hover:border-brand-300 hover:bg-brand-50",
    title: "text-brand-900",
    sub: "text-ink-muted",
    arrow: "bg-brand-700 text-white",
  },
  photo: {
    card: "bg-[#175440]",
    title: "text-white",
    sub: "text-white/90",
    arrow: "bg-accent-400 text-brand-950",
  },
  cta: {
    card: "bg-gradient-to-br from-[#175440] to-[#1E6B4E] hover:from-[#134836] hover:to-[#195E44]",
    title: "text-white",
    sub: "text-white/85",
    arrow: "bg-accent-400 text-brand-950",
  },
};

/** Kotak gambar bawaan per bentuk kartu (bisa ditimpa per kartu). */
const DEFAULT_BOX: Record<BentoShape, { w: string; h: string; r: string; b: string }> = {
  square: { w: "78%", h: "66%", r: "-10%", b: "-8%" },
  wide: { w: "56%", h: "90%", r: "-2%", b: "-8%" },
  tall: { w: "96%", h: "72%", r: "-10%", b: "-6%" },
};

/** Lebar teks judul agar tidak tertimpa gambar. */
const TITLE_WIDTH: Record<BentoShape, string> = {
  square: "max-w-[84%]",
  wide: "max-w-[46%]",
  tall: "max-w-[88%]",
};

/** Perkiraan lebar gambar di layar untuk atribut `sizes`. */
const SIZES: Record<BentoShape, string> = {
  square: "(max-width: 359px) 50vw, (max-width: 1023px) 45vw, 22vw",
  wide: "(max-width: 359px) 50vw, (max-width: 1023px) 55vw, 26vw",
  tall: "(max-width: 359px) 50vw, (max-width: 1023px) 48vw, 22vw",
};

function BentoCard({ tile }: { tile: HomeCategoryTile }) {
  const tone = TONE[tile.tone];
  const isPhoto = tile.tone === "photo";
  const box = { ...DEFAULT_BOX[tile.shape], ...tile.image?.box };
  const mediaStyle = {
    "--img-w": box.w,
    "--img-h": box.h,
    "--img-r": box.r,
    "--img-b": box.b,
  } as CSSProperties;

  return (
    <Link
      href={tile.path}
      aria-label={tile.subtitle ? `${tile.title} - ${tile.subtitle}` : tile.title}
      className={cn(
        "group/bento relative isolate flex h-full w-full flex-col overflow-hidden rounded-lg p-[clamp(0.875rem,0.6rem+0.75vw,1.375rem)] outline-none transition-[background-color,border-color,box-shadow] duration-300 ease-smooth",
        "focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        "hover:shadow-card-hover",
        tone.card,
      )}
    >
      {isPhoto && tile.image ? (
        <>
          <Image
            src={tile.image.src}
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 40vw"
            className="-z-20 object-cover object-[50%_55%] transition-transform duration-700 ease-smooth group-hover/bento:scale-[1.04] motion-reduce:transform-none"
          />
          {/* Gradasi hijau tua lembut (#175440) menjaga kontras judul putih di atas foto. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#175440]/95 via-[#175440]/80 via-60% to-[#175440]/25"
          />
        </>
      ) : null}

      {!isPhoto && tile.image ? (
        <span aria-hidden="true" className="bento-media -z-10" style={mediaStyle}>
          <span
            className="relative block h-full w-full transition-transform duration-500 ease-smooth group-hover/bento:-translate-y-1 group-hover/bento:scale-[1.05] motion-reduce:transform-none"
            style={tile.image.rotate ? { transform: `rotate(${tile.image.rotate}deg)` } : undefined}
          >
            <Image
              src={tile.image.src}
              alt=""
              fill
              sizes={SIZES[tile.shape]}
              className="object-contain drop-shadow-[0_10px_18px_rgba(7,40,29,0.18)]"
              style={{ objectPosition: tile.image.position ?? "right bottom" }}
            />
          </span>
        </span>
      ) : null}

      <span
        className={cn(
          "bento-title block text-[clamp(1.0625rem,0.95rem+0.5vw,1.4375rem)] font-bold leading-[1.15] tracking-[-0.01em]",
          tone.title,
          isPhoto || tile.tone === "cta" ? "max-w-[min(26rem,82%)]" : TITLE_WIDTH[tile.shape],
        )}
      >
        {tile.title}
      </span>

      {tile.subtitle ? (
        <span
          className={cn(
            "mt-2 hidden max-w-[min(24rem,70%)] text-sm leading-snug",
            // Sejak 6 Des 2026 kartu ajakan selalu melebar (>= 2 kolom) mulai 360 px.
            "min-[360px]:block",
            tone.sub,
          )}
        >
          {tile.subtitle}
        </span>
      ) : null}

      {/* Kartu ajakan: tombol tampil tetap. Kartu lain: panah muncul saat hover/fokus. */}
      {tile.tone === "cta" ? (
        <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-semibold text-white">
          Lihat kategori
          <ArrowRightIcon
            aria-hidden="true"
            width={16}
            height={16}
            className="transition-transform duration-300 ease-smooth group-hover/bento:translate-x-1 motion-reduce:transform-none"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full opacity-0 shadow-sm transition duration-300 ease-smooth group-hover/bento:opacity-100 group-focus-visible/bento:opacity-100 sm:right-4 sm:top-4",
            tone.arrow,
          )}
        >
          <ArrowRightIcon width={16} height={16} />
        </span>
      )}
    </Link>
  );
}

export function CategoryBento({ className }: { className?: string }) {
  return (
    <nav aria-label="Kategori produk" className={className}>
      <ul className="category-bento" role="list">
        {homeCategoryTiles.map((tile) => (
          <li key={tile.area} data-area={tile.area} style={{ "--area": tile.area } as CSSProperties} className="flex min-w-0">
            <BentoCard tile={tile} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
