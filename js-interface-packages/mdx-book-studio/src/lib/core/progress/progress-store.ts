// Nơi lưu "bài đã học" (M2 nhóm 2). Mặc định lưu trong trình duyệt; web bán sách thay bằng
// kho riêng (cơ sở dữ liệu) qua ProgressProvider.

export interface ProgressStore {
  /** `id` các bài đã học của một cuốn. */
  load(bookId: string): readonly string[] | Promise<readonly string[]>;
  /** Ghi một bài là đã học, hoặc bỏ đánh dấu. Ném lỗi nếu không lưu được. */
  setDone(bookId: string, lessonId: string, done: boolean): void | Promise<void>;
  /** Không bắt buộc: gọi `onChange` khi dữ liệu đổi từ nơi khác. Trả về hàm hủy. */
  subscribe?(bookId: string, onChange: () => void): () => void;
}

const keyOf = (bookId: string) => `mdx-books.done.${bookId}`;

function readList(bookId: string): string[] {
  try {
    const data: unknown = JSON.parse(window.localStorage.getItem(keyOf(bookId)) ?? "[]");
    return Array.isArray(data) ? data.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return []; // Chưa có, hỏng, hoặc trình duyệt chặn lưu trữ.
  }
}

/** Lưu trong trình duyệt: đổi máy, đổi trình duyệt hoặc xóa dữ liệu thì mất. */
export const browserProgressStore: ProgressStore = {
  load: readList,
  setDone(bookId, lessonId, done) {
    // Đọc lại ngay trước khi ghi, để không đè bài vừa đánh dấu ở thẻ trình duyệt khác.
    const others = readList(bookId).filter((id) => id !== lessonId);
    window.localStorage.setItem(keyOf(bookId), JSON.stringify(done ? [...others, lessonId] : others));
  },
  subscribe(bookId, onChange) {
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === keyOf(bookId)) onChange();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  },
};
