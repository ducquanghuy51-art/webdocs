import { currentUser, gate } from "../../../lib/host";

export const dynamic = "force-dynamic";

// Trả file mô phỏng qua cổng đọc: kiểm quyền bài chứa mô phỏng, rồi đặt NGUYÊN VĂN bộ tiêu đề bảo mật của thư viện
// (chỉ thị `sandbox` giữ cách ly kể cả khi ai đó mở thẳng địa chỉ này).
export async function GET(request) {
  const query = new URL(request.url).searchParams;
  const result = await gate.simulation(query.get("book") ?? "", query.get("lesson") ?? "", query.get("file") ?? "", await currentUser());
  if (result.status === "locked") return new Response("Bài này chưa mở khóa.", { status: 403 });
  if (result.status === "notfound") return new Response("Không có mô phỏng này.", { status: 404 });
  if (result.status === "error") return new Response("Không kiểm tra được quyền đọc.", { status: 500 });
  return new Response(result.bytes, { headers: result.headers });
}