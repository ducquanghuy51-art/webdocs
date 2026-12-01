import { LessonView } from "../../../../../src/reader/lesson-view";
import { AutoRefresh } from "../../../../components/auto-refresh";
import { ErrorBox } from "../../../../components/error-box";
import { findBook, loadLibrary } from "../../../../lib/books";

export const dynamic = "force-dynamic";

export default async function LessonFramePage({
  params,
}: {
  params: Promise<{ book: string; lesson: string }>;
}) {
  const { book, lesson } = await params;
  const { version, entries } = loadLibrary();
  const entry = findBook(entries, book);
  const document = entry?.ok
    ? entry.compiled.lessons.find((item) => item.id === decodeURIComponent(lesson))
    : undefined;

  return (
    <main>
      <AutoRefresh version={version} />
      {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
      {document ? <LessonView lesson={document} /> : null}
      {!entry || (entry.ok && !document) ? (
        <p>Không tìm thấy bài này. Có thể id của bài hoặc thư mục sách đã đổi.</p>
      ) : null}
    </main>
  );
}
