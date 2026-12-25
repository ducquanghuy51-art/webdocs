import type { DomainCatalogItem } from "@webdocs/domain-visuals/catalog";
import { FILTER_CATALOGS, matchesQuery, navEntry, type ComponentSlotId, type StudioWorkbenchItem } from "@webdocs/studio-shell";
import { COMPUTE_CATALOG } from "./compute";
import { CORE_CATALOG } from "./core";
import { LAYOUT_CATALOG } from "./layouts";
import { PRIMITIVE_CATALOG, corePrimitive } from "./primitives";

export const primitiveGroup = (id: string): string => corePrimitive(id)?.group ?? "native";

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
      group: item.domain,
      categoryLabel: item.domainLabelVi,
      badges: item.computePackages,
    }));
  }
  if (componentSlot === "primitives") {
    return PRIMITIVE_CATALOG.map((item) => {
      const group = primitiveGroup(item.id);
      return {
        id: item.id,
        name: item.id,
        title: corePrimitive(item.id)?.labelVi ?? item.titleVi,
        description: item.descriptionVi,
        group,
        categoryLabel: FILTER_CATALOGS.primitives.find((entry) => entry.id === group)!.labelVi,
      };
    }).filter(
      (item) =>
        (primFilter === "all" || item.group === primFilter) &&
        matchesQuery(primQuery, [item.name, item.title, item.description]),
    );
  }
  if (componentSlot === "layouts") {
    return LAYOUT_CATALOG.map((item) => ({
      id: item.id,
      name: item.id,
      title: item.titleVi,
      description: item.desc,
      group: item.group,
      categoryLabel: navEntry("layouts").labelVi,
    }));
  }
  const specs: ReadonlyArray<{ readonly id: string; readonly titleVi?: string; readonly desc: string }> =
    componentSlot === "compute" ? COMPUTE_CATALOG : CORE_CATALOG;
  return specs.map((spec) => ({
    id: spec.id,
    name: spec.id,
    title: spec.titleVi ?? spec.id,
    description: spec.desc,
    categoryLabel: navEntry(componentSlot === "compute" ? "compute" : "core").labelVi,
  }));
}
