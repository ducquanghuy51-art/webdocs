import { LessonView } from "../../../../src/reader/lesson-view";
import { AutoRefresh } from "../../../components/auto-refresh";
import { DraftArea } from "../../../components/theme-drafts";
import { demoAssetUrl } from "../../../lib/asset-url";
import { loadLesson } from "../../../lib/books";
import "../drafts.css";

export const dynamic = "force-dynamic";

// Một bài thật có đủ phần cần so: đầu bài, tiêu đề mục, định nghĩa, định lý, ví dụ, công thức, hình.
const BOOK = "calculus-models";
const LESSON = "continuity";

export default function ThemeDraftFramePage() {
  const { version, document } = loadLesson(BOOK, LESSON);

  return (
    <DraftArea>
      <main>
        <AutoRefresh version={version} />
        {document ? (
          <LessonView lesson={document} assetUrl={demoAssetUrl(BOOK)} />
        ) : (
          <p>Không mở được bài dùng để so sánh: sách {BOOK}, bài {LESSON}.</p>
        )}
      </main>
    </DraftArea>
  );
}
