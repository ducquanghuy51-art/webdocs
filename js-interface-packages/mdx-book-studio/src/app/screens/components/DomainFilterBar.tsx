import { COMPUTE_VISUAL_CONTRACT } from "@webdocs/domain-visuals/schemas";
import { StudioFilterRibbon } from "@webdocs/studio-shell";
import { SUBJECT_CHIPS, type SubjectFilterId } from "../../catalog/domains";
import type { StudioState } from "../../state/use-studio-state";

export function DomainFilterBar({ studio }: { studio: StudioState }) {
  const { computePkg, domainQuery, setComputePkg, setDomainQuery, setSubjectFilter, setViewMode, subjectFilter, viewMode } = studio;
  return (
      <StudioFilterRibbon
        chips={SUBJECT_CHIPS}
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
        rightExtra={
          <input
            type="search"
            value={domainQuery}
            onChange={(e) => setDomainQuery(e.target.value)}
            placeholder="Tìm tên Book*..."
            style={{
              height: 27,
              padding: "0 8px",
              borderRadius: 6,
              border: "1px solid var(--ws-border)",
              background: "var(--ws-bg-surface)",
              color: "var(--ws-ink)",
              fontSize: 11.5,
              width: 150,
            }}
          />
        }
      />
  );
}
