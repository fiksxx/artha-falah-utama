import { NextResponse, type NextRequest } from "next/server";
import { categoryTree } from "@/lib/data/categories";
import {
  REMOVED_PRODUCT_PATHS_2026_12,
  REMOVED_PRODUCT_PATHS_2026_12_B,
} from "@/lib/data/removed-products";
import { slugify } from "@/lib/utils";

/**
 * URL YANG DIHAPUS PERMANEN -> 410 GONE
 * =====================================
 *
 * Desember 2026: Artha Labs berfokus pada Reagen dan Alat Laboratorium.
 * Kategori "Alat Kesehatan" dihapus. Produk yang relevan dengan laboratorium
 * DIPINDAHKAN (URL produknya tidak berubah); produk yang murni medis dihapus.
 *
 * Halaman yang dihapus TANPA pengganti yang relevan menjawab 410 Gone, sinyal
 * paling jelas bagi Google bahwa halaman sengaja dihapus (bukan error).
 * Halaman yang punya pengganti relevan dialihkan permanen di next.config.mjs.
 *
 * Inventaris lengkap + cadangan data: docs/archive/alat-kesehatan-2026-12/.
 *
 * Desember 2026 (tahap 2): 95 produk Alat Laboratorium dihapus dalam
 * penyederhanaan katalog; daftarnya di lib/data/removed-products.ts dan
 * docs/archive/penyederhanaan-alat-lab-2026-12/.
 *
 * Daftar ini boleh dikosongkan setelah Search Console tidak lagi melaporkannya
 * (beberapa bulan); setelah itu URL tersebut cukup menjawab 404.
 */
const GONE_PATHS = new Set<string>([
  "/artha-labs/biobase-atomizing-disinfection-robot-bks-y-800",
  "/artha-labs/biobase-bed-unit-ozone-sterilizer-zy-y-cy5g",
  "/artha-labs/biobase-uv-air-sterilizer-mobile-bkb-g-1600-zy-y-800",
  "/artha-labs/biobase-washer-disinfector-double-door-bk-lw220d-bk-lw320d-bk-lw420d",
  "/artha-labs/biobase-bed-unit-ozone-sterilizer-bkcdw-y-3g",
  "/artha-labs/biobase-intelligent-induction-sterilizer-u6",
  "/artha-labs/biobase-hand-held-uv-disinfection-stick-bk-uvc-01z",
  "/artha-labs/biobase-household-uv-air-sterilizer-bk-y-300",
  "/artha-labs/biobase-plasma-air-sterilizer-wall-mounted-bkzii-b-800-d-1000-d-1300-d",
  "/artha-labs/biobase-ozone-air-sterilizer-bkcy-y-20g-bkcy-b-20g",
  "/artha-labs/biobase-plasma-air-sterilizer-wall-mounted-bk-b-1000-d",
  "/artha-labs/biobase-uv-air-sterilizer-floor-standing-bk-g-1200",
  "/artha-labs/biobase-large-steam-autoclave-medical-sterilizing-machine-bkq-d-s-series",
  "/artha-labs/biobase-portable-led-uv-sterilization-bag-bk-uvc-01n",
  "/artha-labs/biobase-ethylene-oxide-eo-sterilizer-bkeo2c-135-bkeo2c-225",
  "/artha-labs/biobase-paraffin-therapy-instrument-bll-15a",
  "/artha-labs/biobase-knapsack-electric-disinfection-sprayer-bk-kes1",
  "/artha-labs/biobase-hand-held-electric-sprayer-bk-hes1",
  "/artha-labs/biobase-infusion-pump-dpfusion-vp1-vp3",
  "/artha-labs/biobase-ultra-low-volume-sprayer-bk-uls1-bk-uls2-bk-uls3",
  "/artha-labs/biobase-dual-syringe-pump-dpfusion-spd2",
  "/artha-labs/biobase-syringe-pump-dpfusion-sp1",
  // Subkategori lama tanpa pengganti (produknya dihapus seluruhnya).
  "/alat-kesehatan/alat-pemantauan-pasien",
  "/alat-kesehatan/alat-bantu-rehabilitasi",
  // Desember 2026 (penyederhanaan katalog Alat Laboratorium): 95 produk.
  ...REMOVED_PRODUCT_PATHS_2026_12,
  // Desember 2026 (finalisasi daftar verifikasi): 113 produk.
  ...REMOVED_PRODUCT_PATHS_2026_12_B,
]);

