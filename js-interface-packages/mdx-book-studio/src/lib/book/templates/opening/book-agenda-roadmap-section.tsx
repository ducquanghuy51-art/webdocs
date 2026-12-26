import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { bookAgendaRoadmapProfile } from "./book-agenda-roadmap-profile.ts";
import { BookEntry, BookOpeningStyles } from "./book-opening-parts.tsx";

export type BookAgendaRoadmapSectionProps = TemplateProps<"book", "agenda-roadmap">;

export function BookAgendaRoadmapSection(props: BookAgendaRoadmapSectionProps) {
  return (
    <BookTemplateSection
      profile={bookAgendaRoadmapProfile}
      props={props}
      eyebrow="Lộ trình"
      body={() => (
        <>
          <BookOpeningStyles />
          <ol data-part="opening-list" data-ruled="">
            {props.agenda.map((entry, index) => {
              const item = typeof entry === "string" ? undefined : entry;
              return (
                <li key={index} data-emphasis={item?.emphasis || undefined}>
                  <span data-part="opening-mark">{item?.badge ?? index + 1}</span>
                  <div data-part="opening-entry">
                    <BookEntry entry={entry} />
                  </div>
                  {item?.durationLabel ? (
                    <span data-part="opening-time">
                      <BookText text={item.durationLabel} />
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </>
      )}
    />
  );
}
