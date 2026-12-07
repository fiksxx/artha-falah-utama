# Revisi Beranda, Tentang Kami, Kartu Kategori & Katalog (3 Des 2026)

## Struktur halaman
| Sebelum | Sesudah |
|---|---|
| `/` = "Tentang Kami" (beranda merangkap profil) | `/` = **Beranda** (URL tetap, sinyal SEO beranda tetap) |
| — | `/tentang-kami` = **Tentang Kami** (halaman baru, masuk sitemap) |
| Navigasi: Tentang Kami, Arthalabs, Aktivitas, Kontak | Navigasi: **Beranda, Arthalabs, Tentang Kami, Aktivitas, Kontak** |

Tidak ada URL lama yang dihapus atau diubah, jadi tidak ada redirect baru.

## Kartu kategori beranda (grid asimetris)
- Komponen: `src/components/sections/CategoryBento.tsx`; data: `src/lib/data/home-categories.ts`;
  susunan grid: `.category-bento` di `src/app/globals.css` (grid-template-areas).
- 18 kartu: 1 kolom (< 360px), 2 kolom (360–1023), 4 kolom (1024–1279), 5 kolom (≥ 1280).
- Warna: turquoise `lagoon-500`, teal gelap `lagoon-800`, putih bergaris, dan kartu ajakan hijau brand.
  Token `--color-lagoon-*` di `globals.css`, dipetakan di `tailwind.config.ts`.
- Setiap kartu menautkan landing page koleksi yang SUDAH ADA. Build gagal bila path tidak ada / tidak layak indeks.
- Gambar: potongan berlatar transparan dari foto produk katalog di `public/images/kategori/*.webp`
  (sumber tiap gambar tercatat di `sourceImage`). Tanda CE pada foto asli tidak diikutkan.

## Tentang Kami
Isi di `src/lib/data/company-profile.ts`:
- **Visi & Misi**: berisi USULAN berstatus `"draft"` → TIDAK tampil di produksi (publik melihat keterangan
  bahwa pernyataan resmi sedang difinalkan). Saat `npm run dev` usulan tampil berlabel "Draf".
  Untuk mempublikasikan: sunting teksnya lalu ubah `status` menjadi `"published"`.
- **Tim Kami**: `teamMembers` kosong → tidak ada profil yang ditampilkan. Isi nama, jabatan, dan foto asli
  (dengan persetujuan yang bersangkutan) untuk menampilkan kartu tim.
- **Perkembangan & Inovasi**: hanya langkah yang tercatat di proyek; angka dihitung dari data katalog.

## Katalog & halaman kategori
- Struktur URL kategori (sudah ada sejak Nov 2026) DIPERTAHANKAN: `/alat-laboratorium`, `/reagen`,
  `/alat-laboratorium/<subkategori|jenis>`, `/brand/<brand>`, paginasi `/halaman/<n>`.
- Template tunggal `CollectionView` kini memiliki: kotak pencarian (form GET ke `/artha-labs?q=...`),
  sidebar kategori (desktop) dan panel "Pindah kategori" yang bisa dibuka-tutup (mobile) - `CollectionNav.tsx`.
- Katalog `/artha-labs`: section baru "Jelajahi per kategori" berisi tautan ke semua landing page kategori &
  subkategori; katalog interaktif kini membaca & menulis parameter `?q=`.
- Klaim "dukungan teknis dan layanan purna jual" dihapus dari meta description katalog dan teks hero
  (belum terverifikasi).

## Yang perlu dijalankan pemilik sebelum deploy
```
npm run typecheck && npm run lint && npm run build
```
Lalu cek manual di `npm run dev`: hover/fokus kartu kategori, panel kategori di ponsel, pencarian dari halaman kategori.

---

# Revisi lanjutan (4 Des 2026)

## Warna kartu kategori
Token turquoise/teal (`lagoon-*`) DIHAPUS. Kartu memakai identitas CV Artha Falah Utama dari `globals.css`:
hijau `brand-700` (utama), hijau gelap `brand-900`, hijau sangat muda `brand-50`, emas muda `accent-50`
(sekunder, hemat), putih bergaris, dan kartu ajakan `surface-brand-deep` + teks emas. Layout grid asimetris tetap.

## Beranda
Urutan: Navbar → Brand yang kami sediakan → Hero → Kategori Produk → Produk dari katalog → Ajakan.
"Tentang Artha Labs" & "Mengapa Artha Labs" dihapus. Marquee brand hanya menampilkan brand yang punya produk di katalog.

## Tentang Kami
Hanya "Tentang Arthalabs" dan "Visi & Misi". Tim Kami, Perkembangan & Inovasi, dan tombol "Lihat brand" dihapus.

## Katalog
- Tidak ada lagi katalog gabungan. `/artha-labs` → 308 ke halaman kategori (middleware.ts), termasuk URL lama
  ber-parameter (`?kategori=&subkategori=&brand=&q=`). Halaman produk `/artha-labs/<slug>` tidak berubah.
