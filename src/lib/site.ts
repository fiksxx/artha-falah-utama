import type { NavItem, SocialLink } from "@/types";

/**
 * Konfigurasi global situs.
 * TODO: ganti dengan konten asli - seluruh data kontak & sosial media di bawah masih placeholder.
 */
export const siteConfig = {
  name: "CV Artha Falah Utama",
  shortName: "Artha Falah Utama",
  legalName: "CV Artha Falah Utama",
  tagline: "Penyedia alat laboratorium dan reagen untuk institusi, industri, dan laboratorium pengujian",
  description:
    "CV Artha Falah Utama adalah perusahaan penyedia alat dan bahan laboratorium melalui Artha Labs: reagen, alat laboratorium, dan instrumen laboratorium untuk institusi pendidikan, industri, laboratorium pengujian, dan laboratorium klinik di Indonesia.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://arthalabs.id",
  locale: "id_ID",
  founded: "2020", // TODO: ganti dengan konten asli
  contact: {
    // TODO: ganti dengan konten asli
    addressLines: ["Jl. Kelapa Gading Perum Yasmin F No.1, Bumi Harapan, Kec. Bacukiki Bar., Kota Parepare, Sulawesi Selatan 91121"],
    addressInline: "Jl. Kelapa Gading Perum Yasmin F No.1, Bumi Harapan, Kec. Bacukiki Bar., Kota Parepare, Sulawesi Selatan 91121",
    email: "arthafalahutama@gmail.com",
    phoneDisplay: "+62 895-8010-44763",
    phoneHref: "+62895801044763",
    whatsappDisplay: "+62 895-8010-44763",
    whatsappNumber: "62895801044763",
    officeHours: "Senin - Sabtu, 08.00 - 17.00 WIB",
    /** Isi NEXT_PUBLIC_MAPS_EMBED_SRC di .env.local agar peta tampil. */
    mapsEmbedSrc: process.env.NEXT_PUBLIC_MAPS_EMBED_SRC ?? "",
    mapsLink: "https://maps.app.goo.gl/BLhYFkBZ9bnJp3qL6",
  },
} as const;

/** Satu lokasi kantor perusahaan (dipakai footer, Kontak, Tentang Kami, JSON-LD). */
export type OfficeLocation = {
  id: "pusat" | "bandung";
  /** Label tampilan, mis. "Kantor Cabang Bandung". */
  label: string;
  /** Wilayah singkat, mis. "Bandung, Jawa Barat". */
  area: string;
  /** Alamat lengkap persis seperti yang diberikan pemilik. */
  address: string;
  /** Pecahan alamat untuk PostalAddress (schema.org). */
  postal: { streetAddress: string; addressLocality: string; addressRegion: string; postalCode: string };
  /**
   * Tautan peta. Kantor pusat: tautan tempat Google Maps yang sudah ada.
   * Cabang: pencarian Google Maps berdasarkan TEKS alamat (Maps URLs resmi),
   * tanpa koordinat perkiraan.
   */
  mapsLink: string;
};

const BANDUNG_ADDRESS = "Jl. Sukabirus, Citeureup, Kec. Dayeuhkolot, Kabupaten Bandung, Jawa Barat 40257";

/**
 * LOKASI KANTOR (Desember 2026)
 * Kantor pusat tetap di Parepare (data asli, dikonfirmasi pemilik). Kantor
 * cabang Bandung ditambahkan 4 Des 2026 atas data pemilik. Cabang TIDAK punya
 * nomor telepon, email, atau jam operasional tersendiri di sini - jangan
 * ditambahkan sebelum ada data resmi.
 */
export const officeLocations: readonly OfficeLocation[] = [
  {
    id: "pusat",
    label: "Kantor Pusat Parepare",
    area: "Kota Parepare, Sulawesi Selatan",
    address: siteConfig.contact.addressInline,
    postal: {
      streetAddress: "Jl. Kelapa Gading Perum Yasmin F No.1, Bumi Harapan, Kec. Bacukiki Bar.",
      addressLocality: "Kota Parepare",
      addressRegion: "Sulawesi Selatan",
      postalCode: "91121",
    },
    mapsLink: siteConfig.contact.mapsLink,
  },
  {
    id: "bandung",
    label: "Kantor Cabang Bandung",
    area: "Bandung, Jawa Barat",
    address: BANDUNG_ADDRESS,
    postal: {
      streetAddress: "Jl. Sukabirus, Citeureup, Kec. Dayeuhkolot",
      addressLocality: "Kabupaten Bandung",
      addressRegion: "Jawa Barat",
      postalCode: "40257",
    },
    mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BANDUNG_ADDRESS)}`,
  },
];

/**
 * Tab navigasi utama - URUTAN: Beranda, Arthalabs, Tentang Kami, Aktivitas, Kontak.
 *
 * Desember 2026: "/" kini Beranda (halaman utama). Profil perusahaan pindah
 * ke halaman sendiri /tentang-kami (sebelumnya "/" berlabel "Tentang Kami").
 * Menambah halaman baru cukup menambah entri di sini (navbar, footer, dan
 * sitemap ikut otomatis).
 */
export const navItems: NavItem[] = [
  { label: "Beranda", href: "/", description: "Halaman utama Artha Labs" },
  // Des 2026 (revisi 4 Des): tidak ada katalog gabungan; menu katalog membuka
  // kategori utama Alat Laboratorium (Reagen & kategori lain lewat tab kategori).
  { label: "Arthalabs", href: "/alat-laboratorium", description: "Katalog alat laboratorium & reagen" },
  { label: "Tentang Kami", href: "/tentang-kami", description: "Profil perusahaan, lokasi kantor, serta visi & misi" },
  { label: "Aktivitas", href: "/activity", description: "Kegiatan perusahaan & panduan teknis" },
  { label: "Kontak", href: "/contact", description: "Hubungi tim kami" },
];

/**
 * Tautan sosial media di footer dan halaman Contact Us.
 * Hanya cantumkan profil yang benar-benar ada. LinkedIn sengaja tidak dicantumkan
 * karena perusahaan belum memiliki halaman LinkedIn; bila nanti ada, tambahkan
 * kembali `{ label: "LinkedIn", href: "<URL halaman perusahaan>", icon: "linkedin" }`.
 */
export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/artha.falah/", icon: "instagram" },
  { label: "WhatsApp", href: `https://wa.me/${siteConfig.contact.whatsappNumber}`, icon: "whatsapp" },
  { label: "Email", href: `mailto:${siteConfig.contact.email}`, icon: "mail" },
];

export const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

/**
 * Kode verifikasi Google Search Console metode "Tag HTML" (opsional). Kosong =
 * tidak ada meta tag (verifikasi DNS tetap berlaku). Jangan diisi kode palsu.
 */
export const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ?? "";
