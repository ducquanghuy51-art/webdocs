// Mục lục của cả cuốn (M2 nhóm 1). Không cần mã chạy trên trình duyệt: đóng mở là việc
// của thẻ details, đi lại là việc của liên kết.
import type { BookDocument, LessonDocument } from "../core/document.ts";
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

  return (
    <ol data-part="chapters">
      {book.chapters.map((chapter) => (
        <li key={chapter.id}>
          <span data-part="chapter">
            Chương {romanNumeral(chapter.number)} · {chapter.title}
          </span>
          <ol data-part="lessons">
            {chapter.lessons.map((item) => {
              const current = item.id === lesson?.id;
              return (
                <li key={item.id}>
                  <Link
                    href={lessonHref(item.id)}
                    data-part="lesson-link"
                    aria-current={current ? "page" : undefined}
                  >
                    {item.title}
                    <DoneMark bookId={book.id} lessonId={item.id} />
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
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}

/** Mọi bài của cuốn, theo thứ tự đọc. */
export const bookLessons = (book: BookDocument) =>
  book.chapters.flatMap((chapter) => chapter.lessons);

/** Đặt ở đầu trang bài: gập lại, đóng sẵn. */
export function BookToc(props: BookTocProps) {
  const { book } = props;
  return (
    <div data-part="nav-shell" data-nav="toc">
      <nav data-block="toc" aria-label="Mục lục">
        <details>
          <summary data-part="summary">Mục lục</summary>
          <DoneCount bookId={book.id} lessonIds={bookLessons(book).map((item) => item.id)} />
          <ChapterList {...props} />
        </details>
      </nav>
    </div>
  );
}
