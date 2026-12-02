// Ảnh có sẵn đi kèm sách (M2 nhóm 4). Ảnh **không nằm trong JSON**: build chép ảnh ra file
// riêng, chia theo bài, để máy chủ của web kiểm quyền đọc trước khi trả ảnh.

/** Thư mục chứa ảnh thuộc cả cuốn (ảnh bìa). Dấu `_` không có trong `id`, nên không trùng bài nào. */
export const BOOK_ASSETS = "_book";

export interface ImageFile {
  /** Tên file trong thư mục ảnh, đặt theo mã tính từ nội dung ảnh. */
  file: string;
  /** Kích thước tính theo điểm ảnh, đúng chiều trình duyệt hiện. */
  width: number;
  height: number;
}

/** Ảnh trong một `Figure`. */
export interface FigureImage extends ImageFile {
  /** Bài chứa ảnh: quyền đọc ảnh đi theo quyền đọc bài này. */
  lessonId: string;
  /** Mô tả ảnh bằng chữ. */
  alt: string;
}

const FILE_NAME = /^[0-9a-f]{32}\.(png|jpg|webp)$/;
const TYPES = { png: "image/png", jpg: "image/jpeg", webp: "image/webp" } as const;

/** Chỗ của ảnh trong thư mục build, tính từ `.mdx-books/<id sách>/`. `null`: ảnh của cả cuốn. */
export function assetPath(lessonId: string | null, file: string): string {
  return `assets/${lessonId ?? BOOK_ASSETS}/${file}`;
}

/**
 * Kiểu nội dung để máy chủ trả ảnh; `null` nếu tên không đúng dạng do build đặt. Web nên
 * kiểm tên bằng hàm này trước khi ghép vào đường dẫn file.
 */
export function assetContentType(file: string): string | null {
  const match = FILE_NAME.exec(file);
  return match ? TYPES[match[1] as keyof typeof TYPES] : null;
}

// ---------- Mô phỏng (M5 nhóm 1) ----------

/** Mô phỏng: một file HTML tự đủ, chạy trong khung cách ly. File nằm ở `simulations/<id bài>/<mã>.html`. */
export interface SimulationFile {
  /** Tên file, đặt theo mã tính từ nội dung. */
  file: string;
  /** Bài chứa mô phỏng: quyền xem mô phỏng đi theo quyền đọc bài này. */
  lessonId: string;
  /** Mô tả bằng chữ, luôn hiện cho người không chạy được mã và cho trình đọc màn hình. */
  description: string;
  /** Chiều cao khung, điểm ảnh. */
  height: number;
}

export const SIMULATION_HEIGHT = { min: 200, max: 900, default: 400 } as const;
export const SIMULATION_MAX_BYTES = 2 * 1024 * 1024;

const SIMULATION_NAME = /^[0-9a-f]{32}\.html$/;

/** Chỗ của file mô phỏng trong thư mục bản đăng và thư mục build, tính từ gốc của cuốn. */
export function simulationPath(lessonId: string, file: string): string {
  return `simulations/${lessonId}/${file}`;
}

/** Tên file mô phỏng đúng dạng do build đặt? Web nên kiểm bằng hàm này trước khi ghép vào đường dẫn. */
export function isSimulationFile(file: string): boolean {
  return SIMULATION_NAME.test(file);
}

/**
 * Chính sách bảo mật khi trả file mô phỏng. Chỉ thị `sandbox` giữ cách ly **ngay cả khi ai đó mở thẳng địa chỉ mô phỏng**
 * (không qua khung); `connect-src 'none'` cấm gửi dữ liệu ra ngoài; mọi nguồn khác chỉ nhận dữ liệu nằm trong file.
 */
export const SIMULATION_CSP =
  "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; " +
  "img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'";

/** Tiêu đề bắt buộc khi trả một file mô phỏng. Web dùng nguyên văn, thêm `Cache-Control` theo gợi ý của cổng đọc. */
export const SIMULATION_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Content-Security-Policy": SIMULATION_CSP,
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
} as const;

// ---------- Âm thanh và video (M5 nhóm 2) ----------

/** Âm thanh tự lưu: file nằm ở `media/<id bài>/<mã>.<đuôi>`, đi qua cổng đọc như ảnh. */
export interface AudioFile {
  /** Tên file, đặt theo mã tính từ nội dung, kèm đuôi. */
  file: string;
  /** Bài chứa âm thanh: quyền nghe đi theo quyền đọc bài này. */
  lessonId: string;
  description: string;
}

export const AUDIO_EXTENSIONS = ["mp3", "m4a", "ogg", "wav"] as const;
export type AudioExtension = (typeof AUDIO_EXTENSIONS)[number];
export const AUDIO_MAX_BYTES = 10 * 1024 * 1024;
export const AUDIO_WARN_BYTES = 3 * 1024 * 1024;

const MEDIA_NAME = /^[0-9a-f]{32}\.(mp3|m4a|ogg|wav)$/;
const AUDIO_TYPES: Record<AudioExtension, string> = { mp3: "audio/mpeg", m4a: "audio/mp4", ogg: "audio/ogg", wav: "audio/wav" };

export function mediaPath(lessonId: string, file: string): string {
  return `media/${lessonId}/${file}`;
}

