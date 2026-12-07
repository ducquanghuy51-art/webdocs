// Đường lấy nội dung xem nhanh của web xem trước (M2 nhóm 3). Web bán sách làm đường này
// theo cùng cách, **kèm kiểm quyền đọc trước khi trả nội dung** (M3).
import type { PreviewResult } from "../../../../src/core/preview";
import { findPreview } from "../../../../src/core/preview";
import { findBook, loadLibrary } from "../../../lib/books";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const { entries } = loadLibrary();
  // Chỉ nhận tên có trong danh sách quét được, không ghép tham số thành đường dẫn.
  const entry = findBook(entries, encodeURIComponent(query.get("book") ?? ""));
  const lesson = entry?.ok
    ? entry.compiled.lessons.find((item) => item.id === query.get("lesson"))
    : undefined;
  const content = lesson ? findPreview(lesson, query.get("target") ?? "") : null;
  const result: PreviewResult = content ? { status: "ok", content } : { status: "error" };
  return Response.json(result, { status: content ? 200 : 404 });
}
