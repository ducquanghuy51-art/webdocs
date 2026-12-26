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
} from "./theory/index.ts";
import {
  BookDataStoryChartSection,
  BookPillarGridSection,
  BookProcessFrameworkSection,
  BookSplitComparisonSection,
  BookTimelineEvolutionSection,
  BookVisualSpotlightSection,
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
  "intuition-analogy": { componentName: "BookIntuitionAnalogySection", component: BookIntuitionAnalogySection },
  "key-takeaway-quote": { componentName: "BookKeyTakeawayQuoteSection", component: BookKeyTakeawayQuoteSection },
  "theorem-proof": { componentName: "BookTheoremProofSection", component: BookTheoremProofSection },
  "theorem-corollary-edge": { componentName: "BookTheoremCorollarySection", component: BookTheoremCorollarySection },
  "property-axioms": { componentName: "BookPropertyAxiomsSection", component: BookPropertyAxiomsSection },
  "split-comparison": { componentName: "BookSplitComparisonSection", component: BookSplitComparisonSection },
  "pillar-grid": { componentName: "BookPillarGridSection", component: BookPillarGridSection },
  "visual-spotlight": { componentName: "BookVisualSpotlightSection", component: BookVisualSpotlightSection },
  "timeline-evolution": { componentName: "BookTimelineEvolutionSection", component: BookTimelineEvolutionSection },
  "data-story-chart": { componentName: "BookDataStoryChartSection", component: BookDataStoryChartSection },
  "process-framework": { componentName: "BookProcessFrameworkSection", component: BookProcessFrameworkSection },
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
