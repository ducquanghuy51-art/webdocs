import { CANONICAL_THEME_SWATCHES, StudioExampleDetailView } from "@webdocs/studio-shell";
import { BookReaderOptions } from "../../../lib/book/navigation/controls/book-reader-options";
import { BookReaderToolbar } from "../../../lib/book/navigation/controls/book-reader-toolbar";
import { BookPreviewProvider, type PreviewLoader } from "../../../lib/book/navigation/overlays/book-preview";
import { BookLessonDone } from "../../../lib/book/navigation/progress/book-progress-widgets";
import { BookPage } from "../../../lib/book/stage/shell/book-page";
import { BookToc } from "../../../lib/book/stage/shell/book-toc";
import { BookLessonNav } from "../../../lib/book/stage/view/book-lesson-nav";
import { BookLockedLesson } from "../../../lib/book/stage/view/book-locked-lesson";
import { BookLessonView } from "../../../lib/book/stage/view/book-lesson-view";
import { ProgressProvider } from "../../../lib/core/progress/progress-context";
import { browserProgressStore } from "../../../lib/core/progress/progress-store";
import { TrialArea } from "../../components/theme-choice";
import { createBookAssetUrls } from "../../state/book-asset-urls";
import { navigateHash, type RouteState } from "../../state/studio-route";
import type { StudioState } from "../../state/use-studio-state";

export type ReaderRoute = Extract<RouteState, { kind: "book" | "lesson" }>;

