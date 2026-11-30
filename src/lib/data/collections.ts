import { CATALOG_PATH, catalogHref } from "@/lib/catalog";
import {
  categoryHref,
  categoryPages,
  joinIndonesian,
  subcategoryHref,
  subcategoryIntro,
  type CategoryPage,
  type SubcategoryEntry,
} from "@/lib/data/category-pages";
import { productBrands, products } from "@/lib/data/products";
import { slugify } from "@/lib/utils";
import type { Product } from "@/types";

/**
 * LANDING PAGE KOLEKSI PRODUK (SEO)
 * =================================
 *
 * Satu sumber data untuk seluruh halaman daftar produk yang layak diindeks:
 *
 *   /alat-laboratorium                     -> kategori
 *   /alat-laboratorium/sentrifugasi        -> subkategori (taksonomi categories.ts)
 *   /alat-laboratorium/autoclave           -> jenis produk terkurasi (TYPE_COLLECTIONS)
 *   /brand/biobase                         -> brand
 *   .../halaman/2                          -> halaman berikutnya (paginasi)
 *
 * Halaman-halaman ini BUKAN halaman perantara: setiap halaman langsung
 * menampilkan kartu produk (komponen ProductCard yang sama dengan katalog),
 * dengan paginasi berupa tautan asli yang bisa dirayapi. Katalog interaktif
 * /artha-labs (pencarian + filter) tetap menjadi pusat penelusuran; setiap
 * landing page menautkannya lewat tombol "Saring di katalog".
 *
 * Semua daftar, jumlah, dan nama brand dihitung dari lib/data/products.ts,
 * jadi menambah produk otomatis menambah produk di landing page, paginasi,
 * dan sitemap. Tidak ada angka yang ditulis manual.
 *
 * MENAMBAH LANDING PAGE JENIS PRODUK: tambahkan satu entri di TYPE_COLLECTIONS
 * (slug, nama, kategori, daftar `productTypes` PERSIS seperti di data produk,
 * dan satu-dua kalimat pengantar yang faktual). Jalankan `npm run seo:audit`
 * untuk memastikan setiap productType benar-benar ada dan slug tidak bentrok.
 * Jangan membuat landing page untuk jenis dengan produk sangat sedikit.
 */

/* ==========================================================================
   KONFIGURASI
   ========================================================================== */

/** Jumlah kartu per halaman (sama dengan satu batch katalog). */
export const COLLECTION_PAGE_SIZE = 24;

/** Segmen URL paginasi: /<koleksi>/halaman/<n>. */
export const PAGINATION_SEGMENT = "halaman";

/**
 * Koleksi dengan produk lebih sedikit dari ini tetap bisa dibuka pengunjung,
 * tetapi diberi `noindex, follow` dan tidak dimasukkan ke sitemap (halaman
 * tipis tanpa nilai standalone yang cukup).
 */
export const MIN_INDEXABLE_PRODUCTS = 3;

/** Path halaman daftar brand. */
export const BRAND_INDEX_PATH = "/brand";

export type CollectionKind = "category" | "subcategory" | "type" | "brand";

export type Collection = {
  kind: CollectionKind;
  slug: string;
  /** Path halaman pertama, mis. "/alat-laboratorium/sentrifugasi". */
  path: string;
  /** Nama singkat untuk breadcrumb & tautan, mis. "Sentrifugasi". */
  label: string;
  /** Teks H1, mis. "Jual Centrifuge Laboratorium". */
  heading: string;
  /** Judul SEO tanpa akhiran " | Artha Labs". */
  title: string;
  /** Meta description (≤ 160 karakter). */
  description: string;
  /** Paragraf pengantar - hanya tampil di halaman 1. */
  intro: string[];
  /** Produk dalam urutan tampil (stabil, bervariasi antar brand). */
  products: Product[];
  /** Kategori induk (kategori, subkategori, jenis). */
  category?: CategoryPage;
  /** Subkategori induk (subkategori, jenis). */
  subcategory?: SubcategoryEntry;
  /** Katalog interaktif yang sudah tersaring ke koleksi ini. */
  catalogHref: string;
  /** false = noindex,follow dan tidak masuk sitemap. */
  indexable: boolean;
};

