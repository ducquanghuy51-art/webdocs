import { BookTheme, BookToc, LessonNav, LessonView, BookLockedLesson, ReaderOptions, ReaderToolbar } from "mdx-books/reader";

import { assetUrl, currentUser, gate, mediaUrl, simulationUrl } from "../../../lib/host";

export const dynamic = "force-dynamic";

export default async function LessonRoute({ params }) {
  const { book, lesson } = await params;
  const user = await currentUser();
  const [catalog, result] = await Promise.all([gate.catalog(book, user), gate.lesson(book, lesson, user)]);
  if (catalog.status !== "ok" || result.status === "notfound") return <main><p>Không tìm thấy bài này.</p></main>;
  if (result.status === "error") return <main><p>Không kiểm tra được quyền đọc. Thử lại sau.</p></main>;

  const lessonHref = (id) => `/${book}/${id}`;
  const locked = new Set(catalog.locked);
  return (
    <BookTheme book={catalog.book} theme="paper">
    <main>
      {result.status === "locked" ? (
        <>
          <ReaderToolbar>
            <BookToc book={catalog.book} lessonHref={lessonHref} bookHref={`/${book}`} locked={locked} />
            <ReaderOptions />
          </ReaderToolbar>
          {/* Web chèn nút mua và giá của nó vào đây. */}
          <BookLockedLesson page={result.page} bookHref={`/${book}`}>
            <button type="button" disabled>Mua sách</button>
          </BookLockedLesson>
        </>
      ) : (
        <>
          <ReaderToolbar>
            <BookToc book={catalog.book} lesson={result.lesson} lessonHref={lessonHref} bookHref={`/${book}`} locked={locked} />
            <ReaderOptions />
          </ReaderToolbar>
          <LessonView lesson={result.lesson} lessonHref={lessonHref} assetUrl={assetUrl(book)} simulationUrl={simulationUrl(book)} mediaUrl={mediaUrl(book)} />
          <LessonNav book={catalog.book} lessonId={result.lesson.id} lessonHref={lessonHref} bookHref={`/${book}`} />
        </>
      )}
    </main>
    </BookTheme>
  );
}