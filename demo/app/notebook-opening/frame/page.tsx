import { LessonView } from "../../../../src/reader/lesson-view";
import { AutoRefresh } from "../../../components/auto-refresh";
import { ThemedArea } from "../../../components/theme-choice";
import { demoAssetUrl } from "../../../lib/asset-url";
import { loadLesson } from "../../../lib/books";
import "../variants.css";

export const dynamic = "force-dynamic";

// Bài mở đầu chương một của cuốn mẫu notebook.
const BOOK = "notebook-sample";
const LESSON = "constant";

export default async function NotebookOpeningFramePage({ searchParams }: { searchParams: Promise<{ variant?: string }> }) {
  const { variant } = await searchParams;
  const { version, entry, document } = loadLesson(BOOK, LESSON);
  return (
    <div data-opening={variant === "2" ? "2" : "1"}>
      <ThemedArea book={entry?.ok ? entry.compiled.book : undefined}>
        <main>
          <AutoRefresh version={version} />
          {document ? (
            <LessonView lesson={document} assetUrl={demoAssetUrl(BOOK)} />
          ) : (
            <p>Không mở được bài dùng để so: sách {BOOK}, bài {LESSON}.</p>
          )}
        </main>
      </ThemedArea>
    </div>
  );
}
