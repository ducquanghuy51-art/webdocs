import { readFile } from "node:fs/promises";
import path from "node:path";

import { FORMAT_VERSION, type LessonDocument } from "../../src/core/document";
import { LessonView } from "../../src/reader/lesson-view";

// Đọc lại JSON mỗi lần tải trang.
export const dynamic = "force-dynamic";

// M0 bước 2 chỉ hiện một bài mẫu. Bước 3 thay bằng trang chọn sách.
const BOOK = "derivative";
const LESSON = "tangent-line";

async function loadLesson(): Promise<LessonDocument | null> {
  const file = path.join(process.cwd(), ".mdx-books", BOOK, "lessons", `${LESSON}.json`);
  try {
    return JSON.parse(await readFile(file, "utf8")) as LessonDocument;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export default async function HomePage() {
  const lesson = await loadLesson();
  if (!lesson || lesson.formatVersion !== FORMAT_VERSION) {
    return (
      <main>
        <h1>Chưa có dữ liệu bài mẫu</h1>
        <p>Chạy lệnh sau rồi tải lại trang:</p>
        <pre>npm run book:build -- books/{BOOK}</pre>
      </main>
    );
  }
  return (
    <main>
      <LessonView lesson={lesson} />
    </main>
  );
}