const GONE_HTML = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Halaman sudah tidak tersedia | Artha Labs</title><style>body{font-family:system-ui,sans-serif;margin:0;display:grid;min-height:100vh;place-items:center;background:#f6f9f7;color:#0b3929}main{max-width:32rem;padding:2rem;text-align:center}a{display:inline-block;margin-top:1.25rem;padding:.75rem 1.25rem;border-radius:.5rem;background:#165f44;color:#fff;text-decoration:none;font-weight:600}</style></head><body><main><h1>Halaman ini sudah tidak tersedia</h1><p>Produk atau halaman ini telah dihapus dari katalog Artha Labs. Artha Labs kini berfokus pada reagen dan alat laboratorium.</p><a href="/alat-laboratorium">Lihat katalog Artha Labs</a></main></body></html>`;

/* ==========================================================================
   /artha-labs (KATALOG GABUNGAN LAMA) -> HALAMAN KATEGORI  (revisi 4 Des 2026)
   ==========================================================================
   Tidak ada lagi halaman yang menampilkan seluruh produk dari semua kategori.
   /artha-labs dialihkan permanen (308) ke halaman kategori yang setara:

     /artha-labs                                        -> /alat-laboratorium
     /artha-labs?kategori=reagen                        -> /reagen
     /artha-labs?kategori=alat-laboratorium&subkategori=sentrifugasi
                                                        -> /alat-laboratorium/sentrifugasi
     /artha-labs?kategori=reagen&brand=merck            -> /reagen?brand=merck   (filter)
     /artha-labs?brand=biobase                          -> /brand/biobase
     /artha-labs?q=centrifuge                           -> /alat-laboratorium?q=centrifuge

   Slug kategori/subkategori dicocokkan dengan taksonomi (lib/data/categories.ts);
   slug yang tidak dikenal jatuh ke halaman kategori induk / Alat Laboratorium,
   tidak pernah ke beranda. Halaman produk /artha-labs/<slug> tidak terpengaruh.
   ========================================================================== */

const DEFAULT_CATALOG_PATH = "/alat-laboratorium";

/** slug kategori -> slug subkategori yang ada di taksonomi. */
const CATEGORY_SLUGS: Record<string, Set<string>> = {
  reagen: new Set(categoryTree.Reagen.map((name) => slugify(name))),
  "alat-laboratorium": new Set(categoryTree["Alat Lab"].map((name) => slugify(name))),
};

const firstValue = (value: string | null) => (value ?? "").split(",")[0]?.trim().toLowerCase() ?? "";
const isSlug = (value: string) => /^[a-z0-9-]{1,80}$/.test(value);

function legacyCatalogTarget(params: URLSearchParams): string {
  let category = firstValue(params.get("kategori"));
  const subcategory = firstValue(params.get("subkategori"));
  const brandList = (params.get("brand") ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(isSlug);
  const query = (params.get("q") ?? "").trim().slice(0, 100);

  if (!CATEGORY_SLUGS[category]) {
    // Hanya subkategori: cari kategori induknya.
    category = Object.keys(CATEGORY_SLUGS).find((key) => CATEGORY_SLUGS[key]?.has(subcategory)) ?? "";
  }

  if (!category) {
    if (brandList[0] && !query) return `/brand/${brandList[0]}`;
    return query ? `${DEFAULT_CATALOG_PATH}?q=${encodeURIComponent(query)}` : DEFAULT_CATALOG_PATH;
  }

  const path = CATEGORY_SLUGS[category]?.has(subcategory) ? `/${category}/${subcategory}` : `/${category}`;
  const search = new URLSearchParams();
  if (brandList.length > 0) search.set("brand", brandList.join(","));
  if (query) search.set("q", query);
  const qs = search.toString();
  return qs ? `${path}?${qs}` : path;
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (path === "/artha-labs") {
    const target = new URL(legacyCatalogTarget(request.nextUrl.searchParams), request.nextUrl.origin);
    return NextResponse.redirect(target, 308);
  }

  if (!GONE_PATHS.has(path)) return NextResponse.next();

  return new NextResponse(GONE_HTML, {
    status: 410,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex",
      "cache-control": "public, max-age=3600",
    },
  });
}

/** Middleware hanya berjalan di path yang mungkin terdampak. */
export const config = {
  matcher: ["/artha-labs", "/artha-labs/:slug", "/alat-kesehatan/:path*"],
};
