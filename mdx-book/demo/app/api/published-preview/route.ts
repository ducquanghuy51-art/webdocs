// Đường lấy nội dung xem nhanh của sách ĐÃ ĐĂNG, qua cổng đọc (M3 nhóm 4): kiểm quyền bài chứa đích rồi mới cắt.
import { currentUser, gate } from "../../../lib/published";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const result = await gate().preview(
    query.get("book") ?? "",
    query.get("lesson") ?? "",
    query.get("target") ?? "",
    await currentUser(),
  );
  const headers = { "Cache-Control": "private, no-store" };
  if (result.status === "ok" || result.status === "locked") return Response.json(result, { headers });
  return Response.json({ status: "error" }, { status: result.status === "notfound" ? 404 : 500, headers });
}