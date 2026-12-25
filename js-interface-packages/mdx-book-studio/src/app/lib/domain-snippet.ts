import type { DomainCatalogItem } from "@webdocs/domain-visuals/catalog";

export function buildDomainFigureMdxSnippet(item: DomainCatalogItem): string {
  const safeJson = JSON.stringify(
    item.defaultProps,
    (_key, value) => (typeof value === "function" ? "<fn>" : value),
    2,
  );
  return `<DomainFigure\n  domain="${item.domain}"\n  component="${item.id}"\n  alt="${item.titleVi}"\n  data={${safeJson}}\n/>`;
}
