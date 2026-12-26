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
  VideoLessonIntroScene,
  VideoAgendaRoadmapScene,
  VideoSectionDividerScene,
  VideoNarrativeHookScene,
} from './opening';
import {
  conceptDefinitionProfile,
  VideoConceptDefinitionScene,
  VideoIntuitionAnalogyScene,
  VideoKeyTakeawayQuoteScene,
  VideoTheoremProofScene,
  VideoTheoremCorollaryScene,
  VideoPropertyAxiomsScene,
} from './theory';
import {
  VideoSplitComparisonScene,
  VideoPillarGridScene,
  VideoVisualSpotlightScene,
  VideoTimelineEvolutionScene,
  VideoDataStoryChartScene,
  VideoProcessFrameworkScene,
} from './analysis';
import {
  VideoStepDerivationScene,
  VideoCodeWalkthroughScene,
  VideoWorkedExampleScene,
  VideoSummaryChecklistScene,
  VideoClosingQaScene,
  VideoSystemArchitectureScene,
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
    component: VideoLessonIntroScene,
  },
  'agenda-roadmap': {
    componentName: 'VideoAgendaRoadmapScene',
    component: VideoAgendaRoadmapScene,
  },
  'section-divider': {
    componentName: 'VideoSectionDividerScene',
    component: VideoSectionDividerScene,
  },
  'narrative-hook': {
    componentName: 'VideoNarrativeHookScene',
    component: VideoNarrativeHookScene,
  },
  'concept-definition': {
    componentName: 'VideoConceptDefinitionScene',
    component: withSample(VideoConceptDefinitionScene, conceptDefinitionProfile),
  },
  'intuition-analogy': {
    componentName: 'VideoIntuitionAnalogyScene',
    component: VideoIntuitionAnalogyScene,
  },
  'key-takeaway-quote': {
    componentName: 'VideoKeyTakeawayQuoteScene',
    component: VideoKeyTakeawayQuoteScene,
  },
  'theorem-proof': {
    componentName: 'VideoTheoremProofScene',
    component: VideoTheoremProofScene,
  },
  'theorem-corollary-edge': {
    componentName: 'VideoTheoremCorollaryScene',
    component: VideoTheoremCorollaryScene,
  },
  'property-axioms': {
    componentName: 'VideoPropertyAxiomsScene',
    component: VideoPropertyAxiomsScene,
  },
  'split-comparison': {
    componentName: 'VideoSplitComparisonScene',
    component: VideoSplitComparisonScene,
  },
  'pillar-grid': {
    componentName: 'VideoPillarGridScene',
    component: VideoPillarGridScene,
  },
  'visual-spotlight': {
    componentName: 'VideoVisualSpotlightScene',
    component: VideoVisualSpotlightScene,
  },
  'timeline-evolution': {
    componentName: 'VideoTimelineEvolutionScene',
    component: VideoTimelineEvolutionScene,
  },
  'data-story-chart': {
    componentName: 'VideoDataStoryChartScene',
    component: VideoDataStoryChartScene,
  },
  'process-framework': {
    componentName: 'VideoProcessFrameworkScene',
    component: VideoProcessFrameworkScene,
  },
  'step-derivation': {
    componentName: 'VideoStepDerivationScene',
    component: VideoStepDerivationScene,
  },
  'code-walkthrough': {
    componentName: 'VideoCodeWalkthroughScene',
    component: VideoCodeWalkthroughScene,
  },
  'worked-example': {
    componentName: 'VideoWorkedExampleScene',
    component: VideoWorkedExampleScene,
  },
  'summary-checklist': {
    componentName: 'VideoSummaryChecklistScene',
    component: VideoSummaryChecklistScene,
  },
  'closing-qa': {
    componentName: 'VideoClosingQaScene',
    component: VideoClosingQaScene,
  },
  'system-architecture': {
    componentName: 'VideoSystemArchitectureScene',
    component: VideoSystemArchitectureScene,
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
