// Mục lục của cả cuốn (M2 nhóm 1). Không cần mã chạy trên trình duyệt: đóng mở là việc
// của thẻ details, đi lại là việc của liên kết.
import type { BookDocument, LessonDocument } from "../core/document.ts";
import { romanNumeral } from "./lesson-header.tsx";
import type { LessonHref, LinkComponent } from "./links.ts";
import { renderInline } from "./render-inline.tsx";
import { lessonSections } from "./sections.ts";

interface BookTocProps {
  book: BookDocument;
  /** Bài đang đọc: được đánh dấu, và hiện các mục bên trong. */
  lesson?: LessonDocument;
  lessonHref: LessonHref;
  linkComponent?: LinkComponent;
  /**
   * `true` (mặc định): đặt ở đầu trang bài, gập lại, đóng sẵn.
   * `false`: dùng cho một trang mục lục riêng, hiện sẵn cả cuốn.
   */
  collapsible?: boolean;
}

export function BookToc({
  book,
  lesson,
  lessonHref,
  linkComponent,
  collapsible = true,
}: BookTocProps) {
  const Link = linkComponent ?? "a";
  const sections = lesson ? lessonSections(lesson) : [];

  const list = (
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
                            {/* Ở trang bài, mục nằm ngay trong trang; ở trang mục lục
                                riêng thì phải sang trang bài. */}
                            {collapsible ? (
                              <a href={`#${anchor}`}>{text}</a>
                            ) : (
                              <Link href={`${lessonHref(item.id)}#${anchor}`}>{text}</Link>
                            )}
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

  return (
    <div data-part="nav-shell" data-nav="toc">
      <nav data-block="toc" aria-label="Mục lục">
        {collapsible ? (
          <details>
            <summary data-part="summary">Mục lục</summary>
            {list}
          </details>
        ) : (
          <>
            <h1 data-part="book-title">{book.title}</h1>
            <p data-part="summary">Mục lục</p>
            {list}
          </>
        )}
      </nav>
    </div>
  );
}
