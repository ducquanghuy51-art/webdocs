import { useState } from "react";
import type { TemplatePurposeGroup } from "@webdocs/domain-visuals/schemas";
import { BOOK_TEMPLATE_REGISTRY } from "../../lib/book/templates/registry";
import { BookThemeProvider, CANONICAL_THEME_IDS, type CanonicalThemeId } from "../../lib/book/themes/book-theme";

const GROUPS: ReadonlyArray<{ id: "all" | TemplatePurposeGroup; label: string }> = [
  { id: "all", label: "Tất cả (26)" },
  { id: "opening", label: "Opening (4)" },
  { id: "theory", label: "Theory (4)" },
  { id: "analysis", label: "Analysis (6)" },
  { id: "practice", label: "Practice (6)" },
  { id: "stem", label: "STEM (6)" },
];

export function BookTemplatesPreview() {
  const [group, setGroup] = useState<"all" | TemplatePurposeGroup>("all");
  const [themeId, setThemeId] = useState<CanonicalThemeId>("editorial");

  const items =
    group === "all"
      ? BOOK_TEMPLATE_REGISTRY
      : BOOK_TEMPLATE_REGISTRY.filter((entry) => entry.group === group);

  return (
    <div data-part="preview" style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>26 Book*Section Templates</h1>
        <a href="#/">← Quay lại Thư viện Sách</a>
      </div>

      <div data-part="toolbar" role="group" aria-label="Theme chuẩn" style={{ marginBottom: 12 }}>
        <span>Theme:</span>
        {CANONICAL_THEME_IDS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === themeId}
            onClick={() => setThemeId(id)}
          >
            {id}
          </button>
        ))}
      </div>

      <div data-part="toolbar" role="group" aria-label="Nhóm mục đích" style={{ marginBottom: 20 }}>
        <span>Nhóm:</span>
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={g.id === group}
            onClick={() => setGroup(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <BookThemeProvider theme={themeId}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {items.map((entry) => {
            const SectionComponent = entry.component;
            return <SectionComponent key={entry.purpose} />;
          })}
        </div>
      </BookThemeProvider>
    </div>
  );
}
