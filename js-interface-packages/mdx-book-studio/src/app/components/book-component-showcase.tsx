import { useMemo, useState, type ReactElement } from "react";
import { DOMAIN_CATALOG_METADATA, type DomainCatalogItem } from "@webdocs/domain-visuals/catalog";
import type { CoreRendererDomain } from "@webdocs/domain-visuals/renderers";
import { COMPUTE_VISUAL_CONTRACT } from "@webdocs/domain-visuals/schemas";
import {
  BOOK_TEMPLATE_REGISTRY,
  BookAnnotatedEquation,
  BookBeforeAfterCompare,
  BookCallout,
  BookConnectorAnnotation,
  BookCoreRendererShell,
  BookCycleRadialDiagram,
  BookEquationDerivation,
  BookFootnoteBar,
  BookHierarchyTreeGraph,
  BookMatrixQuadrant2x2,
  BookProcessChevronFlow,
  BookQuotePullBlock,
  BookRichMathText,
  BookScientificNumber,
  BookSectionHeader,
  BookSurfaceCard,
  BookTimelineRail,
  BookTopicPillBar,
  BookVennOverlapDiagram,
} from "../../lib/index.ts";
import { BookStyleProvider } from "../../lib/core/runtime/book-style-context.tsx";
import type { BookThemeId } from "../../schema/document.ts";

const BOOK_THEMES: ReadonlyArray<BookThemeId> = ["editorial", "modern", "blueprint", "chalkboard"];

const SUBJECT_FILTERS: ReadonlyArray<{ readonly id: "all" | CoreRendererDomain; readonly label: string }> = [
  { id: "all", label: `Tất cả (${DOMAIN_CATALOG_METADATA.length})` },
  { id: "math", label: `Toán (${DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "math").length})` },
  { id: "charts", label: `Thống kê (${DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "charts").length})` },
  { id: "physics", label: `Vật lý (${DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "physics").length})` },
  { id: "chemistry", label: `Hóa học (${DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "chemistry").length})` },
  { id: "code", label: `Mã nguồn (${DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "code").length})` },
];

const PRIMITIVE_SHOWCASE_ITEMS: ReadonlyArray<{
  readonly id: string;
  readonly category: string;
  readonly render: () => ReactElement;
}> = [
  { id: "BookRichMathText", category: "Typography", render: () => <BookRichMathText content="Định lý **Pythagore**: $a^2 + b^2 = c^2$." /> },
  { id: "BookScientificNumber", category: "Typography", render: () => <BookScientificNumber label="Số Avogadro" value="6.022" exponent={23} unit="mol⁻¹" /> },
  { id: "BookAnnotatedEquation", category: "Typography", render: () => <BookAnnotatedEquation title="Hệ thức Einstein" latex="E = mc^2" annotations={[{ symbol: "E", meaning: "Năng lượng" }, { symbol: "m", meaning: "Khối lượng" }]} /> },
  { id: "BookEquationDerivation", category: "Typography", render: () => <BookEquationDerivation title="Giải phương trình" steps={[{ latex: "2x + 4 = 10", reason: "Đề bài" }, { latex: "x = 3", reason: "Kết quả", highlight: true }]} /> },
  { id: "BookSectionHeader", category: "Overlays", render: () => <BookSectionHeader stepBadge="01" kicker="Chương 1" title="Định luật bảo toàn" subtitle="Nền tảng cơ học cổ điển" /> },
  { id: "BookFootnoteBar", category: "Overlays", render: () => <BookFootnoteBar items={[{ marker: "1", text: "Nguồn: SGK Vật lý 10." }]} /> },
  { id: "BookQuotePullBlock", category: "Overlays", render: () => <BookQuotePullBlock quote="Toán học là ngôn ngữ của tự nhiên." author="Galileo Galilei" /> },
  { id: "BookTopicPillBar", category: "Overlays", render: () => <BookTopicPillBar items={[{ label: "Giải tích", highlighted: true }, { label: "Hình học" }]} /> },
  { id: "BookBeforeAfterCompare", category: "Media", render: () => <BookBeforeAfterCompare before="Chưa chuẩn hóa" after="Đã chuẩn hóa NFC" caption="So sánh" /> },
  { id: "BookCallout", category: "Overlays", render: () => <BookCallout tone="important" title="Định lý">Mọi hàm khả vi đều liên tục.</BookCallout> },
  { id: "BookSurfaceCard", category: "Surfaces", render: () => <BookSurfaceCard>Nội dung thẻ bề mặt sách.</BookSurfaceCard> },
  { id: "BookTimelineRail", category: "Diagrams", render: () => <BookTimelineRail items={[{ time: "2024", title: "Mốc 1", highlighted: true }]} /> },
  { id: "BookProcessChevronFlow", category: "Diagrams", render: () => <BookProcessChevronFlow steps={[{ label: "Bước 1", active: true }, { label: "Bước 2" }]} /> },
  { id: "BookCycleRadialDiagram", category: "Diagrams", render: () => <BookCycleRadialDiagram centerLabel="Chu trình" nodes={[{ label: "A" }, { label: "B" }]} /> },
  { id: "BookHierarchyTreeGraph", category: "Diagrams", render: () => <BookHierarchyTreeGraph root={{ id: "r", label: "Gốc", children: [{ id: "c1", label: "Nhánh 1" }] }} /> },
  { id: "BookMatrixQuadrant2x2", category: "Diagrams", render: () => <BookMatrixQuadrant2x2 quadrants={[{ title: "Q1", highlighted: true }, { title: "Q2" }, { title: "Q3" }, { title: "Q4" }]} /> },
  { id: "BookVennOverlapDiagram", category: "Diagrams", render: () => <BookVennOverlapDiagram sets={[{ label: "Tập A" }, { label: "Tập B" }]} intersectionLabel="A ∩ B" /> },
  { id: "BookConnectorAnnotation", category: "Diagrams", render: () => <BookConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} label="Điểm cực trị" /> },
];

