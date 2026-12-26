import type { FC } from "react";
import {
  CANONICAL_TEMPLATE_PURPOSES,
  type TemplatePurposeGroup,
} from "@webdocs/domain-visuals/schemas";
import type {
  BookSectionTemplateBaseProps,
  BookTemplateRegistryEntry,
} from "./shared/book-template-helpers.ts";
import {
  BookAgendaRoadmapSection,
  BookLessonIntroSection,
  BookNarrativeHookSection,
  BookSectionDividerSection,
  bookAgendaRoadmapProfile,
  bookLessonIntroProfile,
  bookNarrativeHookProfile,
  bookSectionDividerProfile,
} from "./opening/index.ts";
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
} from "./theory/index.ts";
import {
  BookDataStoryChartSection,
  BookPillarGridSection,
  BookProcessFrameworkSection,
  BookSplitComparisonSection,
  BookTimelineEvolutionSection,
  BookVisualSpotlightSection,
  bookSplitComparisonProfile,
  bookPillarGridProfile,
  bookVisualSpotlightProfile,
  bookTimelineEvolutionProfile,
  bookDataStoryChartProfile,
  bookProcessFrameworkProfile,
} from "./analysis/index.ts";
import {
  BookClosingQaSection,
  BookCodeWalkthroughSection,
  BookStepDerivationSection,
  BookSummaryChecklistSection,
  BookSystemArchitectureSection,
  BookWorkedExampleSection,
  bookStepDerivationProfile,
  bookCodeWalkthroughProfile,
  bookWorkedExampleProfile,
  bookSummaryChecklistProfile,
  bookClosingQaProfile,
  bookSystemArchitectureProfile,
} from "./practice/index.ts";
import {
  BookAlgorithmTraceSection,
  BookChemistryMolecularSection,
  BookChemistryReactionSection,
  BookFunctionAnalysisSection,
  BookPhysicsExperimentLabSection,
  BookPhysicsForceDiagramSection,
  bookFunctionAnalysisProfile,
  bookPhysicsForceDiagramProfile,
  bookPhysicsExperimentLabProfile,
  bookChemistryReactionProfile,
  bookChemistryMolecularProfile,
  bookAlgorithmTraceProfile,
} from "./stem/index.ts";

const SECTION_COMPONENT_BY_PURPOSE: Record<
  string,
  Pick<BookTemplateRegistryEntry, "componentName" | "component" | "profile">
