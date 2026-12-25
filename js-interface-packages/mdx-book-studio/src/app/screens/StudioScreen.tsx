import { Suspense } from "react";
import { ScreenLoading, lazyScreen } from "../lib/lazy-screen";
import type { StudioState } from "../state/use-studio-state";

const OverviewScreen = lazyScreen(() => import("./OverviewScreen").then((m) => m.OverviewScreen));
const ExamplesGalleryScreen = lazyScreen(() =>
  import("./examples/ExamplesGalleryScreen").then((m) => m.ExamplesGalleryScreen),
);
const BookReaderScreen = lazyScreen(() => import("./examples/BookReaderScreen").then((m) => m.BookReaderScreen));
const TemplatesScreen = lazyScreen(() => import("./templates/TemplatesScreen").then((m) => m.TemplatesScreen));
const ComponentsScreen = lazyScreen(() => import("./components/ComponentsScreen").then((m) => m.ComponentsScreen));
const PageTurnFlowLab = lazyScreen(() => import("../lab/PageTurnFlowLab").then((m) => m.PageTurnFlowLab));
const ReaderPrintA4Lab = lazyScreen(() => import("../lab/ReaderPrintA4Lab").then((m) => m.ReaderPrintA4Lab));
const BookTocCompilerLab = lazyScreen(() => import("../lab/BookTocCompilerLab").then((m) => m.BookTocCompilerLab));

function CurrentScreen({ studio }: { studio: StudioState }) {
  const { entries, labId, paperTheme, pillar, route, setPaperTheme } = studio;

  if (pillar === "overview") return <OverviewScreen studio={studio} />;
  if (pillar === "examples") {
    return route.kind === "book" || route.kind === "lesson" ? (
      <BookReaderScreen studio={studio} route={route} />
    ) : (
      <ExamplesGalleryScreen studio={studio} />
    );
  }
  if (pillar === "templates") return <TemplatesScreen studio={studio} />;
  if (pillar === "components") return <ComponentsScreen studio={studio} />;

  if (labId === "page-flow") {
    return <PageTurnFlowLab />;
  }
  if (labId === "toc-compiler") {
    return <BookTocCompilerLab entries={entries} />;
  }
  return (
    <ReaderPrintA4Lab
      paperTheme={paperTheme}
      onChoosePaperTheme={setPaperTheme}
    />
  );
}

/** Chọn màn hình theo trụ cột và địa chỉ; mỗi màn hình chỉ tải mã khi được mở. */
export function StudioScreen({ studio }: { studio: StudioState }) {
  return (
    <Suspense fallback={<ScreenLoading />}>
      <CurrentScreen studio={studio} />
    </Suspense>
  );
}
