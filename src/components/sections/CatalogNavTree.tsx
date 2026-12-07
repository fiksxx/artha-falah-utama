"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { ChevronDownIcon, FlaskIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * NAVIGASI KATEGORI & SUBKATEGORI KATALOG (revisi 4 Des 2026, sore)
 * =================================================================
 *
 * Satu komponen navigasi untuk semua halaman katalog. Isinya dibuat di server
 * (CollectionNav.tsx) lalu dikirim sebagai data biasa, sehingga seluruh
 * tautan sudah ada di HTML (bisa dirayapi) walaupun daftar sedang tertutup.
 *
 *   Kategori                 : Alat Laboratorium / Reagen (tautan halaman)
 *   Subkategori <kategori>   : diurutkan berdasarkan popularitas
 *     subkategori  [chevron] : tombol chevron TERPISAH dari nama: nama =
 *                              buka halaman subkategori, chevron = buka/tutup
 *                              daftar halaman jenis alat di bawahnya
 *       jenis alat           : tautan halaman jenis (mis. Micropipette)
 *
 *   - CatalogSidebar : panel samping (>= 1280 px), menempel saat digulir.
 *   - CatalogNavMenu : tombol "Kategori & subkategori" + panel dropdown
 *                      (< 1280 px). Tutup dengan klik di luar, Escape, atau
 *                      saat memilih tautan.
 *
 * Kategori/subkategori adalah NAVIGASI HALAMAN (URL berbeda), bukan filter;
 * tidak ada pilihan "Semua".
 */

export type CatalogNavIcon = "microscope" | "flask";

export type CatalogNavNode = {
  label: string;
  path: string;
  /** Halaman yang sedang dibuka. */
  current: boolean;
  /** Berada di jalur halaman yang sedang dibuka (halaman itu sendiri atau induknya). */
  active: boolean;
  icon?: CatalogNavIcon;
  children: CatalogNavNode[];
};

export type CatalogNavGroup = {
  id: string;
  title: string;
  /** "category" = baris berikon (kategori utama); "list" = daftar biasa. */
  variant: "category" | "list";
  items: CatalogNavNode[];
};

export type CatalogNavData = {
  groups: CatalogNavGroup[];
  /** Ringkasan pilihan saat ini untuk tombol menu (layar kecil). */
  summary: { context: string; label: string; icon?: CatalogNavIcon };
};

/* ---------------------------------------------------------------------------
   Ikon
   --------------------------------------------------------------------------- */

function MicroscopeIcon() {
  return (
    <svg
      aria-hidden="true"
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  );
}

function NavIcon({ icon }: { icon?: CatalogNavIcon }) {
  if (icon === "flask") return <FlaskIcon aria-hidden="true" width={18} height={18} />;
  return <MicroscopeIcon />;
}

/* ---------------------------------------------------------------------------
   Daftar (dipakai sidebar & dropdown)
   --------------------------------------------------------------------------- */

/** Node yang terbuka saat awal: jalur halaman aktif yang punya turunan. */
function initialOpen(groups: CatalogNavGroup[]) {
  const open = new Set<string>();
  const walk = (nodes: CatalogNavNode[]) =>
    nodes.forEach((node) => {
      if (node.active && node.children.length > 0) open.add(node.path);
      walk(node.children);
    });
  groups.forEach((group) => walk(group.items));
  return open;
}

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1 focus-visible:ring-offset-surface";

function CategoryRow({ node, onNavigate }: { node: CatalogNavNode; onNavigate?: () => void }) {
  return (
    <Link
      href={node.path}
      onClick={onNavigate}
      aria-current={node.current ? "page" : node.active ? "true" : undefined}
      className={cn(
        "group/cat flex min-h-[44px] items-center gap-3 rounded-lg px-2 py-1.5 text-[0.9375rem] font-semibold transition-colors duration-200 ease-smooth",
        focusRing,
        node.active ? "bg-brand-50 text-brand-900" : "text-ink hover:bg-surface-muted",
      )}
    >
      <span
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-md transition-colors duration-200",
          node.active
            ? "bg-brand-700 text-white"
            : "bg-surface-muted text-brand-700 group-hover/cat:bg-brand-50",
        )}
      >
        <NavIcon icon={node.icon} />
      </span>
      <span className="min-w-0 flex-1 leading-snug">{node.label}</span>
    </Link>
  );
}

