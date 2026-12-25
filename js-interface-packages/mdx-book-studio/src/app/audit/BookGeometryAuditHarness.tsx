import type { ReactElement } from "react";
import { CORE_RENDERER_REGISTRY } from "@webdocs/domain-visuals/renderers";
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
import { BOOK_DOMAIN_AUDIT_SAMPLES } from "./domain-audit-samples.ts";

export type BookAuditScope = "templates" | "domains" | "primitives" | "all";
export type BookAuditMode = "read" | "print";

export interface BookGeometryAuditHarnessProps {
  readonly scope?: BookAuditScope;
  readonly theme?: BookThemeId;
  readonly mode?: BookAuditMode;
  readonly target?: string;
}

const VALID_THEMES: ReadonlyArray<BookThemeId> = ["editorial", "modern", "blueprint", "chalkboard"];
const VALID_SCOPES: ReadonlyArray<BookAuditScope> = ["templates", "domains", "primitives", "all"];

function readQueryParam(name: string): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(name);
}

const PRIMITIVE_ITEMS: ReadonlyArray<{ readonly id: string; readonly render: () => ReactElement }> = [
  { id: "BookRichMathText", render: () => <BookRichMathText content="Ta có $a^2 + b^2 = c^2$ với $c > 0$." /> },
  { id: "BookScientificNumber", render: () => <BookScientificNumber label="Số Avogadro" value="6.022" exponent={23} unit="mol⁻¹" /> },
  { id: "BookAnnotatedEquation", render: () => <BookAnnotatedEquation title="Hệ thức Einstein" latex="E = mc^2" annotations={[{ symbol: "E", meaning: "Năng lượng" }, { symbol: "m", meaning: "Khối lượng" }]} /> },
  { id: "BookEquationDerivation", render: () => <BookEquationDerivation title="Giải phương trình" steps={[{ latex: "2x + 4 = 10", reason: "Đề bài" }, { latex: "x = 3", reason: "Kết quả", highlight: true }]} /> },
  { id: "BookSectionHeader", render: () => <BookSectionHeader stepBadge="01" kicker="Chương 1" title="Định luật bảo toàn" subtitle="Nền tảng cơ học cổ điển" /> },
  { id: "BookFootnoteBar", render: () => <BookFootnoteBar items={[{ marker: "1", text: "Nguồn: SGK Vật lý 10." }]} /> },
  { id: "BookQuotePullBlock", render: () => <BookQuotePullBlock quote="Toán học là ngôn ngữ của tự nhiên." author="Galileo Galilei" /> },
  { id: "BookTopicPillBar", render: () => <BookTopicPillBar items={[{ label: "Giải tích", highlighted: true }, { label: "Hình học" }]} /> },
  { id: "BookBeforeAfterCompare", render: () => <BookBeforeAfterCompare before="Chưa chuẩn hóa" after="Đã chuẩn hóa NFC" caption="So sánh" /> },
  { id: "BookCallout", render: () => <BookCallout tone="important" title="Định lý">Mọi hàm khả vi đều liên tục.</BookCallout> },
  { id: "BookSurfaceCard", render: () => <BookSurfaceCard>Nội dung thẻ bề mặt sách.</BookSurfaceCard> },
  { id: "BookTimelineRail", render: () => <BookTimelineRail items={[{ time: "2024", title: "Mốc 1", highlighted: true }]} /> },
  { id: "BookProcessChevronFlow", render: () => <BookProcessChevronFlow steps={[{ label: "Bước 1", active: true }, { label: "Bước 2" }]} /> },
  { id: "BookCycleRadialDiagram", render: () => <BookCycleRadialDiagram centerLabel="Chu trình" nodes={[{ label: "A" }, { label: "B" }]} /> },
  { id: "BookHierarchyTreeGraph", render: () => <BookHierarchyTreeGraph root={{ id: "r", label: "Gốc", children: [{ id: "c1", label: "Nhánh 1" }] }} /> },
  { id: "BookMatrixQuadrant2x2", render: () => <BookMatrixQuadrant2x2 quadrants={[{ title: "Q1", highlighted: true }, { title: "Q2" }, { title: "Q3" }, { title: "Q4" }]} /> },
  { id: "BookVennOverlapDiagram", render: () => <BookVennOverlapDiagram sets={[{ label: "Tập A" }, { label: "Tập B" }]} intersectionLabel="A ∩ B" /> },
  { id: "BookConnectorAnnotation", render: () => <BookConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} label="Điểm cực trị" /> },
];

export function BookGeometryAuditHarness({
  scope: propScope,
  theme: propTheme,
  mode: propMode,
  target: propTarget,
}: BookGeometryAuditHarnessProps = {}) {
  const rawScope = (propScope ?? readQueryParam("scope") ?? "templates") as BookAuditScope;
  const scope: BookAuditScope = VALID_SCOPES.includes(rawScope) ? rawScope : "templates";
  const rawTheme = (propTheme ?? readQueryParam("theme") ?? "editorial") as BookThemeId;
  const themeId: BookThemeId = VALID_THEMES.includes(rawTheme) ? rawTheme : "editorial";
  const mode: BookAuditMode = (propMode ?? readQueryParam("mode")) === "print" ? "print" : "read";
  const target = propTarget ?? readQueryParam("target") ?? "all";

  const templates =
    scope === "templates" || scope === "all"
      ? target === "all"
        ? BOOK_TEMPLATE_REGISTRY
        : BOOK_TEMPLATE_REGISTRY.filter((t) => t.purpose === target)
      : [];

  const domains =
    scope === "domains" || scope === "all"
      ? target === "all"
        ? CORE_RENDERER_REGISTRY
        : CORE_RENDERER_REGISTRY.filter((d) => d.id === target)
      : [];

  const primitives =
    scope === "primitives" || scope === "all"
      ? target === "all"
        ? PRIMITIVE_ITEMS
        : PRIMITIVE_ITEMS.filter((p) => p.id === target)
      : [];

  return (
    <BookStyleProvider style={themeId}>
      <div
        data-audit-root="true"
        data-audit-studio="mdx-book"
        data-audit-scope={scope}
        data-audit-mode={mode}
        data-theme={themeId}
        style={{
          maxWidth: mode === "print" ? 794 : 920,
          margin: "0 auto",
          padding: mode === "print" ? 32 : 24,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          boxSizing: "border-box",
        }}
      >
        {templates.map((entry) => {
          const SectionComponent = entry.component;
          return (
            <div key={`tpl-${entry.purpose}`} data-audit-item={entry.purpose} data-audit-group="templates">
              <SectionComponent title={entry.viLabel} />
            </div>
          );
        })}

        {domains.map((entry) => (
          <div key={`dom-${entry.id}`} data-audit-item={entry.id} data-audit-group="domains">
            <BookCoreRendererShell
              component={entry.id}
              data={BOOK_DOMAIN_AUDIT_SAMPLES[entry.id] ?? {}}
              bookTheme={themeId}
              alt={entry.componentName}
              domain={entry.domain}
            />
          </div>
        ))}

        {primitives.map((entry) => (
          <div key={`prim-${entry.id}`} data-audit-item={entry.id} data-audit-group="primitives">
            {entry.render()}
          </div>
        ))}
      </div>
    </BookStyleProvider>
  );
}
