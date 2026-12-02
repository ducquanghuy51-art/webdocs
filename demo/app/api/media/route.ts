// Đường trả âm thanh của web xem trước, từ sách đang soạn (M5 nhóm 2), có trả từng đoạn (Range). Web bán sách làm đường này
// qua cổng đọc (`gate.media`); web xem trước không phân quyền.
import { isMediaFile, mediaContentType, mediaHeaders, mediaPath, serveRange } from "../../../../src/core/assets";
import { findAsset } from "../../../lib/books";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const lesson = query.get("lesson") ?? "";
  const file = query.get("file") ?? "";
  const type = mediaContentType(file);
  const asset =
    type && /^[a-z][a-z0-9-]*$/.test(lesson) && isMediaFile(file)
      ? findAsset(encodeURIComponent(query.get("book") ?? ""), mediaPath(lesson, file))
      : undefined;
  if (!asset || !type) return new Response("Không có âm thanh này.", { status: 404 });
  const bytes = new Uint8Array(asset.bytes);
  const serving = serveRange(bytes.length, request.headers.get("range"), mediaHeaders(type, "private"));
  if (serving.status === 416) return new Response(null, { status: 416, headers: serving.headers });
  return new Response(bytes.slice(serving.range!.start, serving.range!.end + 1), { status: serving.status, headers: serving.headers });
}