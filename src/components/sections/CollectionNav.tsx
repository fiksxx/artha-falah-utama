import {
  type CatalogNavData,
  type CatalogNavGroup,
  type CatalogNavIcon,
  type CatalogNavNode,
  CatalogNavMenu,
  CatalogSidebar,
} from "@/components/sections/CatalogNavTree";
import { type Collection, brandCollections, categoryCollections, collections } from "@/lib/data/collections";
import { sortSubcategoriesByPopularity, sortTypesByPopularity } from "@/lib/data/subcategory-popularity";

/**
 * NAVIGASI KATALOG - penyusun data (server)
 * =========================================
 *
 * Revisi 4 Des 2026 (sore): pemilih kategori besar di pita kepala katalog
 * (Alat Laboratorium / Reagen) dihapus. Perpindahan kategori kini menjadi
 * bagian dari navigasi katalog yang sama dengan subkategori:
 *
 *   Kategori                    -> Alat Laboratorium, Reagen
 *   Subkategori <kategori aktif> -> urut popularitas (subcategory-popularity.ts)
 *     jenis alat                -> halaman jenis di bawah subkategori itu
 *
 * Di halaman brand: Kategori + daftar Brand.
 * Hanya halaman yang layak diindeks (>= 3 produk) yang ditautkan.
 * Tampilan & interaksi: CatalogNavTree.tsx.
 */

/** Kategori utama, yang produknya terbanyak lebih dulu (Alat Laboratorium, Reagen). */
const orderedCategories = [...categoryCollections].sort((a, b) => b.products.length - a.products.length);

const iconFor = (slug?: string): CatalogNavIcon => (slug === "reagen" ? "flask" : "microscope");

/** Kategori utama yang aktif untuk koleksi ini (tidak ada untuk halaman brand). */
function activeCategorySlug(collection: Collection) {
  return collection.kind === "brand" ? undefined : collection.category?.slug;
}

/** Path subkategori yang aktif (halaman jenis produk -> subkategori induknya). */
function activeSubcategoryPath(collection: Collection) {
  if (collection.kind === "subcategory") return collection.path;
  if (collection.kind === "type" && collection.category && collection.subcategory) {
    return `/${collection.category.slug}/${collection.subcategory.slug}`;
  }
  return undefined;
}

/** Data navigasi untuk satu koleksi (diekspor untuk pengujian). */
export function catalogNavData(collection: Collection): CatalogNavData {
  const activeCategory = activeCategorySlug(collection);

  const categoryGroup: CatalogNavGroup = {
    id: "kategori",
    title: "Kategori",
    variant: "category",
    items: orderedCategories
      .filter((item) => item.indexable)
      .map((item) => ({
        label: item.label,
        path: item.path,
        current: item.path === collection.path,
        active: item.slug === activeCategory,
        icon: iconFor(item.slug),
        children: [],
      })),
  };

  if (collection.kind === "brand") {
    return {
      groups: [
        categoryGroup,
        {
          id: "brand",
          title: "Brand",
          variant: "list",
          items: brandCollections
            .filter((item) => item.indexable)
            .map((item) => ({
              label: item.label,
              path: item.path,
              current: item.path === collection.path,
              active: item.path === collection.path,
              children: [],
            })),
        },
      ],
      summary: { context: "Brand", label: collection.label },
    };
  }

  const category = categoryCollections.find((item) => item.slug === activeCategory);
  const activeSub = activeSubcategoryPath(collection);
  const subcategories = category?.category
    ? sortSubcategoriesByPopularity(
        category.category.category,
        collections.filter(
          (item) => item.kind === "subcategory" && item.indexable && item.category?.slug === activeCategory,
        ),
        (item) => item.label,
      )
    : [];

  const subcategoryNodes: CatalogNavNode[] = subcategories.map((sub) => ({
    label: sub.label,
    path: sub.path,
    current: sub.path === collection.path,
    active: sub.path === activeSub,
    children: sortTypesByPopularity(
      collections.filter(
        (child) =>
          child.kind === "type" &&
          child.indexable &&
          child.category?.slug === activeCategory &&
          child.subcategory?.slug === sub.subcategory?.slug,
      ),
      (child) => child.slug,
    ).map((child) => ({
      label: child.label,
      path: child.path,
      current: child.path === collection.path,
      active: child.path === collection.path,
      children: [],
    })),
  }));

  const groups: CatalogNavGroup[] = [categoryGroup];
  if (subcategoryNodes.length > 0) {
    groups.push({
      id: "subkategori",
      title: "Subkategori",
      variant: "list",
      items: subcategoryNodes,
    });
  }

  // Ringkasan untuk tombol menu (layar kecil): induk di baris kecil, halaman ini di baris tebal.
  const activeSubNode = subcategoryNodes.find((node) => node.active);
  const summary =
    collection.kind === "category"
      ? { context: "Kategori · pilih subkategori", label: collection.label }
      : collection.kind === "type" && activeSubNode
        ? { context: `${category?.label ?? ""} › ${activeSubNode.label}`, label: collection.label }
        : { context: category?.label ?? "Kategori", label: collection.label };

  return { groups, summary: { ...summary, icon: iconFor(activeCategory) } };
}

/** Panel navigasi samping untuk desktop lebar (>= 1280 px). */
export function CollectionSidebar({ collection }: { collection: Collection }) {
  return <CatalogSidebar data={catalogNavData(collection)} />;
}

/** Tombol + dropdown navigasi untuk layar < 1280 px. */
export function CollectionNavMenu({ collection, className }: { collection: Collection; className?: string }) {
  return <CatalogNavMenu data={catalogNavData(collection)} className={className} />;
}
