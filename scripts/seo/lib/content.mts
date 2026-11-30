/**
 * Skor kelengkapan konten produk & deteksi near-duplicate.
 *
 * Hanya membaca data yang SUDAH ada di lib/data/products.ts - tidak menebak
 * isi spesifikasi. Skor dipakai untuk mengurutkan antrean enrichment, bukan
 * sinyal peringkat Google.
 *
 * SKOR (0-100):
 *   Deskripsi (kata)        : >=120 -> 20 | 60-119 -> 12 | 30-59 -> 6 | <30 -> 0
 *   Spesifikasi (baris)     : >=8 -> 20 | 4-7 -> 12 | 1-3 -> 5
 *   Keunikan deskripsi      : kemiripan maks. ke produk lain <0.5 -> 20 | 0.5-0.8 -> 10 | >0.8 -> 0
 *   Informasi tambahan      : ada fitur/garansi -> 10
 *   Brosur/dokumen PDF      : ada -> 10
 *   Aplikasi (>=2)          : 5
 *   Packaging               : 5
 *   Model di nama produk    : 5
 *   Alt gambar menyebut model/nama: 5
 *
 * NEAR-DUPLICATE: shingle 3 kata dari deskripsi -> MinHash 64 fungsi -> LSH
 * 16 band x 4 baris untuk kandidat -> Jaccard EKSAK pada kandidat. Kemiripan
 * di dalam satu seri (produk yang hanya beda ukuran/volume) diharapkan tinggi;
 * tindakannya diferensiasi lewat tabel perbandingan seri, BUKAN menggabungkan
 * URL produk.
 */
import type { Product } from "../../../src/types/index.ts";

const words = (text: string) => text.toLowerCase().normalize("NFKC").match(/[\p{L}\p{N}]+/gu) ?? [];

export function descriptionText(product: Pick<Product, "description" | "highlights">) {
  return [...(product.description ?? []), ...(product.highlights ?? [])].join(" ");
}

export function shingles(text: string, size = 3) {
  const tokens = words(text);
  const set = new Set<string>();
  if (tokens.length < size) {
    if (tokens.length) set.add(tokens.join(" "));
    return set;
  }
  for (let i = 0; i + size <= tokens.length; i += 1) set.add(tokens.slice(i, i + size).join(" "));
  return set;
}

export function jaccard(a: ReadonlySet<string>, b: ReadonlySet<string>) {
  if (a.size === 0 && b.size === 0) return 0;
  let intersection = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  small.forEach((item) => {
    if (large.has(item)) intersection += 1;
  });
  return intersection / (a.size + b.size - intersection);
}

/* FNV-1a 32-bit + keluarga hash (a*x + b) mod p untuk MinHash. */
function fnv1a(text: string) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}
const PRIME = 4_294_967_311; // > 2^32
const HASHES = 64;
const BANDS = 16;
const ROWS = HASHES / BANDS;
const coefficients = Array.from({ length: HASHES }, (_, i) => [
  (fnv1a(`a${i}`) % (PRIME - 1)) + 1,
  fnv1a(`b${i}`) % PRIME,
]);

function minhash(set: ReadonlySet<string>) {
  const signature = new Array<number>(HASHES).fill(Number.MAX_SAFE_INTEGER);
  set.forEach((item) => {
    const x = fnv1a(item);
    for (let i = 0; i < HASHES; i += 1) {
      // BigInt tidak perlu: a,x < 2^32 -> hasil kali < 2^64 tidak aman di Number,
      // jadi dipecah 16 bit agar tetap presisi.
      const [a, b] = coefficients[i]!;
      const high = ((a * (x >>> 16)) % PRIME) * 65_536;
      const value = (high + a * (x & 0xffff) + b) % PRIME;
      if (value < signature[i]!) signature[i] = value;
    }
  });
  return signature;
}

export type NearDuplicate = { a: string; b: string; similarity: number; sameSeries: boolean };

