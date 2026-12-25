import type { ReactElement } from "react";
import {
  BookLessonIntroSection,
  BookAgendaRoadmapSection,
  BookSectionDividerSection,
  BookNarrativeHookSection,
} from "../../../../lib/book/templates/opening/index";

export const OPENING_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "lesson-intro": () => <BookLessonIntroSection />,
  "agenda-roadmap": () => <BookAgendaRoadmapSection />,
  "section-divider": () => <BookSectionDividerSection />,
  "narrative-hook": () => <BookNarrativeHookSection />,
};
