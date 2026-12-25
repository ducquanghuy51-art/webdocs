import { useEffect, useRef } from "react";
import { StudioTemplateWorkbench, templateEntry } from "@webdocs/studio-shell";
import { BOOK_TEMPLATE_REGISTRY } from "../../../lib/book/templates/registry";
import { templateTitle } from "../../catalog/templates";
import { BookPreview } from "../../components/book-preview";
import type { StudioState } from "../../state/use-studio-state";
import { TEMPLATE_DEMOS } from "./demos";

export function TemplatesScreen({ studio }: { studio: StudioState }) {
  const {
    designChoice,
    resolvedCanonicalTheme,
    selectedPurpose,
    setDesignChoice,
    setTemplateLayout,
    templateFocus,
    templateLayout,
    viewport,
  } = studio;
  const rootRef = useRef<HTMLDivElement>(null);

  // Chọn mẫu ở thanh bên, ô tìm hay Tổng quan thì cuộn tới đúng mẫu đó; mẫu đang xem riêng thì về đầu.
  useEffect(() => {
    if (templateLayout === "all") rootRef.current?.querySelector(`[data-template="${selectedPurpose}"]`)?.scrollIntoView({ block: "start" });
    // Gốc màn hình nằm ngay trong khung cuộn của sân khấu.
    else rootRef.current?.parentElement?.scrollTo(0, 0);
  }, [selectedPurpose, templateFocus, templateLayout]);

  const preview = (purpose: string) => (
    <BookPreview theme={resolvedCanonicalTheme} viewport={viewport}>
      {TEMPLATE_DEMOS[purpose]()}
    </BookPreview>
  );

  if (templateLayout === "stage") {
    const entry = BOOK_TEMPLATE_REGISTRY.find((item) => item.purpose === selectedPurpose) ?? BOOK_TEMPLATE_REGISTRY[0];
    return (
      <div className="ws-workbench" ref={rootRef}>
        <StudioTemplateWorkbench
          purpose={entry.purpose}
          title={templateTitle(entry.purpose)}
          themeId={resolvedCanonicalTheme}
          componentName={entry.componentName}
          mdxSnippet={
            entry.profile
              ? "Trình biên dịch sách không nhận thẻ template. Dùng ví dụ JSX."
              : `import { ${entry.componentName} } from "mdx-books/book";\n\n<${entry.componentName} />`
          }
          jsxSnippet={entry.profile?.docs.jsx ?? `<${entry.componentName} />`}
          stageFooter={
            <>
              <span>
                Khổ đọc: <strong className="ws-mono">{viewport.toUpperCase()}</strong>
              </span>
              <button type="button" onClick={() => setTemplateLayout("all")} className="ws-btn ws-btn-outline">
                Hiện cả {BOOK_TEMPLATE_REGISTRY.length} mẫu
              </button>
              <button
                type="button"
                onClick={() => setDesignChoice(designChoice === "book" ? resolvedCanonicalTheme : "book")}
                className="ws-btn ws-btn-outline"
              >
                {designChoice === "book" ? "Đang dùng: Theo sách gốc" : "Theo sách gốc"}
              </button>
            </>
          }
        >
          {preview(entry.purpose)}
        </StudioTemplateWorkbench>
      </div>
    );
  }
  return (
    <div className="ws-workbench" ref={rootRef}>
      {BOOK_TEMPLATE_REGISTRY.map((entry) => (
        <section
          key={entry.purpose}
          data-template={entry.purpose}
          aria-current={entry.purpose === selectedPurpose ? "true" : undefined}
          style={{ display: "flex", flexDirection: "column", gap: 8 }}
        >
          <div className="ws-stage-head">
            <strong>{templateTitle(entry.purpose)}</strong>
            <span className="ws-item-meta">
              <span className="ws-mono">{entry.componentName}</span> · {templateEntry(entry.purpose)?.group.labelVi}
            </span>
          </div>
          {preview(entry.purpose)}
        </section>
      ))}
    </div>
  );
}