/** Mở một cuốn (mục lục) hoặc một bài. */
export function BookReaderScreen({ studio, route }: { studio: StudioState; route: ReaderRoute }) {
  const { activeBook, activeLesson, lockedPage, designChoice, paperTheme, resolvedCanonicalTheme, setDesignChoice, viewport } = studio;
  const bookPath = encodeURIComponent(route.book);
  const lessonHref = (id: string) => `#/books/${bookPath}/${encodeURIComponent(id)}`;
  const { assetUrl, mediaUrl, simulationUrl } = createBookAssetUrls(bookPath);
  const previewLoader: PreviewLoader = async (lessonId, targetId) => {
    const res = await fetch(`/api/preview?book=${bookPath}&lesson=${encodeURIComponent(lessonId)}&target=${encodeURIComponent(targetId)}`);
    return res.json();
  };

  const displayTitle =
    route.kind === "lesson"
      ? (activeLesson?.title ?? route.lesson)
      : (activeBook?.title ?? route.book);
  const chapterCount = activeBook?.chapters?.length ?? 0;
  const lessonCount = activeBook?.chapters?.reduce((acc, ch) => acc + ch.lessons.length, 0) ?? 0;
  return (
    <div style={{ height: "calc(100vh - 114px)", minHeight: 460 }}>
      <StudioExampleDetailView
        title={displayTitle}
        onBack={() => navigateHash("#/")}
        secondaryBackLabel={route.kind === "lesson" ? "← Mục lục sách" : undefined}
        onSecondaryBack={
          route.kind === "lesson" ? () => navigateHash(`#/books/${bookPath}`) : undefined
        }
        badges={[
          "Sách",
          CANONICAL_THEME_SWATCHES.find((swatch) => swatch.id === (designChoice === "book" ? (activeBook?.theme ?? "editorial") : designChoice))?.label ?? "",
        ]}
        metaText={
          route.kind === "lesson"
            ? `Bài học · ${activeBook?.title ?? route.book}`
            : `${chapterCount} chương · ${lessonCount} bài`
        }
        codeSources={{
          compute: `// Dữ liệu tính toán từ js-compute-packages nhúng trong sách "${activeBook?.title ?? route.book}"\n// Các khối Book*Scene / FastSceneView tự động đọc SceneIR.`,
          interface:
            route.kind === "lesson"
              ? `<BookLessonView bookId="${activeBook?.id ?? route.book}" lessonId="${activeLesson?.id ?? route.lesson}" />`
              : `<BookPage bookId="${activeBook?.id ?? route.book}" />`,
          mdx: `// Nguồn sách mẫu: examples/books/${route.book}${route.kind === "lesson" ? `/${route.lesson}.mdx` : "/book.yaml"}`,
          runtime: JSON.stringify(
            {
              bookId: activeBook?.id ?? route.book,
              title: activeBook?.title ?? route.book,
              theme: activeBook?.theme ?? "editorial",
              route: route.kind,
              lessonId: route.kind === "lesson" ? route.lesson : null,
              paperTheme,
            },
            null,
            2,
          ),
        }}
        codeFilenameMap={{
          compute: `${route.book}.compute.ts`,
          interface: `${route.book}.reader.tsx`,
          mdx: route.kind === "lesson" ? `${route.lesson}.mdx` : "book.yaml",
          runtime: `${route.book}.meta.json`,
        }}
        stageFooter={
          <>
            <span className="ws-mono">
              Khung: {viewport.toUpperCase()} · Ruột:{" "}
              {designChoice === "book" ? "Theo sách gốc" : designChoice} · Giấy: {paperTheme}
            </span>
            <button
              type="button"
              onClick={() =>
                setDesignChoice(designChoice === "book" ? resolvedCanonicalTheme : "book")
              }
              className="ws-btn ws-btn-outline"
              style={{ height: 26, padding: "0 10px", fontSize: 11.5 }}
            >
              {designChoice === "book" ? "Đang dùng: Theo sách gốc" : "Theo sách gốc"}
            </button>
          </>
        }
      >
        <ProgressProvider store={browserProgressStore}>
          <TrialArea book={activeBook}>
            <main data-print="book" style={{ minHeight: 240, padding: "4px 6px" }}>
              {route.kind === "book" && !activeBook ? (
                <div style={{ padding: 24, color: "var(--ws-ink-3)", fontSize: 13 }}>
                  Đang tải mục lục sách <strong>{route.book}</strong>...
                </div>
              ) : null}
              {route.kind === "book" && activeBook ? (
                <>
                  <BookReaderToolbar>
                    <BookReaderOptions />
                  </BookReaderToolbar>
                  <BookPage book={activeBook} lessonHref={lessonHref} assetUrl={assetUrl} />
                </>
              ) : null}
              {route.kind === "lesson" && lockedPage ? (
                <BookLockedLesson page={lockedPage} bookHref={`#/books/${bookPath}`} />
              ) : null}
              {route.kind === "lesson" && !lockedPage && (!activeBook || !activeLesson) ? (
                <div style={{ padding: 24, color: "var(--ws-ink-3)", fontSize: 13 }}>
                  Đang tải bài học <strong>{route.lesson}</strong>...
                </div>
              ) : null}
              {route.kind === "lesson" && activeBook && activeLesson ? (
                <BookPreviewProvider load={previewLoader} assetUrl={assetUrl}>
                  <BookReaderToolbar>
                    <BookToc
                      book={activeBook}
                      lesson={activeLesson}
                      lessonHref={lessonHref}
                      bookHref={`#/books/${bookPath}`}
                    />
                    <BookReaderOptions />
                  </BookReaderToolbar>
                  <BookLessonView
                    lesson={activeLesson}
                    lessonHref={lessonHref}
                    assetUrl={assetUrl}
                    simulationUrl={simulationUrl}
                    mediaUrl={mediaUrl}
                  />
                  {activeLesson.part ? null : (
                    <BookLessonDone bookId={activeBook.id} lessonId={activeLesson.id} />
                  )}
                  <BookLessonNav
                    book={activeBook}
                    lessonId={activeLesson.id}
                    lessonHref={lessonHref}
                    bookHref={`#/books/${bookPath}`}
                  />
                </BookPreviewProvider>
              ) : null}
            </main>
          </TrialArea>
        </ProgressProvider>
      </StudioExampleDetailView>
    </div>
  );
}