- Menu "Arthalabs" → `/alat-laboratorium`. Tab kategori (Alat Laboratorium / Reagen) = tautan halaman, tanpa "Semua".
- Daftar subkategori di sidebar (desktop) / panel (mobile) = tautan halaman.
- Filter di DALAM halaman kategori: Brand, Jenis Produk, Ketersediaan (+ pencarian & urutan), hanya pada produk
  halaman itu (`CollectionCatalog.tsx`). URL filter: `?brand=&jenis=&ketersediaan=&urut=&q=` (canonical tetap halaman kategori).
- Filter aktif hanya Brand/Jenis Produk/Ketersediaan; Reset filter tidak mengubah URL halaman.

## File yang aman dihapus (dikosongkan karena tidak bisa dihapus dari jarak jauh)
```
git rm src/components/sections/HomeIntro.tsx src/components/sections/ProductGrid.tsx
```

---

# Revisi lanjutan II (4 Des 2026, siang)

## Beranda
Urutan: Navbar → Hero "Jual Alat Laboratorium dan Reagen" → Brand yang kami sediakan → Kategori Produk →
Produk dari katalog → **Aktivitas & Artikel** (dikembalikan, `HomeGuides.tsx`: 1 kegiatan + 3 tulisan terbaru,
kartu `ActivityCard`, tautan "Lihat semua artikel" → /activity) → "Sampaikan kebutuhan Anda" (`CtaBand layout="center"`,
terpusat, punya section sendiri).
Kartu "pH Meter & Uji Air" dan "Timbangan": tone `tint` = hijau brand transparan (bg brand-600 8%, garis 20%).

## Halaman kategori (template `CollectionView`)
- Section pengantar (paragraf panjang, "Tersedia N produk…", daftar brand, "Jenis alat populer") DIHAPUS.
  Kepala katalog ringkas: breadcrumb, label "Katalog Produk Artha Labs", H1, satu kalimat deskripsi (= meta description),
  tab kategori bersegmen.
- Daftar subkategori di sidebar (≥ 1280 px) / panel buka-tutup (< 1280 px); subkategori aktif menampilkan halaman
  jenis alatnya (navigasi, menjaga internal link ke halaman jenis).
- Baris alat: pencarian (utama) + urutan; filter Brand / Jenis Produk / Ketersediaan sebagai dropdown ringkas
  (`MultiSelect compact`) - di ponsel dalam panel tombol "Filter". Keterangan jumlah hasil satu baris di atas grid.
- Grid: `Container width="full"` (maks. 1920 px), kartu min. 15rem → 1 kolom ponsel, 2 tablet, 3 laptop, 4–5 desktop lebar.
- Kartu produk baru: label ketersediaan di atas foto, brand · subkategori, nama (maks. 2 baris), model (mono),
  "Lihat detail →" + "Minta penawaran". Tinggi kartu seragam.
- Saat filter/cari pertama kali dipakai: kerangka kartu (skeleton) selama indeks dimuat; empty state dengan
  Reset filter / Hapus pencarian tanpa keluar dari kategori.

---

# Revisi lanjutan III (4 Des 2026, sore) - bagian pertama halaman kategori

Masalah sebelumnya: pita abu-abu pucat tanpa identitas, teks menumpuk di kiri sementara tab kategori
"mengambang" di kanan, tiga baris kecil bersaing sebelum H1, kotak cari/filter terpisah di zona lain,
navigasi kategori (kanan atas) terpisah dari subkategori (kiri bawah), banyak garis tipis bertumpuk.

Perubahan:
- Pita kepala hijau tua (`bg-brand-900`, tanpa gradasi): breadcrumb (versi terang), label emas
  "Katalog Produk Artha Labs", H1 besar (`text-balance`), satu kalimat deskripsi, dan **pemilih kategori
  berikon** (`CategorySwitcher`: Alat Laboratorium / Reagen, aktif = kartu putih). Dua kolom mulai 1280 px,
  bertumpuk di bawahnya.
- **Kartu alat** (cari + filter + urutan) menumpang 48–56 px di tepi bawah pita, sehingga kepala menyatu
  dengan katalog. ≥ 1280 px: satu baris (cari | Brand | Jenis Produk | Ketersediaan | Urutan);
  768–1279: cari + urutan, lalu baris filter; ponsel: cari, lalu [Filter] [Urutan]. Filter aktif tampil
  di dalam kartu yang sama.
- `CollectionCatalog` kini memegang tata letak hasil (props `sidebar`, `mobileNav`).
- Navbar memakai lebar `full` di halaman kategori & brand (`fullWidthPaths` di layout.tsx) agar logo
  sejajar dengan breadcrumb di layar lebar. Section panduan & ajakan di bawah katalog juga `full`.

---

# Revisi lanjutan IV (4 Des 2026, sore) - Beranda ringkas, WhatsApp, navigasi subkategori

## Beranda (`HomeCategories.tsx`)
- Judul "Kategori Produk" dan kalimat "Pilih kategori untuk langsung melihat produk…" DIHAPUS dari kode.
  Grid kategori (`CategoryBento`) langsung di bawah "Brand yang kami sediakan" (jarak 24–36 px).
  Nama aksesibel bagian ini tetap ada lewat `<nav aria-label="Kategori produk">` milik CategoryBento.
