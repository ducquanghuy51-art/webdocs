import type { SlideRegistryEntry } from '../../core/types';
import { TRANSITION_LIST, TRANSITION_PRESETS } from '../../core/transitions';
import {
  SlideLessonIntroTemplate,
  SlideAgendaRoadmapTemplate,
  SlideSectionDividerTemplate,
  SlideNarrativeHookTemplate,
} from './opening';
import {
  SlideConceptDefinitionTemplate,
  SlideIntuitionAnalogyTemplate,
  SlideKeyTakeawayQuoteTemplate,
  SlideTheoremProofTemplate,
  SlideTheoremCorollaryEdgeTemplate,
  SlidePropertyAxiomsTemplate,
} from './theory';
import {
  SlideSplitComparisonTemplate,
  SlidePillarGridTemplate,
  SlideVisualSpotlightTemplate,
  SlideTimelineEvolutionTemplate,
  SlideDataStoryChartTemplate,
  SlideProcessFrameworkTemplate,
} from './analysis';
import {
  SlideStepDerivationTemplate,
  SlideCodeWalkthroughTemplate,
  SlideWorkedExampleTemplate,
  SlideSummaryChecklistTemplate,
  SlideClosingQaTemplate,
  SlideSystemArchitectureTemplate,
} from './practice';
import {
  SlideFunctionAnalysisTemplate,
  SlidePhysicsForceDiagramTemplate,
  SlidePhysicsExperimentLabTemplate,
  SlideChemistryReactionTemplate,
  SlideChemistryMolecularTemplate,
  SlideAlgorithmTraceTemplate,
} from './stem';
import { lessonIntroEntries } from './opening/lesson-intro/entries';
import { agendaRoadmapEntries } from './opening/agenda-roadmap/entries';
import { sectionDividerEntries } from './opening/section-divider/entries';
import { conceptDefinitionEntries } from './theory/concept-definition/entries';
import { intuitionAnalogyEntries } from './theory/intuition-analogy/entries';
import { keyTakeawayQuoteEntries } from './theory/key-takeaway-quote/entries';
import { splitComparisonEntries } from './analysis/split-comparison/entries';
import { pillarGridEntries } from './analysis/pillar-grid/entries';
import { visualSpotlightEntries } from './analysis/visual-spotlight/entries';
import { timelineEvolutionEntries } from './analysis/timeline-evolution/entries';
import { stepDerivationEntries } from './practice/step-derivation/entries';
import { codeWalkthroughEntries } from './practice/code-walkthrough/entries';
import { workedExampleEntries } from './practice/worked-example/entries';
import { summaryChecklistEntries } from './practice/summary-checklist/entries';
import { narrativeHookEntries } from './opening/narrative-hook/entries';
import { dataStoryChartEntries } from './analysis/data-story-chart/entries';
import { processFrameworkEntries } from './analysis/process-framework/entries';
import { closingQaEntries } from './practice/closing-qa/entries';
import { theoremProofEntries } from './theory/theorem-proof/entries';
import { theoremCorollaryEdgeEntries } from './theory/theorem-corollary-edge/entries';
import { propertyAxiomsEntries } from './theory/property-axioms/entries';
import { functionAnalysisEntries } from './stem/function-analysis/entries';
import { physicsForceDiagramEntries } from './stem/physics-force-diagram/entries';
import { physicsExperimentLabEntries } from './stem/physics-experiment-lab/entries';
import { chemistryReactionEntries } from './stem/chemistry-reaction/entries';
import { chemistryMolecularEntries } from './stem/chemistry-molecular/entries';
import { algorithmTraceEntries } from './stem/algorithm-trace/entries';
import { systemArchitectureEntries } from './practice/system-architecture/entries';

export { SLIDE_PURPOSES, SLIDE_PURPOSES_V2, SUBJECT_PRESETS_BY_PURPOSE } from './purposes';

export const SLIDE_REGISTRY_V2: SlideRegistryEntry<any>[] = [
  ...narrativeHookEntries,
  ...dataStoryChartEntries,
  ...processFrameworkEntries,
  ...closingQaEntries,
  ...theoremProofEntries,
  ...theoremCorollaryEdgeEntries,
  ...propertyAxiomsEntries,
  ...functionAnalysisEntries,
  ...physicsForceDiagramEntries,
  ...physicsExperimentLabEntries,
  ...chemistryReactionEntries,
  ...chemistryMolecularEntries,
  ...algorithmTraceEntries,
  ...systemArchitectureEntries,
];

/** Thứ tự ở đây là thứ tự hiển thị trong danh mục. Dữ liệu của từng mục nằm ở `meta.ts` và `entries.ts` cạnh template. */
export const SLIDE_REGISTRY: SlideRegistryEntry<any>[] = [
  ...lessonIntroEntries,
  ...agendaRoadmapEntries,
  ...sectionDividerEntries,
  ...conceptDefinitionEntries,
  ...intuitionAnalogyEntries,
  ...keyTakeawayQuoteEntries,
  ...splitComparisonEntries,
  ...pillarGridEntries,
  ...visualSpotlightEntries,
  ...timelineEvolutionEntries,
  ...stepDerivationEntries,
  ...codeWalkthroughEntries,
  ...workedExampleEntries,
  ...summaryChecklistEntries,
  ...SLIDE_REGISTRY_V2,
];

