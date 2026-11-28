import { products } from "@/lib/data/products";
import { slugify } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

/**
 * KATEGORI & SUBKATEGORI KATALOG
 * ==============================
 *
 * Sumber data kategori untuk katalog /artha-labs, kartu kategori di halaman
 * Tentang Kami, breadcrumb produk, dan blok produk terkait di artikel.
 *
 * LANDING PAGE (November 2026). Setiap kategori & subkategori punya landing
 * page yang LANGSUNG menampilkan produk (bukan halaman perantara), dengan
 * paginasi yang bisa dirayapi - lihat lib/data/collections.ts:
 *
 *   /alat-laboratorium
 *   /alat-laboratorium/sentrifugasi
 *
 * Katalog interaktif /artha-labs tetap menjadi pusat pencarian & filter; ia
 * juga menerima filter lewat URL (?kategori=...&subkategori=...&brand=...).
 * Buat tautan ke landing page HANYA lewat `categoryHref` / `subcategoryHref`
 * di bawah, dan ke katalog tersaring lewat `catalogHref` di lib/catalog.ts.
 * URL lama /artha-labs/kategori/... dialihkan permanen ke landing page yang
 * setara (lihat redirects() di next.config.mjs).
 *
 * `slug` kategori dan subkategori dipakai sebagai segmen URL landing page dan
 * nilai parameter filter katalog. Jangan diubah agar tautan lama dan hasil
 * pencarian Google tetap mengarah benar.
 *
 * Seluruh angka (jumlah produk, brand) dihitung otomatis dari lib/data/products.ts,
 * jadi tidak pernah perlu diperbarui manual. Teks pengantar di bawah hanya
 * menjelaskan apa isi kategori itu - tanpa klaim harga, stok, atau status
 * distributor.
 */

type CategoryInfo = {
  /** Nilai parameter URL katalog, mis. "alat-laboratorium". Jangan diubah setelah terindeks Google. */
  slug: string;
  /** Nama yang ditampilkan di halaman, mis. "Alat Laboratorium". */
  label: string;
  intro: string;
};

/** Kategori yang tampil di katalog (filter, kartu Tentang Kami, breadcrumb). */
const categoryPageInfo: Partial<Record<ProductCategory, CategoryInfo>> = {
  Reagen: {
    slug: "reagen",
    label: "Reagen",
    intro:
      "Bahan kimia dan reagen untuk analisis, titrasi, preparasi sampel, dan kromatografi di laboratorium. Katalog mencakup asam, basa, garam anorganik, pelarut analitik hingga grade HPLC dan LC-MS, indikator pH, serta bahan buffer fosfat. Tersedia pula reagen diagnostik klinik, reagen pewarnaan histologi, dan reagen biologi molekuler.",
  },
  "Alat Lab": {
    slug: "alat-laboratorium",
    label: "Alat Laboratorium",
    intro:
      "Instrumen dan peralatan untuk analisis, preparasi sampel, pemanasan, pencampuran, sterilisasi, hingga keselamatan kerja di laboratorium. Pilih subkategori di bawah untuk melihat seluruh produknya beserta spesifikasi.",
  },
  "Alat Kesehatan": {
    slug: "alat-kesehatan",
    label: "Alat Kesehatan",
    intro:
      "Instrumen diagnostik in vitro dan peralatan sterilisasi untuk rumah sakit, klinik, dan laboratorium veteriner. Katalog mencakup chemistry analyzer, hematology analyzer, imunoasai kemiluminesensi dan fluoresensi, analyzer gas darah, elektrolit, HbA1c, koagulasi, ESR, urin, sistem kultur darah, serta sterilisator udara, washer disinfector, sterilisator etilen oksida, dan autoklaf CSSD.",
  },
};

/**
 * Deskripsi singkat subkategori (kunci = nama subkategori persis seperti di
 * categories.ts). Dahulu dipakai sebagai pengantar halaman subkategori; halaman
 * itu sudah tidak ada, tetapi teksnya disimpan sebagai data konten subkategori.
 */
