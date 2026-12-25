import { StudioCatalogFilter } from "@webdocs/studio-shell";
import { PRIMITIVE_CATALOG } from "../../catalog/primitives";
import { primitiveGroup } from "../../catalog/workbench-items";
import type { StudioState } from "../../state/use-studio-state";

const PRIMITIVE_COUNTS = PRIMITIVE_CATALOG.reduce<Record<string, number>>((counts, item) => {
  const group = primitiveGroup(item.id);
  return { ...counts, [group]: (counts[group] ?? 0) + 1 };
}, {});

export function PrimitiveFilterBar({ studio }: { studio: StudioState }) {
  const { primFilter, primQuery, setPrimFilter, setPrimQuery, setViewMode, viewMode } = studio;
  return (
    <StudioCatalogFilter
      catalog="primitives"
      counts={PRIMITIVE_COUNTS}
      activeChipId={primFilter}
      onSelectChip={setPrimFilter}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      query={primQuery}
      onQueryChange={setPrimQuery}
      queryPlaceholder="Tìm khối"
    />
  );
}
