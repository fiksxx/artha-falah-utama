"use client";

import type { ReactNode } from "react";

import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Tautan WhatsApp yang mencatat event `click_whatsapp` (klik, bukan lead
 * pasti). Tetap berupa <a href> biasa: berfungsi tanpa JavaScript dan tanpa GA.
 */
export function WhatsappLink({
  href,
  location,
  itemId,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  /** Posisi tautan untuk laporan, mis. "product_cta". */
  location: string;
  itemId?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackEvent("click_whatsapp", { link_location: location, item_id: itemId })}
      className={cn(className)}
    >
      {children}
    </a>
  );
}
