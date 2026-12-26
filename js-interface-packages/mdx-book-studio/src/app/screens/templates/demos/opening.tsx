import type { ReactElement } from "react";
import {
  BookLessonIntroSection,
  BookAgendaRoadmapSection,
  BookSectionDividerSection,
  BookNarrativeHookSection,
  bookLessonIntroProfile,
  bookAgendaRoadmapProfile,
  bookSectionDividerProfile,
  bookNarrativeHookProfile,
} from "../../../../lib/book/templates/opening/index";

export const OPENING_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "lesson-intro": () => <BookLessonIntroSection {...bookLessonIntroProfile.samples.typical} />,
  "agenda-roadmap": () => <BookAgendaRoadmapSection {...bookAgendaRoadmapProfile.samples.typical} />,
  "section-divider": () => <BookSectionDividerSection {...bookSectionDividerProfile.samples.typical} />,
  "narrative-hook": () => <BookNarrativeHookSection {...bookNarrativeHookProfile.samples.typical} />,
};
