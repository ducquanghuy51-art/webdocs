// Địa chỉ ảnh của khu "Sách đã đăng". Dùng được ở cả máy chủ và trình duyệt.
import type { AssetUrl } from "../../src/reader/links";

export function publishedAssetUrl(bookId: string): AssetUrl {
  return ({ lessonId, file }) => {
    const query = new URLSearchParams({ book: bookId, file });
    if (lessonId) query.set("lesson", lessonId);
    return `/api/published-asset?${query}`;
  };
}