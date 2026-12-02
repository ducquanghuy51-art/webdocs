// Đặt người đọc giả lập và phương án màn hình khóa (chỉ web xem trước). Chuyển về trang cũ.
import { LOCK_COOKIE, SEARCH_COOKIE, USER_COOKIE } from "../../../lib/published";

export async function POST(request: Request) {
  const form = await request.formData();
  const user = form.get("user");
  const variant = form.get("variant");
  const search = form.get("search");
  const next = String(form.get("next") ?? "/");
  // Chỉ chuyển về địa chỉ trong chính web này.
  const target = next.startsWith("/") && !next.startsWith("//") ? next : "/";
  const headers = new Headers({ Location: target });
  const cookie = (name: string, value: string) =>
    headers.append("Set-Cookie", `${name}=${value}; Path=/; HttpOnly; SameSite=Lax`);
  if (user === "guest" || user === "buyer" || user === "broken") cookie(USER_COOKIE, user);
  if (variant === "card" || variant === "blurred") cookie(LOCK_COOKIE, variant);
  if (search === "grouped" || search === "flat") cookie(SEARCH_COOKIE, search);
  return new Response(null, { status: 303, headers });
}