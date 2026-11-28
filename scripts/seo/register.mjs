/**
 * Pemuat modul untuk scripts/seo/*.ts tanpa dependency tambahan.
 *
 * Node >= 22.18 bisa menjalankan TypeScript langsung (type stripping). File
 * ini hanya menambahkan dua hal yang dipakai kode situs:
 *   1. alias "@/..." -> "src/..." (sama dengan tsconfig.json)
 *   2. impor tanpa ekstensi -> mencoba .ts lalu /index.ts
 *
 * Dipakai lewat: node --import ./scripts/seo/register.mjs scripts/seo/audit.ts
 */
import { register } from "node:module";

const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 18)) {
  console.error(
    `Validator SEO butuh Node.js >= 22.18 (terpasang: ${process.versions.node}). ` +
      "Perbarui Node.js, lalu jalankan lagi `npm run seo:audit`.",
  );
  process.exit(1);
}

register("./resolve-hook.mjs", import.meta.url);