export const subcategoryIntro: Record<string, string> = {
  "Instrumen Analitik":
    "Instrumen untuk pengukuran dan analisis kuantitatif di laboratorium klinik, riset, dan industri. Termasuk biochemistry analyzer, microplate reader, Kjeldahl analyzer, thermal cycler dan real-time PCR, PCR fluoresensi isotermal, biofragment analyzer (elektroforesis kapiler), TOC analyzer (laboratorium dan online) beserta autosampler, sistem hibridisasi, automated cell counter, power supply dan tangki elektroforesis, hematology analyzer, Karl Fischer titrator dan potentiometric titrator, viscometer dan particle size analyzer, polarimeter dan refractometer, gas chromatograph dan HPLC, halogen moisture analyzer, water activity meter, densimeter, flash point tester, melting point apparatus, carbon sulfur analyzer, alat fisiologi tanaman dan uji tanah, automobile exhaust analyzer, serta formaldehyde emission test chamber.",
  "Persiapan Sampel":
    "Peralatan untuk menyiapkan sampel sebelum dianalisis, dari penguapan pelarut hingga pemrosesan jaringan. Tersedia nitrogen evaporator, rotary evaporator (termasuk skala industri) dan vacuum controller, tissue processor, microtome dan cryostat, tissue embedding dan cooling center, tissue flotation bath, slide dryer, paraffin dispenser, fat analyzer, fiber analyzer, ultrasonic sonicator dan cell disruptor, vacuum concentrator, microplate sealer dan seal remover, film cutting machine untuk cartridge, bead homogenizer, automated tissue dissociator, slide stainer, dan nucleic acid extractor.",
  "Uji Kualitas Air":
    "Alat ukur parameter air seperti pH, konduktivitas, TDS, dan oksigen terlarut (DO), untuk pengujian di laboratorium maupun di lapangan. Pilihan meliputi model benchtop, portable, dan pocket tester, termasuk multi-parameter analyzer, water hardness meter, turbidimeter, COD analyzer, dan water quality analyzer.",
  "Alat Pemanas":
    "Peralatan pemanas untuk pengeringan, pengabuan, digesti, dan inkubasi pada suhu terkontrol. Termasuk dry bath incubator, drying oven (konveksi alami, sirkulasi udara paksa, dan suhu tinggi hingga 500 °C), vacuum oven, drying oven/incubator dua fungsi, muffle furnace, tube furnace, dan vacuum atmosphere furnace, heating mantle, hot plate, sand bath, microwave digestion system dan heating block untuk pra-pemanasan/penghilangan asam, serta Kjeldahl digester.",
  "Alat Laboratorium Klinik":
    "Instrumen diagnostik in vitro untuk laboratorium klinik manusia dan veteriner. Termasuk chemistry analyzer semi-otomatis hingga otomatis penuh, hematology analyzer 3-part dan 5-part, imunoasai kemiluminesensi dan fluoresensi, analyzer gas darah, elektrolit, HbA1c, koagulasi, ESR, urin, serta automated blood culture system.",
  "Reagen Diagnostik":
    "Reagen untuk pemeriksaan diagnostik di laboratorium klinik. Meliputi reagen kimia klinik, reagen hematology analyzer, reagen elektrolit ISE, reagen koagulasi (PT, APTT, TT, FIB), reagen imunofluoresensi, serta rapid test emas koloid untuk penyakit infeksi, narkoba, dan hormon.",
  "Reagen Biologi Molekuler":
    "Reagen untuk pekerjaan biologi molekuler dan diagnostik PCR. Tersedia kit ekstraksi asam nukleat metode manik magnetik dan spin column untuk darah, jaringan, tanaman, bakteri, jamur, plasmid, FFPE, dan cfDNA, PCR master mix, serta kit deteksi asam nukleat.",
  "Reagen Pewarnaan":
    "Larutan pewarna untuk histologi, sitologi, hematologi, dan mikrobiologi. Termasuk pewarnaan HE, hematoxylin, Wright-Giemsa, Papanicolaou, AB-PAS, Masson's trichrome, Sirius red, serat elastis, crystal violet, serta larutan diferensiasi dan bluing.",
  "Alat Sterilisasi Medis":
    "Peralatan disinfeksi dan sterilisasi untuk rumah sakit, klinik, dan fasilitas kesehatan. Termasuk sterilisator udara UV, plasma, dan ozon, troli UV, sterilisator hidrogen peroksida dan robot disinfeksi, sterilisator tempat tidur, washer disinfector, autoklaf CSSD kapasitas besar, sterilisator etilen oksida, serta autoklaf dengan penghancur limbah medis.",
  "Reagen Analitik":
    "Reagen dan bahan kimia untuk analisis kuantitatif, titrasi, dan kromatografi. Meliputi asam, basa, dan garam anorganik, pelarut analitik, pelarut HPLC gradient grade dan LC-MS grade, reagen titrasi, serta indikator pH.",
  Spektroskopi:
    "Spektrofotometer untuk mengukur serapan atau emisi cahaya oleh sampel, dari analisis rutin hingga penentuan logam. Tersedia UV-Vis single beam dan double beam, visible, fluorescence, atomic absorption (AAS), NIR, flame photometer, serta spektrofotometer portable, colorimeter, whiteness meter, microvolume spectrophotometer, fluorometer asam nukleat, UV-Vis-NIR, FT-IR spectrometer, benchtop color spectrophotometer, serta kuvet.",
  "Alat Laboratorium Umum":
    "Peralatan pendukung pekerjaan harian di laboratorium. Termasuk filtration manifold, pompa vakum, ultrasonic cleaner, glassware washer, pencuci kandang hewan dan botol minum, colony counter, vacuum aspiration system, Kjeldahl gas collection hood dan fume scrubber, seed counter, perlengkapan pengambilan sampel dan uji densitas tanah, serta generator gas laboratorium, steam generator, dehumidifier, jacketed glass reactor, UPS, kursi laboratorium, sistem kandang IVC dan kandang hewan, panel cleanroom, sistem pengolahan limbah cair, labware kultur sel, serta consumable laboratorium seperti tabung mikro dan konikal, tabung dan plate PCR, deepwell plate, microplate, penyegel plate, vial kriogenik, kotak penyimpanan beku dan rak tabung.",
  "Alat Pencampur":
    "Alat untuk mencampur, mengaduk, dan menghomogenkan sampel atau larutan. Pilihan meliputi magnetic stirrer dan hotplate magnetic stirrer, overhead stirrer, vortex mixer, orbital dan rocker shaker, homogenizer, stomacher blender, high speed disperser, rotator dan roller mixer, microplate shaker, thermo shaker, decolorization shaker, separatory funnel shaker, wrist action shaker, cell disruptor, serta aksesori mixer dan shaker.",
  Sterilisasi:
    "Peralatan untuk sterilisasi alat dan media laboratorium. Tersedia autoklaf vertikal, horizontal, portable, biosafety, dan benchtop (kelas N dan kelas B), hot air sterilizer, glass bead sterilizer, infrared sterilizer, bacti-cinerator, kabinet sterilisasi UV dan ozon, plasma sterilizer, serta medical sealer.",
  Sentrifugasi:
    "Sentrifus untuk memisahkan komponen sampel dengan gaya sentrifugal. Pilihan meliputi refrigerated, low speed, high speed, dan clinical centrifuge, universal centrifuge, microcentrifuge, microhematocrit centrifuge, cytocentrifuge, microplate centrifuge, blood bag dan gel card centrifuge, PRP/CGF centrifuge, automatic uncapping centrifuge, filtration centrifuge, dairy dan oil test centrifuge, mini centrifuge, high-speed floor-standing centrifuge dan ultracentrifuge, beserta rotor, adaptor serta tabung dan botol sentrifus.",
  "Pengujian Farmasi":
    "Alat uji mutu sediaan farmasi, terutama tablet dan kapsul. Termasuk dissolution tester, disintegration tester, tablet hardness tester, friability tester, thickness tester, vacuum leak tester, clarity dan transparency tester, thaw tester, gel strength tester, serta medicine stability test chamber untuk uji stabilitas obat.",
  Inkubator:
    "Inkubator untuk menjaga suhu dan kondisi lingkungan sampel atau kultur. Tersedia inkubator suhu konstan, biokimia, BOD, dan bakteriologi, CO2 dan tri-gas incubator, shaking incubator, inkubator jamur (mould), inkubator suhu dan kelembapan konstan, lighting dan climate incubator, anaerobic incubator, microplate incubator, platelet incubator, gel card incubator, inkubator indikator biologis, climate dan temperature test chamber, chamber suhu & kelembapan, heating & cooling chamber, serta plant growth chamber.",
  "Alat Penanganan Cairan":
    "Alat untuk memindahkan dan menakar cairan secara presisi. Termasuk mikropipet manual dan elektronik (single dan multi-channel), pipette controller, pipette stepper, pipette stand, bottle-top dispenser (manual dan elektronik), automatic liquid dispenser, titrator elektronik, sistem aspirasi vakum, peristaltic pump, microplate washer, repeating pipette, buret bottle-top, pipette tips (termasuk filter tips dan positive displacement tips), pipet serologis, serta aksesori penanganan cairan.",
  Mikroskopi:
    "Mikroskop untuk pengamatan biologi, material, dan pendidikan. Pilihan meliputi mikroskop biologi, stereo, metalurgi, fluoresensi, polarisasi, inverted, mikroskop pendidikan, mikroskop video digital, mikroskop fase kontras, serta atomic force microscope (AFM).",
  "Alat Pendingin & Pengering Beku":
    "Peralatan pendingin dan pengering beku untuk laboratorium. Termasuk freeze dryer, ice maker, thermostatic ice box, PCR cooler, chiller resirkulasi, refrigerated circulator, cold trap bath, serta circulator suhu rendah.",
  "Biosafety & Laminar Flow":
    "Kabinet kerja untuk melindungi sampel, pengguna, dan lingkungan. Tersedia laminar flow cabinet, biological safety cabinet, PCR cabinet, fume hood (berducting, ductless dan benchtop), fume extractor dan extraction arm, serta clean bench.",
  "Water Bath":
    "Water bath untuk memanaskan sampel secara merata pada suhu terkontrol. Pilihan meliputi water bath standar dan multi-lubang, water bath transparan, shaking water bath (termasuk versi ultrasonik dan berpendingin), circulating water bath, magnetic stirring water bath, constant temperature bath, serta oil bath.",
  "Alat Timbang":
    "Timbangan laboratorium untuk menimbang bahan dan sampel. Tersedia analytical balance, precision balance, semi-micro balance, electronic balance, platform scale, serta density balance dan hydrostatic balance.",
  "Peralatan Keselamatan Kerja":
    "Peralatan keselamatan untuk area kerja laboratorium. Termasuk emergency eye wash dan shower, portable eye wash, lemari penyimpanan bahan kimia (termasuk lemari asam/korosif, lemari berfilter dan lemari tahan api untuk bahan mudah terbakar), lemari tabung gas, sistem pembuangan limbah cair, serta shoe cover dispenser.",
  "Pendinginan & Penyimpanan":
    "Peralatan penyimpanan bersuhu terkendali untuk laboratorium dan fasilitas kesehatan. Termasuk kulkas dan freezer laboratorium, kulkas farmasi, tangki nitrogen cair, rak freezer, serta mortuary refrigerator.",
  "Pemurnian Air":
    "Sistem pemurnian air untuk kebutuhan laboratorium, dari air RO dan air deionisasi hingga air ultra murni, termasuk water distiller, water softener, pemurni air dental, serta bahan habis pakai sistem pemurnian.",
};

