// Địa chỉ ảnh của web xem trước. Dùng được ở cả máy chủ và trình duyệt.
import type { AssetUrl } from "../../src/reader/links";

/** `bookPath` là tên thư mục sách đã mã hóa. */
export function demoAssetUrl(bookPath: string): AssetUrl {
  return ({ lessonId, file }) => {
    const query = new URLSearchParams({ book: decodeURIComponent(bookPath), file });
    if (lessonId) query.set("lesson", lessonId);
    return `/api/asset?${query}`;
  };
}
