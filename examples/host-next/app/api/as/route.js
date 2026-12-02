// Chỉ để thử: chọn người đọc giả lập.
export async function POST(request) {
  const form = await request.formData();
  const as = form.get("as") === "buyer" ? "buyer" : "guest";
  return new Response(null, { status: 303, headers: { Location: "/", "Set-Cookie": `as=${as}; Path=/; HttpOnly; SameSite=Lax` } });
}