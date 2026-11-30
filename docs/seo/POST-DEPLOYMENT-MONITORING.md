# Pemantauan Setelah Deploy Phase 2

Hari 0 = tanggal deploy Phase 2 (isi di `SEO-CHANGELOG.md`). Angka pembanding:
`SEO-PERFORMANCE-BASELINE.json` dan `laporan/seo-inventory-2026-11-30.*`.

Larangan selama pemantauan: tidak Request Indexing massal, tidak menghapus-mengirim ulang
sitemap berulang, tidak mengubah slug, tidak menarik kesimpulan dari tayangan < 100.

## Hari 0 (hari deploy)

- [ ] `npm run typecheck`, `npm run lint`, `npm run build` lulus sebelum deploy.
- [ ] `npm run seo:audit` dan `npm run seo:test` lulus.
- [ ] Setelah deploy: `npm run seo:crawl` — 0 CRITICAL/ERROR; catat kode 301/308 di `hostChecks`.
- [ ] Buka `https://arthalabs.id/sitemaps/index.xml` dan satu file segmen (mis. `produk-biobase.xml`) — XML valid, URL apex.
- [ ] Cek manual: halaman DLAB TopPette menampilkan tabel perbandingan; halaman Acetonitrile menampilkan `1.00030 / 100030`; cari "sentrifuge" di `/artha-labs` memberi hasil.
- [ ] GA4 DebugView: buka satu produk → `view_item` muncul.
- [ ] Search Console: kirim `https://arthalabs.id/sitemap.xml` dan `https://arthalabs.id/sitemaps/index.xml`; hapus entri `https://www.arthalabs.id/sitemap.xml`. Sekali saja.
- [ ] URL Inspection manual (≤ 10): beranda, `/artha-labs`, 3 kategori, `/brand`, landing microwave digestion, 2 artikel pilot.

## Hari 7

- [ ] Sitemaps: status "Berhasil", jumlah URL ditemukan per segmen.
- [ ] `npm run seo:gsc -- inspect --limit 1800` (bila kredensial siap) — mulai antrean P0.
- [ ] Crawl stats: tidak ada lonjakan 4xx/5xx.

## Hari 14

- [ ] Inspeksi P1 berjalan (±1.800/hari) sampai seluruh produk punya status.
- [ ] `npm run seo:gsc -- inventory ...` → bandingkan kelas status dengan baseline.
- [ ] Pengindeksan per sitemap segmen: catat rasio terindeks tiap brand.

## Hari 28

- [ ] `npm run seo:gsc -- performance --days 28` + `baseline`.
- [ ] Evaluasi pilot metadata (5 URL) vs pembanding: tayangan, CTR, posisi. Catat di changelog; batalkan bila tidak membaik.
- [ ] Ekspor contoh URL "Di-crawl – tidak diindeks" → antrean enrichment.

## Hari 60

- [ ] Rasio terindeks/diketahui per segmen dibanding hari 14.
- [ ] Brand dengan rasio terendah → prioritas enrichment konten & tautan dari artikel.
- [ ] Tinjau peluang backlink yang sudah dikerjakan pemilik.

## Hari 90

- [ ] Baseline 90 hari baru (`performance --days 90`), bandingkan dengan Sep–Nov 2026.
- [ ] Core Web Vitals: apakah data CrUX sudah tersedia.
- [ ] Putuskan rencana konten kuartal berikutnya (CONTENT-ROADMAP.md).

## Ambang tindakan

| Gejala | Tindakan |
|---|---|
| Halaman P0 masih DISCOVERED_NOT_INDEXED > 28 hari | Tambah tautan kontekstual dari artikel/landing yang sudah terindeks; periksa isi |
| CRAWLED_NOT_INDEXED pada produk | Enrichment dari datasheet resmi; tabel seri sudah otomatis |
| Lonjakan 404/5xx di Crawl Stats | Jalankan `seo:crawl`, perbaiki sebelum hal lain |
| CANONICAL_MISMATCH | Samakan canonical, tautan internal, sitemap |
| Penurunan tayangan > 50% minggu-ke-minggu | Cek changelog & berita pembaruan Google sebelum mengubah apa pun |
