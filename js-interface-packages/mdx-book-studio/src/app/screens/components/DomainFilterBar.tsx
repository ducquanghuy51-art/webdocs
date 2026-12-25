import { COMPUTE_VISUAL_CONTRACT } from "@webdocs/domain-visuals/schemas";
import { StudioCatalogFilter } from "@webdocs/studio-shell";
import { DOMAIN_COUNTS, type SubjectFilterId } from "../../catalog/domains";
import type { StudioState } from "../../state/use-studio-state";

export function DomainFilterBar({ studio }: { studio: StudioState }) {
  const { computePkg, domainQuery, setComputePkg, setDomainQuery, setSubjectFilter, setViewMode, subjectFilter, viewMode } = studio;
  return (
    <StudioCatalogFilter
      catalog="domains"
      counts={DOMAIN_COUNTS}
      activeChipId={subjectFilter}
      onSelectChip={(id) => setSubjectFilter(id as SubjectFilterId)}
      packageOptions={[
        { id: "all", label: "Mọi gói js-compute" },
        ...COMPUTE_VISUAL_CONTRACT.computePackages.map((pkg) => ({ id: pkg, label: pkg })),
      ]}
      activePackageId={computePkg}
      onSelectPackage={setComputePkg}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      query={domainQuery}
      onQueryChange={setDomainQuery}
      queryPlaceholder="Tìm hình"
    />
  );
}
