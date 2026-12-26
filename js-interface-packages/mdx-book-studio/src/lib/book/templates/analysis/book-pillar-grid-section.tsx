import type { TemplateProps } from "@webdocs/domain-visuals/contracts";
import { GridBlockLayout } from "../../../layouts/grid/index.ts";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookAnalysisStyles, toPrimitiveItem } from "./book-analysis-shared.tsx";
import { bookPillarGridProfile } from "./book-pillar-grid-profile.ts";

export type BookPillarGridSectionProps = TemplateProps<"book", "pillar-grid">;

export function BookPillarGridSection(props: BookPillarGridSectionProps) {
  return (
    <>
      <BookAnalysisStyles />
      <BookTemplateSection
        profile={bookPillarGridProfile}
        props={props}
        eyebrow="Các trụ cột"
        body={() => (
          <GridBlockLayout
            columns={props.pillars.length === 2 || props.pillars.length === 4 ? 2 : 3}
            gap={24}
            align="stretch"
            items={props.pillars.map((pillar, index) => {
              const item = toPrimitiveItem(pillar);
              const metric = typeof pillar === "string" ? undefined : pillar.metric;
              return {
                id: String(index),
                content: (
                  <div data-part="pillar">
                    <div data-part="pillar-number">
                      <BookText text={item.badge ?? String(index + 1).padStart(2, "0")} />
                    </div>
                    <div data-part="pillar-name">
                      <BookText text={item.title} />
                    </div>
                    {item.detail ? (
                      <div data-part="pillar-text">
                        <BookText text={item.detail} />
                      </div>
                    ) : null}
                    {metric ? (
                      <div data-part="pillar-metric">
                        <BookText text={metric} />
                      </div>
                    ) : null}
                  </div>
                ),
              };
            })}
          />
        )}
      />
    </>
  );
}
