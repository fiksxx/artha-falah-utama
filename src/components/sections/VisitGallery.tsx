"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import type { ActivityPhoto } from "@/types";

type VisitGalleryProps = {
  /** Foto dokumentasi - dibaca di server dari folder kunjungan (lib/activity-images.ts). */
  photos: ActivityPhoto[];
  /** Nama perusahaan yang dikunjungi, untuk teks keterangan. */
  company: string;
  className?: string;
};

/**
 * Galeri dokumentasi kunjungan.
 *
 * - Ada foto : grid foto (foto pertama lebih besar). Setiap foto dapat dibuka
 *   dalam tampilan penuh (<dialog> bawaan browser) dengan tombol sebelumnya /
 *   berikutnya, tombol panah keyboard, dan Escape untuk menutup.
 * - Belum ada foto : area galeri tetap disediakan dengan keterangan bahwa foto
 *   sedang disiapkan - bukan gambar rusak atau foto pengganti yang menyesatkan.
 *
 * Menambah foto TIDAK memerlukan perubahan kode: salin berkas ke
 * public/images/kunjungan/<folder>/ lalu build ulang.
 */
export function VisitGallery({ photos, company, className }: VisitGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const open = (index: number) => {
    setActive(index);
    dialogRef.current?.showModal();
  };

  const close = useCallback(() => dialogRef.current?.close(), []);

  const step = useCallback(
    (delta: number) =>
      setActive((current) =>
        current === null ? current : (current + delta + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setActive(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("keydown", onKeyDown);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("keydown", onKeyDown);
    };
  }, [step]);

  if (photos.length === 0) {
    return (
      <div
        className={cn(
          "rounded-xl border border-dashed border-line-strong bg-surface-muted px-6 py-12 text-center sm:py-16",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
        </span>
        <p className="mt-4 text-base font-semibold text-ink">Foto dokumentasi sedang disiapkan</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Dokumentasi kunjungan Artha Labs ke {company} akan ditampilkan di sini.
        </p>
      </div>
    );
  }

  const current = active === null ? undefined : photos[active];

  return (
    <div className={className}>
      <ul
        className={cn(
          "grid gap-3 sm:gap-4",
          // Satu foto: satu kolom penuh agar tidak menyisakan kolom kosong.
          photos.length === 1 ? "grid-cols-1" : "grid-cols-2 lg:grid-cols-3",
        )}
      >
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            className={cn(
              // Tiga foto atau lebih: foto pertama lebih besar.
              index === 0 && photos.length > 2 && "col-span-2 row-span-2",
            )}
          >
            <button
              type="button"
              onClick={() => open(index)}
              aria-label={`Perbesar foto ${index + 1} dari ${photos.length}: ${photo.alt}`}
              className="group/photo relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-strong"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 1024px) 100vw, 60vw"
                    : "(max-width: 1024px) 50vw, 30vw"
                }
                className="object-cover transition-transform duration-500 ease-smooth group-hover/photo:scale-[1.03] motion-reduce:transform-none"
              />
            </button>
            {photo.caption ? (
              <p className="mt-2 text-sm leading-snug text-ink-muted">{photo.caption}</p>
            ) : null}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`Foto dokumentasi kunjungan ke ${company}`}
        className="m-auto w-[min(100vw_-_2rem,72rem,(100dvh_-_9rem)_*_1.5)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-brand-950/85"
        onClick={(event) => {
          // Klik di luar foto (area latar dialog) menutup tampilan penuh.
          if (event.target === event.currentTarget) close();
        }}
      >
        {current ? (
          <figure className="relative">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-black">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1200px) 100vw, 72rem"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 flex items-start justify-between gap-4 text-sm text-white/85">
              <span>{current.caption ?? current.alt}</span>
              <span className="shrink-0 font-mono text-white/60">
                {(active ?? 0) + 1}/{photos.length}
              </span>
            </figcaption>

            <button
              type="button"
              onClick={close}
              aria-label="Tutup foto"
              className="absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <CloseIcon width={18} height={18} />
            </button>

            {photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2 top-[calc(50%-1.5rem)] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65"
                >
                  <ArrowLeftIcon width={18} height={18} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Foto berikutnya"
                  className="absolute right-2 top-[calc(50%-1.5rem)] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65"
                >
                  <ArrowRightIcon width={18} height={18} />
                </button>
              </>
            ) : null}
          </figure>
        ) : null}
      </dialog>
    </div>
  );
}
