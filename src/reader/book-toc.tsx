// Mục lục của cả cuốn (M2 nhóm 1). Không cần mã chạy trên trình duyệt: đóng mở là việc
// của thẻ details, đi lại là việc của liên kết.
import type { BookDocument, LessonDocument, PageLink } from "../core/document.ts";
import { romanNumeral } from "./lesson-header.tsx";
import type { LessonHref, LinkComponent } from "./links.ts";
import { renderInline } from "./render-inline.tsx";
import { DoneCount, DoneMark } from "./progress.tsx";
import { lessonSections } from "./sections.ts";

interface BookTocProps {
  book: BookDocument;
  /** Bài đang đọc: được đánh dấu, và hiện các mục bên trong. */
  lesson?: LessonDocument;
  lessonHref: LessonHref;
  linkComponent?: LinkComponent;
}

/** Danh sách chương và bài, dùng cho mục lục ở trang bài và ở trang sách. */
export function ChapterList({ book, lesson, lessonHref, linkComponent }: BookTocProps) {
  const Link = linkComponent ?? "a";
  const sections = lesson ? lessonSections(lesson) : [];

  /** Một trang trong mục lục; trang đang đọc kèm các mục bên trong. Trang phụ không có dấu đã học. */
  const page = (item: PageLink, markable: boolean) => {
    const current = item.id === lesson?.id;
    return (
      <li key={item.id}>
        <Link
          href={lessonHref(item.id)}
          data-part="lesson-link"
          aria-current={current ? "page" : undefined}
        >
          {item.title}
          {markable ? <DoneMark bookId={book.id} lessonId={item.id} /> : null}
        </Link>
        {current && sections.length ? (
          <ul data-part="sections">
            {sections.map(({ anchor, heading }) => {
              const text = renderInline(heading.children, {
                lessonId: item.id,
                Link,
                textOnly: true,
              });
              return (
                <li key={anchor} data-level={heading.depth}>
                  {/* Mục của bài đang đọc nằm ngay trong trang. */}
                  <a href={`#${anchor}`}>{text}</a>
                </li>
              );
            })}
          </ul>
        ) : null}
      </li>
    );
  };
  const extra = (part: "front" | "back") =>
    book[part] ? (
      <li key={part} data-matter={part}>
        <ol data-part="lessons">{book[part].map((item) => page(item, false))}</ol>
      </li>
    ) : null;

  return (
    <ol data-part="chapters">
      {extra("front")}
      {book.chapters.map((chapter) => (
        <li key={chapter.id}>
          <span data-part="chapter">
            Chương {romanNumeral(chapter.number)} · {chapter.title}
          </span>
          <ol data-part="lessons">{chapter.lessons.map((item) => page(item, true))}</ol>
        </li>
      ))}
      {extra("back")}
    </ol>
  );
}

/** Mọi bài của cuốn, theo thứ tự đọc. */
export const bookLessons = (book: BookDocument) =>
  book.chapters.flatMap((chapter) => chapter.lessons);

/** Đặt ở đầu trang bài: gập lại, đóng sẵn. `bookHref` là địa chỉ trang sách, nếu web có. */
export function BookToc(props: BookTocProps & { bookHref?: string }) {
  const { book, bookHref, linkComponent } = props;
  const Link = linkComponent ?? "a";
  const toc = (
    <div data-part="nav-shell" data-nav="toc">
      <nav data-block="toc" aria-label="Mục lục">
        <details>
          <summary data-part="summary">Mục lục</summary>
          {bookHref !== undefined ? (
            <p data-part="book-line">
              <Link href={bookHref}>{book.title}</Link>
            </p>
          ) : null}
          <DoneCount bookId={book.id} lessonIds={bookLessons(book).map((item) => item.id)} />
          <ChapterList {...props} />
        </details>
      </nav>
    </div>
  );
  if (bookHref === undefined) return toc;
  return (
    <>
      {/* Đứng riêng một ô để nằm cùng hàng với "Mục lục" trong ReaderToolbar. */}
      <div data-part="nav-shell" data-nav="book">
        <nav data-block="book-link" aria-label="Trang sách">
          <Link href={bookHref}>Trang sách</Link>
        </nav>
      </div>
      {toc}
    </>
  );
}