- Daftar "Jenis alat populer" DIHAPUS dari kode (bukan disembunyikan). Halaman jenis alat tetap ada,
  tetap di sitemap, dan tetap tertaut dari kartu grid serta navigasi katalog.

## Tombol WhatsApp mengambang (`components/layout/FloatingWhatsapp.tsx`)
- Satu tombol untuk seluruh situs, dipasang di `app/layout.tsx` (di luar `template.tsx`).
- Nomor dari `siteConfig.contact.whatsappNumber` (62895801044763), tidak ditulis ulang.
- Pesan awal umum: "Halo Arthalabs, saya ingin menanyakan informasi produk laboratorium."
  (`WHATSAPP_GENERAL_MESSAGE` di `lib/quote.ts`).
- Halaman detail produk memasang `<FloatingWhatsappContext>`: pesan berisi nama, brand, model, dan tautan
  produk dari data katalog (`whatsappInquiryMessage`), tanpa harga.
- Kanan bawah, `fixed`, z-40 (di bawah navbar z-50), 52 px (ponsel) / 56 px, jarak 16/24 px + safe area.
  Hijau WhatsApp yang sedikit digelapkan (`#1DAA52`, kontras ikon putih 3:1). Label "Hubungi Kami via WhatsApp"
  hanya saat hover/fokus di perangkat ber-kursor; tidak ada pop-up otomatis atau animasi berkedip.
- Klik tercatat sebagai event GA4 `click_whatsapp` dengan `link_location: "floating_button"`.
- Baris copyright footer diberi ruang kanan agar tidak tertutup tombol.

## Halaman kategori (`CollectionView.tsx`)
- Kalimat deskripsi kategori (mis. "Katalog alat laboratorium: 2.391 produk dari BIOBASE…") DIHAPUS dari tampilan.
  Meta description, canonical, dan JSON-LD CollectionPage tetap memakai teks itu.
- Pemilih kategori besar (Alat Laboratorium "Instrumen & peralatan" / Reagen "Bahan kimia & reagen") DIHAPUS.
  Perpindahan kategori kini ada di navigasi katalog yang sama dengan subkategori (lihat bawah).
- H1 memakai seluruh lebar kontainer (sebelumnya dibatasi 46rem) dengan
  `clamp(1.75rem, 0.9rem + 2.1vw, 2.75rem)`. Diuji dengan font Instrument Sans: ke-65 judul halaman koleksi
  yang terindeks tampil SATU baris mulai 1024 px; di 768 px dua judul terpanjang membungkus 2 baris; di ponsel
  membungkus wajar (`text-balance`).

## Navigasi kategori & subkategori (`CatalogNavTree.tsx` + `CollectionNav.tsx`)
- Satu komponen: grup **Kategori** (Alat Laboratorium, Reagen) lalu **Subkategori** kategori aktif.
- Nama subkategori = tautan halaman; tombol chevron TERPISAH (`aria-expanded`, `aria-controls`) membuka/menutup
  daftar halaman jenis alat di bawahnya. Subkategori aktif terbuka otomatis. Animasi tinggi 200 ms
  (mati bila `prefers-reduced-motion`).
- ≥ 1280 px: sidebar yang menempel saat digulir. < 1280 px: tombol "Kategori & subkategori" (menampilkan
  posisi saat ini) + panel dropdown (maks. 70vh, bisa digulir). Tutup dengan klik di luar, Escape (fokus kembali
  ke tombol), atau memilih tautan.
- Semua tautan ada di HTML server walaupun daftar tertutup (bisa dirayapi); saat tertutup tidak bisa difokus.
- Halaman brand: grup Kategori + daftar Brand.

## Urutan subkategori berdasarkan popularitas (`lib/data/subcategory-popularity.ts`)
- Bukan jumlah produk. Sumber: analisis pasar 2 Des 2026 (skor permintaan D 1–5 per produk, 2.391 produk Alat
  Laboratorium cocok seluruhnya). Skor subkategori = rata-rata D separuh produk teratas; seri → rata-rata D semua produk.
- Search Console (7 Sep–27 Nov 2026: 609 impresi, 33 klik untuk seluruh situs) terlalu kecil untuk dijadikan dasar.
  Data penjualan/RFQ/pencarian situs belum tersedia.
- Reagen belum punya skor → urutan ESTIMASI berdasarkan fungsi (dicatat di file).
- Halaman jenis alat di dalam subkategori diurutkan dengan metode yang sama (`TYPE_POPULARITY`).
- Memperbarui: ubah urutan nama di file tersebut. Subkategori baru otomatis di akhir (abjad).

## Footer
Isi footer ikut lebar `full` di halaman kategori & brand (`RouteContainer`), sejajar dengan navbar & katalog di 1920 px.

---

# Revisi lanjutan V (4 Des 2026, malam) - foto latar katalog, kantor cabang, Visi & Misi resmi

