import { serveRange } from "mdx-books/core";

import { currentUser, gate } from "../../../lib/host";

export const dynamic = "force-dynamic";

// Trả âm thanh qua cổng đọc: kiểm quyền bài chứa âm thanh, rồi trả từng đoạn (Range) để người nghe tua được.
export async function GET(request) {
  const query = new URL(request.url).searchParams;
  const result = await gate.media(query.get("book") ?? "", query.get("lesson") ?? "", query.get("file") ?? "", await currentUser());
  if (result.status === "locked") return new Response("Bài này chưa mở khóa.", { status: 403 });
  if (result.status === "notfound") return new Response("Không có âm thanh này.", { status: 404 });
  if (result.status === "error") return new Response("Không kiểm tra được quyền đọc.", { status: 500 });
  const serving = serveRange(result.bytes.length, request.headers.get("range"), result.headers);
  if (serving.status === 416) return new Response(null, { status: 416, headers: serving.headers });
  return new Response(result.bytes.slice(serving.range.start, serving.range.end + 1), { status: serving.status, headers: serving.headers });
}