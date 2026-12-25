// Cách trình đọc tạo liên kết. Web dùng thư viện tự quyết địa chỉ trang, nên thư viện
// chỉ nhận một hàm "từ id bài ra địa chỉ", không tự đặt địa chỉ.
import type { ElementType } from "react";

/** Từ `id` của bài ra địa chỉ trang bài đó, không kèm phần sau dấu #. */
export type LessonHref = (lessonId: string) => string;

/**
 * Thành phần vẽ liên kết sang trang khác. Mặc định là thẻ `<a>`; web có thể đưa thành phần
 * riêng (ví dụ `Link` của Next.js) để chuyển bài không tải lại cả trang. Thành phần này
 * nhận `href`, `children` và các thuộc tính thường của thẻ `<a>`.
 */
export type LinkComponent = ElementType;

/**
 * Từ một ảnh của sách ra địa chỉ. `file` là tên do build đặt; `lessonId` là bài chứa ảnh,
 * `null` nếu là ảnh của cả cuốn (bìa). Máy chủ trả ảnh phải kiểm quyền đọc bài đó.
 */
/**
 * Từ một mô phỏng ra địa chỉ file HTML. Máy chủ trả file phải gọi `gate.simulation` (kiểm quyền bài chứa mô phỏng) và đặt
 * đủ `SIMULATION_HEADERS`.
 */
export type SimulationUrl = (simulation: { lessonId: string; file: string }) => string;

/**
 * Từ một file âm thanh ra địa chỉ. Máy chủ trả file phải gọi `gate.media` (kiểm quyền bài chứa âm thanh) và trả từng đoạn
 * bằng `serveRange` để người nghe tua được.
 */
export type MediaUrl = (media: { lessonId: string; file: string }) => string;

export type AssetUrl = (asset: { lessonId: string | null; file: string }) => string;