## Halaman katalog (`CollectionView.tsx`, `CatalogNavTree.tsx`)
- Pita atas kini memakai **foto latar + lapisan gelap**, pendekatan yang sama dengan hero Aktivitas:
  foto ruang pamer `public/images/artha-labs-hero.png` (juga dipakai hero Aktivitas) dikonversi ke
  `public/images/katalog-hero.webp` (1024 x 549 px, ±70 KB; PNG asli 782 KB), `next/image` `fill` +
  `object-cover` (tanpa distorsi), lapisan `hero-scrim` + `bg-brand-950/15`. Tanpa animasi zoom.
  Tinggi pita bertambah ±14 px; produk pertama tetap terlihat di layar pertama semua ukuran.
- Kontras teks di atas foto (diukur pada 8 ukuran layar, 3 halaman): minimal 8,1 : 1.
- Label navigasi: **KATEGORI** 13 px tebal `brand-900`, **SUBKATEGORI** 12 px tebal `brand-700`
  (sebelumnya 11 px semibold abu-abu), jarak bawah 10-12 px. Tetap `<p>` + `aria-labelledby`
  (bukan `<h2>`) agar struktur heading halaman tidak bertambah.
- Section **"Panduan terkait <kategori>"** DIHAPUS dari halaman katalog (kode, bukan CSS). Artikelnya tetap
  ada di /activity dan sitemap.

## Tentang Kami (`app/tentang-kami/page.tsx`, `lib/data/company-profile.ts`)
- Butir "Brand: Artha Labs (arthalabs.id)" dihapus.
- Lokasi kantor di panel identitas: **Kantor Pusat Parepare** dan **Kantor Cabang Bandung**
  (Jl. Sukabirus, Citeureup, Kec. Dayeuhkolot, Kabupaten Bandung, Jawa Barat 40257), masing-masing
  dengan tautan Google Maps.
- **Visi & Misi resmi** (teks persis dari pemilik, satu sumber di `company-profile.ts`): H2 "Visi & Misi",
  subjudul "ARAH DAN KOMITMEN KAMI", H3 Visi (kartu hijau tua), H3 Misi (daftar bernomor 1-5).
  Mekanisme draf/"sedang difinalkan" dihapus.
- Deskripsi hero yang dikosongkan pemilik tidak lagi menyisakan paragraf kosong (`PageHero`).

## Lokasi kantor - satu sumber (`lib/site.ts` -> `officeLocations`)
- Dipakai footer, Kontak (Informasi kontak + section Lokasi kantor dengan tombol "Buka di Google Maps"),
  Tentang Kami, dan JSON-LD Organization (`location`: dua Place; `address` tetap kantor pusat).
- Cabang: tanpa telepon, email, atau jam operasional sendiri (belum ada data resmi). Peta cabang = pencarian
  Google Maps berdasarkan teks alamat, tanpa koordinat perkiraan. Peta tersemat di Kontak tetap kantor pusat.

---

# Revisi lanjutan VI (6 Des 2026) - gambar kartu Beranda, foto kantor, paginasi Aktivitas

## Kartu kategori Beranda (`lib/data/home-categories.ts`, `CategoryBento.tsx`, `globals.css`)
- 12 gambar baru dari `public/images/card_beranda/` (PNG 1080 x 1080, latar transparan) dipakai 12 kartu:
  Alat Timbangan -> Timbangan, Autoclave -> Autoclave & Sterilisasi, Biosafety Cabinet Laminar Flow & Fume Hood ->
  Biosafety Cabinet & Fume Hood, Centrifuge -> Centrifuge, Mikropipet -> Mikropipet & Liquid Handling,
  Mikroskop -> Mikroskop, Oven & Alat Pemanas -> Oven & Alat Pemanas, pH Meter & Uji Air -> pH Meter & Uji Air,
  Preparasi Sampel -> Preparasi Sampel, Reagen Biologi Molekuler -> Reagen Biologi Molekuler,
  Stirrer Shaker Mixer -> Stirrer, Shaker & Mixer, Water Bath -> Water Bath.
- Yang ditampilkan: turunan WebP di `public/images/card_beranda/optimized/` (ruang transparan di sekeliling
  produk dipangkas, isi gambar tidak diubah; sisi terpanjang maks. 800 px; ±20-50 KB dari PNG 141-477 KB).
  PNG asli tetap di tempatnya.
- Kartu tanpa gambar baru tetap memakai gambar lama: Reagen, Spektrofotometer, Inkubator, Freeze Dryer & Chiller.
- Kotak gambar (`box`) disetel ulang per kartu; diuji di 8 lebar layar: tidak ada piksel produk yang menimpa judul
  kartu, dan 85-100% produk baru terlihat (sisanya sengaja keluar tepi kartu, gaya desain yang sama).
- Kartu "Kulkas & Freezer Lab" dihapus dari Beranda. Kartu "Katalog Alat Laboratorium" mengisi ruangnya
  (2 kolom di susunan 2 & 4 kolom, 3 kolom di 5 kolom). Halaman /alat-laboratorium/pendinginan-penyimpanan
  dan produknya TETAP ada.

