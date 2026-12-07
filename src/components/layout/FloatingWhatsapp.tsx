"use client";

import { useEffect, useSyncExternalStore } from "react";

import { WhatsappIcon } from "@/components/ui/icons";
import { trackEvent } from "@/lib/analytics";
import { WHATSAPP_GENERAL_MESSAGE, whatsappQuoteHref } from "@/lib/quote";

/**
 * TOMBOL WHATSAPP MENGAMBANG (Desember 2026)
 * ==========================================
 *
 * Satu tombol untuk seluruh situs, dipasang sekali di app/layout.tsx (di luar
 * template.tsx agar posisi `fixed` tidak ikut animasi perpindahan halaman).
 *
 *   - Nomor: siteConfig.contact.whatsappNumber (dikirim dari layout), tidak
 *     ditulis ulang di sini.
 *   - Pesan awal umum: WHATSAPP_GENERAL_MESSAGE (lib/quote.ts).
 *   - Halaman detail produk memasang <FloatingWhatsappContext> berisi pesan
 *     dengan nama/brand/model/tautan produk; tombol membaca pesan itu dan
 *     kembali ke pesan umum saat halaman produk ditinggalkan.
 *   - Tetap <a href> biasa: tanpa JavaScript tombol tetap membuka WhatsApp
 *     dengan pesan umum.
 *   - Tidak ada pop-up otomatis dan tidak ada animasi berkedip. Label
 *     "Hubungi Kami via WhatsApp" hanya muncul saat kursor/fokus keyboard
 *     berada di tombol.
 *   - z-40: di bawah navbar (z-50) dan menu ponselnya, di atas konten.
 */

type FloatingContext = { message: string; itemId?: string };

let currentContext: FloatingContext | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setContext(value: FloatingContext | null) {
  currentContext = value;
  listeners.forEach((listener) => listener());
}

const getSnapshot = () => currentContext;
const getServerSnapshot = () => null;

/**
 * Pasang di halaman yang punya pesan WhatsApp khusus (detail produk).
 * Tidak merender apa pun.
 */
export function FloatingWhatsappContext({ message, itemId }: FloatingContext) {
  useEffect(() => {
    const value = { message, itemId };
    setContext(value);
    return () => {
      // Hanya hapus bila belum diganti halaman berikutnya.
      if (currentContext === value) setContext(null);
    };
  }, [message, itemId]);
  return null;
}

export function FloatingWhatsapp({ whatsappNumber }: { whatsappNumber: string }) {
  const context = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const href = whatsappQuoteHref(whatsappNumber, context?.message ?? WHATSAPP_GENERAL_MESSAGE);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi Kami via WhatsApp (membuka WhatsApp di tab baru)"
      onClick={() =>
        trackEvent("click_whatsapp", { link_location: "floating_button", item_id: context?.itemId })
      }
      className={[
        // Area klik = lingkaran saja (label di sampingnya tidak bisa diklik).
        "group/wa fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-40",
        "sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:right-[calc(1.5rem+env(safe-area-inset-right))]",
        "grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full bg-[#1DAA52] text-white sm:h-14 sm:w-14",
        "shadow-[0_12px_28px_-10px_rgba(7,40,29,0.55),0_2px_6px_rgba(7,40,29,0.18)] ring-1 ring-black/5",
        "transition duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-[#168F45] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        "outline-none focus-visible:ring-[3px] focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        "print:hidden",
      ].join(" ")}
    >
      <WhatsappIcon aria-hidden="true" width={28} height={28} strokeWidth={1.9} />
      {/* Label: hanya di layar >= 640 px pada perangkat ber-kursor (hover), saat
          kursor/fokus keyboard berada di tombol. Posisi absolut agar tidak
          memperbesar area klik tombol. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg bg-brand-950 px-3 py-2 text-[0.8125rem] font-semibold text-white opacity-0 shadow-[0_10px_24px_-12px_rgba(7,40,29,0.6)] transition duration-200 ease-smooth group-hover/wa:translate-x-0 group-hover/wa:opacity-100 group-focus-visible/wa:translate-x-0 group-focus-visible/wa:opacity-100 motion-reduce:transition-none sm:[@media(hover:hover)]:block"
      >
        Hubungi Kami via WhatsApp
      </span>
    </a>
  );
}