export type SubcategoryEntry = {
  name: string;
  slug: string;
  products: Product[];
};

export type CategoryPage = {
  category: ProductCategory;
  slug: string;
  label: string;
  intro: string;
  products: Product[];
  subcategories: SubcategoryEntry[];
};

/** Urutan subkategori: yang produknya paling banyak lebih dulu, lalu alfabetis. */
const bySizeThenName = (a: SubcategoryEntry, b: SubcategoryEntry) =>
  b.products.length - a.products.length || a.name.localeCompare(b.name, "id");

function buildCategoryPages(): CategoryPage[] {
  const pages: CategoryPage[] = [];

  (Object.keys(categoryPageInfo) as ProductCategory[]).forEach((category) => {
    const info = categoryPageInfo[category];
    const inCategory = products.filter((product) => product.category === category);
    if (!info || inCategory.length === 0) return;

    const groups = new Map<string, Product[]>();
    inCategory.forEach((product) => {
      const group = groups.get(product.subcategory);
      if (group) group.push(product);
      else groups.set(product.subcategory, [product]);
    });

    const subcategories: SubcategoryEntry[] = [...groups.entries()]
      .map(([name, items]) => ({
        name,
        slug: slugify(name),
        products: items,
      }))
      .sort(bySizeThenName);

    pages.push({ category, ...info, products: inCategory, subcategories });
  });

  return pages;
}