> = {
  "lesson-intro": {
    componentName: "BookLessonIntroSection",
    component: BookLessonIntroSection as FC<BookSectionTemplateBaseProps>,
    profile: bookLessonIntroProfile,
  },
  "agenda-roadmap": {
    componentName: "BookAgendaRoadmapSection",
    component: BookAgendaRoadmapSection as FC<BookSectionTemplateBaseProps>,
    profile: bookAgendaRoadmapProfile,
  },
  "section-divider": {
    componentName: "BookSectionDividerSection",
    component: BookSectionDividerSection as FC<BookSectionTemplateBaseProps>,
    profile: bookSectionDividerProfile,
  },
  "narrative-hook": {
    componentName: "BookNarrativeHookSection",
    component: BookNarrativeHookSection as FC<BookSectionTemplateBaseProps>,
    profile: bookNarrativeHookProfile,
  },
  // Component có hồ sơ tự kiểm props lúc chạy, nên đăng ký được dưới kiểu phần chung.
  "concept-definition": {
    componentName: "BookConceptDefinitionSection",
    component: BookConceptDefinitionSection as FC<BookSectionTemplateBaseProps>,
    profile: bookConceptDefinitionProfile,
  },
  "intuition-analogy": {
    componentName: "BookIntuitionAnalogySection",
    component: BookIntuitionAnalogySection as FC<BookSectionTemplateBaseProps>,
    profile: bookIntuitionAnalogyProfile,
  },
  "key-takeaway-quote": {
    componentName: "BookKeyTakeawayQuoteSection",
    component: BookKeyTakeawayQuoteSection as FC<BookSectionTemplateBaseProps>,
    profile: bookKeyTakeawayQuoteProfile,
  },
  "theorem-proof": {
    componentName: "BookTheoremProofSection",
    component: BookTheoremProofSection as FC<BookSectionTemplateBaseProps>,
    profile: bookTheoremProofProfile,
  },
  "theorem-corollary-edge": {
    componentName: "BookTheoremCorollarySection",
    component: BookTheoremCorollarySection as FC<BookSectionTemplateBaseProps>,
    profile: bookTheoremCorollaryProfile,
  },
  "property-axioms": {
    componentName: "BookPropertyAxiomsSection",
    component: BookPropertyAxiomsSection as FC<BookSectionTemplateBaseProps>,
    profile: bookPropertyAxiomsProfile,
  },
  "split-comparison": {
    componentName: "BookSplitComparisonSection",
    component: BookSplitComparisonSection as FC<BookSectionTemplateBaseProps>,
    profile: bookSplitComparisonProfile,
  },
  "pillar-grid": {
    componentName: "BookPillarGridSection",
    component: BookPillarGridSection as FC<BookSectionTemplateBaseProps>,
    profile: bookPillarGridProfile,
  },
  "visual-spotlight": {
    componentName: "BookVisualSpotlightSection",
    component: BookVisualSpotlightSection as FC<BookSectionTemplateBaseProps>,
    profile: bookVisualSpotlightProfile,
  },
  "timeline-evolution": {
    componentName: "BookTimelineEvolutionSection",
    component: BookTimelineEvolutionSection as FC<BookSectionTemplateBaseProps>,
    profile: bookTimelineEvolutionProfile,
  },
  "data-story-chart": {
    componentName: "BookDataStoryChartSection",
    component: BookDataStoryChartSection as FC<BookSectionTemplateBaseProps>,
    profile: bookDataStoryChartProfile,
  },
  "process-framework": {
    componentName: "BookProcessFrameworkSection",
    component: BookProcessFrameworkSection as FC<BookSectionTemplateBaseProps>,
    profile: bookProcessFrameworkProfile,
  },
  "step-derivation": {
    componentName: "BookStepDerivationSection",
    component: BookStepDerivationSection as FC<BookSectionTemplateBaseProps>,
    profile: bookStepDerivationProfile,
  },
  "code-walkthrough": {
    componentName: "BookCodeWalkthroughSection",
    component: BookCodeWalkthroughSection as FC<BookSectionTemplateBaseProps>,
    profile: bookCodeWalkthroughProfile,
  },
  "worked-example": {
    componentName: "BookWorkedExampleSection",
    component: BookWorkedExampleSection as FC<BookSectionTemplateBaseProps>,
    profile: bookWorkedExampleProfile,
  },
  "summary-checklist": {
    componentName: "BookSummaryChecklistSection",
    component: BookSummaryChecklistSection as FC<BookSectionTemplateBaseProps>,
    profile: bookSummaryChecklistProfile,
  },
  "closing-qa": {
    componentName: "BookClosingQaSection",
    component: BookClosingQaSection as FC<BookSectionTemplateBaseProps>,
    profile: bookClosingQaProfile,
  },
  "system-architecture": {
    componentName: "BookSystemArchitectureSection",
    component: BookSystemArchitectureSection as FC<BookSectionTemplateBaseProps>,
    profile: bookSystemArchitectureProfile,
  },
  "function-analysis": {
    componentName: "BookFunctionAnalysisSection",
    component: BookFunctionAnalysisSection as FC<BookSectionTemplateBaseProps>,
    profile: bookFunctionAnalysisProfile,
  },
  "physics-force-diagram": {
    componentName: "BookPhysicsForceDiagramSection",
    component: BookPhysicsForceDiagramSection as FC<BookSectionTemplateBaseProps>,
    profile: bookPhysicsForceDiagramProfile,
  },
  "physics-experiment-lab": {
    componentName: "BookPhysicsExperimentLabSection",
    component: BookPhysicsExperimentLabSection as FC<BookSectionTemplateBaseProps>,
    profile: bookPhysicsExperimentLabProfile,
  },
  "chemistry-reaction": {
    componentName: "BookChemistryReactionSection",
    component: BookChemistryReactionSection as FC<BookSectionTemplateBaseProps>,
    profile: bookChemistryReactionProfile,
  },
  "chemistry-molecular": {
    componentName: "BookChemistryMolecularSection",
    component: BookChemistryMolecularSection as FC<BookSectionTemplateBaseProps>,
    profile: bookChemistryMolecularProfile,
  },
  "algorithm-trace": {
    componentName: "BookAlgorithmTraceSection",
    component: BookAlgorithmTraceSection as FC<BookSectionTemplateBaseProps>,
    profile: bookAlgorithmTraceProfile,
  },
};

export const BOOK_TEMPLATE_REGISTRY: ReadonlyArray<BookTemplateRegistryEntry> =
  CANONICAL_TEMPLATE_PURPOSES.map((spec) => {
    const entry = SECTION_COMPONENT_BY_PURPOSE[spec.id]!;
    return {
      purpose: spec.id,
      group: spec.group,
      label: spec.pascalName,
      viLabel: spec.labelVi,
      componentName: entry.componentName,
      component: entry.component,
      profile: entry.profile,
    };
  });

export function getBookTemplateByPurpose(
  purpose: string,
): BookTemplateRegistryEntry | undefined {
  return BOOK_TEMPLATE_REGISTRY.find((item) => item.purpose === purpose);
}

export function getBookTemplatesByGroup(
  group: TemplatePurposeGroup,
): ReadonlyArray<BookTemplateRegistryEntry> {
  return BOOK_TEMPLATE_REGISTRY.filter((item) => item.group === group);
}
