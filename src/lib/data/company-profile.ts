import { categoryPages } from "@/lib/data/category-pages";
import { brandCollections } from "@/lib/data/collections";
import { products } from "@/lib/data/products";

/**
 * PROFIL PERUSAHAAN - HALAMAN TENTANG KAMI
 * ========================================
 *
 * Sumber teks halaman /tentang-kami: Tentang Arthalabs + Visi & Misi.
 * (4 Des 2026: data keunggulan, tim, dan perkembangan dihapus bersama
 * section-nya atas permintaan pemilik. Visi & Misi resmi ditetapkan pemilik
 * 4 Des 2026 malam.)
 *
 * ATURAN ISI (wajib): hanya fakta yang sudah tercatat di website/proyek.
 * Jangan menambah tahun berdiri, jumlah pelanggan, status distributor resmi,
 * klaim stok, kecepatan pengiriman, atau layanan teknis yang belum dikonfirmasi
 * pemilik. Angka (jumlah produk, brand, subkategori) DIHITUNG dari data katalog,
 * bukan ditulis manual.
 */

/* ==========================================================================
   ANGKA DARI DATA KATALOG
   ========================================================================== */

export const companyStats = {
  productCount: products.length,
  brandCount: brandCollections.length,
  subcategoryCount: categoryPages.reduce((total, page) => total + page.subcategories.length, 0),
};

const id = (value: number) => value.toLocaleString("id-ID");

/* ==========================================================================
   TENTANG ARTHALABS
   ========================================================================== */

/** Paragraf "Tentang Arthalabs" di halaman Tentang Kami. */
export const aboutParagraphs: string[] = [
  "Artha Labs merupakan brand dari CV Artha Falah Utama yang berfokus pada penyediaan berbagai kebutuhan laboratorium, meliputi reagen dan bahan kimia laboratorium, serta alat dan instrumen laboratorium.",
  "Kami menyediakan beragam pilihan produk untuk mendukung kegiatan pendidikan, penelitian, pengujian, dan operasional laboratorium. Portofolio produk kami mencakup berbagai kebutuhan, mulai dari reagen analitik dan diagnostik hingga instrumen seperti centrifuge, inkubator, spektrofotometer, serta berbagai peralatan pendukung laboratorium.",
  "Artha Labs melayani institusi pendidikan, industri, laboratorium pengujian, dan laboratorium klinik di Indonesia. Kami berkomitmen menyediakan informasi produk yang jelas dan akurat, termasuk model, spesifikasi teknis, serta dokumen pendukung yang tersedia, sehingga pelanggan dapat memahami dan memilih produk sesuai dengan kebutuhan.",
  "Melalui Artha Labs, kami berupaya menjadi mitra pengadaan kebutuhan laboratorium yang dapat diandalkan dengan mengutamakan kesesuaian produk, kemudahan memperoleh informasi, dan pelayanan yang responsif."
];

/**
 * Butir identitas singkat di samping paragraf Tentang Arthalabs.
 * 4 Des 2026 (malam): butir "Brand: Artha Labs (arthalabs.id)" dihapus atas
 * permintaan pemilik; butir "Kantor" diganti blok Lokasi kantor yang membaca
 * `officeLocations` (lib/site.ts) - kantor pusat Parepare + cabang Bandung.
 */
export const companyFacts: Array<{ label: string; value: string }> = [
  { label: "Badan usaha", value: "CV Artha Falah Utama" },
  { label: "Bidang usaha", value: "Penyediaan reagen, alat laboratorium, dan instrumen laboratorium" },
];

/* ==========================================================================
   VISI & MISI - VERSI RESMI (FINAL)
   ==========================================================================
   Ditetapkan pemilik pada 4 Des 2026. Satu-satunya sumber teks Visi & Misi
   di website (dipakai /tentang-kami).

   JANGAN mengubah redaksi, memparafrasekan, menambah, atau mengurangi
   kalimat/poin di bawah tanpa keputusan pemilik. Teks ditulis persis seperti
   yang diberikan; penomoran misi dibuat oleh daftar bernomor (<ol>).
   ========================================================================== */

export const visionMission = {
  title: "Visi & Misi",
  subtitle: "ARAH DAN KOMITMEN KAMI",
  visionTitle: "Visi",
  vision:
    "Menjadi perusahaan penyedia kebutuhan laboratorium yang terpercaya dan menjadi mitra pilihan bagi institusi pendidikan, industri, serta laboratorium pengujian di Indonesia melalui produk berkualitas dan layanan yang profesional.",
  missionTitle: "Misi",
  missions: [
    "Menyediakan reagen, peralatan, dan perlengkapan laboratorium yang berkualitas serta sesuai dengan kebutuhan pelanggan.",
    "Memberikan informasi produk yang akurat, transparan, dan mudah dipahami untuk mendukung pemilihan produk yang tepat.",
    "Mengutamakan pelayanan yang responsif, profesional, dan berorientasi pada kepuasan pelanggan.",
    "Membangun kemitraan jangka panjang yang saling menguntungkan dengan pelanggan, produsen, dan mitra bisnis.",
    "Mengembangkan inovasi dan layanan digital untuk mempermudah akses informasi serta pemenuhan kebutuhan laboratorium.",
  ],
} as const;
