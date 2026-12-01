// Chuyển sang bài trước, bài sau, đi qua cả ranh giới chương (M2 nhóm 1).
import type { BookDocument } from "../core/document.ts";
import type { LessonHref, LinkComponent } from "./links.ts";

interface LessonNavProps {
  book: BookDocument;
  /** Bài đang đọc. */
  lessonId: string;
  lessonHref: LessonHref;
  linkComponent?: LinkComponent;
}

export function LessonNav({ book, lessonId, lessonHref, linkComponent }: LessonNavProps) {
  const Link = linkComponent ?? "a";
  // Thứ tự đọc: lần lượt các chương, trong mỗi chương lần lượt các bài.
  const lessons = book.chapters.flatMap((chapter) => chapter.lessons);
  const position = lessons.findIndex((lesson) => lesson.id === lessonId);
  const previous = position > 0 ? lessons[position - 1] : undefined;
  const next = position >= 0 ? lessons[position + 1] : undefined;
  if (!previous && !next) return null;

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
      </nav>
    </div>
  );
}
