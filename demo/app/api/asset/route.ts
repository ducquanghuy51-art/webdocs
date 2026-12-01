// Đường trả ảnh của web xem trước (M2 nhóm 4). Web bán sách làm đường này theo cùng cách,
// **kèm kiểm quyền đọc bài chứa ảnh trước khi trả** (M3). Web xem trước không phân quyền.
import { assetContentType, assetPath } from "../../../../src/core/assets";
import { findAsset } from "../../../lib/books";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const file = query.get("file") ?? "";
  const type = assetContentType(file);
  // Chỉ trả ảnh có trong danh sách của lần biên dịch, không ghép tham số thành đường dẫn.
  const asset = type
    ? findAsset(encodeURIComponent(query.get("book") ?? ""), assetPath(query.get("lesson"), file))
    : undefined;
  if (!asset || !type) return new Response("Không có ảnh này.", { status: 404 });
  return new Response(new Uint8Array(asset.bytes), {
    headers: {
      "Content-Type": type,
      // Trình duyệt không được đoán kiểu khác kiểu đã khai.
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    },
  });
}
