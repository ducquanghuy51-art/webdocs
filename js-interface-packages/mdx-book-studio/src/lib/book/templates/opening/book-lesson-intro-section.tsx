import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { bookLessonIntroProfile } from "./book-lesson-intro-profile.ts";
import { BookEntry, BookOpeningStyles } from "./book-opening-parts.tsx";

export type BookLessonIntroSectionProps = TemplateProps<"book", "lesson-intro">;

export function BookLessonIntroSection(props: BookLessonIntroSectionProps) {
  return (
    <BookTemplateSection
      profile={bookLessonIntroProfile}
      props={props}
      eyebrow="Mở đầu bài học"
      body={() => {
        const meta = [props.courseLabel, props.instructor, props.durationLabel].filter((item): item is string => Boolean(item));
        return (
          <>
            <BookOpeningStyles />
            {meta.length > 0 ? (
              <div data-part="opening-meta">
                {meta.map((item, index) => (
                  <span key={index}>
                    <BookText text={item} />
                  </span>
                ))}
              </div>
            ) : null}
            {props.lead ? (
              <p>
                <BookText text={props.lead} />
              </p>
            ) : null}
            <div data-part="opening-focus">
              <div data-part="opening-kicker">Mục tiêu bài học</div>
              <ol data-part="opening-list">
                {props.objectives.map((objective, index) => (
                  <li key={index}>
                    <span data-part="opening-mark">{(typeof objective !== "string" && objective.badge) || index + 1}</span>
                    <div data-part="opening-entry">
                      <BookEntry entry={objective} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </>
        );
      }}
    />
  );
}
