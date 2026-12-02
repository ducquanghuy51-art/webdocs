import { currentUser, gate } from "../../../lib/host";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const query = new URL(request.url).searchParams;
  const result = await gate.asset(query.get("book") ?? "", query.get("lesson"), query.get("file") ?? "", await currentUser());
  if (result.status === "locked") return new Response("Bài này chưa mở khóa.", { status: 403 });
  if (result.status === "notfound") return new Response("Không có ảnh này.", { status: 404 });
  if (result.status === "error") return new Response("Không kiểm tra được quyền đọc.", { status: 500 });
  return new Response(result.bytes, {
    headers: {
      "Content-Type": result.contentType,
      "X-Content-Type-Options": "nosniff",
      // Bài khóa không được vào cache công khai.
      "Cache-Control": result.cache === "public" ? "public, max-age=60" : "private, no-store",
    },
  });
}