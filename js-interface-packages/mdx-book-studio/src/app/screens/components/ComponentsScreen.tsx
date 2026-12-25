import { Suspense } from "react";
import { StudioComponentWorkbench, type ComponentSlotId } from "@webdocs/studio-shell";
import { BookThemeProvider } from "../../../lib/book/themes/book-theme";
import { BookStyleProvider } from "../../../lib/core/runtime/book-style-context";
import { buildDomainFigureMdxSnippet } from "../../lib/domain-snippet";
import { ScreenLoading, lazyScreen } from "../../lib/lazy-screen";
import { VIEWPORT_WIDTHS } from "../../lib/viewport";
import type { StudioState } from "../../state/use-studio-state";
import { DomainFilterBar } from "./DomainFilterBar";
import { PrimitiveFilterBar } from "./PrimitiveFilterBar";
import type { SlotStageProps } from "./stages/types";

/** Mỗi ngăn tải mã dựng riêng, chỉ khi mở một mục trong ngăn đó. */
const SLOT_STAGES: Record<ComponentSlotId, ReturnType<typeof lazyScreen<SlotStageProps>>> = {
  domains: lazyScreen(() => import("./stages/DomainStage").then((m) => m.DomainStage)),
  primitives: lazyScreen(() => import("./stages/PrimitiveStage").then((m) => m.PrimitiveStage)),
  layouts: lazyScreen(() => import("./stages/LayoutStage").then((m) => m.LayoutStage)),
  compute: lazyScreen(() => import("./stages/ComputeStage").then((m) => m.ComputeStage)),
  core: lazyScreen(() => import("./stages/CoreStage").then((m) => m.CoreStage)),
};

export function ComponentsScreen({ studio }: { studio: StudioState }) {
  const {
    activeDomainItem,
    activeWbId,
    componentSlot,
    inspectorOpen,
    resolvedCanonicalTheme,
    setDomainJsonOverride,
    setInspectorOpen,
    setSelectedDomainId,
    setSelectedPrimId,
    setSelectedSpecId,
    setViewMode,
    setWbCopied,
    viewMode,
    viewport,
    wbCopied,
    wbItems,
  } = studio;
  return (
    <BookThemeProvider theme={resolvedCanonicalTheme}>
      <BookStyleProvider style={resolvedCanonicalTheme}>
        <div style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%", margin: "0 auto" }}>
          <StudioComponentWorkbench
            items={wbItems}
            activeItemId={activeWbId}
            onSelectItem={(id) => {
              if (componentSlot === "domains") {
                setSelectedDomainId(id);
                setDomainJsonOverride(null);
              } else if (componentSlot === "primitives") {
                setSelectedPrimId(id);
              } else {
                setSelectedSpecId(id);
              }
            }}
            viewMode={viewMode}
            onViewModeChange={(m) => setViewMode(m)}
            filterBar={
              componentSlot === "domains" ? (
                <DomainFilterBar studio={studio} />
              ) : componentSlot === "primitives" ? (
                <PrimitiveFilterBar studio={studio} />
              ) : undefined
            }
            onCopySnippet={() => {
              const txt =
                componentSlot === "domains"
                  ? buildDomainFigureMdxSnippet(activeDomainItem)
                  : `<${activeWbId} />`;
              if (typeof navigator !== "undefined" && navigator.clipboard) {
                void navigator.clipboard.writeText(txt);
              }
              setWbCopied(true);
              setTimeout(() => setWbCopied(false), 1400);
            }}
            copied={wbCopied}
            inspectorOpen={inspectorOpen}
            onToggleInspector={() => setInspectorOpen((v) => !v)}
            renderStage={(wbItem) => {
              const Stage = SLOT_STAGES[componentSlot];
              return (
                <Suspense fallback={<ScreenLoading />}>
                  <Stage studio={studio} wbItem={wbItem} />
                </Suspense>
              );
            }}
          />
        </div>
      </BookStyleProvider>
    </BookThemeProvider>
  );
}
