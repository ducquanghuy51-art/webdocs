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
