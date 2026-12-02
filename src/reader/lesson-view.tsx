import type { LessonDocument } from "../core/document.ts";
import { LessonHeader } from "./lesson-header.tsx";
import type { AssetUrl, LessonHref, LinkComponent, SimulationUrl } from "./links.ts";
import { renderBlocks, type BlockContext } from "./render-blocks.tsx";
import { lessonSections } from "./sections.ts";
interface LessonViewProps {
  lesson: LessonDocument;
  /** Có thì dẫn chiếu sang bài khác thành liên kết; không có thì chỉ hiện chữ. */
  lessonHref?: LessonHref;
  linkComponent?: LinkComponent;
  /** Địa chỉ ảnh có sẵn. Bài có ảnh mà không khai thì chỗ ảnh hiện dòng báo. */
  assetUrl?: AssetUrl;
  /** Địa chỉ file mô phỏng (xem `SimulationUrl`). Không khai thì chỗ mô phỏng hiện mô tả bằng chữ. */
  simulationUrl?: SimulationUrl;
}

export function LessonView({ lesson, lessonHref, linkComponent, assetUrl, simulationUrl }: LessonViewProps) {
  const context: BlockContext = {
    lessonId: lesson.id,
    lessonHref,
    assetUrl,
    simulationUrl,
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
