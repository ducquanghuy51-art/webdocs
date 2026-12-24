// Đọc và kiểm một file âm thanh (M5 nhóm 2): đúng định dạng theo NỘI DUNG (không chỉ đuôi), đủ nhỏ.
// Chỉ đọc vài byte đầu của định dạng nên không cần thư viện ngoài. Công cụ không sửa file.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { AUDIO_EXTENSIONS, AUDIO_MAX_BYTES, AUDIO_WARN_BYTES, type AudioExtension } from "../../../../schema/assets.ts";
import { isInside } from "./read-image.ts";

export interface LoadedAudio {
  /** `<mã băm>.<đuôi>`. */
  file: string;
  bytes: Buffer;
  /** Lời cảnh báo khi file nặng. */
  warning?: string;
}

const NAMES: Record<AudioExtension, string> = { mp3: "MP3", m4a: "M4A", ogg: "Ogg", wav: "WAV" };

/** Nội dung có đúng là định dạng mà đuôi nói không? Dựa vào vài byte đầu theo đặc tả từng định dạng. */
export function matchesAudio(extension: AudioExtension, data: Buffer): boolean {
  const ascii = (from: number, to: number) => data.toString("latin1", from, to);
  switch (extension) {
    case "wav":
      return data.length >= 12 && ascii(0, 4) === "RIFF" && ascii(8, 12) === "WAVE";
    case "ogg":
      return data.length >= 4 && ascii(0, 4) === "OggS";
    case "m4a":
      return data.length >= 8 && ascii(4, 8) === "ftyp";
    case "mp3":
      // Thẻ ID3, hoặc khung MPEG audio (11 bit đồng bộ đều là 1).
      return data.length >= 3 && (ascii(0, 3) === "ID3" || (data[0] === 0xff && (data[1]! & 0xe0) === 0xe0));
  }
}

/** Đường dẫn thật của `src`: bắt đầu bằng `./`, nằm trong thư mục bài, đuôi là một trong bốn đuôi âm thanh. */
export function audioSource(lessonFolder: string, src: string): string {
  const extension = path.extname(src).slice(1).toLowerCase();
  if (!src.startsWith("./") || !(AUDIO_EXTENSIONS as readonly string[]).includes(extension)) {
    throw new Error(`src phải bắt đầu bằng ./ và trỏ tới file ${AUDIO_EXTENSIONS.map((e) => `.${e}`).join(", ")} trong thư mục bài.`);
  }
  const full = path.resolve(lessonFolder, src);
  if (!isInside(lessonFolder, full)) throw new Error("src không được trỏ ra ngoài thư mục bài.");
  return full;
}

export function readAudio(full: string): LoadedAudio {
  if (!existsSync(full) || !statSync(full).isFile()) throw new Error("không có file này.");
  const extension = path.extname(full).slice(1).toLowerCase() as AudioExtension;
  const size = statSync(full).size;
  if (size > AUDIO_MAX_BYTES) {
    throw new Error(`file ${(size / 1024 / 1024).toFixed(1)} MB, lớn hơn giới hạn ${AUDIO_MAX_BYTES / 1024 / 1024} MB.`);
  }
  const bytes = readFileSync(full);
  if (!matchesAudio(extension, bytes)) {
    throw new Error(`nội dung không phải file ${NAMES[extension]} (đuôi .${extension} không khớp nội dung).`);
  }
  const file = `${createHash("sha256").update(bytes).digest("hex").slice(0, 32)}.${extension}`;
  const warning =
    size > AUDIO_WARN_BYTES ? `âm thanh nặng (${(size / 1024 / 1024).toFixed(1)} MB); người đọc dùng mạng chậm sẽ tải lâu.` : undefined;
  return { file, bytes, ...(warning ? { warning } : {}) };
}