import { Container } from "@/components/layout/Container";
import { CategoryBento } from "@/components/sections/CategoryBento";

/**
 * Beranda - kartu kategori produk (Desember 2026).
 *
 * Grid asimetris (CategoryBento); setiap kartu membuka landing page
 * kategori/subkategori/jenis yang sudah ada.
 *
 * Revisi 4 Des 2026 (sore), atas permintaan pemilik:
 *   - judul "Kategori Produk" dan kalimat pengantarnya dihapus, sehingga grid
 *     langsung menyambung section "Brand yang kami sediakan" di atasnya;
 *   - daftar "Jenis alat populer" di bawah grid dihapus. Halaman jenis alat
 *     tetap ada dan tetap tertaut dari kartu grid serta navigasi katalog.
 *
 * Revisi X (7 Des 2026): jarak atas dirapatkan (section brand di atasnya kini
 * putih, tanpa garis batas) dan warna kartu dibuat lebih terang (CategoryBento).
 *
 * Tanpa judul yang terlihat, pembaca layar tetap mengenali bagian ini lewat
 * landmark <nav aria-label="Kategori produk"> milik CategoryBento.
 */
export function HomeCategories() {
  return (
    <section id="kategori" className="bg-surface pb-[3.25rem] pt-4 sm:pt-5 lg:pb-20 lg:pt-6">
      <Container width="wide">
        <CategoryBento />
      </Container>
    </section>
  );
}
