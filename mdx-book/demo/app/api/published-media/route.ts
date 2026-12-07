// Đường trả âm thanh của sách ĐÃ ĐĂNG, qua cổng đọc (M5 nhóm 2): kiểm quyền bài chứa âm thanh, trả từng đoạn (Range).
import { serveRange } from "../../../../src/core/assets";
import { currentUser, gate } from "../../../lib/published";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const result = await gate().media(query.get("book") ?? "", query.get("lesson") ?? "", query.get("file") ?? "", await currentUser());
  if (result.status === "locked") return new Response("Bài này chưa mở khóa.", { status: 403 });
  if (result.status === "notfound") return new Response("Không có âm thanh này.", { status: 404 });
  if (result.status === "error") return new Response("Không kiểm tra được quyền đọc.", { status: 500 });
  const bytes = new Uint8Array(result.bytes);
  const serving = serveRange(bytes.length, request.headers.get("range"), result.headers);
  if (serving.status === 416) return new Response(null, { status: 416, headers: serving.headers });
  return new Response(bytes.slice(serving.range!.start, serving.range!.end + 1), { status: serving.status, headers: serving.headers });
}