## Tentang Kami
- Foto panel identitas: `/images/eksterior-kantor-artha.png` (foto pemilik, 1448 x 1086). Bingkai 4:3 = rasio asli,
  tidak ada bagian bangunan yang terpotong. `artha-labs-hero.png` tetap dipakai hero Aktivitas.

## Aktivitas - tanpa angka & paginasi (`ActivityGrid.tsx`, `ActivityListing.tsx`, `lib/activity-pagination.ts`)
- Angka jumlah tulisan di tab Semua/Insight/Panduan (dan di tab topik Panduan) dihapus.
- Paginasi 12 tulisan per halaman (bukan 9: grid 1/2/3/4 kolom, 12 selalu memenuhi baris). Menggantikan
  "Tampilkan lebih banyak" dan daftar tersembunyi.
- URL: `/activity` (halaman 1, + tulisan sorotan + kunjungan), `/activity/halaman/2..4` (dirender statis,
  canonical sendiri, masuk sitemap, kunjungan tidak diulang), `/activity/halaman/1` -> 308 `/activity`,
  nomor lain -> 404. Tampilan berfilter: `/activity?kategori=panduan&topik=...&q=...&halaman=2`
  (di browser, canonical tetap /activity, tidak di sitemap).
- Ganti kategori/topik/pencarian -> halaman 1; nomor halaman dijepit (tidak ada halaman kosong);
  kategori dengan <= 12 tulisan (Insight) tanpa paginasi. Pindah halaman berfilter menggulir ke awal daftar.
- `Pagination.tsx`: opsi baru `showDisabledEnds`, `compactLabels`, `onNavigate` (dipakai Aktivitas saja) dan
  cincin fokus keyboard untuk semua paginasi. Paginasi katalog tidak berubah selain cincin fokus.

---

# Revisi lanjutan VII (6 Des 2026) - hero Beranda dengan carousel foto

## Tata letak (`HomeHero.tsx`)
- Mengikuti referensi: teks di kiri di atas latar terang, foto di kanan dengan gradasi terang halus di tepi kiri
  foto, judul dua warna ("Jual" hijau tua, "Alat Laboratorium dan Reagen" hijau brand), dua tombol
  (Lihat Alat Laboratorium = hijau, Lihat Reagen = hijau sangat gelap). Warna tetap warna perusahaan.
- Foto TIDAK ditaruh di belakang teks: ketiga foto berisi orang, alat, dan papan nama hampir di seluruh lebarnya,
  sehingga teks di atasnya akan menutup bagian penting.
- >= 1280 px: foto mengisi 58% kanan (sampai tepi layar), teks di 42% kiri. Tinggi hero clamp(30rem, 33vw, 48rem)
  -> rasio kotak foto dekat rasio asli foto (±1,8:1). Bagian foto yang terlihat: 83-89% lebar di 1280 px,
  93-100% di 1440 px, 94-100% di 1920 px.
- < 1280 px: foto di atas (16:9 di ponsel, 2:1 mulai 640 px; 87-100% foto terlihat), kontrol di bawah foto,
  lalu teks. Di 1024 x 768 (tablet mendatar) H1 terlihat di bagian bawah layar, tombol perlu sedikit gulir.
- Teks (eyebrow, H1, paragraf, tombol) sama dengan sebelumnya; tidak ada klaim baru. Tetap satu H1.
- `.hero-scrim` / `.hero-zoom` tidak lagi dipakai hero Beranda, tetapi tetap di globals.css (dipakai PageHero
  dan CollectionView). Section Beranda lain dan urutannya tidak berubah.

## Foto
- Urutan: `/images/beranda-first-section-1.png` (1150x639), `-2.png` (1154x665), `-3.jpg` (2400x1286).
  Berkas ketiga memang .jpg (bukan .png), isinya sama dengan `about/building.jpg`. File tidak diubah/diganti nama.
- Hanya titik fokus crop (object-position) yang diatur per foto agar orang, alat, dan gedung tetap terlihat.
- Foto 1 `priority` (dipramuat, fetchpriority high, tidak lazy = elemen LCP); foto 2-3 lazy + prioritas rendah.
  next/image menyajikan versi WebP/AVIF sesuai ukuran layar (`sizes`: 58vw di >= 1280 px, 100vw di bawahnya).

## Carousel (`HeroCarousel.tsx`, komponen baru tanpa pustaka)
- LoopCarousel yang ada adalah deretan kartu bergeser tanpa tombol/titik, jadi tidak dipakai.
- Fade silang 700 ms (ease-in-out): slide baru memudar di atas slide lama yang tetap utuh -> tanpa kedip,
  tanpa layout shift. Ganti otomatis tiap 5 dtk, loop 1 -> 2 -> 3 -> 1 (dan mundur 1 -> 3).
- Satu timer saja, dibuat ulang setiap slide berganti (otomatis/manual) dan selalu dibersihkan; setelah klik,
  slide berikutnya tetap 5 dtk kemudian.
- Kontrol: Sebelumnya, 3 titik (aktif memanjang), Berikutnya, Jeda/Putar. Desktop: pil kecil di kanan bawah foto;
  < 1280 px: di bawah foto. Target sentuh 40 x 40 / 28 x 40 px, cincin fokus keyboard.