/* ==========================================================================
   JENIS PRODUK TERKURASI
   ==========================================================================
   Whitelist eksplisit: produk dipilih berdasarkan nilai `productType` yang
   PERSIS sama (bukan pencocokan kata), sehingga produk tidak salah masuk.
   Pengantar hanya menjelaskan fungsi umum alat - tanpa klaim harga, stok,
   kualitas, atau status distributor.
   ========================================================================== */

type TypeCollectionSeed = {
  slug: string;
  /** Nama tampilan, mis. "Autoclave Laboratorium". */
  label: string;
  /** Kategori induk (nama kategori di data produk). */
  category: Product["category"];
  /** Nilai `productType` persis seperti di lib/data/products.ts. */
  productTypes: string[];
  intro: string;
};

export const TYPE_COLLECTIONS: TypeCollectionSeed[] = [
  {
    slug: "autoclave",
    label: "Autoclave Laboratorium",
    category: "Alat Lab",
    productTypes: [
      "Vertical Autoclave",
      "Horizontal Autoclave",
      "Horizontal Pulse Vacuum Autoclave",
      "Portable Autoclave",
      "Benchtop Class B Autoclave",
      "Benchtop Class N Autoclave",
      "Class B Autoclave",
      "Vertical Class B Autoclave",
      "Biosafety Autoclave",
      "Cassette Autoclave",
    ],
    intro:
      "Autoclave (autoklaf) mensterilkan alat gelas, media kultur, dan limbah laboratorium dengan uap air jenuh bertekanan.",
  },
  {
    slug: "micropipette",
    label: "Micropipette",
    category: "Alat Lab",
    productTypes: ["Manual Pipette", "Mikropipet Manual", "Electronic Pipette", "Multichannel Pipette"],
    intro:
      "Micropipette (mikropipet) dipakai untuk memindahkan volume cairan kecil secara presisi, dalam model manual maupun elektronik, single-channel maupun multichannel.",
  },
  {
    slug: "hotplate-magnetic-stirrer",
    label: "Hotplate Magnetic Stirrer",
    category: "Alat Lab",
    productTypes: ["Hotplate Magnetic Stirrer"],
    intro:
      "Hotplate magnetic stirrer menggabungkan pelat pemanas dan pengaduk magnetik dalam satu alat, sehingga larutan dapat dipanaskan sekaligus diaduk dengan batang pengaduk (stir bar).",
  },
  {
    slug: "magnetic-stirrer",
    label: "Magnetic Stirrer",
    category: "Alat Lab",
    productTypes: ["Magnetic Stirrer"],
    intro:
      "Magnetic stirrer mengaduk larutan dengan medan magnet berputar yang menggerakkan batang pengaduk (stir bar) di dalam wadah.",
  },
  {
    slug: "overhead-stirrer",
    label: "Overhead Stirrer",
    category: "Alat Lab",
    productTypes: ["Overhead Stirrer"],
    intro:
      "Overhead stirrer mengaduk dengan poros dan impeller yang digerakkan motor dari atas wadah, umum dipakai untuk volume besar atau cairan yang lebih kental.",
  },
  {
    slug: "vortex-mixer",
    label: "Vortex Mixer",
    category: "Alat Lab",
    productTypes: ["Vortex Mixer", "Multi-Tube Vortex Mixer", "Multi-Tube Vortexer"],
    intro:
      "Vortex mixer mencampur sampel di dalam tabung dengan gerakan orbital cepat yang membentuk pusaran, untuk resuspensi dan homogenisasi sampel bervolume kecil.",
  },
  {
    slug: "orbital-shaker",
    label: "Orbital Shaker",
    category: "Alat Lab",
    productTypes: ["Orbital Shaker"],
    intro:
      "Orbital shaker menggoyang labu, botol, atau plate dengan gerakan melingkar pada kecepatan terkontrol untuk pencampuran dan kultur.",
  },
  {
    slug: "dry-bath-incubator",
    label: "Dry Bath Incubator",
    category: "Alat Lab",
    productTypes: ["Dry Bath Incubator"],
    intro:
      "Dry bath incubator (heating block) memanaskan tabung atau plate melalui blok logam tanpa air, untuk inkubasi sampel dan reaksi pada suhu terkontrol.",
  },
  {
    slug: "shaking-incubator",
    label: "Shaking Incubator",
    category: "Alat Lab",
    productTypes: ["Shaking Incubator"],
    intro:
      "Shaking incubator menggabungkan inkubasi bersuhu terkontrol dengan pengocokan, umum dipakai untuk kultur mikroba dan sel di dalam labu.",
  },
  {
    slug: "co2-incubator",
    label: "CO2 Incubator",
    category: "Alat Lab",
    productTypes: ["CO2 Incubator"],
    intro:
      "CO2 incubator menjaga suhu, kadar CO2, dan kelembapan ruang inkubasi untuk kultur sel dan jaringan.",
  },
  {
    slug: "refrigerated-centrifuge",
    label: "Refrigerated Centrifuge",
    category: "Alat Lab",
    productTypes: ["Refrigerated Centrifuge", "Refrigerated Benchtop Centrifuge", "Refrigerated Microcentrifuge"],
    intro:
      "Refrigerated centrifuge adalah sentrifus dengan sistem pendingin, untuk memisahkan sampel yang peka terhadap panas seperti protein, asam nukleat, dan sel.",
  },
  {
    slug: "microcentrifuge",
    label: "Microcentrifuge",
    category: "Alat Lab",
    productTypes: ["Microcentrifuge", "Refrigerated Microcentrifuge"],
    intro:
      "Microcentrifuge memutar tabung mikro untuk pemisahan cepat sampel bervolume kecil, terutama di laboratorium biologi molekuler.",
  },
  {
    slug: "oven-laboratorium",
    label: "Oven Laboratorium",
    category: "Alat Lab",
    productTypes: [
      "Drying Oven",
      "Forced Air Drying Oven",
      "Constant Temperature Drying Oven",
      "High Temperature Drying Oven",
      "Vacuum Oven",
      "Vacuum Drying Oven",
      "Drying Oven/Incubator",
      "Dual Purpose Oven/Incubator",
    ],
    intro:
      "Oven laboratorium (drying oven) memanaskan sampel dan alat pada suhu terkontrol untuk pengeringan dan perlakuan panas. Pilihan meliputi oven konveksi, sirkulasi udara paksa, oven vakum, dan oven/inkubator dua fungsi.",
  },
  {
    slug: "muffle-furnace",
    label: "Muffle Furnace",
    category: "Alat Lab",
    productTypes: ["Muffle Furnace"],
    intro:
      "Muffle furnace (tanur) mencapai suhu tinggi untuk pengabuan, kalsinasi, dan perlakuan panas material.",
  },
  {
    slug: "spektrofotometer-uv-vis",
    label: "Spektrofotometer UV-Vis",
    category: "Alat Lab",
    productTypes: [
      "Double Beam UV-Vis Spectrophotometer",
      "Single Beam UV-Vis Spectrophotometer",
      "Single Beam UV-Vis / Visible Spectrophotometer",
      "UV-Vis Spectrophotometer",
      "UV-Vis-NIR Spectrophotometer",
    ],
    intro:
      "Spektrofotometer UV-Vis mengukur serapan cahaya ultraviolet dan cahaya tampak oleh sampel untuk analisis kuantitatif, dalam model single beam maupun double beam.",
  },
  {
    slug: "ph-meter",
    label: "pH Meter",
    category: "Alat Lab",
    productTypes: [
      "Benchtop pH Meter",
      "Portable pH Meter",
      "Pocket pH Tester",
      "Benchtop pH/Ion Meter",
      "Portable pH/Ion Meter",
      "Wireless pH Tester",
    ],
    intro:
      "pH meter mengukur keasaman atau kebasaan larutan dengan elektroda. Pilihan meliputi model benchtop, portable, dan pocket tester, termasuk pH/ion meter.",
  },
  {
    slug: "conductivity-meter",
    label: "Conductivity Meter",
    category: "Alat Lab",
    productTypes: [
      "Benchtop Conductivity Meter",
      "Portable Conductivity Meter",
      "Pocket Conductivity Tester",
      "Wireless Conductivity Tester",
    ],
    intro:
      "Conductivity meter mengukur daya hantar listrik larutan, yang berkaitan dengan kadar ion terlarut, untuk uji kualitas air dan larutan.",
  },
  {
    slug: "rotary-evaporator",
    label: "Rotary Evaporator",
    category: "Alat Lab",
    productTypes: ["Rotary Evaporator", "Industrial Rotary Evaporator"],
    intro:
      "Rotary evaporator menguapkan pelarut pada tekanan rendah dengan labu yang berputar di dalam bath pemanas, dari skala laboratorium hingga skala industri.",
  },
  {
    // Ditambahkan Phase 2 (30 Nov 2026): ada kueri Search Console "jual microwave
    // digestion system ..." (posisi 3,6) dan 12 produk dari 2 brand, tetapi
    // belum ada landing page jenisnya.
    slug: "microwave-digestion-system",
    label: "Microwave Digestion System",
    category: "Alat Lab",
    productTypes: ["Microwave Digestion System"],
    intro:
      "Microwave digestion system mendestruksi sampel dengan asam di dalam bejana tertutup yang dipanaskan gelombang mikro, sebagai persiapan analisis unsur seperti AAS atau ICP.",
  },
  {
    slug: "recirculating-chiller",
    label: "Recirculating Chiller",
    category: "Alat Lab",
    productTypes: ["Recirculating Chiller"],
    intro:
      "Recirculating chiller mendinginkan dan mensirkulasikan cairan pendingin ke instrumen lain, seperti kondensor rotary evaporator atau reaktor.",
  },
  {
    slug: "thermal-cycler-pcr",
    label: "Thermal Cycler & Real-Time PCR",
    category: "Alat Lab",
    productTypes: ["Thermal Cycler", "Real-Time PCR"],
    intro:
      "Thermal cycler (mesin PCR) mengatur siklus suhu untuk amplifikasi DNA, sedangkan real-time PCR sekaligus mendeteksi hasil amplifikasi selama proses berlangsung.",
  },
  {
    slug: "ultrasonic-cleaner",
    label: "Ultrasonic Cleaner",
    category: "Alat Lab",
    productTypes: ["Ultrasonic Cleaner", "Industrial Ultrasonic Cleaner", "Portable Ultrasonic Cleaner"],
    intro:
      "Ultrasonic cleaner membersihkan alat gelas, komponen, dan instrumen kecil dengan gelombang ultrasonik di dalam bak berisi cairan.",
  },
  {
    slug: "homogenizer",
    label: "Homogenizer Laboratorium",
    category: "Alat Lab",
    productTypes: ["Laboratory Homogenizer", "Aseptic Homogenizer", "Bead Homogenizer"],
    intro:
      "Homogenizer laboratorium menghancurkan dan menyeragamkan sampel sebelum analisis, dengan prinsip kerja yang berbeda antar jenis alat.",
  },
  {
    slug: "karl-fischer-titrator",
    label: "Karl Fischer Titrator",
    category: "Alat Lab",
    productTypes: ["Karl Fischer Titrator", "Karl Fischer Coulometer"],
    intro:
      "Karl Fischer titrator menentukan kadar air dalam sampel melalui titrasi Karl Fischer; halaman ini juga memuat model coulometer.",
  },
  {
    slug: "microtome",
    label: "Microtome",
    category: "Alat Lab",
    productTypes: ["Microtome"],
    intro:
      "Microtome memotong jaringan yang telah ditanam dalam parafin menjadi irisan tipis untuk pemeriksaan histologi.",
  },
  {
    slug: "desikator",
    label: "Desikator",
    category: "Alat Lab",
    productTypes: ["Desiccator", "Vacuum Desiccator"],
    intro:
      "Desikator menyimpan sampel dan bahan dalam kondisi kering untuk melindunginya dari kelembapan, termasuk model desikator vakum.",
  },
  {
    slug: "temperature-humidity-chamber",
    label: "Temperature & Humidity Chamber",
    category: "Alat Lab",
    productTypes: ["Temperature & Humidity Chamber"],
    intro:
      "Temperature & humidity chamber mengatur suhu dan kelembapan secara bersamaan untuk uji stabilitas, uji lingkungan, dan penyimpanan sampel.",
  },
];

