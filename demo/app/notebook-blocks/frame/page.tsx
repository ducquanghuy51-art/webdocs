import { LessonView } from "../../../../src/reader/lesson-view";
import { AutoRefresh } from "../../../components/auto-refresh";
import { ThemedArea } from "../../../components/theme-choice";
import { demoAssetUrl } from "../../../lib/asset-url";
import { loadLesson } from "../../../lib/books";
import "../variants.css";

export const dynamic = "force-dynamic";

// Hai bài của "Sách thử khối", ép hiển thị bằng notebook.
const BOOK = "block-samples";
const LESSONS: Record<string, string> = { aux: "support-blocks", exercise: "sample-exercises" };

export default async function NotebookBlocksFramePage({
  searchParams,
}: {
  searchParams: Promise<{ set?: string; variant?: string }>;
}) {
  const { set, variant } = await searchParams;
  const chosen = set === "exercise" ? "exercise" : "aux";
  const lesson = LESSONS[chosen]!;
  const { version, document } = loadLesson(BOOK, lesson);
  return (
    <div data-compare={chosen} data-variant-choice={variant === "2" ? "2" : "1"}>
      <ThemedArea book={{ theme: "notebook" }}>
        <main>
          <AutoRefresh version={version} />
          {document ? (
            <LessonView lesson={document} assetUrl={demoAssetUrl(BOOK)} />
          ) : (
            <p>Không mở được bài dùng để so: sách {BOOK}, bài {lesson}.</p>
          )}
        </main>
      </ThemedArea>
    </div>
  );
}
