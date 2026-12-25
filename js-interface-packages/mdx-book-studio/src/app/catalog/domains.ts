import { DOMAIN_CATALOG_METADATA, type DomainCatalogItem } from "@webdocs/domain-visuals/catalog";
import type { CoreRendererDomain } from "@webdocs/domain-visuals/renderers";
import { matchesQuery } from "@webdocs/studio-shell";

export type SubjectFilterId = "all" | CoreRendererDomain;

/** Số hình của từng môn, đếm từ danh mục; nhãn do bộ lọc của khung lấy từ danh mục chung. */
export const DOMAIN_COUNTS: Readonly<Record<string, number>> = DOMAIN_CATALOG_METADATA.reduce<Record<string, number>>(
  (counts, item) => ({ ...counts, [item.domain]: (counts[item.domain] ?? 0) + 1 }),
  {},
);

export function filterDomains(
  subjectFilter: SubjectFilterId,
  computePkg: string,
  domainQuery: string,
): DomainCatalogItem[] {
  return DOMAIN_CATALOG_METADATA.filter(
    (item) =>
      (subjectFilter === "all" || item.domain === subjectFilter) &&
      (computePkg === "all" || item.computePackages.includes(computePkg)) &&
      matchesQuery(domainQuery, [`Book${item.baseName}`, item.id, item.titleVi, item.descriptionVi]),
  );
}
