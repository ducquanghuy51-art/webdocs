import type { StudioSyncTier } from "@webdocs/studio-shell";
import { CONTENT_PRIMITIVES } from "./content";
import { STRUCTURE_PRIMITIVES } from "./structure";
import type { PrimitiveCatalogItem } from "./types";

export type { PrimitiveCatalogItem } from "./types";

/** Thứ tự hiện trong ứng dụng, đan xen hai nhóm. Mục chưa có tên ở đây đứng cuối. */
const DISPLAY_ORDER: readonly string[] = [
  "BookRichMathText",
  "BookScientificNumber",
  "BookAnnotatedEquation",
  "BookEquationDerivation",
  "BookSectionHeader",
  "BookFootnoteBar",
  "BookQuotePullBlock",
  "BookTopicPillBar",
  "BookBeforeAfterCompare",
  "BookCallout",
  "BookSurfaceCard",
  "BookTimelineRail",
  "BookProcessChevronFlow",
  "BookCycleRadialDiagram",
  "BookHierarchyTreeGraph",
  "BookMatrixQuadrant2x2",
  "BookVennOverlapDiagram",
  "BookConnectorAnnotation",
  "CodeView",
  "BookImage",
  "AudioView",
  "SimulationView",
  "VideoPlayer",
  "VideoView",
];

function displayIndex(id: string): number {
  const index = DISPLAY_ORDER.indexOf(id);
  return index === -1 ? DISPLAY_ORDER.length : index;
}

export const PRIMITIVE_CATALOG: readonly PrimitiveCatalogItem[] = [...CONTENT_PRIMITIVES, ...STRUCTURE_PRIMITIVES].sort(
  (a, b) => displayIndex(a.id) - displayIndex(b.id),
);

const SYNCED_BOOK_PRIMITIVE_IDS = new Set([
  "BookCallout",
  "BookQuotePullBlock",
  "BookBeforeAfterCompare",
  "BookSurfaceCard",
]);

export function getBookPrimitiveSyncTier(category: string, id: string): StudioSyncTier {
  if (category === "Diagrams" || category === "Typography" || SYNCED_BOOK_PRIMITIVE_IDS.has(id)) {
    return "synced-100";
  }
  return "studio-native";
}
