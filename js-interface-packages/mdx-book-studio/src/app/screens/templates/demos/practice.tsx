import type { ReactElement } from "react";
import {
  BookStepDerivationSection,
  bookStepDerivationProfile,
  BookCodeWalkthroughSection,
  bookCodeWalkthroughProfile,
  BookWorkedExampleSection,
  bookWorkedExampleProfile,
  BookSummaryChecklistSection,
  bookSummaryChecklistProfile,
  BookClosingQaSection,
  bookClosingQaProfile,
  BookSystemArchitectureSection,
  bookSystemArchitectureProfile,
} from "../../../../lib/book/templates/practice/index";

export const PRACTICE_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "step-derivation": () => <BookStepDerivationSection {...bookStepDerivationProfile.samples.typical} />,
  "code-walkthrough": () => <BookCodeWalkthroughSection {...bookCodeWalkthroughProfile.samples.typical} />,
  "worked-example": () => <BookWorkedExampleSection {...bookWorkedExampleProfile.samples.typical} />,
  "summary-checklist": () => <BookSummaryChecklistSection {...bookSummaryChecklistProfile.samples.typical} />,
  "closing-qa": () => <BookClosingQaSection {...bookClosingQaProfile.samples.typical} />,
  "system-architecture": () => <BookSystemArchitectureSection {...bookSystemArchitectureProfile.samples.typical} />,
};
