// Đường trả file mô phỏng của sách ĐÃ ĐĂNG, qua cổng đọc (M5 nhóm 1): kiểm quyền bài chứa mô phỏng, đặt đủ tiêu đề bảo mật.
import { currentUser, gate } from "../../../lib/published";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const result = await gate().simulation(query.get("book") ?? "", query.get("lesson") ?? "", query.get("file") ?? "", await currentUser());
  if (result.status === "locked") return new Response("Bài này chưa mở khóa.", { status: 403 });
  if (result.status === "notfound") return new Response("Không có mô phỏng này.", { status: 404 });
  if (result.status === "error") return new Response("Không kiểm tra được quyền đọc.", { status: 500 });
  return new Response(new Uint8Array(result.bytes), { headers: result.headers });
}