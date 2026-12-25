import type { DomainCatalogItem } from "@webdocs/domain-visuals/catalog";
import type { ComponentSlotId, StudioWorkbenchItem } from "@webdocs/studio-shell";
import { COMPUTE_CATALOG } from "./compute";
import { CORE_CATALOG } from "./core";
import { LAYOUT_CATALOG } from "./layouts";
import { PRIMITIVE_CATALOG, getBookPrimitiveSyncTier } from "./primitives";

/** Danh sách mục của ngăn Components đang chọn, sau khi lọc. */
export function buildWorkbenchItems({
  componentSlot,
  filteredDomains,
  primFilter,
  primQuery,
}: {
  componentSlot: ComponentSlotId;
  filteredDomains: readonly DomainCatalogItem[];
  primFilter: string;
  primQuery: string;
}): StudioWorkbenchItem[] {
  if (componentSlot === "domains") {
    return filteredDomains.map((item) => ({
      id: item.id,
      name: `Book${item.baseName}`,
      title: item.titleVi,
      description: item.descriptionVi,
      categoryLabel: item.domainLabelVi,
      badges: item.computePackages,
      syncTier: "synced-100",
      syncNote: `Đồng bộ 1-1 với Slide${item.baseName} & Video${item.baseName} qua @webdocs/domain-visuals.`,
    }));
  }
  if (componentSlot === "primitives") {
    const q = primQuery.trim().toLowerCase();
    return PRIMITIVE_CATALOG.filter((item) => {
      if (primFilter !== "all" && item.category !== primFilter) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.titleVi.toLowerCase().includes(q) ||
        item.descriptionVi.toLowerCase().includes(q)
      );
    }).map((item) => {
      const syncTier = getBookPrimitiveSyncTier(item.category, item.id);
      return {
        id: item.id,
        name: item.id,
        title: item.titleVi,
        description: item.descriptionVi,
        categoryLabel: item.category,
        syncTier,
        syncNote:
          syncTier === "synced-100"
            ? "Thành phần học thuật lõi đồng bộ trên cả 3 studio."
            : "Thành phần đặc thù trình bày đọc sách & in A4 của MDX-Book.",
      };
    });
  }
  const isCore = componentSlot === "core";
  const specList: ReadonlyArray<{ readonly id: string; readonly titleVi?: string; readonly desc: string }> =
    componentSlot === "layouts"
      ? LAYOUT_CATALOG
      : componentSlot === "compute"
        ? COMPUTE_CATALOG
        : CORE_CATALOG;
  const slotLabel =
    componentSlot === "layouts" ? "Layouts" : componentSlot === "compute" ? "Compute" : "Core";
  return specList.map((s) => ({
    id: s.id,
    name: s.id,
    title: s.titleVi ?? s.id,
    description: s.desc,
    categoryLabel: slotLabel,
    syncTier: isCore ? "core-infra" : "synced-100",
    syncNote: isCore
      ? "Hạ tầng runtime, theme & vỏ điều phối nội bộ MDX-Book."
      : "Đồng bộ chuẩn cấu trúc trên cả 3 studio.",
  }));
}
