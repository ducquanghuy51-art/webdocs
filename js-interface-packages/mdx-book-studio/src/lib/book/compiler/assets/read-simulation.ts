// Đọc và kiểm một file mô phỏng (M5 nhóm 1): một file HTML tự đủ, đủ nhỏ.
// Phần kiểm "không tải gì từ nơi khác" chỉ hỗ trợ người soạn báo lỗi sớm; chốt chặn thật là tiêu đề bảo mật khi trả file
// (`SIMULATION_HEADERS` ở mdx-books/server).
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { SIMULATION_MAX_BYTES } from "../../../../schema/assets.ts";
import { bundleSimulation, SIM_TS_SUFFIX } from "./bundle-simulation.ts";
import { isInside } from "./read-image.ts";

export interface LoadedSimulation {
  /** Tên file đặt theo mã băm nội dung. */
  file: string;
  bytes: Buffer;
}

/** Giá trị được phép trỏ ra ngoài thuộc tính: chỉ dữ liệu nằm trong file. */
const INSIDE = /^\s*(data:|blob:|#)/i;
const ATTRIBUTE = /\b([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>`=]+))/g;
const URL_ATTRIBUTES = new Set(["src", "href", "action", "formaction", "poster", "data", "xlink:href", "srcset", "ping", "background"]);

function lineOf(text: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index; i += 1) if (text.charCodeAt(i) === 10) line += 1;
  return line;
}

const advice = "Mô phỏng phải tự đủ: viết thẳng <script> và <style> trong file, dùng data: cho ảnh.";

/** `undefined` nếu ổn, hoặc lời báo lỗi kèm số dòng trong file mô phỏng. */
export function checkSelfContained(html: string): string | undefined {
  const problem = (index: number, what: string) => `dòng ${lineOf(html, index)}: ${what}. ${advice}`;

  // CSS: url(...) và @import trỏ ra ngoài file.
  const checkCss = (css: string, offset: number): string | undefined => {
    for (const match of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) {
      const value = match[2] ?? "";
      if (!INSIDE.test(value)) return problem(offset + match.index!, `url(${value}) trỏ ra ngoài file`);
    }
    for (const match of css.matchAll(/@import\s+(?:url\(\s*)?(['"]?)([^'")\s;]+)\1/gi)) {
      if (!INSIDE.test(match[2] ?? "")) return problem(offset + match.index!, `@import "${match[2]}" tải từ nơi khác`);
    }
    return undefined;
  };

  // Tách thân <script> (mã) và <style> (CSS); chỉ kiểm thẻ mở của script, thân style kiểm như CSS.
  const markup: { start: number; text: string }[] = [];
  let cursor = 0;
  for (const match of html.matchAll(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi)) {
    const index = match.index!;
    markup.push({ start: cursor, text: html.slice(cursor, index) });
    // Thẻ mở của script/style vẫn là thẻ có thuộc tính.
    markup.push({ start: index, text: `<${match[1]}${match[2]}>` });
    if (match[1]!.toLowerCase() === "style") {
      const found = checkCss(match[3]!, index + match[0].indexOf(match[3]!));
      if (found) return found;
    }
    cursor = index + match[0].length;
  }
  markup.push({ start: cursor, text: html.slice(cursor) });

  for (const { start, text } of markup) {
    for (const tag of text.matchAll(/<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/g)) {
      const name = tag[1]!.toLowerCase();
      const at = start + tag.index!;
      if (name === "base") return problem(at, "thẻ <base> không được dùng");
      for (const attribute of tag[2]!.matchAll(ATTRIBUTE)) {
        const key = attribute[1]!.toLowerCase();
        const value = attribute[2] ?? attribute[3] ?? attribute[4] ?? "";
        if (URL_ATTRIBUTES.has(key)) {
          const urls = key === "srcset" ? value.split(",").map((part) => part.trim().split(/\s+/)[0] ?? "") : [value];
          for (const url of urls) {
            if (!INSIDE.test(url)) return problem(at, `thuộc tính ${key}="${url}" trỏ ra ngoài file`);
          }
        } else if (key === "style") {
          const found = checkCss(value, at);
          if (found) return found;
        }
      }
    }
  }
  return undefined;
}

/** Đường dẫn thật của `src`: phải bắt đầu bằng `./`, đuôi `.html` hoặc `.sim.ts`, nằm trong thư mục bài. */
export function simulationSource(lessonFolder: string, src: string): string {
  const lower = src.toLowerCase();
  if (!src.startsWith("./") || !(lower.endsWith(".html") || lower.endsWith(SIM_TS_SUFFIX))) {
    throw new Error("src phải bắt đầu bằng ./ và trỏ tới file .html hoặc .sim.ts trong thư mục bài, ví dụ ./pendulum.html.");
  }
  const full = path.resolve(lessonFolder, src);
  if (!isInside(lessonFolder, full)) throw new Error("src không được trỏ ra ngoài thư mục bài.");
  return full;
}

/** Đọc file mô phỏng (.html, hoặc .sim.ts được gom thành HTML). Ném Error với lời giải thích nếu hỏng. */
export function readSimulation(full: string): LoadedSimulation {
  if (!existsSync(full) || !statSync(full).isFile()) throw new Error("không có file này.");
  const lower = full.toLowerCase();
  const bundled = lower.endsWith(SIM_TS_SUFFIX);
  if (!bundled && path.extname(full).toLowerCase() !== ".html") throw new Error("phải là file .html hoặc .sim.ts.");
  const limit = `giới hạn ${SIMULATION_MAX_BYTES / 1024 / 1024} MB`;
  if (!bundled && statSync(full).size > SIMULATION_MAX_BYTES) {
    throw new Error(`file ${(statSync(full).size / 1024 / 1024).toFixed(1)} MB, lớn hơn ${limit}.`);
  }
  const bytes = bundled ? bundleSimulation(full) : readFileSync(full);
  if (bundled && bytes.length > SIMULATION_MAX_BYTES) {
    throw new Error(`sau khi gom, file ${(bytes.length / 1024 / 1024).toFixed(2)} MB, lớn hơn ${limit}.`);
  }
  const found = checkSelfContained(bytes.toString("utf8"));
  if (found) throw new Error(found);
  return { file: `${createHash("sha256").update(bytes).digest("hex").slice(0, 32)}.html`, bytes };
}