/** Pasangan produk dengan Jaccard >= threshold (default 0.5). */
export function findNearDuplicates(
  items: { id: string; text: string; seriesKey: string }[],
  threshold = 0.5,
): NearDuplicate[] {
  const sets = new Map(items.map((item) => [item.id, shingles(item.text)]));
  const buckets = new Map<string, string[]>();
  for (const item of items) {
    const set = sets.get(item.id)!;
    if (set.size === 0) continue;
    const signature = minhash(set);
    for (let band = 0; band < BANDS; band += 1) {
      const key = `${band}:${signature.slice(band * ROWS, band * ROWS + ROWS).join(",")}`;
      const bucket = buckets.get(key);
      if (bucket) bucket.push(item.id);
      else buckets.set(key, [item.id]);
    }
  }

  const series = new Map(items.map((item) => [item.id, item.seriesKey]));
  const checked = new Set<string>();
  const pairs: NearDuplicate[] = [];
  buckets.forEach((ids) => {
    if (ids.length < 2) return;
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        const [a, b] = ids[i]! < ids[j]! ? [ids[i]!, ids[j]!] : [ids[j]!, ids[i]!];
        const key = `${a}|${b}`;
        if (checked.has(key)) continue;
        checked.add(key);
        const similarity = jaccard(sets.get(a)!, sets.get(b)!);
        if (similarity >= threshold) {
          pairs.push({ a, b, similarity, sameSeries: series.get(a) === series.get(b) });
        }
      }
    }
  });
  return pairs.sort((x, y) => y.similarity - x.similarity);
}

export type ContentScore = {
  score: number;
  descriptionWords: number;
  specRows: number;
  maxSimilarity: number;
  missing: string[];
};

export function scoreProduct(product: Product, maxSimilarity: number): ContentScore {
  const missing: string[] = [];
  let score = 0;
  const descriptionWords = words((product.description ?? []).join(" ")).length;
  const specRows = product.specifications?.length ?? 0;

  if (descriptionWords >= 120) score += 20;
  else if (descriptionWords >= 60) { score += 12; missing.push("deskripsi < 120 kata"); }
  else if (descriptionWords >= 30) { score += 6; missing.push("deskripsi < 60 kata"); }
  else missing.push("deskripsi < 30 kata");

  if (specRows >= 8) score += 20;
  else if (specRows >= 4) { score += 12; missing.push("spesifikasi < 8 baris"); }
  else if (specRows >= 1) { score += 5; missing.push("spesifikasi < 4 baris"); }
  else missing.push("tanpa spesifikasi");

  if (maxSimilarity < 0.5) score += 20;
  else if (maxSimilarity < 0.8) { score += 10; missing.push("deskripsi mirip produk lain (0.5-0.8)"); }
  else missing.push("deskripsi hampir sama dengan produk lain (>=0.8)");

  if (product.additionalInformation?.length) score += 10;
  else missing.push("tanpa informasi tambahan");
  if (product.brochureUrl || product.documents?.length) score += 10;
  else missing.push("tanpa brosur/datasheet");
  if ((product.applications?.length ?? 0) >= 2) score += 5;
  else missing.push("aplikasi < 2");
  if (product.packaging?.length) score += 5;
  else missing.push("tanpa packaging");

  const model = product.model?.trim() ?? "";
  const modelInName = model !== "" && model !== "-" && product.name.toLowerCase().includes(model.toLowerCase());
  if (modelInName) score += 5;
  else missing.push("model tidak tertulis di nama");

  // Alt dianggap spesifik bila menyebut model, atau minimal separuh kata nama produk.
  const alt = new Set(words(product.imageAlt));
  const nameTokens = words(product.name);
  const covered = nameTokens.filter((token) => alt.has(token)).length;
  const modelTokens = words(model);
  const altHasModel = modelTokens.length > 0 && modelTokens.every((token) => alt.has(token));
  if (altHasModel || covered >= Math.ceil(nameTokens.length / 2)) score += 5;
  else missing.push("alt gambar generik");

  return { score, descriptionWords, specRows, maxSimilarity, missing };
}
