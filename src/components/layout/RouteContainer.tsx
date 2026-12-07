"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";

/** Path persis sama atau sub-path, mis. /alat-laboratorium/sentrifugasi. */
const matchesPath = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

/**
 * Container "wide" yang otomatis menjadi "full" di halaman tertentu.
 *
 * Dipakai footer (Des 2026): halaman katalog per kategori/brand memakai
 * Container "full", sehingga isi footer ikut melebar dan sejajar dengan
 * navbar & katalog di layar lebar. Halaman lain tetap "wide".
 */
export function RouteContainer({
  fullWidthPaths,
  className,
  children,
}: {
  fullWidthPaths: string[];
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const width = fullWidthPaths.some((path) => matchesPath(pathname, path)) ? "full" : "wide";
  return (
    <Container width={width} className={className}>
      {children}
    </Container>
  );
}
