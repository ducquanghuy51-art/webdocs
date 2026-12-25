import { useMemo } from "react";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import type { StudioSearchItem } from "@webdocs/studio-shell";
import { TEMPLATE_CATALOG } from "../catalog/templates";
import { navigateHash } from "./studio-route";
import type { StudioState } from "./use-studio-state";

/** Mục của ô tìm nhanh (Ctrl K): sách mẫu, template, rồi hình chuyên ngành. */
export function useStudioSearchItems({
  entries,
  resolvedCanonicalTheme,
  setPillar,
  setSelectedPurpose,
  setSelectedTplStyleId,
  setComponentSlot,
  setSelectedDomainId,
  setInspectorOpen,
}: StudioState): StudioSearchItem[] {
  return useMemo(
    () => [
      ...entries.map((e) => ({
        id: `book:${e.folder}`,
        title: e.book?.title ?? e.folder,
        category: "Sách mẫu",
        onSelect: () => {
          setPillar("examples");
          navigateHash(`#/books/${encodeURIComponent(e.folder)}`);
        },
      })),
      ...TEMPLATE_CATALOG.map((t) => ({
        id: `tpl:${t.purpose}`,
        title: `${t.label} (${t.purpose})`,
        category: "Template",
        onSelect: () => {
          setPillar("templates");
          setSelectedPurpose(t.purpose);
          setSelectedTplStyleId(`${t.purpose}:${resolvedCanonicalTheme}`);
          navigateHash("#/templates");
        },
      })),
      ...DOMAIN_CATALOG_METADATA.map((d) => ({
        id: `dom:${d.id}`,
        title: `Book${d.baseName} — ${d.titleVi}`,
        category: d.domain,
        onSelect: () => {
          setPillar("components");
          setComponentSlot("domains");
          setSelectedDomainId(d.id);
          setInspectorOpen(true);
          navigateHash("#/catalog");
        },
      })),
    ],
    [entries, resolvedCanonicalTheme],
  );
}
