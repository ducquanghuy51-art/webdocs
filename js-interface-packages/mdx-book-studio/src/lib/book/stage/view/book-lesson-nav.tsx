// Chuyển sang bài trước, bài sau, đi qua cả ranh giới chương (M2 nhóm 1) và trang phụ.
import { readingOrder, type BookDocument } from "../../../../schema/document.ts";
import type { LessonHref, LinkComponent } from "../../../core/links/links.ts";

interface LessonNavProps {
  book: BookDocument;
  /** Bài đang đọc. */
  lessonId: string;
  lessonHref: LessonHref;
  linkComponent?: LinkComponent;
  /** Địa chỉ trang sách. Có thì trang cuối cuốn dẫn về đó ở chỗ của "Bài sau". */
  bookHref?: string;
}

export function BookLessonNav({ book, lessonId, lessonHref, linkComponent, bookHref }: LessonNavProps) {
  const Link = linkComponent ?? "a";
  const lessons = readingOrder(book);
  const position = lessons.findIndex((lesson) => lesson.id === lessonId);
  const previous = position > 0 ? lessons[position - 1] : undefined;
  const next = position >= 0 ? lessons[position + 1] : undefined;
  const end = bookHref !== undefined && position >= 0 && !next ? bookHref : undefined;
  if (!previous && !next && end === undefined) return null;

  const link = (lesson: { id: string; title: string }, side: "prev" | "next") => (
    <Link href={lessonHref(lesson.id)} rel={side} data-part={side}>
      <span data-part="direction">{side === "prev" ? "← Bài trước" : "Bài sau →"}</span>
      <span data-part="name">{lesson.title}</span>
    </Link>
  );

  return (
    <div data-part="nav-shell" data-nav="lessons">
      <nav data-block="lesson-nav" aria-label="Chuyển bài">
        {previous ? link(previous, "prev") : null}
        {next ? link(next, "next") : null}
        {end !== undefined ? (
          <Link href={end} data-part="book-end">
            <span data-part="direction">Hết sách →</span>
            <span data-part="name">Về trang sách</span>
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
