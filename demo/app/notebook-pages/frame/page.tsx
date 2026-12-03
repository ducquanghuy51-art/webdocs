import { BookPage } from "../../../../src/reader/book-page";
import { BookToc } from "../../../../src/reader/book-toc";
import { LessonNav } from "../../../../src/reader/lesson-nav";
import { LessonView } from "../../../../src/reader/lesson-view";
import { LockedLesson } from "../../../../src/reader/locked-lesson";
import { LessonDone } from "../../../../src/reader/progress";
import { ReaderOptions } from "../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../src/reader/reader-toolbar";
import { ThemedArea } from "../../../components/theme-choice";
import { demoAssetUrl } from "../../../lib/asset-url";
import { findBook, loadLesson, loadLibrary } from "../../../lib/books";
import "../variants.css";

export const dynamic = "force-dynamic";

const BOOK = "calculus-models";
const LESSON = "notation";
const NAV_BOOK = "block-samples";
const NAV_LESSON = "support-blocks";

export default async function NotebookPagesFramePage({
  searchParams,
}: {
  searchParams: Promise<{ set?: string; variant?: string }>;
}) {
  const { set, variant } = await searchParams;
  const chosen = set === "nav" || set === "lock" ? set : "book";
  return (
    <div data-compare={chosen} data-variant-choice={variant === "2" ? "2" : "1"}>
      <ThemedArea book={{ theme: "notebook" }}>
        <main>
          {chosen === "book" ? <BookSample /> : chosen === "nav" ? <NavSample /> : <LockSample />}
        </main>
      </ThemedArea>
    </div>
  );
}

function BookSample() {
  const entry = findBook(loadLibrary().entries, BOOK);
  if (!entry?.ok) return <p>Không mở được sách dùng để so: {BOOK}.</p>;
  return (
    <>
      <ReaderToolbar>
        <ReaderOptions />
      </ReaderToolbar>
      <BookPage book={entry.compiled.book} lessonHref={(id) => `/frame/${BOOK}/${id}`} assetUrl={demoAssetUrl(BOOK)} />
    </>
  );
}

function NavSample() {
  const { entry, document } = loadLesson(NAV_BOOK, NAV_LESSON);
  const book = entry?.ok ? entry.compiled.book : undefined;
  if (!document || !book) return <p>Không mở được bài dùng để so: {NAV_LESSON}.</p>;
  const lessonHref = (id: string) => `/frame/${NAV_BOOK}/${id}`;
  // Chỉ lấy đoạn đầu bài để thấy cả đầu và cuối trang trong một khung.
  const short = { ...document, blocks: document.blocks.slice(0, 3) };
  return (
    <>
      <ReaderToolbar>
        <BookToc book={book} lesson={document} lessonHref={lessonHref} bookHref={`/frame/${NAV_BOOK}`} />
        <ReaderOptions />
      </ReaderToolbar>
      <LessonView lesson={short} assetUrl={demoAssetUrl(NAV_BOOK)} />
      <LessonDone bookId={book.id} lessonId={document.id} />
      <LessonNav book={book} lessonId={document.id} lessonHref={lessonHref} bookHref={`/frame/${NAV_BOOK}`} />
    </>
  );
}

function LockSample() {
  return (
    <LockedLesson
      page={{ id: "pythagoras", title: "Định lý Pythagore", chapterNumber: 2, chapterTitle: "Tam giác vuông" }}
      bookHref="/frame/notebook-sample"
    >
      <button type="button">Mua sách (nút của web bán sách)</button>
    </LockedLesson>
  );
}
