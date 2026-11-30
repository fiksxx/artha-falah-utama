/**
 * Pembaca XLSX & CSV minimal tanpa dependency (hanya node:zlib).
 *
 * Cukup untuk ekspor Google Search Console (Coverage, Performance, Crawl
 * stats): teks di sharedStrings / inlineStr, angka, persen, dan tanggal.
 * Bukan parser Excel umum - rumus, merged cell, dan gaya diabaikan.
 *
 * Catatan "d.m": bila file ekspor pernah dibuka di Excel/Sheets berlocale
 * Indonesia, nilai posisi seperti "5.1" bisa berubah menjadi TANGGAL 5 Januari
 * dengan format "d.m". Sel seperti itu dikembalikan sebagai angka 5.1 (hari.bulan)
 * dan ditandai lewat `mangledCells` agar laporan bisa menyebutnya.
 */
import { readFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";

export type Cell = string | number | null;
export type Sheet = { name: string; rows: Cell[][] };
export type Workbook = { sheets: Sheet[]; mangledCells: number };

/* ------------------------------------------------------------------ ZIP */

function unzip(buffer: Buffer): Map<string, Buffer> {
  // End of central directory: tanda 0x06054b50, dicari dari belakang.
  let eocd = -1;
  for (let i = buffer.length - 22; i >= Math.max(0, buffer.length - 65_557); i -= 1) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("Bukan file ZIP/XLSX yang valid.");

  const count = buffer.readUInt16LE(eocd + 10);
  let offset = buffer.readUInt32LE(eocd + 16);
  const files = new Map<string, Buffer>();

  for (let n = 0; n < count; n += 1) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50) throw new Error("Central directory ZIP rusak.");
    const method = buffer.readUInt16LE(offset + 10);
    const compressedSize = buffer.readUInt32LE(offset + 20);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extraLength = buffer.readUInt16LE(offset + 30);
    const commentLength = buffer.readUInt16LE(offset + 32);
    const localOffset = buffer.readUInt32LE(offset + 42);
    const name = buffer.toString("utf8", offset + 46, offset + 46 + nameLength);

    const localNameLength = buffer.readUInt16LE(localOffset + 26);
    const localExtraLength = buffer.readUInt16LE(localOffset + 28);
    const start = localOffset + 30 + localNameLength + localExtraLength;
    const data = buffer.subarray(start, start + compressedSize);
    if (method === 0) files.set(name, data);
    else if (method === 8) files.set(name, inflateRawSync(data));
    // Metode kompresi lain tidak dipakai oleh ekspor GSC.

    offset += 46 + nameLength + extraLength + commentLength;
  }
  return files;
}

/* ------------------------------------------------------------------ XML */

const decode = (value: string) =>
  value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, "&");

