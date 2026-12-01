import type { LessonDocument } from "../core/document.ts";

/**
 * Ba kiểu đầu trang đang chờ chủ dự án chọn (plan.md, M1 nhóm 2). Chọn xong thì chỉ
 * giữ một kiểu.
 */
export type HeaderStyle = "A" | "B" | "C";

const ROMAN: [number, string][] = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
  [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

export function romanNumeral(value: number): string {
  let rest = value;
  let result = "";
  for (const [size, symbol] of ROMAN) {
    while (rest >= size) {
      result += symbol;
      rest -= size;
    }
  }
  return result;
}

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

export function LessonHeader({ lesson, style }: { lesson: LessonDocument; style: HeaderStyle }) {
  const roman = romanNumeral(lesson.chapterNumber);
  const kicker = (
    <p data-part="kicker">
      <span>Chương</span> <span data-part="chapter-number">{roman}</span>
    </p>
  );
  const chapterLine = (
    <p data-part="chapter-line">
      Chương {roman} · {lesson.chapterTitle}
    </p>
  );
  const heading = <h1 data-part="lesson-title">{lesson.title}</h1>;

  if (style === "B") {
    return (
      <header data-block="chapter" data-variant="banner">
        {kicker}
        {heading}
        <p data-part="chapter-title">{lesson.chapterTitle}</p>
        <Ornament />
      </header>
    );
  }
  if (style === "C") {
    return (
      <header data-block="chapter" data-variant="compact">
        {chapterLine}
        {heading}
        <Ornament />
      </header>
    );
  }
  if (lesson.lessonIndex === 1) {
    return (
      <header data-block="chapter" data-variant="opening">
        {kicker}
        <p data-part="chapter-title">{lesson.chapterTitle}</p>
        <Ornament />
        {heading}
      </header>
    );
  }
  return (
    <header data-block="chapter" data-variant="continued">
      {chapterLine}
      {heading}
    </header>
  );
}
