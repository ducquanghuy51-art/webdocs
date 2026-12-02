import { BookToc } from "../../../../../src/reader/book-toc";
import { LessonNav } from "../../../../../src/reader/lesson-nav";
import { LessonView } from "../../../../../src/reader/lesson-view";
import { LessonDone } from "../../../../../src/reader/progress";
import { ReaderOptions } from "../../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../../src/reader/reader-toolbar";
import { ThemedArea } from "../../../../components/theme-choice";
import { openPublished, readBookDocument, readLessonDocument } from "../../../../lib/published";
import { publishedAssetUrl } from "../../../../lib/published-url";

export const dynamic = "force-dynamic";

export default async function PublishedLessonPage({
  params,
}: {
  params: Promise<{ book: string; lesson: string }>;
}) {
  const { book: bookParam, lesson: lessonParam } = await params;
  const id = decodeURIComponent(bookParam);
  const lessonId = decodeURIComponent(lessonParam);
  const entry = await openPublished(id);
  const document = entry.ok ? readLessonDocument(entry.book, lessonId) : undefined;
  const base = `/published/${encodeURIComponent(id)}`;
  const lessonHref = (target: string) => `${base}/${encodeURIComponent(target)}`;

  return (
    <ThemedArea>
      <main>
        {!entry.ok ? <p>Không mở được sách đã đăng: {entry.problem}</p> : null}
        {entry.ok && !document ? <p>Bản {entry.book.revision} không có bài này.</p> : null}
        {entry.ok && document ? (
          <>
            <p data-part="published-note">Bản đã đăng {entry.book.revision}.</p>
            <ReaderToolbar>
              <BookToc book={readBookDocument(entry.book)} lesson={document} lessonHref={lessonHref} bookHref={base} />
              <ReaderOptions />
            </ReaderToolbar>
            <LessonView lesson={document} lessonHref={lessonHref} assetUrl={publishedAssetUrl(id)} />
            {document.part ? null : <LessonDone bookId={id} lessonId={document.id} />}
            <LessonNav book={readBookDocument(entry.book)} lessonId={document.id} lessonHref={lessonHref} bookHref={base} />
          </>
        ) : null}
      </main>
    </ThemedArea>
  );
}