import type { LessonDocument } from "../../../../schema/document.ts";
import { romanNumeral } from "../../../core/text/roman-numeral.ts";

export { romanNumeral };

/** Họa tiết hình thoi giữa hai đường kẻ đôi, lấy từ bản mẫu cũ. */
function Ornament() {
  return (
    <svg data-part="ornament" viewBox="0 0 240 24" aria-hidden="true">
      {/* pathLength=1 để làm được hiệu ứng vẽ nét. */}
      <path pathLength={1} d="M20 10h82M138 10h82M44 15h58M138 15h58" />
      <path data-part="ornament-fill" d="M120 4l8 8-8 8-8-8z" />
      <circle cx="106" cy="12.5" r="1.6" />
      <circle cx="134" cy="12.5" r="1.6" />
    </svg>
  );
}

/**
 * Trang phụ chỉ có tiêu đề. Bài đầu chương có đầu chương đầy đủ (số La Mã, tên chương, họa tiết) rồi đến tên bài.
 * Các bài sau chỉ có một dòng nhỏ ghi chương.
 */
export function BookLessonHeader({ lesson }: { lesson: LessonDocument }) {
  const roman = romanNumeral(lesson.chapterNumber);
  const heading = <h1 data-part="lesson-title">{lesson.title}</h1>;

  if (lesson.part) {
    return (
      <header data-block="chapter" data-variant="page">
        {heading}
      </header>
    );
  }

  if (lesson.lessonIndex === 1) {
    return (
      <header data-block="chapter" data-variant="opening">
        <p data-part="kicker">
          <span>Chương</span> <span data-part="chapter-number">{roman}</span>
        </p>
        <p data-part="chapter-title">{lesson.chapterTitle}</p>
        <Ornament />
        {heading}
      </header>
    );
  }
  return (
    <header data-block="chapter" data-variant="continued">
      <p data-part="chapter-line">
        Chương {roman} · {lesson.chapterTitle}
      </p>
      {heading}
    </header>
  );
}
