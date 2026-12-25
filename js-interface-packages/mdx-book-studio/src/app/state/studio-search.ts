import { useMemo } from "react";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { navEntry, type StudioSearchItem } from "@webdocs/studio-shell";
import { TEMPLATE_CATALOG, templateTitle } from "../catalog/templates";
import { buildWorkbenchItems } from "../catalog/workbench-items";
import { navigateHash } from "./studio-route";
import type { StudioState } from "./use-studio-state";

const SEARCH_SLOTS = ["domains", "primitives", "layouts", "compute"] as const;

/** Mục của ô tìm nhanh (Ctrl K): ví dụ, template, rồi thành phần của bốn ngăn. */
export function useStudioSearchItems({
  entries,
  openSlot,
  openTemplate,
  setPillar,
  setSelectedDomainId,
  setSelectedPrimId,
  setSelectedSpecId,
  setSubjectFilter,
  setComputePkg,
  setDomainQuery,
  setViewMode,
}: StudioState): StudioSearchItem[] {
  return useMemo(
    () => [
      ...entries.map((entry) => ({
        id: `book:${entry.folder}`,
        title: entry.book?.title ?? entry.folder,
        category: navEntry("examples").labelVi,
        onSelect: () => {
          setPillar("examples");
          navigateHash(`#/books/${encodeURIComponent(entry.folder)}`);
        },
      })),
      ...TEMPLATE_CATALOG.map(({ purpose }) => ({
        id: `tpl:${purpose}`,
        title: templateTitle(purpose),
        category: navEntry("templates").labelVi,
        onSelect: () => openTemplate(purpose),
      })),
      ...SEARCH_SLOTS.flatMap((slot) =>
        buildWorkbenchItems({
          componentSlot: slot,
          filteredDomains: DOMAIN_CATALOG_METADATA,
          primFilter: "all",
          primQuery: "",
        }).map((item) => ({
          id: `${slot}:${item.id}`,
          title: `${item.title} — ${item.name}`,
          category: navEntry(slot).labelVi,
          onSelect: () => {
            openSlot(slot);
            if (slot === "domains") {
              // Bỏ bộ lọc đang đặt, kẻo hình vừa chọn bị lọc mất.
              setSubjectFilter("all");
              setComputePkg("all");
              setDomainQuery("");
              setSelectedDomainId(item.id);
            } else if (slot === "primitives") setSelectedPrimId(item.id);
            else setSelectedSpecId(item.id);
            setViewMode("stage");
          },
        })),
      ),
    ],
    [entries],
  );
}
