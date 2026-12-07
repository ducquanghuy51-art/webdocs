// Cách web xem trước ĐỌC sách đã đăng (M3 nhóm 4): mọi thứ đi qua cổng đọc của thư viện.
// Web bán sách làm tương tự, với `canRead` thật của nó. Ở đây `canRead` là giả lập, chọn bằng cookie.
import { cookies } from "next/headers";
import path from "node:path";

import { createReaderGate, openStore, type PublishStore, type ReaderGate } from "../../src/server/index";

export type DemoUser = "guest" | "buyer" | "broken";
export type LockVariant = "card" | "blurred";
export type SearchVariant = "grouped" | "flat";

export const USER_COOKIE = "mdx-demo-user";
export const LOCK_COOKIE = "mdx-demo-lock";
export const SEARCH_COOKIE = "mdx-demo-search";

const BOOK_ID = /^[a-z0-9][a-z0-9-]*$/;

/** Nơi lưu: thư mục máy hoặc `supabase://<bucket>`. Khóa Supabase đọc ở máy chủ, không xuống trình duyệt. */
export function publishedPlace(): string {
  const value = process.env["MDX_PUBLISHED_DIR"] ?? ".published";
  return value.startsWith("supabase://") ? value : path.resolve(/*turbopackIgnore: true*/ value);
}

const shared = globalThis as { __mdxPublished?: { place: string; store: PublishStore; gate: ReaderGate<DemoUser> } };

function state() {
  const place = publishedPlace();
  if (shared.__mdxPublished?.place !== place) {
    const store = openStore(place);
    const gate = createReaderGate<DemoUser>({
      store,
      canRead: ({ user }) => {
        if (user === "broken") throw new Error("lỗi kiểm quyền giả lập");
        return user === "buyer";
      },
      onError: (error) => console.error("[cổng đọc]", error instanceof Error ? error.message : "lỗi"),
    });
    shared.__mdxPublished = { place, store, gate };
  }
  return shared.__mdxPublished;
}

export const gate = (): ReaderGate<DemoUser> => state().gate;

export async function currentUser(): Promise<DemoUser> {
  const value = (await cookies()).get(USER_COOKIE)?.value;
  return value === "buyer" || value === "broken" ? value : "guest";
}

export async function searchVariant(): Promise<SearchVariant> {
  return (await cookies()).get(SEARCH_COOKIE)?.value === "flat" ? "flat" : "grouped";
}

export async function lockVariant(): Promise<LockVariant> {
  return (await cookies()).get(LOCK_COOKIE)?.value === "blurred" ? "blurred" : "card";
}

/** Mã các cuốn có trong nơi lưu. */
export async function listPublished(): Promise<string[]> {
  const entries = (await state().store.list("")) ?? [];
  return entries
    .filter((entry) => entry.isDir && BOOK_ID.test(entry.name))
    .map((entry) => entry.name)
    .sort();
}