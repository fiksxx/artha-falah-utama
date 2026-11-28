import { h, p, ul } from "@/lib/data/guides/blocks";
import type { ActivitySeed } from "@/types";

/**
 * DOKUMENTASI KUNJUNGAN PERUSAHAAN & PABRIK (kategori "Kegiatan")
 * ===============================================================
 *
 * Setiap kunjungan adalah satu entri dengan halaman sendiri di
 * /activity/<slug>. Ketiganya tampil di section "Kunjungan ke Produsen Alat
 * Laboratorium" pada halaman /activity.
 *
 * FOTO DOKUMENTASI (tanpa mengubah kode):
 *   Folder foto per kunjungan:
 *     public/images/kunjungan/infitek/
 *     public/images/kunjungan/biobase/
 *     public/images/kunjungan/hermle/
 *
 *   Nama folder HARUS sama dengan `visit.photoDir` di bawah. Bila tidak sama,
 *   galeri menampilkan "Foto dokumentasi sedang disiapkan" walaupun fotonya ada.
 *   Foto pertama (`visit-001.png`) otomatis menjadi sampul kartu.
 *
 *   1. Ganti placeholder: timpa `visit-001.png` dengan foto asli (nama sama).
 *   2. Tambah foto: simpan sebagai visit-002.png, visit-003.png, dst. Format
 *      .jpg/.jpeg/.png/.webp juga diterima (mis. visit-002.jpg). Urutan galeri
 *      mengikuti nama file; foto pertama menjadi sampul kartu.
 *   3. (Opsional) Isi `photoCaptions` untuk keterangan per foto, mis.
 *      photoCaptions: { "visit-001.png": "Sesi pengenalan produk" }
 *   4. Build ulang / deploy ulang website.
 *
 *   Bila memakai nama file lain, hapus `visit-001.png` agar placeholder tidak
 *   ikut tampil bersama foto asli.
 *
 * MELENGKAPI DATA (bila sudah dikonfirmasi):
 *   - `visit.date` / `visit.endDate`: tanggal kunjungan (YYYY-MM-DD). Selama
 *     kosong, halaman hanya menampilkan tanggal terbit dokumentasi.
 *   - `location`: boleh diperjelas menjadi kota, mis. "Jinan, China".
 *   - `body`: tambahkan rincian agenda, produk yang diperkenalkan, atau hasil
 *     kunjungan HANYA bila datanya benar. Isi saat ini sengaja umum dan tidak
 *     mengarang detail yang belum tersedia.
 *
 * `date` di bawah adalah tanggal terbit dokumentasi di website, BUKAN tanggal
 * kunjungan.
 */
