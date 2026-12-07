// Chỉ dùng ở máy chủ.
import { cookies } from "next/headers";

import { DESIGN_COOKIE, parseDesign, type DesignChoice } from "./design-choice";

/** Giao diện người xem đã chọn, để trang được dựng đúng ngay từ đầu. */
export async function requestedDesign(): Promise<DesignChoice> {
  return parseDesign((await cookies()).get(DESIGN_COOKIE)?.value);
}
