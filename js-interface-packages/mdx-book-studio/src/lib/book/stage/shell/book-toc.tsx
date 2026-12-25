// Mục lục của cả cuốn (M2 nhóm 1). Không cần mã chạy trên trình duyệt: đóng mở là việc
// của thẻ details, đi lại là việc của liên kết.
import type { BookDocument, LessonDocument, PageLink } from "../../../../schema/document.ts";
import { romanNumeral } from "../view/book-lesson-header.tsx";
import type { LessonHref, LinkComponent } from "../../../core/links/links.ts";
import { renderInline } from "../../../primitives/typography/render-inline.tsx";
import { BookDoneCount, BookDoneMark } from "../../navigation/progress/book-progress-widgets.tsx";
import { lessonSections } from "../../navigation/transitions/book-sections.ts";

interface BookTocProps {
  book: BookDocument;
  /** Bài đang đọc: được đánh dấu, và hiện các mục bên trong. */
  lesson?: LessonDocument;
  lessonHref: LessonHref;
  linkComponent?: LinkComponent;
  /** id các trang người đọc **không** đọc được: có nhãn "Khóa". Không đưa thì không đánh dấu trang nào. */
  locked?: ReadonlySet<string>;
}

/** Danh sách chương và bài, dùng cho mục lục ở trang bài và ở trang sách. */
export function BookChapterList({ book, lesson, lessonHref, linkComponent, locked }: BookTocProps) {
  const Link = linkComponent ?? "a";
  const sections = lesson ? lessonSections(lesson) : [];

  /** Một trang trong mục lục; trang đang đọc kèm các mục bên trong. Trang phụ không có dấu đã học. */
  const page = (item: PageLink, markable: boolean) => {
    const current = item.id === lesson?.id;
    const isLocked = locked?.has(item.id) === true;
    return (
      <li key={item.id}>
        <Link
          href={lessonHref(item.id)}
          data-part="lesson-link"
          data-locked={isLocked ? "true" : undefined}
          aria-current={current ? "page" : undefined}
        >
          {item.title}
          {isLocked ? <span data-part="lock-label">Khóa</span> : null}
          {markable && !isLocked ? <BookDoneMark bookId={book.id} lessonId={item.id} /> : null}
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
          <BookDoneCount bookId={book.id} lessonIds={bookLessons(book).map((item) => item.id)} />
          <BookChapterList {...props} />
        </details>
      </nav>
    </div>
  );
  if (bookHref === undefined) return toc;
  return (
    <>
      {/* Đứng riêng một ô để nằm cùng hàng với "Mục lục" trong BookReaderToolbar. */}
      <div data-part="nav-shell" data-nav="book">
        <nav data-block="book-link" aria-label="Trang sách">
          <Link href={bookHref}>Trang sách</Link>
        </nav>
      </div>
      {toc}
    </>
  );
}
