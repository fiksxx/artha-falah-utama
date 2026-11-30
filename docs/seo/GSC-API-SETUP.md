# Setup Google Search Console API (read-only)

Untuk `npm run seo:gsc -- performance | sitemaps | inspect | inventory`. Perintah `import`
dan `baseline` **tidak** memerlukan API (cukup file ekspor dari UI Search Console).

> Aman: scope yang dipakai hanya `https://www.googleapis.com/auth/webmasters.readonly`.
> Skrip tidak bisa mengirim sitemap, meminta pengindeksan, atau mengubah properti.

## Aturan kredensial (wajib)

- Simpan file kunci **di luar** folder project, mis. `C:\rahasia\gsc-arthalabs.json`.
- Jangan commit, jangan kirim lewat chat/email, jangan tempel ke kode.
- Jangan beri awalan `NEXT_PUBLIC_`, jangan daftarkan di Vercel (website tidak butuh).
- Token akses hanya ada di memori proses; tidak ditulis ke checkpoint atau log.
- `.gitignore` sudah menolak `.seo-cache/`, `*service-account*.json`, `*gsc-credentials*.json`.

## Opsi A — Service account (disarankan untuk otomatisasi)

1. Google Cloud Console → buat/ pilih project → **APIs & Services → Library** → aktifkan
   **Google Search Console API**.
2. **IAM & Admin → Service Accounts → Create**. Tidak perlu peran (role) project.
3. Buka service account → **Keys → Add key → JSON**. Simpan file di luar project.
4. Search Console → properti `arthalabs.id` → **Setelan → Pengguna dan izin → Tambahkan
   pengguna** → email service account (`...@...iam.gserviceaccount.com`) → izin **Terbatas**.
5. Di `.env.local` (tidak ikut commit):

   ```env
   GSC_SITE_URL="sc-domain:arthalabs.id"
   GSC_SERVICE_ACCOUNT_FILE="C:\\rahasia\\gsc-arthalabs.json"
   ```

## Opsi B — OAuth pengguna (refresh token)

1. Aktifkan Search Console API seperti di atas.
2. **APIs & Services → Credentials → Create credentials → OAuth client ID** (Desktop app).
3. Dapatkan refresh token dengan scope `webmasters.readonly`, mis. lewat OAuth 2.0 Playground
   (centang "Use your own OAuth credentials"), login dengan akun Google pemilik properti.
   **Jangan** memberikan password akun Google ke siapa pun, termasuk ke asisten AI.
4. `.env.local`:

   ```env
   GSC_SITE_URL="sc-domain:arthalabs.id"
   GSC_OAUTH_CLIENT_ID="..."
   GSC_OAUTH_CLIENT_SECRET="..."
   GSC_OAUTH_REFRESH_TOKEN="..."
   ```

Properti URL-prefix (bukan Domain)? Pakai `GSC_SITE_URL="https://arthalabs.id/"`.

## Kuota (dicek 30 Nov 2026, developers.google.com/webmaster-tools/limits)

| API | Batas |
|---|---|
| URL Inspection | 2.000 kueri/hari dan 600/menit **per properti** |
| Search Analytics | 1.200 kueri/menit per properti dan per pengguna (+ load quota) |
| Lainnya (Sitemaps) | 20/detik, 200/menit per pengguna |

Skrip: jeda minimum 1 dtk antarpermintaan (`GSC_MIN_INTERVAL_MS`), mundur eksponensial pada
429/5xx (menghormati `Retry-After`), berhenti total bila kuota **harian** habis, anggaran
inspeksi default 1.800/hari (sisakan ruang untuk inspeksi manual di UI). Hari kuota dihitung
menurut waktu Pasifik.

## Pemakaian

```bash
# Tanpa API: ekspor UI -> JSON -> baseline
npm run seo:gsc -- import --performance Performa.xlsx --coverage Pengindeksan.xlsx --crawl Statistik-crawl.xlsx --out docs/seo/data/gsc-export-YYYY-MM-DD.json
npm run seo:gsc -- baseline --from docs/seo/data/gsc-export-YYYY-MM-DD.json

# Dengan API
npm run seo:gsc -- sitemaps
npm run seo:gsc -- performance --days 28
npm run seo:gsc -- performance --days 90
npm run seo:gsc -- inspect --limit 200 --from docs/seo/data/gsc-export-YYYY-MM-DD.json
npm run seo:gsc -- inventory --crawl seo-crawl.json --from docs/seo/data/gsc-export-YYYY-MM-DD.json --out docs/seo/laporan/seo-inventory-YYYY-MM-DD

# Contoh URL per alasan (tombol Ekspor di halaman alasan Coverage)
npm run seo:gsc -- inventory --crawl seo-crawl.json --examples "Di-crawl - saat ini tidak diindeks=crawled.csv" --examples "Ditemukan - saat ini tidak diindeks=discovered.csv"
```

`inspect` menyimpan checkpoint di `.seo-cache/gsc-inspection.json` setelah **setiap** URL.
Ctrl+C aman; jalankan lagi untuk melanjutkan. URL yang diperiksa < 30 hari dilewati
(`--max-age`), kecuali statusnya bermasalah (diperiksa ulang setelah 14 hari, `--recheck`).

Urutan antrean: beranda & halaman utama → landing kategori/brand/subkategori/jenis → artikel
→ produk (yang sudah punya tayangan dan skor konten lebih tinggi lebih dulu) → paginasi.

## Uji

`npm run seo:test` — 13 uji (klasifikasi, antrean, segmentasi, MinHash, pembaca XLSX, klien
dengan server tiruan: JWT service account diverifikasi tanda tangannya, paginasi 25.000 baris,
retry 429 + `Retry-After`, kuota harian, tanpa kredensial, checkpoint & resume CLI).

## Pemecahan masalah

| Pesan | Penyebab |
|---|---|
| `Kredensial Search Console belum diatur` | Variabel env belum ada / `.env.local` tidak terbaca |
| `403 User does not have sufficient permission` | Email service account belum ditambahkan ke properti, atau `GSC_SITE_URL` salah format |
| `Kuota habis ... Queries per day` | Tunggu reset tengah malam waktu Pasifik (±14.00–15.00 WIB) |
| `invalid_grant` | Refresh token dicabut/kedaluwarsa, atau jam komputer tidak sinkron |
