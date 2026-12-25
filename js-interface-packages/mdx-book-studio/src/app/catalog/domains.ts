import { DOMAIN_CATALOG_METADATA, type DomainCatalogItem } from "@webdocs/domain-visuals/catalog";
import type { CoreRendererDomain } from "@webdocs/domain-visuals/renderers";

export type SubjectFilterId = "all" | CoreRendererDomain;

export const SUBJECT_CHIPS: ReadonlyArray<{ readonly id: SubjectFilterId; readonly label: string; readonly count: number }> = [
  { id: "all", label: "Tất cả", count: DOMAIN_CATALOG_METADATA.length },
  { id: "math", label: "Toán", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "math").length },
  { id: "charts", label: "Thống kê", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "charts").length },
  { id: "physics", label: "Vật lý", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "physics").length },
  { id: "chemistry", label: "Hóa học", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "chemistry").length },
  { id: "code", label: "Mã nguồn", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "code").length },
];

export function filterDomains(
  subjectFilter: SubjectFilterId,
  computePkg: string,
  domainQuery: string,
): DomainCatalogItem[] {
  return DOMAIN_CATALOG_METADATA.filter((item) => {
    if (subjectFilter !== "all" && item.domain !== subjectFilter) return false;
    if (computePkg !== "all" && !item.computePackages.includes(computePkg)) return false;
    const q = domainQuery.trim().toLowerCase();
    if (q) {
      const hay = `book${item.baseName} ${item.id} ${item.titleVi} ${item.descriptionVi}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
