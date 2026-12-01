import { LessonView } from "../../../../../src/reader/lesson-view";
import { AutoRefresh } from "../../../../components/auto-refresh";
import { ErrorBox } from "../../../../components/error-box";
import { ThemedArea } from "../../../../components/theme-choice";
import { loadLesson } from "../../../../lib/books";

export const dynamic = "force-dynamic";

export default async function LessonFramePage({
  params,
}: {
  params: Promise<{ book: string; lesson: string }>;
}) {
  const { book, lesson } = await params;
  const { version, entry, document } = loadLesson(book, lesson);

  return (
    <ThemedArea>
      <main>
        <AutoRefresh version={version} />
        {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
        {document ? <LessonView lesson={document} /> : null}
        {!entry || (entry.ok && !document) ? (
          <p>Không tìm thấy bài này. Có thể id của bài hoặc thư mục sách đã đổi.</p>
        ) : null}
      </main>
    </ThemedArea>
  );
}