/* ==========================================================================
   NAMA TAMPILAN SUBKATEGORI & KATEGORI UNTUK H1 / TITLE
   ==========================================================================
   Nama taksonomi (mis. "Sentrifugasi") tetap dipakai di breadcrumb dan filter.
   H1 & judul memakai istilah yang dicari pengguna (mis. "Centrifuge
   Laboratorium"). Subkategori yang tidak terdaftar memakai namanya sendiri.
   ========================================================================== */

const SUBCATEGORY_HEADING: Record<string, string> = {
  "Instrumen Analitik": "Instrumen Analitik Laboratorium",
  "Alat Pencampur": "Alat Pencampur Laboratorium (Stirrer, Shaker & Mixer)",
  Sentrifugasi: "Centrifuge Laboratorium",
  Inkubator: "Inkubator Laboratorium",
  "Alat Pemanas": "Alat Pemanas Laboratorium",
  "Alat Laboratorium Umum": "Peralatan Laboratorium Umum",
  "Persiapan Sampel": "Alat Preparasi Sampel",
  "Alat Penanganan Cairan": "Alat Penanganan Cairan (Pipet & Dispenser)",
  "Uji Kualitas Air": "Alat Uji Kualitas Air",
  Spektroskopi: "Spektrofotometer",
  Sterilisasi: "Alat Sterilisasi Laboratorium",
  Mikroskopi: "Mikroskop Laboratorium",
  "Pengujian Farmasi": "Alat Uji Farmasi",
  "Water Bath": "Water Bath Laboratorium",
  "Alat Pendingin & Pengering Beku": "Chiller, Freeze Dryer & Alat Pendingin Laboratorium",
  "Peralatan Keselamatan Kerja": "Peralatan Keselamatan Laboratorium",
  "Biosafety & Laminar Flow": "Biosafety Cabinet, Laminar Flow & Fume Hood",
  "Pemurnian Air": "Sistem Pemurnian Air Laboratorium",
  "Alat Timbang": "Timbangan Laboratorium",
  "Pendinginan & Penyimpanan": "Kulkas & Freezer Laboratorium",
};

