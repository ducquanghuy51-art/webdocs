import { BookToc } from "../../../../../src/reader/book-toc";
import { LessonNav } from "../../../../../src/reader/lesson-nav";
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
  const bookData = entry?.ok ? entry.compiled.book : undefined;

  // Web dùng thư viện tự đặt địa chỉ; ở web xem trước, bài nằm trong khung /frame.
  const bookPath = encodeURIComponent(decodeURIComponent(book));
  const lessonHref = (id: string) => `/frame/${bookPath}/${encodeURIComponent(id)}`;

  return (
    <ThemedArea>
      <main>
        <AutoRefresh version={version} />
        {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
        {document && bookData ? (
          <>
            <div data-toc-variant="inline">
              <BookToc book={bookData} lesson={document} lessonHref={lessonHref} />
            </div>
            {/* Phương án 2: đầu bài chỉ có liên kết sang trang mục lục. */}
            <div data-toc-variant="page">
              <div data-part="nav-shell" data-nav="toc">
                <nav data-block="toc" aria-label="Mục lục">
                  <a data-part="summary" href={`/toc/${bookPath}?lesson=${encodeURIComponent(document.id)}`}>
                    Mục lục →
                  </a>
                </nav>
              </div>
            </div>
            <LessonView lesson={document} lessonHref={lessonHref} />
            <LessonNav book={bookData} lessonId={document.id} lessonHref={lessonHref} />
          </>
        ) : null}
        {!entry || (entry.ok && !document) ? (
          <p>Không tìm thấy bài này. Có thể id của bài hoặc thư mục sách đã đổi.</p>
        ) : null}
      </main>
    </ThemedArea>
  );
}