/** Semua kategori katalog beserta subkategorinya - dihitung sekali saat modul dimuat. */
export const categoryPages: CategoryPage[] = buildCategoryPages();

/** Landing page satu kategori, mis. /alat-laboratorium. */
export function categoryHref(category: Pick<CategoryPage, "slug">) {
  return `/${category.slug}`;
}

/** Landing page satu subkategori, mis. /alat-laboratorium/sentrifugasi. */
export function subcategoryHref(
  category: Pick<CategoryPage, "slug">,
  subcategory: Pick<SubcategoryEntry, "slug">,
) {
  return `/${category.slug}/${subcategory.slug}`;
}

/** Kategori berdasarkan slug-nya (nilai parameter URL `kategori`). */
export function getCategoryPage(slug: string) {
  return categoryPages.find((page) => page.slug === slug);
}

/**
 * Kategori dan subkategori tempat sebuah produk berada - dipakai breadcrumb
 * halaman detail produk (tautannya membuka katalog yang sudah tersaring).
 * `category` kosong bila kategorinya tidak terdaftar di `categoryPageInfo`.
 */
export function getProductCategoryTrail(product: Pick<Product, "category" | "subcategory">): {
  category?: CategoryPage;
  subcategory?: SubcategoryEntry;
} {
  const category = categoryPages.find((page) => page.category === product.category);
  if (!category) return {};

  const subcategory = category.subcategories.find((entry) => entry.name === product.subcategory);
  return { category, subcategory };
}

/** Daftar brand unik (urutan kemunculan) dari sekumpulan produk. */
export function brandsOf(items: Product[]): string[] {
  return [...new Set(items.map((product) => product.brand))];
}

/** Gabungkan daftar menjadi kalimat: "A", "A dan B", "A, B, dan C". */
export function joinIndonesian(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} dan ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, dan ${items[items.length - 1]}`;
}
