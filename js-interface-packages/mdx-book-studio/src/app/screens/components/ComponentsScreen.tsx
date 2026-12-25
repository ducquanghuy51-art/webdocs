import { Suspense } from "react";
import { StudioComponentWorkbench, type ComponentSlotId } from "@webdocs/studio-shell";
import { BookPreview } from "../../components/book-preview";
import { buildDomainFigureMdxSnippet } from "../../lib/domain-snippet";
import { ScreenLoading, lazyScreen } from "../../lib/lazy-screen";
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
    resolvedCanonicalTheme,
    setDomainJsonOverride,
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
      renderStage={(wbItem) => {
        const Stage = SLOT_STAGES[componentSlot];
        const stage = (
          <Suspense fallback={<ScreenLoading />}>
            <Stage studio={studio} wbItem={wbItem} />
          </Suspense>
        );
        // Ngăn Core chỉ có chữ mô tả, không phải ruột sách.
        return componentSlot === "core" ? (
          stage
        ) : (
          <BookPreview theme={resolvedCanonicalTheme} viewport={viewport}>
            {stage}
          </BookPreview>
        );
      }}
    />
  );
}
