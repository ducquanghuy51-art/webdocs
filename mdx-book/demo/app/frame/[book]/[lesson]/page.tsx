import { BookToc } from "../../../../../src/reader/book-toc";
import { LessonNav } from "../../../../../src/reader/lesson-nav";
import { LessonView } from "../../../../../src/reader/lesson-view";
import { LessonDone } from "../../../../../src/reader/progress";
import { ReaderOptions } from "../../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../../src/reader/reader-toolbar";
import { AutoRefresh } from "../../../../components/auto-refresh";
import { DemoPreview } from "../../../../components/demo-preview";
import { ErrorBox } from "../../../../components/error-box";
import { TrialArea } from "../../../../components/theme-choice";
import { demoAssetUrl } from "../../../../lib/asset-url";
import { demoMediaUrl, demoSimulationUrl } from "../../../../lib/simulation-url";
import { loadLesson } from "../../../../lib/books";
import { requestedDesign } from "../../../../lib/design-server";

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
    <TrialArea book={bookData} initialDesign={await requestedDesign()}>
      <main>
        <AutoRefresh version={version} />
        {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
        {document && bookData ? (
          <DemoPreview book={bookPath}>
            <ReaderToolbar>
              <BookToc
                book={bookData}
                lesson={document}
                lessonHref={lessonHref}
                bookHref={`/frame/${bookPath}`}
              />
              <ReaderOptions />
            </ReaderToolbar>
            <LessonView
              lesson={document}
              lessonHref={lessonHref}
              assetUrl={demoAssetUrl(bookPath)}
              simulationUrl={demoSimulationUrl(bookPath)}
              mediaUrl={demoMediaUrl(bookPath)}
            />
            {document.part ? null : <LessonDone bookId={bookData.id} lessonId={document.id} />}
            <LessonNav
              book={bookData}
              lessonId={document.id}
              lessonHref={lessonHref}
              bookHref={`/frame/${bookPath}`}
            />
          </DemoPreview>
        ) : null}
        {!entry || (entry.ok && !document) ? (
          <p>Không tìm thấy bài này. Có thể id của bài hoặc thư mục sách đã đổi.</p>
        ) : null}
      </main>
    </TrialArea>
  );
}
