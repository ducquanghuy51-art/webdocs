import type React from 'react';
import {
  CANONICAL_TEMPLATE_PURPOSES,
  type TemplatePurposeGroup,
} from '@webdocs/domain-visuals/schemas';
import type {
  VideoSceneArchetype,
  VideoSceneTemplateBaseProps,
  VideoTemplateRegistryEntry,
} from './shared/video-template-helpers';
import { withSample } from './shared/withSample';
import {
  lessonIntroProfile,
  VideoLessonIntroScene,
  agendaRoadmapProfile,
  VideoAgendaRoadmapScene,
  sectionDividerProfile,
  VideoSectionDividerScene,
  narrativeHookProfile,
  VideoNarrativeHookScene,
} from './opening';
import {
  conceptDefinitionProfile,
  VideoConceptDefinitionScene,
  VideoIntuitionAnalogyScene,
  intuitionAnalogyProfile,
  VideoKeyTakeawayQuoteScene,
  keyTakeawayQuoteProfile,
  VideoTheoremProofScene,
  theoremProofProfile,
  VideoTheoremCorollaryScene,
  theoremCorollaryProfile,
  VideoPropertyAxiomsScene,
  propertyAxiomsProfile,
} from './theory';
import {
  VideoSplitComparisonScene,
  splitComparisonProfile,
  VideoPillarGridScene,
  pillarGridProfile,
  VideoVisualSpotlightScene,
  visualSpotlightProfile,
  VideoTimelineEvolutionScene,
  timelineEvolutionProfile,
  VideoDataStoryChartScene,
  dataStoryChartProfile,
  VideoProcessFrameworkScene,
  processFrameworkProfile,
} from './analysis';
import {
  VideoStepDerivationScene,
  stepDerivationProfile,
  VideoCodeWalkthroughScene,
  codeWalkthroughProfile,
  VideoWorkedExampleScene,
  workedExampleProfile,
  VideoSummaryChecklistScene,
  summaryChecklistProfile,
  VideoClosingQaScene,
  closingQaProfile,
  VideoSystemArchitectureScene,
  systemArchitectureProfile,
} from './practice';
import {
  VideoFunctionAnalysisScene,
  VideoPhysicsForceDiagramScene,
  VideoPhysicsExperimentLabScene,
  VideoChemistryReactionScene,
  VideoChemistryMolecularScene,
  VideoAlgorithmTraceScene,
  functionAnalysisProfile,
  physicsForceDiagramProfile,
  physicsExperimentLabProfile,
  chemistryReactionProfile,
  chemistryMolecularProfile,
  algorithmTraceProfile,
} from './stem';

const SCENE_COMPONENT_BY_PURPOSE: Record<
  string,
  { componentName: string; component: React.FC<VideoSceneTemplateBaseProps> }