const textOf = (xml: string) =>
  decode([...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((match) => match[1]).join(""));

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

function columnIndex(ref: string) {
  const letters = ref.match(/^[A-Z]+/)?.[0] ?? "A";
  let index = 0;
  for (const letter of letters) index = index * 26 + (letter.charCodeAt(0) - 64);
  return index - 1;
}

/** Serial tanggal Excel (sistem 1900) -> Date UTC. */
export function excelDate(serial: number) {
  return new Date(Math.round((serial - 25_569) * 86_400_000));
}

/* ------------------------------------------------------------- WORKBOOK */

export function readXlsx(path: string): Workbook {
  const files = unzip(readFileSync(path));
  const read = (name: string) => files.get(name)?.toString("utf8") ?? "";

  const shared = [...read("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((match) =>
    textOf(match[1]),
  );

  // Gaya sel -> format angka (untuk mengenali tanggal & "d.m").
  const styles = read("xl/styles.xml");
  const customFormats = new Map(
    [...styles.matchAll(/<numFmt\s[^>]*>/g)].map((match) => [
      Number(attr(match[0], "numFmtId")),
      decode(attr(match[0], "formatCode") ?? ""),
    ]),
  );
  const cellXfs = styles.match(/<cellXfs[^>]*>([\s\S]*?)<\/cellXfs>/)?.[1] ?? "";
  const styleFormat = [...cellXfs.matchAll(/<xf\s[^>]*>/g)].map((match) => {
    const id = Number(attr(match[0], "numFmtId") ?? 0);
    const code = customFormats.get(id) ?? "";
    if (code === "d.m") return "dm";
    if ((id >= 14 && id <= 22) || /[dmy]{2,}/i.test(code)) return "date";
    return "";
  });

  const rels = new Map(
    [...read("xl/_rels/workbook.xml.rels").matchAll(/<Relationship\s[^>]*>/g)].map((match) => [
      attr(match[0], "Id") ?? "",
      (attr(match[0], "Target") ?? "").replace(/^\/?xl\//, ""),
    ]),
  );

  let mangledCells = 0;
  const sheets: Sheet[] = [];
  for (const match of read("xl/workbook.xml").matchAll(/<sheet\s[^>]*>/g)) {
    const name = decode(attr(match[0], "name") ?? "");
    const target = rels.get(attr(match[0], "r:id") ?? "");
    const xml = target ? read(`xl/${target}`) : "";
    const rows: Cell[][] = [];

    for (const row of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
      const cells: Cell[] = [];
      for (const cell of row[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const head = cell[1];
        const body = cell[2] ?? "";
        const index = columnIndex(attr(head, "r") ?? "A");
        const type = attr(head, "t");
        const raw = body.match(/<v>([\s\S]*?)<\/v>/)?.[1];
        let value: Cell = null;

        if (type === "s" && raw !== undefined) value = shared[Number(raw)] ?? null;
        else if (type === "inlineStr") value = textOf(body);
        else if (type === "str" || type === "e") value = raw === undefined ? null : decode(raw);
        else if (type === "b") value = raw === "1" ? "TRUE" : "FALSE";
        else if (raw !== undefined) {
          const number = Number(raw);
          const format = styleFormat[Number(attr(head, "s") ?? 0)] ?? "";
          if (format === "dm") {
            const date = excelDate(number);
            value = Number(`${date.getUTCDate()}.${date.getUTCMonth() + 1}`);
            mangledCells += 1;
          } else if (format === "date") {
            value = excelDate(number).toISOString().slice(0, 10);
          } else value = number;
        }
        cells[index] = value;
      }
      rows.push(Array.from(cells, (value) => value ?? null));
    }
    sheets.push({ name, rows });
  }
  return { sheets, mangledCells };
}

/* ------------------------------------------------------------------ CSV */

/** CSV RFC 4180 (koma atau titik koma, dideteksi dari baris pertama). */
export function readCsv(path: string): Cell[][] {
  const text = readFileSync(path, "utf8").replace(/^﻿/, "");
  const firstLine = text.split(/\r?\n/, 1)[0] ?? "";
  const delimiter = (firstLine.match(/;/g)?.length ?? 0) > (firstLine.match(/,/g)?.length ?? 0) ? ";" : ",";
  const rows: Cell[][] = [];
  let row: Cell[] = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

export function toCsv(rows: readonly (readonly unknown[])[]) {
  const escape = (value: unknown) => {
    const text = value === null || value === undefined ? "" : String(value);
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return `${rows.map((row) => row.map(escape).join(",")).join("\n")}\n`;
}

/* --------------------------------------------------------------- ANGKA */

/** "19.44%", "19,44%", 0.1944 -> 0.1944 ; "5,47" -> 5.47 ; kosong -> null. */
export function parseMetric(value: Cell, percent = false): number | null {
  if (value === null || value === "") return null;
  if (typeof value === "number") return percent && value > 1 ? value / 100 : value;
  const text = value.trim();
  const isPercent = text.endsWith("%");
  const cleaned = text.replace("%", "").replace(/\s/g, "");
  // "1.234,5" (id) atau "1,234.5" (en) atau "5,47"
  const normalized = /,\d{1,2}$/.test(cleaned) && !/\.\d{1,2}$/.test(cleaned)
    ? cleaned.replace(/\./g, "").replace(",", ".")
    : cleaned.replace(/,/g, "");
  const number = Number(normalized);
  if (!Number.isFinite(number)) return null;
  const result = isPercent || (percent && number > 1) ? number / 100 : number;
  return Math.round(result * 1e6) / 1e6;
}
