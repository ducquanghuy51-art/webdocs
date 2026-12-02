// Chạy một file hình *.fig.ts trong một tiến trình Node riêng, lúc build. File hình là mã
// chạy trên máy người soạn: chỉ build sách mà mình tin.
//
// Chạy tiến trình riêng để: giữ compiler đồng bộ; mỗi lần build đọc lại file mới nhất;
// file hình lỗi hay chạy mãi không làm hỏng compiler; và dùng được bên trong web xem trước.
import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { checkSvg, type CheckedSvg } from "./check-svg.ts";
import { withDiskCache } from "./disk-cache.ts";
import { FASTCALC_THEME, FIGURE_COLORS } from "./figure-palette.ts";
import { isInside } from "./read-image.ts";

const TIMEOUT_MS = 20_000;
/** Đánh dấu chỗ bắt đầu kết quả, để lệnh console.log trong file hình không làm lẫn. */
const MARK = "\u0000mdx-books-figure\u0000";

const RUNNER = `
const [file, context] = process.argv.slice(1);
const done = (result) => process.stdout.write(${JSON.stringify(MARK)} + JSON.stringify(result), () => process.exit(0));
try {
  const module = await import(file);
  if (typeof module.default !== "function") {
    done({ error: "File hình phải có 'export default function'." });
  } else {
    const svg = await module.default(JSON.parse(context));
    done(typeof svg === "string" ? { svg } : { error: "Hàm vẽ hình phải trả về chuỗi SVG." });
  }
} catch (error) {
  done({ error: String(error?.message ?? error), code: error?.code });
}
`;

const IMAGE = /\.(png|jpe?g|gif|webp|avif|svg|bmp|tiff?|heic)$/i;

/** `src` trỏ tới ảnh có sẵn, không phải file vẽ. */
export const isImageSource = (src: string) => IMAGE.test(src);

/** Đổi `src` viết trong bài thành đường dẫn file, và kiểm các lỗi viết `src`. */
export function figurePath(lessonFolder: string, src: string): string {
  if (!src.startsWith("./") || !(src.endsWith(".fig.ts") || isImageSource(src))) {
    throw new Error("src phải bắt đầu bằng ./ và trỏ tới file *.fig.ts hoặc ảnh trong images/ của bài.");
  }
  const full = path.resolve(lessonFolder, src);
  if (!isInside(lessonFolder, full)) throw new Error("src không được trỏ ra ngoài thư mục bài.");
  if (isImageSource(src)) {
    if (!isInside(path.join(lessonFolder, "images"), full)) {
      throw new Error("Ảnh phải nằm trong thư mục images/ của bài, ví dụ ./images/graph.png.");
    }
    return full;
  }
  if (!existsSync(full) || !statSync(full).isFile()) throw new Error("Không tìm thấy file hình.");
  return full;
}

export function runFigure(file: string, idPrefix: string): CheckedSvg {
  const context = JSON.stringify({ colors: FIGURE_COLORS, fastcalcTheme: FASTCALC_THEME, idPrefix });
  // Chỉ nhớ chuỗi SVG thô do file hình trả về; `checkSvg` vẫn chạy mỗi lần để mã kiểm đổi thì có hiệu lực ngay.
  const svg = withDiskCache("fig", file, `${RUNNER}\n${context}`, () => runFigureProcess(file, context));
  return checkSvg(svg, idPrefix);
}

function runFigureProcess(file: string, context: string): string {
  const environment = { ...process.env };
  // Cờ của tiến trình cha (web xem trước, bộ chạy test) không được truyền sang file hình.
  delete environment.NODE_OPTIONS;
  const child = spawnSync(
    process.execPath,
    ["--input-type=module", "--eval", RUNNER, "--", pathToFileURL(file).href, context],
    {
      cwd: path.dirname(file),
      env: environment,
      encoding: "utf8",
      timeout: TIMEOUT_MS,
      maxBuffer: 16 * 1024 * 1024,
    },
  );
  if ((child.error as NodeJS.ErrnoException | undefined)?.code === "ETIMEDOUT") {
    throw new Error(`File hình chạy quá ${TIMEOUT_MS / 1000} giây.`);
  }
  const start = child.stdout?.lastIndexOf(MARK) ?? -1;
  if (start < 0) {
    throw new Error(`File hình dừng mà không trả kết quả. ${(child.stderr ?? "").trim().slice(-400)}`);
  }
  const result = JSON.parse(child.stdout.slice(start + MARK.length)) as {
    svg?: string;
    error?: string;
    code?: string;
  };
  if (result.svg === undefined) {
    const hint =
      result.code === "ERR_MODULE_NOT_FOUND"
        ? " Thư mục sách phải nằm trong một dự án đã cài gói mà file hình dùng."
        : "";
    throw new Error(`${result.error}${hint}`);
  }
  return result.svg;
}
