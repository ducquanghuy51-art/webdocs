// Phần "nối" giữa web này và mdx-books. Web thật thay `canRead` bằng kiểm tra quyền mua của nó.
import { cookies } from "next/headers";
import { createReaderGate, openStore } from "mdx-books/server";

// Nơi chứa sách đã đăng: thư mục máy, hoặc "supabase://<bucket>" (khóa đọc từ biến môi trường, ở máy chủ).
const place = process.env.MDX_PUBLISHED_DIR ?? "published";
const store = openStore(place);

export const gate = createReaderGate({
  store,
  // `user` là thứ web tự định nghĩa. Ở đây chỉ có "guest" và "buyer".
  canRead: ({ user }) => user === "buyer",
});

export async function currentUser() {
  return (await cookies()).get("as")?.value === "buyer" ? "buyer" : "guest";
}

/** Mã các cuốn có trong nơi lưu. */
export async function listBooks() {
  const entries = (await store.list("")) ?? [];
  return entries.filter((entry) => entry.isDir && /^[a-z0-9][a-z0-9-]*$/.test(entry.name)).map((entry) => entry.name);
}

/** Địa chỉ âm thanh: đi qua đường /api/media để cổng kiểm quyền và trả từng đoạn. */
export const mediaUrl = (bookId) => ({ lessonId, file }) =>
  `/api/media?${new URLSearchParams({ book: bookId, lesson: lessonId, file })}`;

/** Địa chỉ mô phỏng: đi qua đường /api/simulation để cổng kiểm quyền và đặt tiêu đề bảo mật. */
export const simulationUrl = (bookId) => ({ lessonId, file }) =>
  `/api/simulation?${new URLSearchParams({ book: bookId, lesson: lessonId, file })}`;

/** Địa chỉ ảnh: đi qua đường /api/asset để cổng kiểm quyền. */
export const assetUrl = (bookId) => ({ lessonId, file }) => {
  const query = new URLSearchParams({ book: bookId, file });
  if (lessonId) query.set("lesson", lessonId);
  return `/api/asset?${query}`;
};