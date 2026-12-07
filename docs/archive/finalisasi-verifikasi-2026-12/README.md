# Finalisasi daftar verifikasi Alat Laboratorium — Desember 2026

Peninjauan ulang 368 produk berstatus "Dipertahankan – perlu verifikasi" dari `docs/archive/penyederhanaan-alat-lab-2026-12/` dengan aturan pemilik (urutan prioritas):

1. Regulasi: alat kesehatan / IVD di luar fokus Alat Laboratorium & Reagen → hapus; status belum jelas → Verifikasi Regulasi (tetap tayang, tanpa klaim medis).
2. Permintaan tinggi (D ≥ 4) → pertahankan walau impor, lead time, berat, atau perlu instalasi (strategi Special Order/Project-Based).
3. Permintaan rendah/sedang + logistik sangat berat → hapus bila datanya kuat.
4. Lead time impor bukan alasan hapus.
5. Data belum cukup → Verifikasi Lanjutan.

## Hasil

| Keputusan | Jumlah |
|---|---|
| Dipertahankan | 210 |
| Dihapus | 113 |
| — alat kesehatan / IVD | 67 (30 analyzer klinik manusia, 34 peralatan bank darah/transfusi, meja operasi, sterilisator plasma instrumen medis, washer disinfector instrumen medis) |
| — logistik/infrastruktur | 46 (34 alat ≥300 kg pada model terkecil atau tinggi ≥2 m, 11 panel cleanroom & sistem IPAL, 1 BSC kelas II B2 berducting) |
| Verifikasi Lanjutan | 45 (23 otomasi histopatologi, 2 flow cytometer, 8 analyzer veteriner, 7 disinfeksi udara/ruangan, 3 climate chamber tanpa data berat, 1 pengolah limbah medis, 1 lemari RFID rumah sakit) |

Alat Laboratorium aktif: 2.504 → 2.391. Total katalog: 2.501 (Reagen 110 tidak berubah).

## Ambang logistik
"Sangat berat" = berat bersih **model terkecil** dalam entri ≥ 300 kg (butuh forklift/pallet lifter) atau dimensi luar ≥ 2 m. Entri seri yang model kecilnya masih wajar tidak dihapus (spesifikasi produk tidak diubah); model besar cukup ditangani sebagai Special Order.

## Dasar regulasi
- Definisi alkes Kemenkes mencakup desinfeksi alat kesehatan dan pengujian in vitro spesimen tubuh manusia, termasuk darah donor untuk kesesuaian dengan penerima (Permenkes 62/2017; KMK 1337/2022).
- Peralatan bank darah: intended use pabrik khusus transfusi; di luar negeri diregulasi sebagai alat medis (plasma thawer kelas IIa EU, platelet agitator kelas I FDA). Nomor izin edar per produk di Regalkes belum dicek.
- Mikrotom & peralatan histologi umum dipertahankan: dipakai juga di lab riset (mis. layanan mikrotom BRIN) — jangan dipasarkan dengan klaim diagnostik.

## Isi folder
- `keputusan-final-368.csv` — keputusan, alasan, bukti, strategi pengadaan, berat/dimensi, URL untuk setiap produk.
- `produk-dihapus.csv`, `verifikasi-lanjutan.csv`.
- `cadangan-produk-dihapus.json` — objek produk + teks TypeScript asli (cara pulih sama dengan tahap 1).
- `aset-produk-dihapus.csv`, `pindahkan-aset-tidak-terpakai.ps1` (106 file tidak terpakai; 3 masih dipakai produk lain).

## URL
113 URL → 410 lewat `REMOVED_PRODUCT_PATHS_2026_12_B` di `src/lib/data/removed-products.ts`. Tanpa redirect 301 (tidak ada pengganti setara).

## Wajib sebelum deploy
`npm run typecheck && npm run lint && npm run build` (belum dijalankan di lingkungan Claude).