export function buildDomainFigureMdxSnippet(item: DomainCatalogItem): string {
  const safeJson = JSON.stringify(
    item.defaultProps,
    (_key, value) => (typeof value === "function" ? "<fn>" : value),
    2,
  );
  return `<DomainFigure\n  domain="${item.domain}"\n  component="${item.id}"\n  alt="${item.titleVi}"\n  data={${safeJson}}\n/>`;
}

export function BookComponentShowcase() {
  const [tab, setTab] = useState<"domains" | "primitives" | "templates">("domains");
  const [bookTheme, setBookTheme] = useState<BookThemeId>("editorial");
  const [printA4, setPrintA4] = useState<boolean>(false);
  const [subject, setSubject] = useState<"all" | CoreRendererDomain>("all");
  const [computePkg, setComputePkg] = useState<string>("all");
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(DOMAIN_CATALOG_METADATA[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const filteredDomains = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOMAIN_CATALOG_METADATA.filter((item) => {
      if (subject !== "all" && item.domain !== subject) return false;
      if (computePkg !== "all" && !item.computePackages.includes(computePkg)) return false;
      if (q) {
        const text = `${item.id} ${item.baseName} ${item.titleVi} ${item.descriptionVi}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [subject, computePkg, query]);

  const activeItem = useMemo(
    () => filteredDomains.find((i) => i.id === selectedId) ?? filteredDomains[0] ?? DOMAIN_CATALOG_METADATA[0],
    [filteredDomains, selectedId],
  );

  const mdxSnippet = useMemo(() => buildDomainFigureMdxSnippet(activeItem), [activeItem]);

  const handleCopyMdx = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(mdxSnippet);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <BookStyleProvider style={bookTheme}>
      <div data-book-showcase="mdx-book" data-theme={bookTheme} style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div>
            <p style={{ margin: 0, fontSize: 13 }}>
              <a href="#/">← Thư viện Sách</a>
            </p>
            <h1 style={{ margin: "4px 0 0", fontSize: 22 }}>Catalog Thư viện Sách (`mdx-book-studio`)</h1>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            {BOOK_THEMES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setBookTheme(t)}
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid #cbd5e1",
                  background: bookTheme === t ? "#0f172a" : "#fff",
                  color: bookTheme === t ? "#fff" : "#0f172a",
                  cursor: "pointer",
                }}
              >
                {t}
              </button>
            ))}
            <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}>
              <input type="checkbox" checked={printA4} onChange={(e) => setPrintA4(e.target.checked)} />
              Khổ in A4 (794px)
            </label>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <button type="button" onClick={() => setTab("domains")}>
            Domain Visuals ({DOMAIN_CATALOG_METADATA.length} Book*)
          </button>
          <button type="button" onClick={() => setTab("primitives")}>
            Primitives & Diagrams (18)
          </button>
          <button type="button" onClick={() => setTab("templates")}>
            Book*Section Templates (28)
          </button>
        </div>

        {tab === "domains" && (
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 20 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm component..."
                style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #cbd5e1" }}
              />
              <select value={subject} onChange={(e) => setSubject(e.target.value as "all" | CoreRendererDomain)}>
                {SUBJECT_FILTERS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
              <select value={computePkg} onChange={(e) => setComputePkg(e.target.value)}>
                <option value="all">Tất cả gói fast* (12)</option>
                {COMPUTE_VISUAL_CONTRACT.computePackages.map((pkg) => (
                  <option key={pkg} value={pkg}>{pkg}</option>
                ))}
              </select>
              <div style={{ maxHeight: 540, overflowY: "auto", display: "flex", flexDirection: "column", gap: 4 }}>
                {filteredDomains.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    style={{
                      textAlign: "left",
                      padding: "8px 10px",
                      borderRadius: 6,
                      border: "1px solid #e2e8f0",
                      background: activeItem.id === item.id ? "#0f172a" : "#fff",
                      color: activeItem.id === item.id ? "#fff" : "#0f172a",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontFamily: "monospace", fontSize: 12, fontWeight: 700 }}>Book{item.baseName}</div>
                    <div style={{ fontSize: 11, opacity: 0.8 }}>{item.titleVi}</div>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ maxWidth: printA4 ? 794 : 920, border: printA4 ? "1px dashed #94a3b8" : "1px solid #e2e8f0", borderRadius: 12, padding: 20 }}>
              <h2 style={{ margin: "0 0 4px" }}>Book{activeItem.baseName} ({activeItem.id})</h2>
              <p style={{ margin: "0 0 12px", fontSize: 14 }}>{activeItem.descriptionVi} · <code>progress = 1</code></p>
              <BookCoreRendererShell
                component={activeItem.id}
                data={activeItem.defaultProps}
                bookTheme={bookTheme}
                alt={activeItem.titleVi}
                domain={activeItem.domain}
              />
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <strong style={{ fontSize: 13 }}>MDX &lt;DomainFigure&gt;</strong>
                  <button type="button" onClick={handleCopyMdx}>{copied ? "Đã copy" : "Copy MDX"}</button>
                </div>
                <pre style={{ background: "#0f172a", color: "#f8fafc", padding: 12, borderRadius: 8, fontSize: 12, overflowX: "auto" }}>
                  {mdxSnippet}
                </pre>
              </div>
            </div>
          </div>
        )}

        {tab === "primitives" && (
          <div style={{ maxWidth: printA4 ? 794 : 920, display: "flex", flexDirection: "column", gap: 20 }}>
            {PRIMITIVE_SHOWCASE_ITEMS.map((item) => (
              <div key={item.id} data-showcase-primitive={item.id} style={{ border: "1px solid #e2e8f0", borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 12, fontFamily: "monospace", marginBottom: 8 }}>
                  {item.id} · {item.category}
                </div>
                {item.render()}
              </div>
            ))}
          </div>
        )}

        {tab === "templates" && (
          <div style={{ maxWidth: printA4 ? 794 : 920, display: "flex", flexDirection: "column", gap: 24 }}>
            {BOOK_TEMPLATE_REGISTRY.map((entry) => {
              const SectionComponent = entry.component;
              return (
                <div key={entry.purpose} data-showcase-template={entry.purpose} style={{ border: "1px solid #e2e8f0", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 12, fontFamily: "monospace", marginBottom: 8 }}>
                    {entry.componentName} ({entry.purpose})
                  </div>
                  <SectionComponent title={entry.viLabel} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </BookStyleProvider>
  );
}