/** H1 kategori (kunci = slug kategori). */
const CATEGORY_HEADING: Record<string, string> = {
  "alat-laboratorium": "Alat Laboratorium",
  reagen: "Reagen & Bahan Kimia Laboratorium",
  "alat-kesehatan": "Alat Kesehatan",
};

/** Kata kategori untuk judul halaman brand (kunci = nama kategori di data). */
const CATEGORY_WORD: Record<Product["category"], string> = {
  "Alat Lab": "Alat Laboratorium",
  Reagen: "Reagen",
  "Alat Kesehatan": "Alat Kesehatan",
};

/* ==========================================================================
   PATH
   ========================================================================== */

export const categoryCollectionPath = (categorySlug: string) => categoryHref({ slug: categorySlug });

export const subcategoryCollectionPath = (categorySlug: string, subcategorySlug: string) =>
  subcategoryHref({ slug: categorySlug }, { slug: subcategorySlug });

export const brandSlug = (brandName: string) => slugify(brandName);

export const brandCollectionPath = (brandName: string) => `${BRAND_INDEX_PATH}/${brandSlug(brandName)}`;

/** Path halaman ke-n sebuah koleksi. Halaman 1 = path koleksi itu sendiri. */
export function collectionPagePath(collection: Pick<Collection, "path">, page: number) {
  return page <= 1 ? collection.path : `${collection.path}/${PAGINATION_SEGMENT}/${page}`;
}