- Berhenti saat kursor di atas carousel, saat fokus keyboard di dalamnya, saat tab tidak aktif, dan dengan tombol
  Jeda. Klik mouse / tap tidak membuat carousel macet. Swipe kiri/kanan (>= 40 px, gerak vertikal diabaikan),
  panah kiri/kanan keyboard.
- prefers-reduced-motion: tidak berganti otomatis, tanpa animasi; tombol, titik, swipe tetap jalan; bisa Putar.
- Aksesibilitas: role region + aria-roledescription carousel/slide, aria-label tombol & titik, aria-current,
  alt deskriptif per foto, slide tersembunyi aria-hidden.

## Pengujian (harness SSR + Playwright Chrome, bukan `next build`)
- 38 uji perilaku lulus (urutan & loop, interval 5,0 dtk, transisi 0,7 dtk, tanpa celah saat fade/klik cepat,
  satu timer, pause hover/fokus/tab/jeda, reduced motion, swipe, keyboard, CLS 0 saat pergantian, CLS <= 0,0001
  saat load SSR, path/alt/prioritas gambar).
- 8 lebar (320-1920) + 115 lebar 300-2560 px: tanpa scroll horizontal, teks tidak menimpa foto, tombol & kontrol
  tidak keluar section. TypeScript (tsc strict) 0 error. `npm run lint` / `npm run build` belum dijalankan.

---

# Revisi lanjutan VIII (6 Des 2026) - hero: foto hanya otomatis & agak transparan

Menggantikan bagian "Carousel" dan "Kontrol" di revisi VII.
- Foto hanya berganti otomatis (fade 700 ms, tiap 5 dtk, loop 1 -> 2 -> 3 -> 1). Tombol sebelumnya/berikutnya,
  titik, tombol jeda, swipe, panah keyboard, dan berhenti saat kursor di atas foto DIHAPUS (permintaan pemilik).
  Di ponsel teks kini langsung di bawah foto (baris kontrol hilang, hero ±60 px lebih pendek).
- Foto dibuat agak transparan: lapisan putih 35% di atas foto (`bg-surface/35`, tidak menghalangi klik) agar
  teks hero lebih menonjol. Gradasi terang di tepi kiri foto (desktop) sedikit dilebarkan: clamp(4rem, 9vw, 9rem).
  Isi file foto tetap tidak diubah.
- Tetap: timer berhenti saat tab browser tidak aktif (hemat baterai, bukan kontrol pengunjung); pengunjung yang
  mengaktifkan "kurangi gerakan" di perangkatnya hanya melihat foto pertama (tanpa pergantian).
- Karena tidak ada kontrol lagi, atribut carousel (role region, aria-roledescription, aria-live) dihapus; foto
  yang tidak tampil tetap aria-hidden, alt tiap foto tetap.
- Catatan aksesibilitas: WCAG 2.2.2 meminta cara menjeda konten yang bergerak otomatis lebih dari 5 detik.
  Pergantian foto latar tanpa tombol jeda tidak memenuhi kriteria itu secara ketat; pengunjung dengan
  pengaturan "kurangi gerakan" tetap terlindungi.
- Uji (harness + Playwright Chrome): 20/20 lulus (urutan & loop, interval 5,0 dtk, tidak ada tombol di hero,
  lapisan 35% terpasang, tanpa kedip saat fade, hover & swipe tidak menghentikan/mengganti foto, tab tidak aktif
  berhenti & lanjut, reduced motion, CLS 0 saat pergantian, CLS <= 0,0001 saat load SSR). 8 lebar + 115 lebar
  300-2560 px tanpa overflow/tumpang tindih. tsc 0 error. `npm run lint` / `npm run build` belum dijalankan.

---

# Revisi lanjutan IX (6 Des 2026) - hero: foto penuh kiri-kanan, copywriting di tengah

Menggantikan tata letak teks kiri + foto kanan dari revisi VII/VIII. Perilaku slideshow revisi VIII tetap
(otomatis saja, 5 dtk, fade 700 ms, loop, tanpa tombol/titik/jeda/swipe).
- Foto memenuhi seluruh hero (kiri sampai kanan, atas sampai bawah) di semua ukuran layar, di belakang teks.
- Eyebrow, H1, paragraf, dan dua tombol rata tengah (lebar teks maks. 48rem). Tidak ada klaim baru.
  H1 kini "Distributor Alat Laboratorium dan Reagen" - suntingan pemilik di laptop (menggantikan "Jual"),
  dipertahankan.
- Tinggi hero: min. clamp(30rem, 62vw, 34rem) di ponsel, clamp(30rem, 45vw, 52rem) mulai 768 px
  (480 px di 768-1024, 576 px di 1280, 648 px di 1440, 832 px di 1920). Tombol hero terlihat tanpa gulir di
  semua 8 ukuran layar uji.
- Keterbacaan: lapisan putih merata 70% di ponsel (teks menutupi hampir seluruh foto) / 45% mulai 768 px,
  ditambah cahaya putih elips di tengah (mulai 768 px) di belakang teks yang memudar ke tepi, sehingga foto tetap
  jelas di sisi kiri-kanan. Warna teks dibuat lebih gelap: eyebrow brand-900, paragraf ink (sebelumnya
  brand-700 / ink-muted).
