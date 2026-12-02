// Địa chỉ file mô phỏng của web xem trước (M5 nhóm 1). Dùng được ở cả máy chủ và trình duyệt.
import type { SimulationUrl } from "../../src/reader/links";

/** Mô phỏng của sách đang soạn (đọc từ nguồn). `bookPath` là tên thư mục sách đã mã hóa. */
export function demoSimulationUrl(bookPath: string): SimulationUrl {
  return ({ lessonId, file }) => `/api/simulation?${new URLSearchParams({ book: decodeURIComponent(bookPath), lesson: lessonId, file })}`;
}

/** Mô phỏng của sách đã đăng (đọc qua cổng đọc). */
export function publishedSimulationUrl(bookId: string): SimulationUrl {
  return ({ lessonId, file }) => `/api/published-simulation?${new URLSearchParams({ book: bookId, lesson: lessonId, file })}`;
}