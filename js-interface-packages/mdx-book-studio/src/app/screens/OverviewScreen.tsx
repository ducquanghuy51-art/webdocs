import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { StudioOverview } from "@webdocs/studio-shell";
import { COMPUTE_CATALOG } from "../catalog/compute";
import { LAYOUT_CATALOG } from "../catalog/layouts";
import { PRIMITIVE_CATALOG } from "../catalog/primitives";
import { TEMPLATE_CATALOG } from "../catalog/templates";
import type { StudioState } from "../state/use-studio-state";

export function OverviewScreen({ studio }: { studio: StudioState }) {
  const { exampleCount, openExamples, openSlot, openTemplate } = studio;
  return (
    <StudioOverview
      studio="mdxbook"
      counts={{
        examples: exampleCount ?? 0,
        domains: DOMAIN_CATALOG_METADATA.length,
        primitives: PRIMITIVE_CATALOG.length,
        layouts: LAYOUT_CATALOG.length,
        compute: COMPUTE_CATALOG.length,
      }}
      templateIds={TEMPLATE_CATALOG.map((entry) => entry.purpose)}
      onOpenSection={(id) => (id === "examples" ? openExamples() : openSlot(id))}
      onOpenTemplate={openTemplate}
    />
  );
}
