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
} from "./analysis/index.ts";
import {
  BookClosingQaSection,
  BookCodeWalkthroughSection,
  BookStepDerivationSection,
  BookSummaryChecklistSection,
  BookSystemArchitectureSection,
  BookWorkedExampleSection,
} from "./practice/index.ts";
import {
  BookAlgorithmTraceSection,
  BookChemistryMolecularSection,
  BookChemistryReactionSection,
  BookFunctionAnalysisSection,
  BookPhysicsExperimentLabSection,
  BookPhysicsForceDiagramSection,
} from "./stem/index.ts";

const SECTION_COMPONENT_BY_PURPOSE: Record<
  string,
  Pick<BookTemplateRegistryEntry, "componentName" | "component" | "profile">
> = {
  "lesson-intro": { componentName: "BookLessonIntroSection", component: BookLessonIntroSection },
  "agenda-roadmap": { componentName: "BookAgendaRoadmapSection", component: BookAgendaRoadmapSection },
  "section-divider": { componentName: "BookSectionDividerSection", component: BookSectionDividerSection },
  "narrative-hook": { componentName: "BookNarrativeHookSection", component: BookNarrativeHookSection },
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
  "split-comparison": { componentName: "BookSplitComparisonSection", component: BookSplitComparisonSection },
  "pillar-grid": { componentName: "BookPillarGridSection", component: BookPillarGridSection },
  "visual-spotlight": { componentName: "BookVisualSpotlightSection", component: BookVisualSpotlightSection },
  "timeline-evolution": { componentName: "BookTimelineEvolutionSection", component: BookTimelineEvolutionSection },
  "data-story-chart": { componentName: "BookDataStoryChartSection", component: BookDataStoryChartSection },
  "process-framework": { componentName: "BookProcessFrameworkSection", component: BookProcessFrameworkSection },
  "step-derivation": { componentName: "BookStepDerivationSection", component: BookStepDerivationSection },
  "code-walkthrough": { componentName: "BookCodeWalkthroughSection", component: BookCodeWalkthroughSection },
  "worked-example": { componentName: "BookWorkedExampleSection", component: BookWorkedExampleSection },
  "summary-checklist": { componentName: "BookSummaryChecklistSection", component: BookSummaryChecklistSection },
  "closing-qa": { componentName: "BookClosingQaSection", component: BookClosingQaSection },
  "system-architecture": { componentName: "BookSystemArchitectureSection", component: BookSystemArchitectureSection },
  "function-analysis": { componentName: "BookFunctionAnalysisSection", component: BookFunctionAnalysisSection },
  "physics-force-diagram": { componentName: "BookPhysicsForceDiagramSection", component: BookPhysicsForceDiagramSection },
  "physics-experiment-lab": { componentName: "BookPhysicsExperimentLabSection", component: BookPhysicsExperimentLabSection },
  "chemistry-reaction": { componentName: "BookChemistryReactionSection", component: BookChemistryReactionSection },
  "chemistry-molecular": { componentName: "BookChemistryMolecularSection", component: BookChemistryMolecularSection },
  "algorithm-trace": { componentName: "BookAlgorithmTraceSection", component: BookAlgorithmTraceSection },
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
