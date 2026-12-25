import { StudioFilterRibbon } from "@webdocs/studio-shell";
import { PRIMITIVE_CATALOG } from "../../catalog/primitives";
import type { StudioState } from "../../state/use-studio-state";

export function PrimitiveFilterBar({ studio }: { studio: StudioState }) {
  const { primFilter, primQuery, setPrimFilter, setPrimQuery, setViewMode, viewMode } = studio;
  const counts = new Map<string, number>();
  for (const p of PRIMITIVE_CATALOG) {
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }
  return (
    <StudioFilterRibbon
      chips={[
        { id: "all", label: "Tất cả", count: PRIMITIVE_CATALOG.length },
        ...Array.from(counts.entries()).map(([cat, count]) => ({
          id: cat,
          label: cat,
          count,
        })),
      ]}
      activeChipId={primFilter}
      onSelectChip={setPrimFilter}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      rightExtra={
        <input
          type="search"
          value={primQuery}
          onChange={(e) => setPrimQuery(e.target.value)}
          placeholder="Tìm tên Primitive..."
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
