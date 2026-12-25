import type { ReactElement } from "react";
import {
  BookStepDerivationSection,
  BookCodeWalkthroughSection,
  BookWorkedExampleSection,
  BookSummaryChecklistSection,
  BookClosingQaSection,
  BookSystemArchitectureSection,
} from "../../../../lib/book/templates/practice/index";

export const PRACTICE_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "step-derivation": () => <BookStepDerivationSection />,
  "code-walkthrough": () => <BookCodeWalkthroughSection />,
  "worked-example": () => <BookWorkedExampleSection />,
  "summary-checklist": () => <BookSummaryChecklistSection />,
  "closing-qa": () => <BookClosingQaSection />,
  "system-architecture": () => <BookSystemArchitectureSection />,
};
