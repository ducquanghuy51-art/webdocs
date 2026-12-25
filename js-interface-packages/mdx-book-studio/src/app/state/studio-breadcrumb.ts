import { useMemo } from "react";
import type { ComponentSlotId } from "@webdocs/studio-shell";
import { TEMPLATE_CATALOG } from "../catalog/templates";
import { formatHumanLabel } from "../lib/format-label";
import type { LabId, StudioState } from "./use-studio-state";

export function useStudioBreadcrumb({
  pillar,
  route,
  activeBook,
  activeLesson,
  selectedPurpose,
  componentSlot,
  viewMode,
  activeDomainItem,
  selectedPrimId,
  selectedSpecId,
  labId,
}: StudioState): string[] {
  return useMemo(() => {
    const base = ["MDX-Book Studio"];
    if (pillar === "overview") return [...base, "Tổng quan Studio"];
    if (pillar === "examples") {
      if (route.kind === "book") return [...base, "Examples", activeBook?.title ?? route.book];
      if (route.kind === "lesson") return [...base, "Examples", activeBook?.title ?? route.book, activeLesson?.title ?? route.lesson];
      return [...base, "Examples"];
    }
    if (pillar === "templates") {
      const activeEntry = TEMPLATE_CATALOG.find((e) => e.purpose === selectedPurpose);
      const humanLabel = formatHumanLabel(activeEntry?.label ?? selectedPurpose);
      return [...base, "Templates", humanLabel];
    }
    if (pillar === "components") {
      const slotMap: Record<ComponentSlotId, string> = {
        domains: "Domains",
        primitives: "Primitives",
        layouts: "Layouts",
        compute: "Compute",
        core: "Core",
      };
      const slotLabel = slotMap[componentSlot] ?? componentSlot;
      if (viewMode === "stage") {
        const activeName =
          componentSlot === "domains"
            ? `Book${activeDomainItem.baseName}`
            : componentSlot === "primitives"
              ? selectedPrimId
              : selectedSpecId;
        return [...base, "Components", slotLabel, activeName];
      }
      return [...base, "Components", slotLabel];
    }
    const labLabelMap: Record<LabId, string> = {
      "page-flow": "Page Turn & Flow Lab",
      "reader-a4": "Reader & Print A4 Lab",
      "toc-compiler": "MDX-Book Compiler",
    };
    return [...base, "Studio Lab", labLabelMap[labId]];
  }, [pillar, route, activeBook, activeLesson, selectedPurpose, componentSlot, viewMode, activeDomainItem, selectedPrimId, selectedSpecId, labId]);
}