function TreeItem({
  node,
  depth,
  controlsId,
  open,
  onToggle,
  onNavigate,
  openSet,
}: {
  node: CatalogNavNode;
  depth: number;
  controlsId: string;
  open: boolean;
  onToggle: (path: string) => void;
  onNavigate?: () => void;
  openSet: Set<string>;
}) {
  const hasChildren = node.children.length > 0;
  const isTop = depth === 0;

  return (
    <li>
      <div
        className={cn(
          "group/row relative flex items-stretch rounded-lg transition-colors duration-200 ease-smooth",
          isTop
            ? node.active
              ? "bg-brand-50 before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-brand-600"
              : "hover:bg-surface-muted"
            : node.current
              ? "bg-brand-50/70"
              : "hover:bg-surface-muted",
        )}
      >
        <Link
          href={node.path}
          onClick={onNavigate}
          aria-current={node.current ? "page" : node.active ? "true" : undefined}
          className={cn(
            "flex min-w-0 flex-1 items-center rounded-lg transition-colors duration-200",
            focusRing,
            isTop
              ? "min-h-[44px] px-3 py-2 text-sm xl:min-h-[40px]"
              : "min-h-[40px] px-2.5 py-1.5 text-[0.8125rem] xl:min-h-[36px]",
            node.active || node.current
              ? "font-semibold text-brand-800"
              : isTop
                ? "text-ink-muted group-hover/row:text-ink"
                : "text-ink-subtle group-hover/row:text-ink",
          )}
        >
          <span className="min-w-0">{node.label}</span>
        </Link>

        {hasChildren ? (
          <button
            type="button"
            onClick={() => onToggle(node.path)}
            aria-expanded={open}
            aria-controls={controlsId}
            aria-label={`${open ? "Sembunyikan" : "Tampilkan"} jenis alat ${node.label}`}
            className={cn(
              "my-1 mr-1 grid w-8 shrink-0 place-items-center rounded-md text-ink-subtle transition-colors duration-200",
              focusRing,
              "hover:bg-brand-100 hover:text-brand-800",
              open && "text-brand-700",
            )}
          >
            <ChevronDownIcon
              aria-hidden="true"
              width={16}
              height={16}
              className={cn(
                "transition-transform duration-200 ease-smooth motion-reduce:transition-none",
                open && "rotate-180",
              )}
            />
          </button>
        ) : null}
      </div>

      {hasChildren ? (
        // Animasi buka-tutup: grid-template-rows 0fr <-> 1fr. Saat tertutup
        // `invisible` membuat tautan di dalamnya tidak bisa difokus/diklik,
        // tetapi tetap ada di HTML (bisa dirayapi).
        <div
          id={controlsId}
          className={cn(
            "grid transition-[grid-template-rows,visibility] duration-200 ease-smooth motion-reduce:transition-none",
            // "inherit" (bukan "visible"): bila panel dropdown induknya tertutup,
            // daftar yang sedang terbuka ikut tersembunyi & tidak bisa difokus.
            open ? "grid-rows-[1fr] [visibility:inherit]" : "invisible grid-rows-[0fr]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="mb-1.5 ml-4 mt-0.5 space-y-0.5 border-l border-line pl-2">
              {node.children.map((child, index) => (
                <TreeItem
                  key={child.path}
                  node={child}
                  depth={depth + 1}
                  controlsId={`${controlsId}-${index}`}
                  open={openSet.has(child.path)}
                  onToggle={onToggle}
                  onNavigate={onNavigate}
                  openSet={openSet}
                />
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </li>
  );
}

function CatalogNavList({ data, onNavigate }: { data: CatalogNavData; onNavigate?: () => void }) {
  const idPrefix = useId().replace(/:/g, "");
  const [openSet, setOpenSet] = useState(() => initialOpen(data.groups));

  const toggle = (path: string) =>
    setOpenSet((previous) => {
      const next = new Set(previous);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });

  return (
    <div className="space-y-4">
      {data.groups.map((group, groupIndex) => {
        const titleId = `${idPrefix}-${group.id}`;
        return (
          <div key={group.id} className={cn(groupIndex > 0 && "border-t border-line pt-4")}>
            {/* Judul kecil grup (revisi 4 Des malam): tebal, sedikit lebih besar,
                dan berwarna brand agar jelas sebagai heading, bukan label biasa.
                Hierarki: KATEGORI (13 px, brand-900) di atas SUBKATEGORI
                (12 px, brand-700). Sengaja <p> + aria-labelledby, bukan <h2>,
                agar struktur heading halaman (satu H1) tidak bertambah oleh
                navigasi yang dirender dua kali (sidebar & dropdown). */}
            <p
              id={titleId}
              className={cn(
                "font-bold uppercase leading-none",
                group.variant === "category"
                  ? "px-2 pb-3 pt-1.5 text-[0.8125rem] tracking-[0.14em] text-brand-900"
                  : "px-3 pb-2.5 pt-0.5 text-xs tracking-[0.15em] text-brand-700",
              )}
            >
              {group.title}
            </p>
            <ul aria-labelledby={titleId} className="space-y-0.5">
              {group.items.map((node, index) =>
                group.variant === "category" ? (
                  <li key={node.path}>
                    <CategoryRow node={node} onNavigate={onNavigate} />
                  </li>
                ) : (
                  <TreeItem
                    key={node.path}
                    node={node}
                    depth={0}
                    controlsId={`${titleId}-${index}`}
                    open={openSet.has(node.path)}
                    onToggle={toggle}
                    onNavigate={onNavigate}
                    openSet={openSet}
                  />
                ),
              )}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Sidebar (>= 1280 px)
   --------------------------------------------------------------------------- */

export function CatalogSidebar({ data }: { data: CatalogNavData }) {
  return (
    <nav
      aria-label="Kategori dan subkategori"
      className="scrollbar-soft hidden rounded-xl border border-line bg-surface p-2 xl:sticky xl:top-24 xl:block xl:max-h-[calc(100vh-7rem)] xl:self-start xl:overflow-y-auto"
    >
      <CatalogNavList data={data} />
    </nav>
  );
}

/* ---------------------------------------------------------------------------
   Dropdown (< 1280 px)
   --------------------------------------------------------------------------- */

export function CatalogNavMenu({ data, className }: { data: CatalogNavData; className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = `${useId().replace(/:/g, "")}-panel`;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          "flex min-h-[56px] w-full items-center gap-3 rounded-xl border bg-surface px-3 py-2 text-left transition-[border-color,box-shadow] duration-200 ease-smooth",
          focusRing,
          open
            ? "border-brand-600 shadow-[0_0_0_3px_rgb(var(--color-brand-600)/0.14)]"
            : "border-line-strong hover:border-brand-400",
        )}
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
          <NavIcon icon={data.summary.icon} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            {data.summary.context}
          </span>
          <span className="block truncate text-[0.9375rem] font-semibold leading-snug text-ink">
            {data.summary.label}
          </span>
        </span>
        <span
          className={cn(
            "grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-200",
            open ? "bg-brand-700 text-white" : "bg-surface-muted text-ink-muted",
          )}
        >
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "transition-transform duration-200 ease-smooth motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </span>
      </button>

      <div
        id={panelId}
        className={cn(
          "absolute left-0 right-0 top-full z-30 mt-2 origin-top rounded-xl border border-line bg-surface shadow-[0_24px_48px_-20px_rgba(7,40,29,0.4)] transition-[opacity,transform,visibility] duration-200 ease-smooth motion-reduce:transition-none",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <nav
          aria-label="Kategori dan subkategori"
          className="scrollbar-soft max-h-[min(70vh,34rem)] overflow-y-auto overscroll-contain p-2"
        >
          <CatalogNavList data={data} onNavigate={() => setOpen(false)} />
        </nav>
      </div>
    </div>
  );
}
