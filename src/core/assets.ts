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