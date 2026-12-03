import { LessonView } from "../../../../src/reader/lesson-view";
import { renderBlocks } from "../../../../src/reader/render-blocks";
import { AutoRefresh } from "../../../components/auto-refresh";
import { DraftArea } from "../../../components/theme-drafts";
import { demoAssetUrl } from "../../../lib/asset-url";
import { loadLesson } from "../../../lib/books";
import "../drafts.css";

export const dynamic = "force-dynamic";

// Một bài thật: đầu bài, tiêu đề mục, định nghĩa, định lý, ví dụ, công thức, hình.
const BOOK = "calculus-models";
const LESSON = "continuity";
// Bài trên không có khối "Lưu ý", nên lấy thêm khối đó từ một bài khác của cùng cuốn.
const NOTE_LESSON = "limit-idea";

export default function ThemeDraftFramePage() {
  const { version, document } = loadLesson(BOOK, LESSON);
  const source = loadLesson(BOOK, NOTE_LESSON).document;
  const note = source?.blocks.find((block) => block.type === "block" && block.tag === "Note");

  return (
    <DraftArea>
      <main>
        <AutoRefresh version={version} />
        {document ? (
          <LessonView lesson={document} assetUrl={demoAssetUrl(BOOK)} />
        ) : (
          <p>Không mở được bài dùng để so sánh: sách {BOOK}, bài {LESSON}.</p>
        )}
        {source && note ? (
          <div data-part="shell">
            <div data-part="lesson">
              <h2>Khối “Lưu ý” (lấy từ bài “{source.title}”)</h2>
              {renderBlocks([note], { lessonId: source.id, Link: "a", anchors: new Map() })}
            </div>
          </div>
        ) : null}
      </main>
    </DraftArea>
  );
}
