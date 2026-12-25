import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { BookCoreRendererShell } from "../../../../lib/domains/dispatcher/domain-figure-view";
import type { SlotStageProps } from "./types";

export function DomainStage({ studio, wbItem }: SlotStageProps) {
  const { activeDomainItem, liveDomainProps, resolvedCanonicalTheme } = studio;
  const dom = DOMAIN_CATALOG_METADATA.find((d) => d.id === wbItem.id) ?? activeDomainItem;
  return (
    <BookCoreRendererShell
      component={dom.id}
      data={dom.id === activeDomainItem.id ? liveDomainProps : dom.defaultProps}
      bookTheme={resolvedCanonicalTheme}
      alt={dom.titleVi}
      domain={dom.domain}
    />
  );
}
