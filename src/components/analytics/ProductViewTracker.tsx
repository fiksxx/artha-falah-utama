"use client";

import { useEffect, useRef } from "react";

import { type AnalyticsItem, trackEvent } from "@/lib/analytics";

/**
 * Kirim event GA4 `view_item` satu kali saat halaman detail produk dibuka.
 *
 * Tidak merender apa pun. Ref mencegah event ganda saat komponen dirender
 * ulang (termasuk efek ganda React Strict Mode di pengembangan). Tanpa harga
 * dan tanpa `value`: produk berbasis penawaran (lib/pricing.ts).
 */
export function ProductViewTracker({ item }: { item: AnalyticsItem }) {
  const sentFor = useRef<string | null>(null);

  useEffect(() => {
    if (sentFor.current === item.item_id) return;
    sentFor.current = item.item_id;
    trackEvent("view_item", { items: [item] });
  }, [item]);

  return null;
}
