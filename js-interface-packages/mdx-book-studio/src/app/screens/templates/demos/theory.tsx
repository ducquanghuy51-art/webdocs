import type { ReactElement } from "react";
import {
  BookConceptDefinitionSection,
  BookIntuitionAnalogySection,
  BookKeyTakeawayQuoteSection,
  BookTheoremProofSection,
  BookTheoremCorollarySection,
  BookPropertyAxiomsSection,
  bookConceptDefinitionProfile,
  bookIntuitionAnalogyProfile,
  bookKeyTakeawayQuoteProfile,
  bookTheoremProofProfile,
  bookTheoremCorollaryProfile,
  bookPropertyAxiomsProfile,
} from "../../../../lib/book/templates/theory/index";

export const THEORY_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "concept-definition": () => <BookConceptDefinitionSection {...bookConceptDefinitionProfile.samples.typical} />,
  "intuition-analogy": () => <BookIntuitionAnalogySection {...bookIntuitionAnalogyProfile.samples.typical} />,
  "key-takeaway-quote": () => <BookKeyTakeawayQuoteSection {...bookKeyTakeawayQuoteProfile.samples.typical} />,
  "theorem-proof": () => <BookTheoremProofSection {...bookTheoremProofProfile.samples.typical} />,
  "theorem-corollary-edge": () => <BookTheoremCorollarySection {...bookTheoremCorollaryProfile.samples.typical} />,
  "property-axioms": () => <BookPropertyAxiomsSection {...bookPropertyAxiomsProfile.samples.typical} />,
};
