#!/usr/bin/env node
/**
 * OPTIMASI GAMBAR LOKAL - ARTHA LABS (Desember 2026)
 * ==================================================
 *
 * Membuat varian WebP siap saji untuk SETIAP gambar raster (png/jpg/jpeg/webp)
 * di folder public/, sesuai standar di src/lib/image-profiles.json, ke:
 *
 *   public/_img/<path asli>.w<lebar>.webp
 *   contoh: public/images/products/product-01.png
 *        -> public/_img/images/products/product-01.png.w320.webp
 *           public/_img/images/products/product-01.png.w640.webp
 *           public/_img/images/products/product-01.png.w960.webp
 *
 * src/lib/image-loader.ts mengarahkan next/image ke file-file ini, sehingga
 * Vercel tidak lagi melakukan transformasi gambar (/_next/image).
 *
 * - File ASLI TIDAK PERNAH diubah atau dihapus (tetap dipakai untuk URL
 *   gambar di structured data, Open Graph, dan indeks Google Images).
 * - Rasio asli dipertahankan, tidak pernah diperbesar, transparansi (alpha)
 *   dipertahankan, orientasi EXIF diterapkan, profil warna dikonversi ke sRGB.
 * - Inkremental: gambar yang isi (hash SHA-1) dan standarnya tidak berubah
 *   tidak diproses ulang. Hasil disimpan juga di .next/cache/images-optimizer/
 *   (folder cache yang dipertahankan Vercel antar-build), sehingga build
 *   berikutnya cukup menyalin, tidak meng-encode ulang.
 *
 * CARA PAKAI (dari folder root proyek):
 *   npm run images:optimize           buat/perbarui varian (otomatis juga
 *                                     dijalankan sebelum `npm run dev` dan
 *                                     `npm run build`)
 *   npm run images:report             audit: jumlah, ukuran, gambar terbesar,
 *                                     duplikat, ekstensi tidak sesuai isi,
 *                                     gambar yang tidak dirujuk kode
 *   npm run images:backup             salin semua gambar asli ke
 *                                     image-backups/originals-YYYY-MM-DD/
 *   node scripts/optimize-images.mjs --force   paksa encode ulang semua
 *
 * Kode keluar 1 bila ada gambar yang gagal diproses (build dihentikan,
 * daripada men-deploy halaman dengan gambar rusak).
 *
 * Butuh paket `sharp` - sudah terpasang sebagai dependensi Next.js 15
 * (lihat package-lock.json), tidak perlu instal tambahan.
 */
import { createHash } from "node:crypto";
import { copyFile, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { cpus } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const CONFIG_PATH = path.join(ROOT, "src", "lib", "image-profiles.json");
const CACHE_DIR = path.join(ROOT, ".next", "cache", "images-optimizer");
const MANIFEST_PATH = path.join(CACHE_DIR, "manifest.json");
const RASTER = /\.(png|jpe?g|webp)$/i;
/** Folder di public/ yang tidak berisi gambar situs (dilewati). */
const SKIP_DIRS = new Set(["brochures"]);
/** Folder yang path gambarnya disusun dinamis di kode (activity-NN.png, kunjungan/<brand>/visit-NNN.png). */
const DYNAMIC_DIRS = ["/images/activities/", "/images/kunjungan/"];

const args = new Set(process.argv.slice(2));
const FORCE = args.has("--force");
const REPORT = args.has("--report");
const BACKUP = args.has("--backup");
const QUIET = args.has("--quiet");

const config = JSON.parse(await readFile(CONFIG_PATH, "utf8"));
const OUT_DIR = path.join(PUBLIC_DIR, config.outputDir);
const log = (...m) => (QUIET ? undefined : console.log(...m));
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;

/** Path publik ("/images/x.png") -> profil yang berlaku (sama dengan loader). */
const profileFor = (publicPath) => config.profiles.find((p) => publicPath.startsWith(p.match));
/** HARUS sama dengan src/lib/image-loader.ts. */
const variantPath = (publicPath, width) => `${publicPath}.w${width}.webp`;

async function walk(dir, base = "") {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!base && (entry.name === config.outputDir || SKIP_DIRS.has(entry.name))) continue;
      out.push(...(await walk(path.join(dir, entry.name), rel)));
    } else if (RASTER.test(entry.name)) {
      out.push(`/${rel}`);
    }
  }
  return out;
}

