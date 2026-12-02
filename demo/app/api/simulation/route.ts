// Đường trả file mô phỏng của web xem trước, từ sách đang soạn (M5 nhóm 1). Web bán sách làm đường này qua cổng đọc
// (`gate.simulation`) và đặt nguyên văn SIMULATION_HEADERS; web xem trước không phân quyền.
import { isSimulationFile, simulationPath, SIMULATION_HEADERS } from "../../../../src/core/assets";
import { findAsset } from "../../../lib/books";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const lesson = query.get("lesson") ?? "";
  const file = query.get("file") ?? "";
  // Chỉ trả file có trong danh sách của lần biên dịch, không ghép tham số thành đường dẫn.
  const asset =
    /^[a-z][a-z0-9-]*$/.test(lesson) && isSimulationFile(file)
      ? findAsset(encodeURIComponent(query.get("book") ?? ""), simulationPath(lesson, file))
      : undefined;
  if (!asset) return new Response("Không có mô phỏng này.", { status: 404 });
  return new Response(new Uint8Array(asset.bytes), { headers: { ...SIMULATION_HEADERS, "Cache-Control": "no-store" } });
}