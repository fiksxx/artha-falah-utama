import { type Collection, getCollectionByPath } from "@/lib/data/collections";

/**
 * KARTU KATEGORI BERANDA (grid asimetris)
 * =======================================
 *
 * Desember 2026: menggantikan dua kartu kategori seragam di beranda. LAYOUT
 * mengikuti gambar referensi dari pemilik (kartu rapat berukuran bervariasi,
 * judul tebal di kiri atas, foto produk besar yang sebagian keluar dari tepi
 * kartu). WARNA TIDAK mengikuti referensi: kartu memakai identitas CV Artha
 * Falah Utama dari globals.css - hijau brand (utama), emas accent (sekunder,
 * dipakai hemat pada kartu ajakan), dan netral putih/hijau sangat muda/hijau transparan.
 *
 * SETIAP KARTU = SATU LANDING PAGE KOLEKSI YANG SUDAH ADA (lib/data/collections.ts),
 * mis. /alat-laboratorium/sentrifugasi. Tidak ada URL baru. Bila sebuah path
 * tidak ditemukan atau koleksinya tidak layak indeks, build GAGAL (lihat
 * `homeCategoryTiles` di bawah) supaya beranda tidak pernah menautkan halaman
 * kosong / 404.
 *
 * `area` = nama area di grid CSS (.category-bento di globals.css). Susunan
 * area per breakpoint diatur di CSS; menambah kartu berarti menambah area di
 * keempat susunan tersebut.
 *
 * GAMBAR (6 Des 2026): 12 kartu memakai gambar baru dari pemilik di
 * public/images/card_beranda/ (PNG 1080 x 1080, latar transparan). Yang
 * ditampilkan adalah turunannya di public/images/card_beranda/optimized/:
 * ruang transparan di sekeliling produk dipangkas (isi gambar tidak diubah)
 * lalu dikonversi ke WebP ber-alpha, sisi terpanjang maks. 800 px
 * (±20-50 KB; PNG asli 141-477 KB). Berkas asal dicatat di `sourceImage`.
 * Kartu tanpa gambar baru (Reagen, Spektrofotometer, Inkubator, Freeze Dryer &
 * Chiller) tetap memakai gambar lama: foto/potongan dari katalog di
 * public/images/ dan public/images/kategori/.
 * Untuk mengganti gambar: tambahkan PNG baru ke card_beranda/, buat ulang
 * WebP-nya, lalu sesuaikan `box` kartu itu bila proporsinya berbeda.
 *
 * 6 Des 2026: kartu "Kulkas & Freezer Lab" dihapus dari beranda atas
 * permintaan pemilik. Halaman /alat-laboratorium/pendinginan-penyimpanan dan
 * produknya TETAP ada (katalog, navigasi, sitemap).
 */

export type BentoShape = "square" | "wide" | "tall";
/**
 * Nama tone = peran kartu dalam pola selang-seling; warnanya diatur di
 * CategoryBento.tsx (TONE). Sejak revisi XI (7 Des 2026):
 * green = #1E6B4E (hijau tua lembut)   deep = #175440 (hijau tua lebih dalam)
 * mint  = brand-50 (sangat muda)       tint = hijau brand transparan 9%
 * white = putih bergaris               photo = foto + gradasi hijau tua   cta = kartu ajakan
 * (4 Des 2026: tone "gold"/kuning transparan pada pH Meter & Timbangan diganti
 * "tint" hijau transparan atas permintaan pemilik.)
 */
export type BentoTone = "green" | "deep" | "mint" | "tint" | "white" | "photo" | "cta";

export type HomeCategoryTileSeed = {
  /** Nama area grid (3 huruf) - harus ada di .category-bento. */
  area: string;
  /** Path landing page koleksi yang sudah ada. */
  path: string;
  /** Judul pada kartu (istilah yang umum dicari). */
  title: string;
  /** Keterangan singkat - hanya untuk kartu foto & kartu ajakan. */
  subtitle?: string;
  shape: BentoShape;
  tone: BentoTone;
  image?: {
    src: string;
    /** Berkas asal gambar (PNG pemilik di card_beranda/ atau foto katalog). */
    sourceImage: string;
    /**
     * Kotak gambar relatif terhadap kartu (boleh negatif / > 100% agar gambar
     * terpotong tepi kartu). Kosong = bawaan sesuai `shape`.
     */
    box?: { w?: string; h?: string; r?: string; b?: string };
    /** Posisi gambar di dalam kotaknya (object-position). Bawaan: kanan bawah. */
    position?: string;
    /** Rotasi ringan (derajat) untuk produk ramping seperti mikropipet. */
    rotate?: number;
  };
};

