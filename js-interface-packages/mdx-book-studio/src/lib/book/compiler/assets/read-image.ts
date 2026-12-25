// Đọc và kiểm một file ảnh có sẵn: đúng định dạng theo nội dung, đủ nhỏ, lấy được kích thước.
// Chỉ đọc phần đầu của định dạng nên không cần thư viện ngoài. Công cụ không sửa ảnh.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import type { ImageFile } from "../../../../schema/assets.ts";

export const IMAGE_WARN_BYTES = 500 * 1024;
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;

type Kind = "png" | "jpg" | "webp";

const EXTENSIONS: Record<string, Kind> = { ".png": "png", ".jpg": "jpg", ".jpeg": "jpg", ".webp": "webp" };
const NAMES: Record<Kind, string> = { png: "PNG", jpg: "JPG", webp: "WebP" };

export interface LoadedImage extends ImageFile {
  bytes: Buffer;
  /** Lời cảnh báo khi ảnh nặng. */
  warning?: string;
}

interface Size {
  width: number;
  height: number;
}

function pngSize(data: Buffer): Size | null {
  if (data.length < 24 || data.toString("latin1", 0, 8) !== "\x89PNG\r\n\x1a\n") return null;
  if (data.toString("latin1", 12, 16) !== "IHDR") return null;
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

/** Hướng xoay ghi trong ảnh chụp (EXIF), 1 đến 8. Trình duyệt xoay ảnh theo số này. */
function exifOrientation(segment: Buffer): number {
  if (segment.toString("latin1", 0, 6) !== "Exif\0\0") return 1;
  const tiff = segment.subarray(6);
  const little = tiff.toString("latin1", 0, 2) === "II";
  if (tiff.length < 8) return 1;
  const u16 = (at: number) => (little ? tiff.readUInt16LE(at) : tiff.readUInt16BE(at));
  const directory = little ? tiff.readUInt32LE(4) : tiff.readUInt32BE(4);
  if (directory + 2 > tiff.length) return 1;
  const count = u16(directory);
  for (let i = 0; i < count; i += 1) {
    const entry = directory + 2 + i * 12;
    if (entry + 12 > tiff.length) break;
    if (u16(entry) === 0x0112) return u16(entry + 8);
  }
  return 1;
}

function jpegSize(data: Buffer): Size | null {
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) return null;
  let at = 2;
  let orientation = 1;
  while (at + 4 <= data.length) {
    if (data[at] !== 0xff) return null;
    const marker = data[at + 1]!;
    if (marker === 0xff) {
      at += 1; // Byte đệm giữa hai đoạn.
      continue;
    }
    const length = data.readUInt16BE(at + 2);
    // Đoạn "bắt đầu khung hình" (SOF) chứa kích thước; C4, C8, CC là đoạn khác.
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      if (at + 9 > data.length) return null;
      const height = data.readUInt16BE(at + 5);
      const width = data.readUInt16BE(at + 7);
      // Hướng 5 đến 8 là xoay một phần tư vòng: bề rộng và cao đổi chỗ khi hiện.
      return orientation >= 5 && orientation <= 8 ? { width: height, height: width } : { width, height };
    }
    if (marker === 0xe1) orientation = exifOrientation(data.subarray(at + 4, at + 2 + length));
    if (marker === 0xda || length < 2) return null;
    at += 2 + length;
  }
  return null;
}

function webpSize(data: Buffer): Size | null {
  if (data.length < 30 || data.toString("latin1", 0, 4) !== "RIFF") return null;
  if (data.toString("latin1", 8, 12) !== "WEBP") return null;
  const chunk = data.toString("latin1", 12, 16);
  if (chunk === "VP8X") return { width: data.readUIntLE(24, 3) + 1, height: data.readUIntLE(27, 3) + 1 };
  if (chunk === "VP8 ") {
    return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === "VP8L" && data[20] === 0x2f) {
    const bits = data.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
  }
  return null;
}

const SIZE_OF: Record<Kind, (data: Buffer) => Size | null> = { png: pngSize, jpg: jpegSize, webp: webpSize };

/** Kiểm đuôi file trước khi đụng tới đĩa. Ném Error với lời giải thích cho người soạn. */
export function imageKind(file: string): Kind {
  const extension = path.extname(file).toLowerCase();
  if (extension === ".svg") {
    throw new Error(
      "File .svg có sẵn chưa được nhận, vì SVG chứa được mã lệnh. Hãy xuất ra PNG, JPG, WebP, hoặc vẽ bằng file *.fig.ts.",
    );
  }
  const kind = EXTENSIONS[extension];
  if (!kind) throw new Error("Ảnh chỉ nhận định dạng PNG, JPG, WebP.");
  return kind;
}

export function readImage(file: string): LoadedImage {
  const kind = imageKind(file);
  if (!existsSync(file) || !statSync(file).isFile()) throw new Error("Không tìm thấy file ảnh.");
  const bytesOnDisk = statSync(file).size;
  if (bytesOnDisk > IMAGE_MAX_BYTES) {
    throw new Error(`Ảnh nặng ${(bytesOnDisk / 1024 / 1024).toFixed(1)} MB, quá mức 5 MB. Hãy thu nhỏ hoặc nén ảnh.`);
  }
  const bytes = readFileSync(file);
  const size = SIZE_OF[kind](bytes);
  if (!size || size.width < 1 || size.height < 1) {
    throw new Error(`Nội dung file không phải ảnh ${NAMES[kind]} đọc được, dù đuôi file là ${path.extname(file)}.`);
  }
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 32);
  return {
    ...size,
    file: `${hash}.${kind}`,
    bytes,
    ...(bytesOnDisk > IMAGE_WARN_BYTES
      ? { warning: `Ảnh nặng ${Math.round(bytesOnDisk / 1024)} KB (nên dưới 500 KB), trang sẽ tải chậm.` }
      : {}),
  };
}

/** `file` phải nằm bên trong `folder`. */
export function isInside(folder: string, file: string): boolean {
  return path.resolve(file).startsWith(path.resolve(folder) + path.sep);
}