- Kontras diukur dari piksel latar sebenarnya di belakang setiap baris teks (3 foto x 8 lebar, persentil 1%
  piksel tergelap): eyebrow >= 6,46:1, paragraf >= 8,51:1, "Distributor" >= 7,95:1, judul hijau >= 3,83:1
  (teks besar, syarat 3:1). Semua memenuhi WCAG AA.
- Titik fokus crop: foto 1 & 2 mengikuti orang; foto 3 di ponsel menampilkan bagian tengah gedung (papan nama
  tidak di belakang judul), mulai 768 px menampilkan bagian bawah (yang terpotong langit) sehingga papan nama
  berada di atas eyebrow di >= 1024 px. Di 768 px papan nama gedung masih terlihat samar di dekat ujung judul.
- Uji (harness + Playwright Chrome): 22/22 lulus (perilaku revisi VIII + foto penuh selebar hero + teks tepat
  di tengah + lapisan terang tidak menghalangi klik; CLS 0 saat pergantian, <= 0,003 saat load SSR).
  115 lebar 300-2560 px: tanpa scroll horizontal, foto selalu penuh, teks di tengah, tidak ada teks/tombol
  terpotong. tsc 0 error. `npm run lint` / `npm run build` belum dijalankan.

---

# Revisi lanjutan X (7 Des 2026) - tombol CTA, kartu kategori lebih terang, hero ringkas, brand putih

## Hero (`HomeHero.tsx`, `HeroCarousel.tsx`) - menggantikan tata letak revisi IX
- Foto tidak lagi memenuhi hero. >= 1024 px: teks kiri, kartu foto kanan (±54% lebar konten, sudut 16 px,
  bayangan tipis). < 1024 px: teks rata tengah, lalu kartu foto (maks. 32rem) di bawahnya.
- Kartu foto berasio 9:5 (= rasio rata-rata ketiga foto) -> object-cover hanya memotong 0% / 3,6% / 3,5%
  dari satu sisi; tidak terdistorsi. Lapisan putih transparan (VIII/IX) dihapus karena foto tidak lagi di
  belakang teks - foto tampil jernih.
- Latar hero: hijau sangat muda (brand-50) yang memudar ke putih, menyambung ke section brand tanpa garis.
- Luas foto dibanding revisi IX: 29% (1280 & 1440 px), 21% (1920), 27% (1024), 39% (768), 31% (375).
  Tinggi hero: 477 px (1280), 522 px (1440, sebelumnya 648), 561 px (1920, sebelumnya 832), 528 px (1024).
  Di ponsel/tablet hero lebih tinggi daripada IX (759 px di 375, 681 px di 768) karena teks tidak lagi
  menumpuk di atas foto; tombol CTA tetap terlihat tanpa gulir.
- Carousel: 3 foto (urutan sama), otomatis 5 dtk, fade 700 ms, loop. Tombol Sebelumnya/Berikutnya + titik
  DIKEMBALIKAN (permintaan revisi X), di bawah foto (tidak menutupi foto). Tetap tanpa tombol jeda, tanpa
  swipe, tidak berhenti saat hover (revisi VIII). Satu timer, direset setiap klik. Berhenti saat tab tidak
  aktif; reduced motion = tanpa autoplay.

## Tombol CTA hero
- Sama ukuran: tinggi 48 px, padding 24 px, teks 15 px semibold, sudut 16 px, sama lebar (grid kolom setara),
  teks tidak pernah patah. Ikon panah kecil (bergeser 2 px saat hover).
- "Lihat Alat Laboratorium" = primary: brand-600 (30 118 84), teks putih 5,6:1, hover brand-700, bayangan
  hijau tipis. "Lihat Reagen" = outline: putih, garis brand-600 70%, teks brand-700 7,6:1, hover brand-50.
- Fokus keyboard: cincin brand-500 2 px + offset. URL tetap /alat-laboratorium dan /reagen.
- < 640 px bertumpuk selebar konten (maks. 22rem); 640-1023 & >= 1280 px berdampingan; 1024-1279 px
  bertumpuk (kolom teks terlalu sempit untuk dua tombol tanpa teks patah).

## Kartu kategori (`CategoryBento.tsx` - TONE; nama tone di data tidak diubah)
- green: brand-100 (214 238 226) + garis brand-200 (sebelumnya brand-700 hijau tua)
- deep: brand-200 70% (±200 230 215) + garis brand-300 40% (sebelumnya brand-900)
- tint (pH Meter & Uji Air, Timbangan): brand-400 12% (±233 244 239) + garis brand-400 30%
  (sebelumnya brand-600 8% yang terlihat keabu-abuan)
- mint & white: tetap. photo (Reagen): gradasi putih dari kiri (sebelumnya hijau sangat tua), judul hijau tua.
- cta (Katalog Alat Laboratorium): brand-600 solid (sebelumnya gradasi brand-950), teks putih.
- Semua judul kartu hijau tua (brand-900) dengan kontras 9,7-12,9:1; judul/subjudul kartu Reagen di atas
  foto >= 9,9:1 (diukur dari piksel). Layout grid, gambar, posisi gambar, dan tautan tidak berubah.

