import { CANONICAL_TEMPLATE_GROUP_TAGS } from "@webdocs/domain-visuals/templates";
import { StudioTemplateWorkbench } from "@webdocs/studio-shell";
import { BOOK_TEMPLATE_REGISTRY } from "../../../lib/book/templates/registry";
import { BookThemeProvider } from "../../../lib/book/themes/book-theme";
import { BookStyleProvider } from "../../../lib/core/runtime/book-style-context";
import { formatHumanLabel } from "../../lib/format-label";
import { VIEWPORT_WIDTHS } from "../../lib/viewport";
import type { StudioState } from "../../state/use-studio-state";
import { TEMPLATE_DEMOS } from "./demos";

export function TemplatesScreen({ studio }: { studio: StudioState }) {
  const {
    designChoice,
    inspectorOpen,
    resolvedCanonicalTheme,
    selectedPurpose,
    setDesignChoice,
    setInspectorOpen,
    setViewMode,
    viewMode,
    viewport,
  } = studio;
  const selectedEntry = BOOK_TEMPLATE_REGISTRY.find((e) => e.purpose === selectedPurpose) ?? BOOK_TEMPLATE_REGISTRY[0];
  if (viewMode === "stage" && selectedEntry) {
    return (
      <div style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%", margin: "0 auto" }}>
        <BookThemeProvider theme={resolvedCanonicalTheme}>
          <BookStyleProvider style={resolvedCanonicalTheme}>
            <StudioTemplateWorkbench
              purpose={selectedEntry.purpose}
              title={formatHumanLabel(selectedEntry.label)}
              themeId={resolvedCanonicalTheme}
              componentName={selectedEntry.componentName}
              groupTag={CANONICAL_TEMPLATE_GROUP_TAGS[selectedEntry.purpose] ?? "TEMPLATE"}
              mdxSnippet={
                selectedEntry.profile
                  ? "Trình biên dịch sách không nhận thẻ template. Dùng ví dụ JSX."
                  : `import { ${selectedEntry.componentName} } from "mdx-books/book";\n\n<${selectedEntry.componentName} />`
              }
              jsxSnippet={selectedEntry.profile?.docs.jsx ?? `<${selectedEntry.componentName} />`}
              stageFooter={
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: 12, color: "var(--ws-ink-3)", gap: 8 }}>
                  <span>Khung đọc: <strong className="ws-mono">{viewport.toUpperCase()}</strong> · Theme: <strong>{resolvedCanonicalTheme}</strong></span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      className="ws-btn ws-btn-outline"
                      style={{ padding: "4px 10px", fontSize: 12 }}
                    >
                      Hiện cả {BOOK_TEMPLATE_REGISTRY.length} templates
                    </button>
                    <button
                      type="button"
                      onClick={() => setDesignChoice(designChoice === "book" ? resolvedCanonicalTheme : "book")}
                      className="ws-btn ws-btn-outline"
                      style={{ padding: "4px 10px", fontSize: 12 }}
                    >
                      {designChoice === "book" ? "Đang dùng: Theo sách gốc" : "Theo sách gốc"}
                    </button>
                  </div>
                </div>
              }
              inspectorOpen={inspectorOpen}
              onToggleInspector={() => setInspectorOpen((v) => !v)}
            >
              {TEMPLATE_DEMOS[selectedEntry.purpose]()}
            </StudioTemplateWorkbench>
          </BookStyleProvider>
        </BookThemeProvider>
      </div>
    );
  }
  return (
    <div style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%", margin: "0 auto" }}>
      <BookThemeProvider theme={resolvedCanonicalTheme}>
        <BookStyleProvider style={resolvedCanonicalTheme}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {BOOK_TEMPLATE_REGISTRY.map((entry) => (
              <div key={entry.purpose} style={{ border: "1px solid var(--ws-border)", borderRadius: 12, overflow: "hidden", background: "var(--ws-bg-surface)" }}>
                <div style={{ padding: "8px 14px", borderBottom: "1px solid var(--ws-border)", display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                  <strong>{entry.label}</strong>
                  <span className="ws-mono" style={{ color: "var(--ws-ink-3)" }}>{entry.purpose} · {resolvedCanonicalTheme}</span>
                </div>
                {TEMPLATE_DEMOS[entry.purpose]()}
              </div>
            ))}
          </div>
        </BookStyleProvider>
      </BookThemeProvider>
    </div>
  );
}
