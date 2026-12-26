import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { bookNarrativeHookProfile } from "./book-narrative-hook-profile.ts";
import { BookOpeningStyles } from "./book-opening-parts.tsx";

export type BookNarrativeHookSectionProps = TemplateProps<"book", "narrative-hook">;

export function BookNarrativeHookSection(props: BookNarrativeHookSectionProps) {
  return (
    <BookTemplateSection
      profile={bookNarrativeHookProfile}
      props={props}
      eyebrow="Tình huống dẫn nhập"
      body={() => {
        const { statistic } = props;
        return (
          <>
            <BookOpeningStyles />
            <div data-part="opening-focus">
              <p data-part="hook-question">
                <BookText text={props.question} />
              </p>
            </div>
            {statistic ? (
              <div data-part="hook-statistic">
                <div data-part="hook-value">
                  <BookText text={statistic.value} />
                  {statistic.unit ? <span data-part="hook-unit"> {statistic.unit}</span> : null}
                </div>
                {statistic.label || statistic.detail ? (
                  <div data-part="hook-note">
                    {statistic.label ? (
                      <strong>
                        <BookText text={statistic.label} />
                      </strong>
                    ) : null}
                    {statistic.detail ? (
                      <span data-part="opening-detail">
                        <BookText text={statistic.detail} />
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}
          </>
        );
      }}
    />
  );
}