> = {
  'lesson-intro': {
    componentName: 'VideoLessonIntroScene',
    component: withSample(VideoLessonIntroScene, lessonIntroProfile),
  },
  'agenda-roadmap': {
    componentName: 'VideoAgendaRoadmapScene',
    component: withSample(VideoAgendaRoadmapScene, agendaRoadmapProfile),
  },
  'section-divider': {
    componentName: 'VideoSectionDividerScene',
    component: withSample(VideoSectionDividerScene, sectionDividerProfile),
  },
  'narrative-hook': {
    componentName: 'VideoNarrativeHookScene',
    component: withSample(VideoNarrativeHookScene, narrativeHookProfile),
  },
  'concept-definition': {
    componentName: 'VideoConceptDefinitionScene',
    component: withSample(VideoConceptDefinitionScene, conceptDefinitionProfile),
  },
  'intuition-analogy': {
    componentName: 'VideoIntuitionAnalogyScene',
    component: withSample(VideoIntuitionAnalogyScene, intuitionAnalogyProfile),
  },
  'key-takeaway-quote': {
    componentName: 'VideoKeyTakeawayQuoteScene',
    component: withSample(VideoKeyTakeawayQuoteScene, keyTakeawayQuoteProfile),
  },
  'theorem-proof': {
    componentName: 'VideoTheoremProofScene',
    component: withSample(VideoTheoremProofScene, theoremProofProfile),
  },
  'theorem-corollary-edge': {
    componentName: 'VideoTheoremCorollaryScene',
    component: withSample(VideoTheoremCorollaryScene, theoremCorollaryProfile),
  },
  'property-axioms': {
    componentName: 'VideoPropertyAxiomsScene',
    component: withSample(VideoPropertyAxiomsScene, propertyAxiomsProfile),
  },
  'split-comparison': {
    componentName: 'VideoSplitComparisonScene',
    component: withSample(VideoSplitComparisonScene, splitComparisonProfile),
  },
  'pillar-grid': {
    componentName: 'VideoPillarGridScene',
    component: withSample(VideoPillarGridScene, pillarGridProfile),
  },
  'visual-spotlight': {
    componentName: 'VideoVisualSpotlightScene',
    component: withSample(VideoVisualSpotlightScene, visualSpotlightProfile),
  },
  'timeline-evolution': {
    componentName: 'VideoTimelineEvolutionScene',
    component: withSample(VideoTimelineEvolutionScene, timelineEvolutionProfile),
  },
  'data-story-chart': {
    componentName: 'VideoDataStoryChartScene',
    component: withSample(VideoDataStoryChartScene, dataStoryChartProfile),
  },
  'process-framework': {
    componentName: 'VideoProcessFrameworkScene',
    component: withSample(VideoProcessFrameworkScene, processFrameworkProfile),
  },
  'step-derivation': {
    componentName: 'VideoStepDerivationScene',
    component: withSample(VideoStepDerivationScene, stepDerivationProfile),
  },
  'code-walkthrough': {
    componentName: 'VideoCodeWalkthroughScene',
    component: withSample(VideoCodeWalkthroughScene, codeWalkthroughProfile),
  },
  'worked-example': {
    componentName: 'VideoWorkedExampleScene',
    component: withSample(VideoWorkedExampleScene, workedExampleProfile),
  },
  'summary-checklist': {
    componentName: 'VideoSummaryChecklistScene',
    component: withSample(VideoSummaryChecklistScene, summaryChecklistProfile),
  },
  'closing-qa': {
    componentName: 'VideoClosingQaScene',
    component: withSample(VideoClosingQaScene, closingQaProfile),
  },
  'system-architecture': {
    componentName: 'VideoSystemArchitectureScene',
    component: withSample(VideoSystemArchitectureScene, systemArchitectureProfile),
  },
  'function-analysis': {
    componentName: 'VideoFunctionAnalysisScene',
    component: withSample(VideoFunctionAnalysisScene, functionAnalysisProfile),
  },
  'physics-force-diagram': {
    componentName: 'VideoPhysicsForceDiagramScene',
    component: withSample(VideoPhysicsForceDiagramScene, physicsForceDiagramProfile),
  },
  'physics-experiment-lab': {
    componentName: 'VideoPhysicsExperimentLabScene',
    component: withSample(VideoPhysicsExperimentLabScene, physicsExperimentLabProfile),
  },
  'chemistry-reaction': {
    componentName: 'VideoChemistryReactionScene',
    component: withSample(VideoChemistryReactionScene, chemistryReactionProfile),
  },
  'chemistry-molecular': {
    componentName: 'VideoChemistryMolecularScene',
    component: withSample(VideoChemistryMolecularScene, chemistryMolecularProfile),
  },
  'algorithm-trace': {
    componentName: 'VideoAlgorithmTraceScene',
    component: withSample(VideoAlgorithmTraceScene, algorithmTraceProfile),
  },
};

const ARCHETYPE_BY_PURPOSE: Record<string, VideoSceneArchetype> = {
  'lesson-intro': 'editorial-hero',
  'agenda-roadmap': 'timeline-rail',
  'section-divider': 'editorial-hero',
  'narrative-hook': 'editorial-hero',
  'concept-definition': 'asymmetric-split',
  'intuition-analogy': 'stage-caption-strip',
  'key-takeaway-quote': 'editorial-hero',
  'theorem-proof': 'asymmetric-split',
  'theorem-corollary-edge': 'stage-caption-strip',
  'property-axioms': 'bento-grid',
  'split-comparison': 'asymmetric-split',
  'pillar-grid': 'bento-grid',
  'visual-spotlight': 'full-bleed-visual',
  'timeline-evolution': 'timeline-rail',
  'data-story-chart': 'full-bleed-visual',
  'process-framework': 'timeline-rail',
  'step-derivation': 'timeline-rail',
  'code-walkthrough': 'asymmetric-split',
  'worked-example': 'asymmetric-split',
  'summary-checklist': 'bento-grid',
  'closing-qa': 'editorial-hero',
  'system-architecture': 'full-bleed-visual',
  'function-analysis': 'full-bleed-visual',
  'physics-force-diagram': 'asymmetric-split',
  'physics-experiment-lab': 'asymmetric-split',
  'chemistry-reaction': 'stage-caption-strip',
  'chemistry-molecular': 'asymmetric-split',
  'algorithm-trace': 'timeline-rail',
};

export const VIDEO_TEMPLATE_REGISTRY: ReadonlyArray<VideoTemplateRegistryEntry> =
  CANONICAL_TEMPLATE_PURPOSES.map((spec) => {
    const entry = SCENE_COMPONENT_BY_PURPOSE[spec.id];
    return {
      purpose: spec.id,
      group: spec.group,
      label: spec.pascalName,
      viLabel: spec.labelVi,
      archetype: ARCHETYPE_BY_PURPOSE[spec.id] ?? 'asymmetric-split',
      componentName: entry.componentName,
      component: entry.component,
    };
  });

export function getVideoTemplateByPurpose(
  purpose: string,
): VideoTemplateRegistryEntry | undefined {
  return VIDEO_TEMPLATE_REGISTRY.find((item) => item.purpose === purpose);
}

export function getVideoTemplatesByGroup(
  group: TemplatePurposeGroup,
): ReadonlyArray<VideoTemplateRegistryEntry> {
  return VIDEO_TEMPLATE_REGISTRY.filter((item) => item.group === group);
}
