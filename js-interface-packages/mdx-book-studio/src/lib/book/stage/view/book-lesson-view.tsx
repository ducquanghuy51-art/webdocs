import type { LessonDocument } from "../../../../schema/document.ts";
import { BookLessonHeader } from "./book-lesson-header.tsx";
import type { AssetUrl, LessonHref, LinkComponent, MediaUrl, SimulationUrl } from "../../../core/links/links.ts";
import { BookPageTurner } from "../../navigation/transitions/book-page-turner.tsx";
import { renderBookBlocks, type BlockContext } from "../flow/render-book-blocks.tsx";
import { lessonSections } from "../../navigation/transitions/book-sections.ts";
interface BookLessonViewProps {
  lesson: LessonDocument;
  /** Có thì dẫn chiếu sang bài khác thành liên kết; không có thì chỉ hiện chữ. */
  lessonHref?: LessonHref;
  linkComponent?: LinkComponent;
  /** Địa chỉ ảnh có sẵn. Bài có ảnh mà không khai thì chỗ ảnh hiện dòng báo. */
  assetUrl?: AssetUrl;
  /** Địa chỉ file mô phỏng (xem `SimulationUrl`). Không khai thì chỗ mô phỏng hiện mô tả bằng chữ. */
  simulationUrl?: SimulationUrl;
  /** Địa chỉ file âm thanh (xem `MediaUrl`). Không khai thì chỗ âm thanh hiện mô tả bằng chữ. */
  mediaUrl?: MediaUrl;
}

export function BookLessonView({ lesson, lessonHref, linkComponent, assetUrl, simulationUrl, mediaUrl }: BookLessonViewProps) {
  const context: BlockContext = {
    lessonId: lesson.id,
    lessonHref,
    assetUrl,
    simulationUrl,
    mediaUrl,
    Link: linkComponent ?? "a",
    anchors: new Map(lessonSections(lesson).map(({ anchor, heading }) => [heading, anchor])),
  };
  return (
    <div data-part="shell">
      <article data-part="lesson">
        <BookLessonHeader lesson={lesson} />
        {renderBookBlocks(lesson.blocks, context)}
      </article>
      <BookPageTurner lessonId={lesson.id} />
    </div>
  );
}