async function pool(items, size, fn) {
  let next = 0;
  const workers = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      await fn(items[i], i);
    }
  });
  await Promise.all(workers);
}

const sources = (await walk(PUBLIC_DIR)).sort();

/* ------------------------------------------------------------------ BACKUP */
if (BACKUP) {
  const stamp = new Date().toISOString().slice(0, 10);
  const dest = path.join(ROOT, "image-backups", `originals-${stamp}`);
  let bytes = 0;
  for (const src of sources) {
    const to = path.join(dest, src);
    await mkdir(path.dirname(to), { recursive: true });
    await copyFile(path.join(PUBLIC_DIR, src), to);
    bytes += (await stat(to)).size;
  }
  console.log(`Backup ${sources.length} gambar asli (${mb(bytes)}) -> ${path.relative(ROOT, dest)}`);
  process.exit(0);
}

const { default: sharp } = await import("sharp").catch(() => {
  console.error(
    "[images] Paket 'sharp' tidak ditemukan. Jalankan `npm install` (sharp ikut terpasang bersama Next.js).",
  );
  process.exit(1);
});
sharp.cache(false);

/* ------------------------------------------------------------------ REPORT */
if (REPORT) {
  const srcText = await readAllSource(path.join(ROOT, "src"));
  const byHash = new Map();
  const rows = [];
  for (const p of sources) {
    const buf = await readFile(path.join(PUBLIC_DIR, p));
    const meta = await sharp(buf).metadata().catch(() => null);
    const hash = createHash("sha1").update(buf).digest("hex");
    byHash.set(hash, [...(byHash.get(hash) ?? []), p]);
    const ext = path.extname(p).slice(1).toLowerCase().replace("jpg", "jpeg");
    const referenced = DYNAMIC_DIRS.some((d) => p.startsWith(d)) || srcText.includes(p);
    rows.push({ p, size: buf.length, w: meta?.width, h: meta?.height, format: meta?.format, mismatch: meta && meta.format !== ext, referenced });
  }
  const total = rows.reduce((a, r) => a + r.size, 0);
  console.log(`\nGambar raster di public/: ${rows.length} file, ${mb(total)}`);
  const groups = new Map();
  for (const r of rows) {
    const key = profileFor(r.p)?.name ?? "-";
    const g = groups.get(key) ?? { n: 0, size: 0 };
    g.n += 1; g.size += r.size; groups.set(key, g);
  }
  for (const [k, g] of groups) console.log(`  ${k.padEnd(24)} ${String(g.n).padStart(5)} file  ${mb(g.size).padStart(9)}`);
  console.log("\n15 gambar terbesar:");
  for (const r of [...rows].sort((a, b) => b.size - a.size).slice(0, 15)) console.log(`  ${kb(r.size).padStart(10)}  ${r.w}x${r.h}  ${r.p}`);
  const dups = [...byHash.values()].filter((g) => g.length > 1);
  console.log(`\nDuplikat (isi identik): ${dups.length} kelompok, ${dups.reduce((a, g) => a + g.length - 1, 0)} file berlebih`);
  for (const g of dups.slice(0, 30)) console.log(`  ${g.join("  =  ")}`);
  const mism = rows.filter((r) => r.mismatch);
  console.log(`\nEkstensi tidak sesuai isi: ${mism.length}`);
  for (const r of mism.slice(0, 30)) console.log(`  ${r.p} (isi: ${r.format})`);
  const unref = rows.filter((r) => !r.referenced);
  console.log(`\nTidak dirujuk di src/ (kandidat hapus - periksa dulu, misalnya gambar produk yang sudah dihapus): ${unref.length} file, ${mb(unref.reduce((a, r) => a + r.size, 0))}`);
  for (const r of unref.slice(0, 40)) console.log(`  ${r.p}`);
  process.exit(0);
}

async function readAllSource(dir) {
  let text = "";
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) text += await readAllSource(p);
    else if (/\.(tsx?|json|mjs)$/.test(entry.name)) text += await readFile(p, "utf8");
  }
  return text;
}

