import type { LessonDocument } from "../core/document.ts";
import { LessonHeader } from "./lesson-header.tsx";
import type { LessonHref, LinkComponent } from "./links.ts";
import { renderBlocks, type BlockContext } from "./render-blocks.tsx";
import { lessonSections } from "./sections.ts";
interface LessonViewProps {
  lesson: LessonDocument;
  /** Có thì dẫn chiếu sang bài khác thành liên kết; không có thì chỉ hiện chữ. */
  lessonHref?: LessonHref;
  linkComponent?: LinkComponent;
}

export function LessonView({ lesson, lessonHref, linkComponent }: LessonViewProps) {
  const context: BlockContext = {
    lessonId: lesson.id,
    lessonHref,
    Link: linkComponent ?? "a",
    anchors: new Map(lessonSections(lesson).map(({ anchor, heading }) => [heading, anchor])),
  };
  return (
    <div data-part="shell">
      <article data-part="lesson">
        <LessonHeader lesson={lesson} />
        {renderBlocks(lesson.blocks, context)}
      </article>
    </div>
  );
}
