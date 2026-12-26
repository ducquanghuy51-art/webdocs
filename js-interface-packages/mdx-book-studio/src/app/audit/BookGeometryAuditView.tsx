import type { ReactElement } from "react";
import { CORE_RENDERER_REGISTRY } from "@webdocs/domain-visuals/renderers";
import { BOOK_TEMPLATE_REGISTRY } from "../../lib/book/templates/registry.ts";
import { BookRichMathText } from "../../lib/primitives/typography/index.ts";
import { BookCoreRendererShell } from "../../lib/domains/dispatcher/domain-figure-view.tsx";
import { BookThemeProvider } from "../../lib/book/themes/book-theme.tsx";
import type { BookThemeId } from "../../schema/document.ts";
import { PRIMITIVE_CATALOG } from "../catalog/primitives/index.ts";
import { PRIMITIVE_DEMOS } from "../screens/components/primitives/index.ts";
import { BOOK_DOMAIN_AUDIT_SAMPLES } from "./domain-samples/index.ts";

export type BookAuditScope = "templates" | "domains" | "primitives" | "all";
export type BookAuditMode = "read" | "print";

export interface BookGeometryAuditViewProps {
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

const PRIMITIVE_ITEMS: ReadonlyArray<{ readonly id: string; readonly render: () => ReactElement }> =
  PRIMITIVE_CATALOG.filter((item) => item.audited).map((item) => ({
    id: item.id,
    render:
      item.id === "BookRichMathText"
        ? () => <BookRichMathText content="Ta có $a^2 + b^2 = c^2$ với $c > 0$." />
        : PRIMITIVE_DEMOS[item.id],
  }));

export function BookGeometryAuditView({
  scope: propScope,
  theme: propTheme,
  mode: propMode,
  target: propTarget,
}: BookGeometryAuditViewProps = {}) {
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
    <BookThemeProvider theme={themeId}>
      <div
        data-audit-root="true"
        data-audit-studio="mdx-book"
        data-audit-scope={scope}
        data-audit-mode={mode}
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
              {/* Template có hồ sơ cần đủ dữ liệu: đo bằng mẫu điển hình, không đo khung báo lỗi. */}
              <SectionComponent {...((entry.profile?.samples.typical ?? { title: entry.viLabel }) as object)} />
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
    </BookThemeProvider>
  );
}