const SEEDS: HomeCategoryTileSeed[] = [
  {
    area: "rea",
    path: "/reagen",
    title: "Reagen",
    subtitle: "Reagen analitik, diagnostik, pewarnaan, dan biologi molekuler",
    shape: "wide",
    tone: "photo",
    image: { src: "/images/gambar-reagen.png", sourceImage: "/images/gambar-reagen.png" },
  },
  {
    area: "cen",
    path: "/alat-laboratorium/sentrifugasi",
    title: "Centrifuge",
    shape: "square",
    tone: "deep",
    image: {
      src: "/images/card_beranda/optimized/centrifuge.webp",
      sourceImage: "/images/card_beranda/Centrifuge.png",
      box: { w: "94%", h: "80%", r: "-8%", b: "-10%" },
    },
  },
  {
    area: "liq",
    path: "/alat-laboratorium/alat-penanganan-cairan",
    title: "Mikropipet & Liquid Handling",
    shape: "tall",
    tone: "green",
    image: {
      src: "/images/card_beranda/optimized/mikropipet.webp",
      sourceImage: "/images/card_beranda/Mikropipet.png",
      box: { w: "100%", h: "70%", r: "-8%", b: "-6%" },
      position: "center bottom",
    },
  },
  {
    area: "mix",
    path: "/alat-laboratorium/alat-pencampur",
    title: "Stirrer, Shaker & Mixer",
    shape: "square",
    tone: "deep",
    image: {
      src: "/images/card_beranda/optimized/stirrer-shaker-mixer.webp",
      sourceImage: "/images/card_beranda/Stirrer Shaker Mixer.png",
      box: { w: "100%", h: "76%", r: "-10%", b: "-10%" },
    },
  },
  {
    area: "spe",
    path: "/alat-laboratorium/spektroskopi",
    title: "Spektrofotometer",
    shape: "square",
    tone: "white",
    image: {
      src: "/images/kategori/spektrofotometer.webp",
      sourceImage: "/images/products/product-60.png",
      box: { w: "100%", h: "62%", r: "-14%", b: "-8%" },
    },
  },
  {
    area: "ste",
    path: "/alat-laboratorium/sterilisasi",
    title: "Autoclave & Sterilisasi",
    shape: "square",
    tone: "green",
    image: {
      src: "/images/card_beranda/optimized/autoclave.webp",
      sourceImage: "/images/card_beranda/Autoclave.png",
      box: { w: "60%", h: "90%", r: "0%", b: "-18%" },
    },
  },
  {
    area: "inc",
    path: "/alat-laboratorium/inkubator",
    title: "Inkubator",
    shape: "tall",
    tone: "mint",
    image: {
      src: "/images/kategori/inkubator.webp",
      sourceImage: "/images/products/product-568.png",
      box: { w: "100%", h: "72%", r: "-12%", b: "-6%" },
    },
  },
  {
    area: "bsc",
    path: "/alat-laboratorium/biosafety-laminar-flow",
    title: "Biosafety Cabinet & Fume Hood",
    shape: "tall",
    tone: "white",
    image: {
      src: "/images/card_beranda/optimized/biosafety-cabinet-fume-hood.webp",
      sourceImage: "/images/card_beranda/Biosafety Cabinet Laminar Flow & Fume Hood.png",
      box: { w: "92%", h: "74%", r: "-14%", b: "-4%" },
    },
  },
  {
    area: "mol",
    path: "/reagen/reagen-biologi-molekuler",
    title: "Reagen Biologi Molekuler",
    shape: "wide",
    tone: "deep",
    image: {
      src: "/images/card_beranda/optimized/reagen-biologi-molekuler.webp",
      sourceImage: "/images/card_beranda/Reagen Biologi Molekuler.png",
      box: { w: "58%", h: "86%", r: "2%", b: "-10%" },
    },
  },
  {
    area: "mic",
    path: "/alat-laboratorium/mikroskopi",
    title: "Mikroskop",
    shape: "square",
    tone: "deep",
    image: {
      src: "/images/card_beranda/optimized/mikroskop.webp",
      sourceImage: "/images/card_beranda/Mikroskop.png",
      box: { w: "80%", h: "82%", r: "-4%", b: "-8%" },
    },
  },
  {
    area: "wat",
    path: "/alat-laboratorium/uji-kualitas-air",
    title: "pH Meter & Uji Air",
    shape: "square",
    tone: "tint",
    image: {
      src: "/images/card_beranda/optimized/ph-meter-uji-air.webp",
      sourceImage: "/images/card_beranda/pH Meter & Uji Air.png",
      box: { w: "90%", h: "84%", r: "-6%", b: "-12%" },
    },
  },
  {
    area: "hea",
    path: "/alat-laboratorium/alat-pemanas",
    title: "Oven & Alat Pemanas",
    shape: "wide",
    tone: "green",
    image: {
      src: "/images/card_beranda/optimized/oven-alat-pemanas.webp",
      sourceImage: "/images/card_beranda/Oven & Alat Pemanas.png",
      box: { w: "50%", h: "92%", r: "2%", b: "-14%" },
    },
  },
  {
    area: "bal",
    path: "/alat-laboratorium/alat-timbang",
    title: "Timbangan",
    shape: "square",
    tone: "tint",
    image: {
      src: "/images/card_beranda/optimized/timbangan.webp",
      sourceImage: "/images/card_beranda/Alat Timbangan.png",
      box: { w: "76%", h: "90%", r: "-2%", b: "-12%" },
    },
  },
  {
    area: "rot",
    path: "/alat-laboratorium/persiapan-sampel",
    title: "Preparasi Sampel",
    shape: "square",
    tone: "green",
    image: {
      src: "/images/card_beranda/optimized/preparasi-sampel.webp",
      sourceImage: "/images/card_beranda/Preparasi Sampel.png",
      box: { w: "70%", h: "78%", r: "-2%", b: "-10%" },
    },
  },
  {
    area: "wbt",
    path: "/alat-laboratorium/water-bath",
    title: "Water Bath",
    shape: "square",
    tone: "green",
    image: {
      src: "/images/card_beranda/optimized/water-bath.webp",
      sourceImage: "/images/card_beranda/Water Bath.png",
      box: { w: "92%", h: "72%", r: "-6%", b: "-8%" },
    },
  },
  {
    area: "fdr",
    path: "/alat-laboratorium/alat-pendingin-pengering-beku",
    title: "Freeze Dryer & Chiller",
    shape: "square",
    tone: "mint",
    image: {
      src: "/images/kategori/freeze-dryer.webp",
      sourceImage: "/images/products/product-460.png",
      box: { w: "84%", h: "84%", r: "-8%", b: "-16%" },
    },
  },
  {
    area: "all",
    path: "/alat-laboratorium",
    title: "Katalog Alat Laboratorium",
    subtitle: "Buka halaman kategori Alat Laboratorium beserta subkategorinya",
    shape: "wide",
    tone: "cta",
  },
];

export type HomeCategoryTile = HomeCategoryTileSeed & { collection: Collection };

/**
 * Kartu siap tampil. Pengaman build: setiap path HARUS koleksi yang ada dan
 * layak indeks, dan area tidak boleh dipakai dua kali.
 */
export const homeCategoryTiles: HomeCategoryTile[] = (() => {
  const areas = new Set<string>();
  return SEEDS.map((seed) => {
    const collection = getCollectionByPath(seed.path);
    if (!collection || !collection.indexable) {
      throw new Error(`[home-categories] Path kartu kategori tidak valid / tidak layak indeks: ${seed.path}`);
    }
    if (areas.has(seed.area)) {
      throw new Error(`[home-categories] Area grid dipakai dua kali: ${seed.area}`);
    }
    areas.add(seed.area);
    return { ...seed, collection };
  });
})();
