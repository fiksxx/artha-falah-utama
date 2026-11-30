import { siteConfig } from "@/lib/site";
import { sitemapSegments } from "@/lib/sitemap-entries";

/**
 * SITEMAP PER SEGMEN - KHUSUS PEMANTAUAN SEARCH CONSOLE
 * =====================================================
 *
 *   /sitemaps/index.xml          sitemap index (kirim INI SEKALI di Search Console)
 *   /sitemaps/halaman.xml        halaman utama
 *   /sitemaps/landing.xml        landing kategori/subkategori/jenis/brand, halaman 1
 *   /sitemaps/paginasi.xml       /halaman/2, /3, ... semua koleksi
 *   /sitemaps/produk-<brand>.xml produk per brand (mis. produk-biobase.xml)
 *   /sitemaps/artikel.xml        artikel Activity
 *
 * Isinya identik dengan /sitemap.xml (sumber: lib/sitemap-entries.ts), hanya
 * dipecah. /sitemap.xml TETAP menjadi sitemap utama dan tidak perlu dihapus
 * dari Search Console. Gunanya: laporan Pengindeksan > filter "sitemap" bisa
 * menunjukkan rasio terindeks per segmen.
 *
 * Dibuat statis saat build (generateStaticParams + dynamicParams=false):
 * nama file lain dijawab 404.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ file: "index.xml" }, ...sitemapSegments().map((segment) => ({ file: `${segment.id}.xml` }))];
}

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      // File teknis untuk crawler, bukan halaman untuk hasil penelusuran.
      "X-Robots-Tag": "noindex",
    },
  });

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const segments = sitemapSegments();
  const base = siteConfig.url.replace(/\/$/, "");

  if (file === "index.xml") {
    const items = segments
      .filter((segment) => segment.entries.length > 0)
      .map((segment) => `  <sitemap><loc>${escapeXml(`${base}/sitemaps/${segment.id}.xml`)}</loc></sitemap>`);
    return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>`);
  }

  const segment = segments.find((item) => `${item.id}.xml` === file);
  if (!segment) return new Response("Not found", { status: 404 });

  const urls = segment.entries.map((item) => {
    const lastmod = item.lastModified ? `<lastmod>${item.lastModified.toISOString()}</lastmod>` : "";
    return `  <url><loc>${escapeXml(item.url)}</loc>${lastmod}</url>`;
  });
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`);
}
