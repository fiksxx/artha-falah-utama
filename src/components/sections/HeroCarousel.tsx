"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useCallback, useEffect, useState, useSyncExternalStore } from "react";

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * CAROUSEL FOTO HERO BERANDA (Desember 2026)
 * ==========================================
 *
 * Komponen kecil khusus hero (tanpa pustaka carousel).
 *
 * Riwayat permintaan pemilik:
 *   VIII - tanpa kontrol (hanya otomatis), foto tidak bisa digeser/dihentikan.
 *   X    - tombol Sebelumnya/Berikutnya dan titik dikembalikan. Tetap TANPA
 *          tombol jeda, tanpa swipe, dan tidak berhenti saat kursor di atas
 *          foto (sesuai VIII: pengunjung tidak menghentikan slideshow).
 *   XI   - hero kembali foto penuh (tata letak IX); kontrol jadi pil kecil
 *          melayang di bawah-tengah foto. `children` = lapisan di atas foto.
 *
 * Perilaku
 *   - Fade silang: slide baru memudar MASUK di atas slide lama (slide lama tetap
 *     utuh di bawahnya), jadi tidak ada kedipan. Ukuran wadah tetap (aspect
 *     ratio), jadi tidak ada layout shift.
 *   - Otomatis tiap `intervalMs` (5 detik), berulang 1 -> 2 -> 3 -> 1. Satu
 *     timer saja: dibuat ulang setiap slide berganti - otomatis maupun lewat
 *     tombol - dan selalu dibersihkan. Setelah klik, slide berikutnya tetap
 *     5 detik kemudian.
 *   - Tab browser tidak aktif -> timer berhenti (hemat baterai), lanjut saat
 *     tab dibuka lagi.
 *   - prefers-reduced-motion ("kurangi gerakan" di perangkat): tidak berganti
 *     otomatis dan tanpa animasi; tombol dan titik tetap berfungsi.
 *   - Gambar pertama `priority` (dipramuat, elemen LCP); gambar lain dimuat
 *     dengan prioritas rendah.
 */

export type HeroSlide = {
  src: string;
  alt: string;
  /** object-position di layar < 768 px (hero lebih tinggi daripada lebar). */
  position?: string;
  /** object-position mulai 768 px (hero melebar). */
  positionWide?: string;
};

type State = { index: number; previous: number | null };

/*
 * prefers-reduced-motion yang aman untuk hydration: server dan render pertama
 * di browser sama-sama `false`, lalu React langsung memakai nilai sebenarnya.
 */
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

export function HeroCarousel({
  slides,
  label,
  intervalMs = 5000,
  transitionMs = 700,
  sizes,
  className,
  viewportClassName,
  controlsClassName,
  children,
}: {
  slides: HeroSlide[];
  /** Nama carousel untuk pembaca layar. */
  label: string;
  intervalMs?: number;
  transitionMs?: number;
  /** Atribut `sizes` next/image. */
  sizes: string;
  className?: string;
  /** Bentuk & ukuran wadah foto. */
  viewportClassName?: string;
  /** Posisi pil kontrol (melayang di atas foto). */
  controlsClassName?: string;
  /** Lapisan di atas foto (mis. lapisan terang agar teks terbaca), di bawah kontrol. */
  children?: ReactNode;
}) {
  const count = slides.length;
  const prefersReducedMotion = usePrefersReducedMotion();
  const [{ index, previous }, setState] = useState<State>({ index: 0, previous: null });
  const [tabHidden, setTabHidden] = useState(false);

  const running = count > 1 && !prefersReducedMotion && !tabHidden;

  const goTo = useCallback(
    (target: number) =>
      setState((current) => {
        const next = ((target % count) + count) % count;
        return next === current.index ? current : { index: next, previous: current.index };
      }),
    [count],
  );

  /* Satu timer per slide aktif; dibersihkan saat slide berganti/berhenti/unmount. */
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => goTo(index + 1), intervalMs);
    return () => window.clearTimeout(timer);
  }, [running, index, intervalMs, goTo]);

  /* Tab tidak aktif -> berhenti. */
  useEffect(() => {
    const update = () => setTabHidden(document.visibilityState === "hidden");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const arrowButton =
    "grid h-10 w-10 shrink-0 place-items-center rounded-full text-brand-800 outline-none transition-colors duration-200 ease-smooth hover:bg-brand-50 hover:text-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={className}>
      {/* Wadah foto: stacking context sendiri (isolate) agar z-index slide tidak
          menimpa teks hero; kontrol (z-20) tetap di atas teks. */}
      <div className={cn("relative isolate overflow-hidden bg-surface-strong", viewportClassName)}>
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          const under = slideIndex === previous;
          return (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} dari ${count}`}
              aria-hidden={active ? undefined : true}
              className={cn(
                "absolute inset-0 transition-opacity ease-in-out",
                active ? "z-10 opacity-100" : under ? "z-0 opacity-100" : "z-0 opacity-0",
              )}
              // Slide non-aktif tanpa transisi: slide yang turun ke bawah langsung
              // utuh (transisi berjalan dibatalkan), jadi tidak ada kedip.
              style={active ? { transitionDuration: `${transitionMs}ms` } : { transitionProperty: "none" }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes={sizes}
                priority={slideIndex === 0}
                fetchPriority={slideIndex === 0 ? "high" : "low"}
                className="object-cover [object-position:var(--pos)] md:[object-position:var(--pos-lg)]"
                style={
                  {
                    "--pos": slide.position ?? "center",
                    "--pos-lg": slide.positionWide ?? slide.position ?? "center",
                  } as CSSProperties
                }
              />
            </div>
          );
        })}
        {children}
      </div>

      {count > 1 ? (
        <div className={cn("pointer-events-none absolute inset-x-0 z-20 flex justify-center", controlsClassName)}>
          <div className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-white/70 bg-surface/90 p-1 shadow-[0_8px_24px_-12px_rgb(var(--color-shadow)/0.45)] backdrop-blur-sm">
            <button type="button" onClick={() => goTo(index - 1)} aria-label="Slide sebelumnya" className={arrowButton}>
              <ArrowLeftIcon width={18} height={18} />
            </button>
            <div className="flex items-center px-0.5">
              {slides.map((slide, slideIndex) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => goTo(slideIndex)}
                  aria-label={`Tampilkan slide ${slideIndex + 1} dari ${count}`}
                  aria-current={slideIndex === index ? "true" : undefined}
                  className="group/dot grid h-10 w-7 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-2 rounded-full transition-all duration-300 ease-smooth motion-reduce:transition-none",
                      slideIndex === index
                        ? "w-6 bg-brand-600"
                        : "w-2 bg-brand-900/25 group-hover/dot:bg-brand-900/45",
                    )}
                  />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => goTo(index + 1)} aria-label="Slide berikutnya" className={arrowButton}>
              <ArrowRightIcon width={18} height={18} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