export function getSlideById(id: string): SlideRegistryEntry<any> | undefined {
  return SLIDE_REGISTRY.find((entry) => entry.id === id);
}

export function getSlidesByPurpose(purpose: string): SlideRegistryEntry<any>[] {
  return SLIDE_REGISTRY.filter((entry) => entry.purpose === purpose);
}

export { TRANSITION_LIST, TRANSITION_PRESETS };

export const SLIDE_TEMPLATE_REGISTRY = [
  { id: 'lesson-intro', group: 'opening', componentName: 'SlideLessonIntroTemplate', component: SlideLessonIntroTemplate },
  { id: 'agenda-roadmap', group: 'opening', componentName: 'SlideAgendaRoadmapTemplate', component: SlideAgendaRoadmapTemplate },
  { id: 'section-divider', group: 'opening', componentName: 'SlideSectionDividerTemplate', component: SlideSectionDividerTemplate },
  { id: 'narrative-hook', group: 'opening', componentName: 'SlideNarrativeHookTemplate', component: SlideNarrativeHookTemplate },
  { id: 'concept-definition', group: 'theory', componentName: 'SlideConceptDefinitionTemplate', component: SlideConceptDefinitionTemplate },
  { id: 'intuition-analogy', group: 'theory', componentName: 'SlideIntuitionAnalogyTemplate', component: SlideIntuitionAnalogyTemplate },
  { id: 'key-takeaway-quote', group: 'theory', componentName: 'SlideKeyTakeawayQuoteTemplate', component: SlideKeyTakeawayQuoteTemplate },
  { id: 'theorem-proof', group: 'theory', componentName: 'SlideTheoremProofTemplate', component: SlideTheoremProofTemplate },
  { id: 'theorem-corollary-edge', group: 'theory', componentName: 'SlideTheoremCorollaryEdgeTemplate', component: SlideTheoremCorollaryEdgeTemplate },
  { id: 'property-axioms', group: 'theory', componentName: 'SlidePropertyAxiomsTemplate', component: SlidePropertyAxiomsTemplate },
  { id: 'split-comparison', group: 'analysis', componentName: 'SlideSplitComparisonTemplate', component: SlideSplitComparisonTemplate },
  { id: 'pillar-grid', group: 'analysis', componentName: 'SlidePillarGridTemplate', component: SlidePillarGridTemplate },
  { id: 'visual-spotlight', group: 'analysis', componentName: 'SlideVisualSpotlightTemplate', component: SlideVisualSpotlightTemplate },
  { id: 'timeline-evolution', group: 'analysis', componentName: 'SlideTimelineEvolutionTemplate', component: SlideTimelineEvolutionTemplate },
  { id: 'data-story-chart', group: 'analysis', componentName: 'SlideDataStoryChartTemplate', component: SlideDataStoryChartTemplate },
  { id: 'process-framework', group: 'analysis', componentName: 'SlideProcessFrameworkTemplate', component: SlideProcessFrameworkTemplate },
  { id: 'step-derivation', group: 'practice', componentName: 'SlideStepDerivationTemplate', component: SlideStepDerivationTemplate },
  { id: 'code-walkthrough', group: 'practice', componentName: 'SlideCodeWalkthroughTemplate', component: SlideCodeWalkthroughTemplate },
  { id: 'worked-example', group: 'practice', componentName: 'SlideWorkedExampleTemplate', component: SlideWorkedExampleTemplate },
  { id: 'summary-checklist', group: 'practice', componentName: 'SlideSummaryChecklistTemplate', component: SlideSummaryChecklistTemplate },
  { id: 'closing-qa', group: 'practice', componentName: 'SlideClosingQaTemplate', component: SlideClosingQaTemplate },
  { id: 'system-architecture', group: 'practice', componentName: 'SlideSystemArchitectureTemplate', component: SlideSystemArchitectureTemplate },
  { id: 'function-analysis', group: 'stem', componentName: 'SlideFunctionAnalysisTemplate', component: SlideFunctionAnalysisTemplate },
  { id: 'physics-force-diagram', group: 'stem', componentName: 'SlidePhysicsForceDiagramTemplate', component: SlidePhysicsForceDiagramTemplate },
  { id: 'physics-experiment-lab', group: 'stem', componentName: 'SlidePhysicsExperimentLabTemplate', component: SlidePhysicsExperimentLabTemplate },
  { id: 'chemistry-reaction', group: 'stem', componentName: 'SlideChemistryReactionTemplate', component: SlideChemistryReactionTemplate },
  { id: 'chemistry-molecular', group: 'stem', componentName: 'SlideChemistryMolecularTemplate', component: SlideChemistryMolecularTemplate },
  { id: 'algorithm-trace', group: 'stem', componentName: 'SlideAlgorithmTraceTemplate', component: SlideAlgorithmTraceTemplate }
] as const;
