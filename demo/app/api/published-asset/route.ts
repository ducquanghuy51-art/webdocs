// Đường trả ảnh của sách ĐÃ ĐĂNG. Chỉ trả file có trong manifest của bản hiện hành.
// Web bán sách làm đường này kèm kiểm quyền đọc bài chứa ảnh (M3 nhóm 4); ảnh bìa luôn công khai.
import { assetContentType } from "../../../../src/core/assets";
import { openPublished, readAsset } from "../../../lib/published";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const file = query.get("file") ?? "";
  const lesson = query.get("lesson");
  const type = assetContentType(file);
  const entry = await openPublished(query.get("book") ?? "");
  const bytes =
    type && entry.ok && (lesson === null || /^[a-z][a-z0-9-]*$/.test(lesson))
      ? readAsset(entry.book, lesson, file)
      : undefined;
  if (!bytes || !type) return new Response("Không có ảnh này.", { status: 404 });
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": type, "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" },
  });
}