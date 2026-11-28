import fs from "node:fs";
import path from "node:path";

import type { Activity, ActivityPhoto } from "@/types";

/**
 * GAMBAR LOKAL UNTUK KARTU ACTIVITY
 * =================================
 *
 * Kartu Activity (daftar di /activity, header detail, tulisan terkait, dan
 * carousel Activity di halaman About) memakai foto lokal berdasarkan URUTAN,
 * bukan URL luar atau gambar acak:
 *
 *   Urutan ke-1 -> /images/activities/activity-01.png
 *   Urutan ke-2 -> /images/activities/activity-02.png
 *   Urutan ke-3 -> /images/activities/activity-03.png
 *   ... dan seterusnya (activity-04.png, activity-05.png, ...)
 *
 * MENGGANTI/MENAMBAH GAMBAR: cukup timpa atau tambahkan file di
 * `public/images/activities/` (nama file sama, rasio sekitar 3:2 - mis.
 * 1200 x 800 px). Tidak ada kode yang perlu diubah - kartu langsung memakainya
 * pada build/permintaan berikutnya. Bila filenya belum ada, kartu otomatis
 * memakai sampul bergaya brand (bukan gambar rusak atau kotak kosong).
 *
 * PENGECUALIAN PENOMORAN: entri yang menulis `image` sendiri dan entri
 * kunjungan (`visit`) TIDAK ikut dinomori. Artinya menambah artikel baru yang
 * punya gambar sendiri, atau dokumentasi kunjungan, tidak menggeser gambar
 * artikel lama.
 *
 * PENTING: fungsi di file ini memakai `fs`, jadi HANYA boleh dipakai dari
 * Server Component (mis. src/app/activity/page.tsx). Jangan diimpor dari
 * komponen "use client" seperti ActivityGrid.tsx - oper hasilnya lewat props.
 */
const IMAGE_DIR = "/images/activities";

/**
 * FOTO DOKUMENTASI KUNJUNGAN
 * ==========================
 *
 * Foto galeri kunjungan dibaca dari `public/images/kunjungan/<photoDir>/`.
 * Penamaan: visit-001.png, visit-002.png, ... (saat ini visit-001.png berisi
 * placeholder). Mengganti atau menambah foto cukup dengan menimpa/menyalin
 * file ke folder itu lalu build ulang - tidak ada kode yang perlu diubah.
 * Disarankan foto lanskap ±1600 px di sisi panjang, ukuran < 500 KB.
 */
const VISIT_DIR = "/images/kunjungan";
const PHOTO_PATTERN = /\.(jpe?g|png|webp|avif)$/i;

/** Path publik gambar untuk urutan ke-`position` (mulai dari 1), atau undefined bila filenya belum ada. */
export function activityImageForPosition(position: number): string | undefined {
  const file = `activity-${String(position).padStart(2, "0")}.png`;
  const onDisk = path.join(process.cwd(), "public", IMAGE_DIR, file);
  return fs.existsSync(onDisk) ? `${IMAGE_DIR}/${file}` : undefined;
}

/** Seluruh foto dokumentasi sebuah kunjungan, berurutan menurut nama file. */
export function visitPhotos(activity: Pick<Activity, "visit">): ActivityPhoto[] {
  const visit = activity.visit;
  if (!visit) return [];

  const folder = path.join(process.cwd(), "public", VISIT_DIR, visit.photoDir);
  if (!fs.existsSync(folder)) return [];

  const files = fs
    .readdirSync(folder)
    .filter((file) => PHOTO_PATTERN.test(file))
    .sort((a, b) => a.localeCompare(b, "id", { numeric: true }));

  return files.map((file, index) => {
    const caption = visit.photoCaptions?.[file];
    return {
      src: `${VISIT_DIR}/${visit.photoDir}/${encodeURIComponent(file)}`,
      alt: caption ?? `Dokumentasi kunjungan Artha Labs ke ${visit.company}, foto ${index + 1}`,
      caption,
    };
  });
}

/**
 * Lengkapi setiap entri pada `list` dengan gambar lokal:
 *
 * - Entri kunjungan (`visit`): galeri dari foldernya; foto pertama menjadi
 *   sampul. Tanpa foto, sampul bergaya brand dipakai.
 * - Entri yang sudah punya `image` sendiri: tidak diubah.
 * - Entri lainnya: gambar sesuai posisinya di antara entri yang dinomori
 *   (pertama -> activity-01.png, kedua -> activity-02.png, dst).
 *
 * SELALU panggil dengan array `activities` PENUH (bukan hasil filter/pencarian)
 * agar penomoran tidak bergeser saat pengunjung memfilter atau mencari - itu
 * sebabnya fungsi ini dipanggil sekali di halaman (Server Component) lalu
 * hasilnya dioper ke bawah, bukan dihitung ulang dari daftar yang sudah disaring.
 */
export function withActivityImages(list: Activity[]): Activity[] {
  let position = 0;

  return list.map((activity) => {
    if (activity.visit) {
      const gallery = visitPhotos(activity);
      const cover = gallery[0];
      return {
        ...activity,
        gallery,
        ...(cover && !activity.image
          ? { image: cover.src, imageAlt: cover.alt, imageFit: "cover" as const }
          : {}),
      };
    }

    if (activity.image) return activity;

    position += 1;
    const image = activityImageForPosition(position);
    return image
      ? { ...activity, image, imageAlt: activity.imageAlt ?? `Dokumentasi: ${activity.title}` }
      : activity;
  });
}
