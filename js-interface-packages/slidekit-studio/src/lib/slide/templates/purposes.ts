import type { SlidePurposeMeta, SlideSubjectPreset } from '../../core/types';
import { lessonIntroMeta, lessonIntroSubjectPresets } from './opening/lesson-intro/meta';
import { agendaRoadmapMeta } from './opening/agenda-roadmap/meta';
import { sectionDividerMeta } from './opening/section-divider/meta';
import { conceptDefinitionMeta, conceptDefinitionSubjectPresets } from './theory/concept-definition/meta';
import { intuitionAnalogyMeta } from './theory/intuition-analogy/meta';
import { keyTakeawayQuoteMeta, keyTakeawayQuoteSubjectPresets } from './theory/key-takeaway-quote/meta';
import { splitComparisonMeta } from './analysis/split-comparison/meta';
import { pillarGridMeta } from './analysis/pillar-grid/meta';
import { visualSpotlightMeta } from './analysis/visual-spotlight/meta';
import { timelineEvolutionMeta } from './analysis/timeline-evolution/meta';
import { stepDerivationMeta } from './practice/step-derivation/meta';
import { codeWalkthroughMeta } from './practice/code-walkthrough/meta';
import { workedExampleMeta } from './practice/worked-example/meta';
import { summaryChecklistMeta } from './practice/summary-checklist/meta';
import { narrativeHookMeta } from './opening/narrative-hook/meta';
import { dataStoryChartMeta } from './analysis/data-story-chart/meta';
import { processFrameworkMeta } from './analysis/process-framework/meta';
import { closingQaMeta } from './practice/closing-qa/meta';
import { theoremProofMeta } from './theory/theorem-proof/meta';
import { theoremCorollaryMeta } from './theory/theorem-corollary-edge/meta';
import { propertyAxiomsMeta } from './theory/property-axioms/meta';
import { functionAnalysisMeta } from './stem/function-analysis/meta';
import { physicsForceDiagramMeta } from './stem/physics-force-diagram/meta';
import { physicsExperimentLabMeta } from './stem/physics-experiment-lab/meta';
import { chemistryReactionMeta } from './stem/chemistry-reaction/meta';
import { chemistryMolecularMeta } from './stem/chemistry-molecular/meta';
import { algorithmTraceMeta } from './stem/algorithm-trace/meta';
import { systemArchitectureMeta } from './practice/system-architecture/meta';

export const SLIDE_PURPOSES_V2: SlidePurposeMeta[] = [
  narrativeHookMeta,
  dataStoryChartMeta,
  processFrameworkMeta,
  closingQaMeta,
  theoremProofMeta,
  theoremCorollaryMeta,
  propertyAxiomsMeta,
  functionAnalysisMeta,
  physicsForceDiagramMeta,
  physicsExperimentLabMeta,
  chemistryReactionMeta,
  chemistryMolecularMeta,
  algorithmTraceMeta,
  systemArchitectureMeta,
];

/** Danh sách mục đích slide, chỉ gồm metadata nên tải được ngay cả khi chưa cần component. */
export const SLIDE_PURPOSES: SlidePurposeMeta[] = [
  lessonIntroMeta,
  agendaRoadmapMeta,
  sectionDividerMeta,
  conceptDefinitionMeta,
  intuitionAnalogyMeta,
  keyTakeawayQuoteMeta,
  splitComparisonMeta,
  pillarGridMeta,
  visualSpotlightMeta,
  timelineEvolutionMeta,
  stepDerivationMeta,
  codeWalkthroughMeta,
  workedExampleMeta,
  summaryChecklistMeta,
  ...SLIDE_PURPOSES_V2,
];

export const SUBJECT_PRESETS_BY_PURPOSE: Record<string, SlideSubjectPreset<any>[]> = {
  'lesson-intro': lessonIntroSubjectPresets,
  'concept-definition': conceptDefinitionSubjectPresets,
  'key-takeaway-quote': keyTakeawayQuoteSubjectPresets,
};
