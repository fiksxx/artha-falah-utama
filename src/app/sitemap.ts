import type { MetadataRoute } from "next";

import { activities } from "@/lib/data/activities";
import { products } from "@/lib/data/products";
import { navItems, siteConfig } from "@/lib/site";

/**
 * Sitemap otomatis: halaman utama dari `navItems`, halaman detail produk dari
 * data katalog, dan halaman tulisan dari data Activity. Halaman kategori &
 * subkategori terpisah sudah tidak ada (kini filter di katalog /artha-labs),
 * jadi tidak dicantumkan.
 * Menambah produk atau tulisan baru otomatis menambah entri sitemap-nya.
 *
 * Tahap S2: `lastModified` hanya diisi untuk tulisan (tanggal terbit). Halaman
 * lain tidak punya tanggal perubahan yang tercatat; mengisinya dengan waktu
 * build membuat seluruh URL tampak berubah di setiap deploy, jadi dikosongkan.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = navItems.map((item) => ({
    url: item.href === "/" ? siteConfig.url : `${siteConfig.url}${item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}/artha-labs/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  /** Tanggal terbit dipakai sebagai lastModified agar lebih akurat daripada tanggal build. */
  const articlePages: MetadataRoute.Sitemap = activities.map((activity) => ({
    url: `${siteConfig.url}/activity/${activity.slug}`,
    lastModified: new Date(`${activity.date}T00:00:00+07:00`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...productPages, ...articlePages];
}
