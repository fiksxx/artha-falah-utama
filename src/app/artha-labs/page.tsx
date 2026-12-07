import { permanentRedirect } from "next/navigation";

import { CATALOG_PATH } from "@/lib/catalog";

/**
 * /artha-labs - BUKAN LAGI KATALOG GABUNGAN (revisi 4 Des 2026)
 * ============================================================
 *
 * Pemilik tidak ingin ada halaman yang menampilkan seluruh produk dari semua
 * kategori sekaligus. Setiap kategori kini punya halaman sendiri
 * (/alat-laboratorium, /reagen, /<kategori>/<subkategori>, /brand/<brand>).
 *
 * Pengalihan utama (308, termasuk pemetaan URL lama ber-parameter seperti
 * /artha-labs?kategori=reagen&subkategori=reagen-analitik) dilakukan di
 * src/middleware.ts sebelum halaman ini sempat dirender. File ini hanya jaring
 * pengaman bila middleware tidak berjalan: tetap mengalihkan permanen ke
 * kategori utama Alat Laboratorium.
 *
 * Halaman detail produk /artha-labs/<slug> TIDAK terpengaruh.
 */
export default function ArthaLabsRedirect(): never {
  permanentRedirect(CATALOG_PATH);
}