## Section brand & jarak
- `BrandMarquee`: latar putih (sebelumnya surface-muted + garis bawah), padding 20/16 px (24/20 px di
  >= 1024). Logo, tautan, dan marquee tidak berubah.
- `HomeCategories`: padding atas 16/20/24 px (sebelumnya 24/28/36).
- Jarak terukur: kontrol carousel -> judul brand 56 px (>= 1280), 44-48 px (ponsel/tablet); logo -> kartu
  32-44 px.

## Pengujian (harness SSR + Playwright Chrome, bukan `next build`)
- 37/37 uji: carousel (urutan & loop, 5 dtk, fade 0,7 dtk, rasio 9:5 tanpa distorsi, tombol & titik & loop
  mundur, satu timer setelah klik beruntun, tanpa kedip, tab tidak aktif, keyboard, reduced motion, CLS 0
  saat pergantian, <= 0,0001 saat load SSR), CTA (URL, ukuran sama, kontras, ikon, hover, fokus, navigasi),
  kartu (tidak ada latar gelap selain kartu ajakan, kontras judul, 17 tautan unik, grid 5 kolom tetap),
  brand (latar putih tanpa abu-abu, 9 logo tampil & tertaut, marquee berjalan).
- 117 lebar 300-2560 px: tanpa scroll horizontal, tombol 48 px sama lebar tidak patah/bertabrakan, rasio
  foto tetap, teks tidak menempel/menimpa foto, kontrol di dalam hero. tsc strict 0 error.
  `npm run lint` / `npm run build` belum dijalankan.

---

# Revisi lanjutan XI (7 Des 2026) - hero kembali ke tata letak IX, kartu hijau tua lembut

## Hero (`HomeHero.tsx`, `HeroCarousel.tsx`)
- Tata letak revisi IX DIKEMBALIKAN: foto penuh kiri-kanan & atas-bawah hero, teks rata tengah di atas foto,
  lapisan putih 70% (ponsel) / 45% + cahaya elips tengah (>= 768 px), tinggi clamp(30rem,62vw,34rem) /
  clamp(30rem,45vw,52rem), titik fokus foto, eyebrow brand-900, paragraf ink, H1 "Distributor ...".
- DIPERTAHANKAN dari revisi X: desain kedua tombol CTA (brand-600 + outline, 48 px, sudut 16 px, panah,
  hover/fokus, sama lebar, URL tetap) dan tombol Sebelumnya/Berikutnya + titik.
- Kontrol carousel kini pil putih kecil melayang di bawah-tengah foto (Sebelumnya - 3 titik - Berikutnya).
  Agar tidak menempel tombol CTA, padding bawah teks 88/96 px (atas tetap 56/64 px). Akibatnya hero di ponsel
  ±40 px lebih tinggi daripada IX (320: 624, 375: 598, 430: 537 px); >= 768 px tinggi sama persis dengan IX
  (480 / 576 / 648 / 832 px di 768-1024 / 1280 / 1440 / 1920).
- Mekanisme carousel tidak berubah (5 dtk, fade 700 ms, loop, satu timer, tab tidak aktif berhenti,
  reduced motion tanpa autoplay, tanpa tombol jeda/swipe/hover-pause). Teknis: wadah foto `isolate` agar
  z-index slide tidak menimpa teks; pil kontrol z-20 di atas teks.

## Kartu kategori (`CategoryBento.tsx` TONE)
- Kembali ke hijau tua, lebih lembut dari sebelumnya (tanpa teal):
  green #1E6B4E (hover #195E44) - sebelumnya brand-700 #165F44; deep #175440 (hover #134836) - sebelumnya
  brand-900 #0B3929. Kartu Reagen: gradasi #175440 95% -> 80% -> 25% di atas foto (sebelumnya brand-950).
  Kartu ajakan Katalog: gradasi #175440 -> #1E6B4E (sebelumnya brand-950). Tint (pH Meter, Timbangan):
  hijau brand transparan 9% + garis 20%. Mint & putih tetap. Panah emas di kartu hijau tua.
- Kontras judul putih 6,4:1 (#1E6B4E) dan 8,8:1 (#175440); kartu Reagen diukur dari piksel foto: judul
  >= 6,8:1, subjudul >= 4,6:1 di 8 lebar.

## Pengujian (harness SSR + Playwright Chrome, bukan `next build`)
- 39/39 uji (carousel, CTA, kartu, brand) + kontras teks hero 96/96 lolos (3 foto x 8 lebar; terburuk:
  eyebrow 6,37, paragraf 8,61, "Distributor" 7,27, judul hijau 3,6 - teks besar, syarat 3).
- 117 lebar 300-2560 px: tanpa scroll horizontal, foto penuh, teks di tengah, tombol 48 px sama lebar tidak
  patah, tombol tidak menempel pil kontrol. tsc 0 error. `npm run lint` / `npm run build` belum dijalankan.