/** Jumlah halaman sebuah koleksi (minimal 1). */
export function collectionPageCount(collection: Pick<Collection, "products">) {
  return Math.max(1, Math.ceil(collection.products.length / COLLECTION_PAGE_SIZE));
}

/** Produk pada halaman ke-n (1-based). */
export function collectionPageItems(collection: Pick<Collection, "products">, page: number) {
  const start = (page - 1) * COLLECTION_PAGE_SIZE;
  return collection.products.slice(start, start + COLLECTION_PAGE_SIZE);
}

/* ==========================================================================
   PEMBANTU
   ========================================================================== */

const META_MAX = 160;

/** Potong kalimat di batas kata (dipakai meta description). */
function clip(text: string, max = META_MAX) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > 0 ? cut.slice(0, space) : cut).replace(/[\s,;:(\-–—]+$/, "")}…`;
}

/**
 * Urutan tampil yang stabil dan bervariasi: produk diambil bergiliran dari
 * tiap brand (round-robin) mengikuti urutan data, sehingga halaman pertama
 * tidak didominasi satu brand. Hasilnya sama setiap build selama data sama.
 */
function interleaveByBrand(items: Product[]): Product[] {
  const groups = new Map<string, Product[]>();
  items.forEach((product) => {
    const group = groups.get(product.brandId);
    if (group) group.push(product);
    else groups.set(product.brandId, [product]);
  });

  const queues = [...groups.values()];
  const result: Product[] = [];
  for (let round = 0; result.length < items.length; round += 1) {
    queues.forEach((queue) => {
      const product = queue[round];
      if (product) result.push(product);
    });
  }
  return result;
}

/** Brand berurutan dari jumlah produk terbanyak. */
function brandsByCount(items: Product[]): string[] {
  const counts = new Map<string, number>();
  items.forEach((product) => counts.set(product.brand, (counts.get(product.brand) ?? 0) + 1));
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "id"))
    .map(([name]) => name);
}

/** "BIOBASE, Infitek, dan Jeio Tech" atau "BIOBASE, Infitek, dan brand lain". */
function brandPhrase(items: Product[], limit = 3): string {
  const names = brandsByCount(items);
  if (names.length <= limit) return joinIndonesian(names);
  return joinIndonesian([...names.slice(0, limit), "brand lain"]);
}

/** Angka format Indonesia, mis. 2548 -> "2.548". */
const formatCount = (value: number) => value.toLocaleString("id-ID");

/** Kalimat ringkasan faktual dari data: jumlah produk dan brand. */
function summarySentence(items: Product[], noun: string): string {
  return `Tersedia ${formatCount(items.length)} ${noun} dari ${brandPhrase(items, 4)}.`;
}

const QUOTE_SENTENCE = "Lihat spesifikasi dan minta penawaran di Artha Labs.";

function metaFor(lead: string, items: Product[]): string {
  return clip(`${lead} ${brandPhrase(items)}. ${QUOTE_SENTENCE}`);
}

/* ==========================================================================
   PEMBANGUN KOLEKSI
   ========================================================================== */

function buildCategoryCollections(): Collection[] {
  return categoryPages.map((page) => {
    const heading = CATEGORY_HEADING[page.slug] ?? page.label;
    return {
      kind: "category" as const,
      slug: page.slug,
      path: categoryCollectionPath(page.slug),
      label: page.label,
      heading: `Jual ${heading}`,
      title: `Jual ${heading}`,
      description: metaFor(
        `Katalog ${heading.toLowerCase()}: ${formatCount(page.products.length)} produk dari`,
        page.products,
      ),
      intro: [page.intro, summarySentence(page.products, "produk")],
      products: interleaveByBrand(page.products),
      category: page,
      catalogHref: catalogHref({ categorySlug: page.slug }),
      indexable: page.products.length >= MIN_INDEXABLE_PRODUCTS,
    };
  });
}

function buildSubcategoryCollections(): Collection[] {
  return categoryPages.flatMap((page) =>
    page.subcategories.map((entry) => {
      const heading = SUBCATEGORY_HEADING[entry.name] ?? entry.name;
      const intro = subcategoryIntro[entry.name];
      return {
        kind: "subcategory" as const,
        slug: entry.slug,
        path: subcategoryCollectionPath(page.slug, entry.slug),
        label: entry.name,
        heading: `Jual ${heading}`,
        title: `Jual ${heading}`,
        description: metaFor(`Pilihan ${heading.toLowerCase()} dari`, entry.products),
        intro: [...(intro ? [intro] : []), summarySentence(entry.products, "produk")],
        products: interleaveByBrand(entry.products),
        category: page,
        subcategory: entry,
        catalogHref: catalogHref({ categorySlug: page.slug, subcategorySlug: entry.slug }),
        indexable: entry.products.length >= MIN_INDEXABLE_PRODUCTS,
      };
    }),
  );
}

function buildTypeCollections(): Collection[] {
  return TYPE_COLLECTIONS.flatMap((seed) => {
    const page = categoryPages.find((item) => item.category === seed.category);
    const wanted = new Set(seed.productTypes);
    const items = products.filter(
      (product) => product.category === seed.category && wanted.has(product.productType),
    );
    if (!page || items.length === 0) return [];

    // Subkategori induk = subkategori tempat sebagian besar produknya berada.
    const counts = new Map<string, number>();
    items.forEach((product) =>
      counts.set(product.subcategory, (counts.get(product.subcategory) ?? 0) + 1),
    );
    const mainSubcategory = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    const subcategory = page.subcategories.find((entry) => entry.name === mainSubcategory);

    return [
      {
        kind: "type" as const,
        slug: seed.slug,
        path: subcategoryCollectionPath(page.slug, seed.slug),
        label: seed.label,
        heading: `Jual ${seed.label}`,
        title: `Jual ${seed.label}`,
        description: metaFor(`Pilihan ${seed.label} dari`, items),
        intro: [seed.intro, summarySentence(items, "produk")],
        products: interleaveByBrand(items),
        category: page,
        subcategory,
        catalogHref: catalogHref({
          categorySlug: page.slug,
          subcategorySlug: subcategory?.slug,
        }),
        indexable: items.length >= MIN_INDEXABLE_PRODUCTS,
      },
    ];
  });
}

function buildBrandCollections(): Collection[] {
  return productBrands.map((brand) => {
    const items = products.filter((product) => product.brandId === brand.id);
    // Kategori brand, dari yang produknya terbanyak.
    const categories = categoryPages
      .map((page) => ({
        page,
        count: items.filter((product) => product.category === page.category).length,
      }))
      .filter((entry) => entry.count > 0)
      .sort((a, b) => b.count - a.count)
      .map((entry) => entry.page);
    const word = joinIndonesian(categories.map((page) => CATEGORY_WORD[page.category]));

    // Subkategori terbesar milik brand ini, untuk kalimat pengantar.
    const subCounts = new Map<string, number>();
    items.forEach((product) =>
      subCounts.set(product.subcategory, (subCounts.get(product.subcategory) ?? 0) + 1),
    );
    const topSubcategories = [...subCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "id"))
      .map(([name]) => name.toLowerCase());

    // Meta description: sebanyak mungkin subkategori tanpa harus dipotong.
    const metaWith = (limit: number) =>
      `Katalog ${brand.name} di Artha Labs: ${formatCount(items.length)} produk, antara lain ${joinIndonesian(topSubcategories.slice(0, limit))}. ${QUOTE_SENTENCE}`;
    let limit = Math.min(4, topSubcategories.length);
    while (limit > 1 && metaWith(limit).length > META_MAX) limit -= 1;

    return {
      kind: "brand" as const,
      slug: brandSlug(brand.name),
      path: brandCollectionPath(brand.name),
      label: brand.name,
      heading: `Katalog ${word} ${brand.name}`,
      title: `Jual ${word} ${brand.name}`,
      description: clip(metaWith(limit)),
      intro: [
        `Katalog ${brand.name} di Artha Labs memuat ${formatCount(items.length)} produk dalam kategori ${word.toLowerCase()}, antara lain ${joinIndonesian(topSubcategories.slice(0, 4))}. Halaman produk mencantumkan model, spesifikasi teknis, dan dokumen pendukung bila tersedia.`,
      ],
      products: interleaveByBrand(items),
      catalogHref: catalogHref({ brandSlug: brandSlug(brand.name) }),
      indexable: items.length >= MIN_INDEXABLE_PRODUCTS,
    };
  });
}

/* ==========================================================================
   REGISTRY
   ========================================================================== */

/** Seluruh koleksi - dihitung sekali saat modul dimuat. */
export const collections: Collection[] = [
  ...buildCategoryCollections(),
  ...buildSubcategoryCollections(),
  ...buildTypeCollections(),
  ...buildBrandCollections(),
];

/**
 * Pengaman routing: dua koleksi dengan path yang sama, atau slug yang bentrok
 * dengan segmen paginasi, menggagalkan build. Ini kesalahan kritis (satu URL
 * untuk dua halaman), bukan sekadar peringatan.
 */
(function assertUniquePaths() {
  const seen = new Set<string>();
  collections.forEach((collection) => {
    if (collection.slug === PAGINATION_SEGMENT || !collection.slug) {
      throw new Error(`[collections] Slug tidak valid: "${collection.slug}" (${collection.path})`);
    }
    if (seen.has(collection.path)) {
      throw new Error(`[collections] Path koleksi ganda: ${collection.path}`);
    }
    seen.add(collection.path);
  });
})();

const byPath = new Map(collections.map((collection) => [collection.path, collection]));

/** Koleksi berdasarkan path halaman pertamanya. */
export function getCollectionByPath(path: string): Collection | undefined {
  return byPath.get(path);
}

export const categoryCollections = collections.filter((item) => item.kind === "category");
export const brandCollections = collections.filter((item) => item.kind === "brand");
export const typeCollections = collections.filter((item) => item.kind === "type");

/** Koleksi turunan sebuah kategori: subkategori + jenis terkurasi. */
export function childCollectionsOf(categorySlug: string): Collection[] {
  return collections.filter(
    (item) =>
      (item.kind === "subcategory" || item.kind === "type") && item.category?.slug === categorySlug,
  );
}

/** Landing page jenis produk yang memuat produk ini (untuk tautan kontekstual). */
export function typeCollectionForProduct(product: Pick<Product, "category" | "productType">) {
  const seed = TYPE_COLLECTIONS.find(
    (item) => item.category === product.category && item.productTypes.includes(product.productType),
  );
  return seed ? typeCollections.find((item) => item.slug === seed.slug) : undefined;
}

/**
 * Tautan penyaring di dalam sebuah koleksi (chip "Saring"): subkategori untuk
 * kategori, jenis terkurasi untuk subkategori, dan seterusnya. Hanya tautan ke
 * landing page yang layak diindeks.
 */
export function refinementsOf(collection: Collection): Collection[] {
  const indexable = (items: Collection[]) => items.filter((item) => item.indexable);

  if (collection.kind === "category") {
    return indexable(collections.filter((item) => item.kind === "subcategory" && item.category?.slug === collection.slug));
  }
  if (collection.kind === "subcategory" || collection.kind === "type") {
    const subName = collection.subcategory?.name;
    return indexable(
      typeCollections.filter(
        (item) =>
          item.path !== collection.path &&
          item.category?.slug === collection.category?.slug &&
          item.products.some((product) => product.subcategory === subName),
      ),
    );
  }
  return [];
}

/** Rincian subkategori produk sebuah brand (untuk tautan katalog tersaring). */
export function brandSubcategoryLinks(collection: Collection) {
  if (collection.kind !== "brand") return [];
  const map = new Map<string, { label: string; count: number; href: string }>();
  collection.products.forEach((product) => {
    const page = categoryPages.find((item) => item.category === product.category);
    const entry = page?.subcategories.find((item) => item.name === product.subcategory);
    if (!page || !entry) return;
    const key = `${page.slug}/${entry.slug}`;
    const current = map.get(key);
    if (current) current.count += 1;
    else
      map.set(key, {
        label: entry.name,
        count: 1,
        href: catalogHref({
          categorySlug: page.slug,
          subcategorySlug: entry.slug,
          brandSlug: collection.slug,
        }),
      });
  });
  return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "id"));
}

/**
 * Brand yang ada di sebuah kategori/subkategori beserta tautan katalog yang
 * tersaring ke brand itu. Tidak untuk koleksi jenis produk: katalog tidak
 * punya filter jenis lewat URL, sehingga jumlahnya tidak akan cocok.
 */
export function brandLinksWithin(collection: Collection) {
  if (collection.kind !== "category" && collection.kind !== "subcategory") return [];
  return brandsByCount(collection.products).map((name) => ({
    label: name,
    count: collection.products.filter((product) => product.brand === name).length,
    href: catalogHref({
      categorySlug: collection.category?.slug,
      subcategorySlug: collection.kind === "category" ? undefined : collection.subcategory?.slug,
      brandSlug: brandSlug(name),
    }),
  }));
}

/** Path katalog interaktif (dipakai tautan "Saring di katalog"). */
export { CATALOG_PATH };
