"use client";

import type { LessonDocument } from "../../src/core/document";
import { LessonView } from "../../src/reader/lesson-view";
import { useHeaderChoice } from "./theme-choice";

/** Bài với kiểu đầu trang đang chọn thử. Bỏ lớp này sau khi chốt kiểu. */
export function LessonPreview({ lesson }: { lesson: LessonDocument }) {
  const [headerStyle] = useHeaderChoice();
  // key: đổi kiểu thì dựng lại đầu trang, để xem lại hiệu ứng mở bài.
  return <LessonView key={headerStyle} lesson={lesson} headerStyle={headerStyle} />;
}
