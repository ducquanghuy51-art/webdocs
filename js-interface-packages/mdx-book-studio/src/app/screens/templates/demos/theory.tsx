import type { ReactElement } from "react";
import {
  BookConceptDefinitionSection,
  BookIntuitionAnalogySection,
  BookKeyTakeawayQuoteSection,
  BookTheoremProofSection,
  BookTheoremCorollarySection,
  BookPropertyAxiomsSection,
} from "../../../../lib/book/templates/theory/index";

export const THEORY_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "concept-definition": () => <BookConceptDefinitionSection />,
  "intuition-analogy": () => <BookIntuitionAnalogySection />,
  "key-takeaway-quote": () => <BookKeyTakeawayQuoteSection />,
  "theorem-proof": () => <BookTheoremProofSection />,
  "theorem-corollary-edge": () => <BookTheoremCorollarySection />,
  "property-axioms": () => <BookPropertyAxiomsSection />,
};
