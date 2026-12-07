/**
 * SINONIM PENCARIAN KATALOG (Indonesia <-> Inggris, ejaan umum)
 * =============================================================
 *
 * Nama produk di katalog banyak memakai istilah Inggris dari pabrikan
 * ("Refrigerated Centrifuge"), sementara pengunjung mengetik Indonesia
 * ("sentrifus") atau ejaan campuran ("sentrifuge", "autoclaf"). Setiap baris
 * di bawah adalah satu kelompok istilah yang BERARTI SAMA. Bila kata kunci
 * pengunjung memuat salah satu istilah (utuh, bukan potongan kata), pencarian
 * juga mencoba istilah lain dalam kelompok itu.
 *
 * Hanya memengaruhi pencarian di halaman kategori (di browser). Tidak menambah teks
 * di halaman mana pun, tidak memengaruhi metadata atau indeks Google.
 *
 * Daftar disusun dari uji pencarian 30 Nov 2026: kata kunci berikut sebelumnya
 * memberi 0 hasil padahal produknya ada - "sentrifuge", "centrifus",
 * "autoclaf", "lemari pembeku", "evaporator putar", "termosiklus",
 * "asetonitril", "aseton", "heksana", "destilator". Tambahkan kelompok baru
 * bila menemukan kata kunci serupa; JANGAN memasukkan istilah yang artinya
 * berbeda (mis. "oven" dan "inkubator").
 */
export const SEARCH_SYNONYMS: readonly (readonly string[])[] = [
  ["sentrifus", "sentrifuge", "centrifuge", "centrifus", "sentrifugal", "centrifugal"],
  ["mikrosentrifus", "microcentrifuge", "mikro sentrifus"],
  ["autoklaf", "autoclave", "autoclaf", "autoklave"],
  ["mikropipet", "micropipette", "micropipet", "mikropipette", "pipet mikro"],
  ["pipet", "pipette"],
  ["inkubator", "incubator"],
  ["timbangan analitik", "neraca analitik", "analytical balance"],
  ["timbangan", "neraca", "balance"],
  ["mikroskop", "microscope"],
  ["spektrofotometer", "spectrophotometer", "spektrofotometri"],
  ["lemari asam", "fume hood"],
  ["kabinet biosafety", "biosafety cabinet", "biological safety cabinet"],
  ["laminar air flow", "laminar flow cabinet", "laminar flow"],
  ["lemari pendingin", "kulkas", "refrigerator"],
  ["lemari pembeku", "freezer"],
  ["penangas air", "water bath", "waterbath"],
  ["evaporator putar", "rotary evaporator", "rotavapor", "rotavap"],
  ["destilator", "distiller", "destilasi air", "water distiller"],
  ["termosiklus", "thermal cycler", "mesin pcr"],
  ["tabung reaksi", "test tube"],
  ["pengocok", "shaker"],
  ["pengaduk magnetik", "magnetic stirrer"],
  ["tanur", "furnace", "muffle furnace"],
  ["pompa vakum", "vacuum pump"],
  ["homogenisasi", "homogenizer", "homogeniser"],
  ["viskometer", "viscometer"],
  ["refraktometer", "refractometer"],
  ["etanol", "ethanol"],
  ["metanol", "methanol"],
  ["asetonitril", "acetonitrile"],
  ["aseton", "acetone"],
  ["heksana", "hexane", "heksan"],
  ["kloroform", "chloroform"],
  ["asam sulfat", "sulfuric acid", "sulphuric acid"],
  ["asam klorida", "hydrochloric acid"],
  ["asam nitrat", "nitric acid"],
  ["media kultur", "culture media", "culture medium"],
  ["kursi roda", "wheelchair"],
  ["ranjang pasien", "hospital bed"],
];

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Batas jumlah varian per kata kunci agar pencarian tetap ringan. */
const MAX_VARIANTS = 16;

/**
 * Varian kata kunci (sudah dinormalisasi lowercase + spasi tunggal) berdasarkan
 * kelompok sinonim. Varian pertama selalu kata kunci aslinya.
 */
/** Pola per istilah, dibuat sekali: istilah utuh (bukan potongan kata). */
const PATTERNS = SEARCH_SYNONYMS.map((group) =>
  group.map((term) => ({
    term,
    pattern: new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRegExp(term)}(?=$|[^\\p{L}\\p{N}])`, "u"),
  })),
);

export function expandSearchQuery(normalizedQuery: string): string[] {
  const variants = new Set([normalizedQuery]);
  if (normalizedQuery === "") return [...variants];

  PATTERNS.forEach((terms, index) => {
    const group = SEARCH_SYNONYMS[index]!;
    // Hanya varian dari kelompok SEBELUMNYA yang diganti, agar istilah satu
    // kelompok tidak saling berantai ("water distiller" -> "water destilator").
    const base = [...variants];
    for (const { term, pattern } of terms) {
      for (const current of base) {
        if (!pattern.test(current)) continue;
        for (const alternative of group) {
          if (alternative === term || variants.size >= MAX_VARIANTS) continue;
          variants.add(current.replace(pattern, (_, prefix: string) => `${prefix}${alternative}`));
        }
      }
    }
  });
  return [...variants];
}
