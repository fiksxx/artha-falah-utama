#!/usr/bin/env node
/**
 * UNDUH GAMBAR PRODUK RESMI BIOBASE
 * ================================
 *
 * Mengunduh foto produk resmi BIOBASE ke folder aset website, sesuai path
 * yang sudah tercantum pada data produk di src/lib/data/products.ts:
 *
 *   - Foto produk  -> public/images/products/product-<id>.jpg
 *
 * Brosur PDF sengaja tidak diunduh.
 *
 * Daftar URL sumber ada di scripts/data/biobase-*-assets.json, satu file per
 * kategori hasil scraping halaman resmi https://www.biobase.com:
 *   - biobase-clinical-assets.json      (Clinical Analytical Instruments)
 *   - biobase-disinfection-assets.json  (Disinfection and Sterilization Equipments)
 *
 * CARA PAKAI (dari folder root proyek):
 *   node scripts/download-biobase-assets.mjs                 # gambar semua kategori
 *   node scripts/download-biobase-assets.mjs --force         # timpa file yang sudah ada
 *   node scripts/download-biobase-assets.mjs disinfection    # hanya manifest yang namanya memuat kata ini
 *
 * Tidak butuh dependensi tambahan (memakai fetch bawaan Node 18+).
 * File yang sudah ada dilewati, jadi skrip aman dijalankan ulang bila
 * koneksi sempat terputus.
 */
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = path.join(ROOT, "scripts", "data");

const argv = process.argv.slice(2);
const args = new Set(argv.filter((a) => a.startsWith("--")));
const filters = argv.filter((a) => !a.startsWith("--"));
const FORCE = args.has("--force");
const CONCURRENCY = 4;
const RETRIES = 3;

const manifestFiles = (await readdir(DATA_DIR))
  .filter((f) => /^biobase-.+-assets\.json$/.test(f))
  .filter((f) => !filters.length || filters.some((k) => f.includes(k)))
  .sort();
if (!manifestFiles.length) {
  console.error(`Tidak ada manifest biobase-*-assets.json yang cocok di ${DATA_DIR}`);
  process.exit(1);
}

const manifests = await Promise.all(
  manifestFiles.map(async (f) => JSON.parse(await readFile(path.join(DATA_DIR, f), "utf8"))),
);

const jobs = manifests.flatMap((manifest) =>
  manifest.products.filter((p) => p.image?.url).map((p) => ({ kind: "image", label: p.id, ...p.image })),
);

const exists = async (file) => {
  try {
    return (await stat(file)).size > 0;
  } catch {
    return false;
  }
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function download(job) {
  const target = path.join(ROOT, job.file);
  if (!FORCE && (await exists(target))) return "skip";

  for (let attempt = 1; attempt <= RETRIES; attempt += 1) {
    try {
      const res = await fetch(job.url, {
        headers: { "User-Agent": "Mozilla/5.0 (asset sync arthalabs)", Referer: "https://www.biobase.com/" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const type = res.headers.get("content-type") ?? "";
      const buf = Buffer.from(await res.arrayBuffer());

      // Validasi: pastikan yang diterima benar-benar JPG/PNG, bukan halaman error.
      const isJpg = buf[0] === 0xff && buf[1] === 0xd8;
      const isPng = buf[0] === 0x89 && buf[1] === 0x50;
      if (job.kind === "image" && !(isJpg || isPng)) throw new Error(`bukan gambar (${type})`);
      if (buf.length < 5 * 1024) throw new Error(`file terlalu kecil (${buf.length} B)`);

      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, buf);
      return `ok ${(buf.length / 1024).toFixed(0)} KB`;
    } catch (err) {
      if (attempt === RETRIES) throw err;
      await sleep(1000 * attempt);
    }
  }
}

const failed = [];
let done = 0;
let skipped = 0;
const queue = [...jobs];

async function worker() {
  while (queue.length) {
    const job = queue.shift();
    try {
      const result = await download(job);
      if (result === "skip") skipped += 1;
      else done += 1;
      console.log(`[${job.kind}] ${job.label}: ${result}`);
    } catch (err) {
      failed.push({ ...job, error: String(err.message ?? err) });
      console.error(`[${job.kind}] ${job.label}: GAGAL - ${err.message ?? err}`);
    }
  }
}

console.log(`Mengunduh ${jobs.length} file dari ${manifestFiles.length} manifest:`);
for (const m of manifests) console.log(` - ${m.source}`);
console.log("");
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

console.log(`\nSelesai: ${done} diunduh, ${skipped} sudah ada, ${failed.length} gagal.`);
if (failed.length) {
  console.log("\nFile yang gagal (jalankan ulang skrip untuk mencoba lagi):");
  for (const f of failed) console.log(` - ${f.file}  <-  ${f.url}  (${f.error})`);
  process.exitCode = 1;
}