export const visitActivities: ActivitySeed[] = [
  {
    id: "visit-infitek",
    slug: "company-visit-factory-visit-infitek-china",
    title: "Company Visit dan Factory Visit Artha Labs ke Infitek Co., Ltd., China",
    seoTitle: "Factory Visit Artha Labs ke Infitek Co., Ltd. China",
    metaDescription:
      "Dokumentasi company visit dan factory visit Artha Labs ke Infitek Co., Ltd. di China: pengenalan produk, fasilitas produksi, dan penguatan kerja sama.",
    category: "Kegiatan",
    date: "2026-11-19",
    location: "China",
    excerpt:
      "Dokumentasi kunjungan Artha Labs ke kantor dan fasilitas produksi Infitek Co., Ltd. di China untuk mengenal lebih dekat produk alat laboratoriumnya dan mempererat hubungan kerja sama dengan produsen.",
    tags: ["Kunjungan pabrik", "Company visit", "Factory visit", "Infitek"],
    visit: {
      company: "Infitek Co., Ltd.",
      activityType: "Company Visit & Factory Visit",
      photoDir: "infitek",
    },
    body: [
      p("Artha Labs melakukan company visit dan factory visit ke Infitek Co., Ltd., produsen alat laboratorium di China. Infitek merupakan salah satu brand yang produknya tersedia di katalog Artha Labs, dengan cakupan yang luas, mulai dari instrumen analitik, peralatan persiapan sampel, alat uji kualitas air, alat pemanas, hingga peralatan sterilisasi."),

      h("Tujuan kunjungan"),
      p("Kunjungan ini dilakukan untuk mengenal lebih dekat perusahaan di balik produk yang kami sediakan bagi pelanggan di Indonesia. Bertemu langsung dengan produsen memberi gambaran yang tidak dapat diperoleh dari katalog atau lembar spesifikasi saja."),
      ul(
        "Mengenal profil perusahaan dan lini produk Infitek secara langsung.",
        "Meninjau fasilitas produksi tempat alat-alat laboratorium tersebut dibuat.",
        "Mendalami informasi teknis produk agar dapat disampaikan dengan tepat kepada pelanggan.",
        "Membangun komunikasi dan hubungan kerja sama yang lebih erat dengan produsen.",
      ),

      h("Rangkaian kegiatan"),
      p("Kegiatan terdiri atas dua bagian. Pada company visit, tim Artha Labs mengunjungi kantor Infitek untuk pengenalan perusahaan dan produk-produknya. Pada factory visit, kunjungan berlanjut ke fasilitas produksi untuk melihat secara langsung lingkungan tempat produk dibuat. Kunjungan ini juga menjadi kesempatan untuk berdiskusi dengan pihak Infitek mengenai produk dan kerja sama ke depan."),

      h("Makna kunjungan bagi pelanggan"),
      p("Hubungan langsung dengan produsen menjadi bekal bagi Artha Labs dalam menyampaikan informasi produk yang akurat, berkoordinasi untuk pertanyaan teknis, dan membantu pelanggan memilih alat yang sesuai kebutuhan laboratoriumnya. Produk Infitek dapat dilihat di katalog Artha Labs, sedangkan dokumentasi foto kegiatan tersedia pada galeri di bawah."),
    ],
  },
  {
    id: "visit-biobase",
    slug: "company-visit-factory-visit-biobase-china",
    title: "Company Visit dan Factory Visit Artha Labs ke BIOBASE Co., Ltd., China",
    seoTitle: "Factory Visit Artha Labs ke BIOBASE Co., Ltd. China",
    metaDescription:
      "Dokumentasi company visit dan factory visit Artha Labs ke BIOBASE Co., Ltd. di China: produk laboratorium, alat kesehatan, dan fasilitas produksinya.",
    category: "Kegiatan",
    date: "2026-11-19",
    location: "China",
    excerpt:
      "Dokumentasi kunjungan Artha Labs ke BIOBASE Co., Ltd. di China, produsen peralatan laboratorium dan alat kesehatan, untuk mengenal produk dan fasilitas produksinya serta memperkuat kerja sama.",
    tags: ["Kunjungan pabrik", "Company visit", "Factory visit", "BIOBASE"],
    visit: {
      company: "BIOBASE Co., Ltd.",
      activityType: "Company Visit & Factory Visit",
      photoDir: "biobase",
    },
    body: [
      p("Artha Labs mengunjungi BIOBASE Co., Ltd. di China dalam rangka company visit dan factory visit. BIOBASE adalah produsen yang produknya mencakup peralatan laboratorium sekaligus alat kesehatan. Di katalog Artha Labs, produk BIOBASE hadir di banyak subkategori, antara lain instrumen analitik, sentrifugasi, inkubator, alat laboratorium klinik, dan alat sterilisasi medis."),

      h("Latar belakang dan tujuan"),
      p("Dengan lini produk yang luas dan dipakai di laboratorium maupun fasilitas kesehatan, pemahaman yang baik tentang produsennya menjadi penting. Kunjungan ini diarahkan untuk beberapa hal berikut."),
      ul(
        "Mengenal perusahaan, struktur lini produk, dan fokus pengembangannya.",
        "Melihat fasilitas produksi secara langsung.",
        "Memperdalam pemahaman tentang produk laboratorium dan alat kesehatan yang kami tawarkan.",
        "Memperkuat komunikasi dan kerja sama antara Artha Labs dan BIOBASE.",
      ),

      h("Kegiatan selama kunjungan"),
      p("Kunjungan diawali dengan company visit berupa pengenalan perusahaan dan produk-produk BIOBASE. Setelah itu, tim Artha Labs melanjutkan dengan factory visit ke fasilitas produksi. Di sela kegiatan, kedua pihak berdiskusi mengenai produk dan peluang kerja sama untuk melayani kebutuhan pelanggan di Indonesia."),

      h("Manfaat bagi pelanggan"),
      p("Melalui hubungan langsung dengan produsen, Artha Labs berupaya memberikan informasi produk yang lebih lengkap dan tepat, serta mempermudah koordinasi ketika pelanggan membutuhkan dukungan teknis. Produk BIOBASE dapat ditelusuri di katalog Artha Labs, dan foto dokumentasi kunjungan dapat dilihat pada galeri di bawah."),
    ],
  },
  {
    id: "visit-hermo",
    // Slug lama "...-hermo-shanghai-china" dialihkan ke sini (next.config.mjs).
    slug: "company-visit-factory-visit-hermle-shanghai-china",
    title: "Company Visit dan Factory Visit Artha Labs ke Hermle (Shanghai) Instrument Technology Co., Ltd., China",
    seoTitle: "Factory Visit Artha Labs ke Hermle Instrument, China",
    metaDescription:
      "Dokumentasi company visit dan factory visit Artha Labs ke Hermle (Shanghai) Instrument Technology Co., Ltd. di China: pengenalan produk dan fasilitas produksi.",
    category: "Kegiatan",
    date: "2026-11-19",
    location: "China",
    excerpt:
      "Dokumentasi kunjungan Artha Labs ke Hermle (Shanghai) Instrument Technology Co., Ltd., produsen alat laboratorium di China, untuk pengenalan produk, peninjauan fasilitas produksi, dan penjajakan kerja sama.",
    tags: ["Kunjungan pabrik", "Company visit", "Factory visit", "Hermle"],
    visit: {
      company: "Hermle (Shanghai) Instrument Technology Co., Ltd.",
      activityType: "Company Visit & Factory Visit",
      photoDir: "hermle",
    },
    body: [
      p("Artha Labs melakukan company visit dan factory visit ke Hermle (Shanghai) Instrument Technology Co., Ltd., produsen alat laboratorium di China. Kunjungan ini merupakan bagian dari upaya Artha Labs untuk mengenal langsung produsen alat laboratorium dan memperluas jaringan kerja sama dengan pihak produsen."),

      h("Tujuan kunjungan"),
      ul(
        "Mengenal perusahaan dan produk alat laboratorium yang diproduksi Hermle.",
        "Meninjau fasilitas produksi secara langsung.",
        "Memahami informasi teknis produk sebagai dasar untuk mempertimbangkan kebutuhan pelanggan di Indonesia.",
        "Membuka komunikasi dan menjajaki hubungan kerja sama dengan produsen.",
      ),

      h("Rangkaian kegiatan"),
      p("Pada sesi company visit, tim Artha Labs mendapatkan pengenalan mengenai perusahaan dan produk-produk Hermle. Kegiatan dilanjutkan dengan factory visit ke fasilitas produksi untuk melihat langsung tempat produk dibuat. Kunjungan ditutup dengan diskusi bersama pihak Hermle mengenai produk dan kemungkinan kerja sama."),

      h("Langkah ke depan"),
      p("Kunjungan langsung seperti ini membantu Artha Labs menilai produk secara lebih menyeluruh sebelum menawarkannya kepada pelanggan. Untuk informasi mengenai produk Hermle, silakan hubungi tim kami melalui halaman kontak. Foto dokumentasi kegiatan dapat dilihat pada galeri di bawah."),
    ],
  },
];