/** Tên file âm thanh đúng dạng do build đặt? Web nên kiểm bằng hàm này trước khi ghép vào đường dẫn. */
export function isMediaFile(file: string): boolean {
  return MEDIA_NAME.test(file);
}

/** Kiểu nội dung theo đuôi; `null` nếu tên không đúng dạng do build đặt. */
export function mediaContentType(file: string): string | null {
  const match = MEDIA_NAME.exec(file);
  return match ? AUDIO_TYPES[match[1] as AudioExtension] : null;
}

/** Video nhúng từ dịch vụ ngoài. Địa chỉ do thư viện dựng từ `provider` và `video`, không nhận địa chỉ tự do. */
export interface VideoRef {
  provider: VideoProvider;
  video: string;
  description: string;
  /** Giây bắt đầu. */
  start?: number;
}

export const VIDEO_PROVIDERS = ["youtube", "vimeo"] as const;
export type VideoProvider = (typeof VIDEO_PROVIDERS)[number];
export const VIDEO_START_MAX = 86399;

const VIDEO_ID: Record<VideoProvider, RegExp> = { youtube: /^[A-Za-z0-9_-]{11}$/, vimeo: /^[0-9]{6,12}$/ };

export function isVideoProvider(value: string): value is VideoProvider {
  return (VIDEO_PROVIDERS as readonly string[]).includes(value);
}

export function isVideoId(provider: VideoProvider, video: string): boolean {
  return VIDEO_ID[provider].test(video);
}

/** Địa chỉ khung nhúng. Chỉ tới `youtube-nocookie.com` hoặc `player.vimeo.com`. */
export function videoEmbedUrl({ provider, video, start }: Pick<VideoRef, "provider" | "video" | "start">): string {
  if (provider === "youtube") return `https://www.youtube-nocookie.com/embed/${video}?rel=0${start ? `&start=${start}` : ""}`;
  return `https://player.vimeo.com/video/${video}${start ? `#t=${start}s` : ""}`;
}

/** Địa chỉ trang xem của nhà cung cấp (liên kết thường, cho người không chạy được khung). */
export function videoWatchUrl({ provider, video, start }: Pick<VideoRef, "provider" | "video" | "start">): string {
  if (provider === "youtube") return `https://www.youtube.com/watch?v=${video}${start ? `&t=${start}s` : ""}`;
  return `https://vimeo.com/${video}${start ? `#t=${start}s` : ""}`;
}

// ---------- Trả từng đoạn (Range) ----------

/** Khoảng byte, tính cả hai đầu. */
export interface ByteRange {
  start: number;
  end: number;
}

/**
 * Đọc tiêu đề `Range`. Trả `null` nếu không có hoặc không hiểu (web trả cả file, mã 200); `"unsatisfiable"` nếu hợp lệ nhưng
 * vượt cỡ file (web trả 416). Chỉ nhận **một** khoảng dạng `bytes=a-b`, `bytes=a-`, `bytes=-n`; nhiều khoảng hoặc sai dạng
 * thì bỏ qua (RFC 9110 cho phép).
 */
export function parseByteRange(header: string | null | undefined, size: number): ByteRange | null | "unsatisfiable" {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === "" && match[2] === "")) return null;
  if (match[1] === "") {
    const suffix = Number(match[2]);
    if (suffix === 0) return "unsatisfiable";
    return size === 0 ? "unsatisfiable" : { start: Math.max(0, size - suffix), end: size - 1 };
  }
  const start = Number(match[1]);
  const end = match[2] === "" ? size - 1 : Number(match[2]);
  if (match[2] !== "" && end < start) return null;
  if (start >= size) return "unsatisfiable";
  return { start, end: Math.min(end, size - 1) };
}

export interface RangeServing {
  status: 200 | 206 | 416;
  headers: Record<string, string>;
  /** Đoạn byte cần trả (tính cả hai đầu); không có khi 416. */
  range?: ByteRange;
}

/** Từ tiêu đề `Range` và bộ tiêu đề gốc của cổng đọc ra mã trả lời, tiêu đề và đoạn byte. */
export function serveRange(size: number, rangeHeader: string | null | undefined, base: Record<string, string>): RangeServing {
  const parsed = parseByteRange(rangeHeader, size);
  if (parsed === null) return { status: 200, headers: { ...base, "Content-Length": String(size) }, range: { start: 0, end: size - 1 } };
  if (parsed === "unsatisfiable") return { status: 416, headers: { ...base, "Content-Range": `bytes */${size}` } };
  return {
    status: 206,
    headers: { ...base, "Content-Range": `bytes ${parsed.start}-${parsed.end}/${size}`, "Content-Length": String(parsed.end - parsed.start + 1) },
    range: parsed,
  };
}

/**
 * Tiêu đề khi trả âm thanh. `Cache-Control` theo gợi ý của cổng đọc (bài khóa: không lưu). Luôn có `no-transform`: máy chủ web
 * thường tự nén (gzip) phản hồi, mà nén một đoạn 206 làm sai `Content-Range`; `no-transform` bảo bộ nén bỏ qua.
 */
export function mediaHeaders(contentType: string, cache: "public" | "private"): Record<string, string> {
  return {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": cache === "public" ? "public, max-age=60, no-transform" : "private, no-store, no-transform",
  };
}