/* ---------------------------------------------------------------- OPTIMIZE */
const started = Date.now();
const configHash = createHash("sha1").update(JSON.stringify(config)).digest("hex").slice(0, 12);
let manifest = { configHash, files: {} };
try {
  const saved = JSON.parse(await readFile(MANIFEST_PATH, "utf8"));
  if (saved.configHash === configHash && !FORCE) manifest = saved;
} catch {
  /* belum ada manifest */
}

const stats = { encoded: 0, copied: 0, skipped: 0, failed: [], inBytes: 0, outBytes: 0, variants: 0 };
const exists = async (p) => stat(p).then((s) => s.size > 0, () => false);

/** Encode semua varian satu gambar ke public/_img dan ke cache. */
async function encode(publicPath, buf, hash, profile) {
  const meta = await sharp(buf, { failOn: "none" }).metadata();
  let bytes = 0;
  for (const w of profile.widths) {
    const rel = variantPath(publicPath, w);
    const out = await sharp(buf, { failOn: "none" })
      .rotate() // terapkan orientasi EXIF
      .resize({ width: Math.min(w, meta.width), withoutEnlargement: true }) // rasio tetap, tidak diperbesar
      .toColorspace("srgb")
      .webp({ quality: profile.quality, alphaQuality: 100, effort: 4, smartSubsample: true })
      .toBuffer();
    for (const dir of [OUT_DIR, path.join(CACHE_DIR, "files")]) {
      const file = path.join(dir, rel);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, out);
    }
    bytes += out.length;
  }
  manifest.files[publicPath] = { hash, width: meta.width, height: meta.height, bytes, widths: profile.widths };
  return bytes;
}

/** Gambar sudah sesuai standar: pastikan file ada di public/_img (salin dari cache). */
async function restore(publicPath, profile) {
  let copied = 0;
  for (const w of profile.widths) {
    const rel = variantPath(publicPath, w);
    const out = path.join(OUT_DIR, rel);
    if (await exists(out)) continue;
    const cached = path.join(CACHE_DIR, "files", rel);
    if (!(await exists(cached))) return -1; // cache tidak lengkap -> encode ulang
    await mkdir(path.dirname(out), { recursive: true });
    await copyFile(cached, out);
    copied += 1;
  }
  return copied;
}

await pool(sources, Math.max(1, Math.min(4, cpus().length)), async (publicPath) => {
  const profile = profileFor(publicPath);
  if (!profile) return;
  try {
    const buf = await readFile(path.join(PUBLIC_DIR, publicPath));
    const hash = createHash("sha1").update(buf).digest("hex");
    const entry = manifest.files[publicPath];
    stats.inBytes += buf.length;
    stats.variants += profile.widths.length;
    if (entry && entry.hash === hash) {
      const copied = await restore(publicPath, profile);
      if (copied >= 0) {
        stats[copied ? "copied" : "skipped"] += 1;
        stats.outBytes += entry.bytes;
        return;
      }
    }
    const bytes = await encode(publicPath, buf, hash, profile);
    stats.outBytes += bytes;
    stats.encoded += 1;
  } catch (error) {
    stats.failed.push(`${publicPath}: ${error?.message ?? error}`);
  }
});

/* Hapus varian yatim (gambar asli sudah dihapus/diganti nama). */
const live = new Set(sources);
let removed = 0;
for (const key of Object.keys(manifest.files)) {
  if (live.has(key)) continue;
  for (const w of manifest.files[key].widths ?? []) {
    for (const dir of [OUT_DIR, path.join(CACHE_DIR, "files")]) {
      await rm(path.join(dir, variantPath(key, w)), { force: true });
    }
  }
  delete manifest.files[key];
  removed += 1;
}

await mkdir(CACHE_DIR, { recursive: true });
await writeFile(MANIFEST_PATH, JSON.stringify(manifest));

const secs = ((Date.now() - started) / 1000).toFixed(1);
log(
  `[images] ${sources.length} gambar: ${stats.encoded} di-encode, ${stats.copied} disalin dari cache, ` +
    `${stats.skipped} sudah sesuai standar, ${removed} varian yatim dihapus - ${secs} dtk`,
);
log(`[images] asli ${mb(stats.inBytes)} -> ${stats.variants} varian WebP ${mb(stats.outBytes)} di public/${config.outputDir}/`);
if (stats.failed.length) {
  console.error(`[images] GAGAL ${stats.failed.length} gambar:\n  ${stats.failed.join("\n  ")}`);
  process.exit(1);
}
