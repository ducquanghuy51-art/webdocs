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
  Pick<VideoTemplateRegistryEntry, 'componentName' | 'component' | 'profile'>
> = {
  'lesson-intro': {
    componentName: 'VideoLessonIntroScene',
    component: VideoLessonIntroScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: lessonIntroProfile,
  },
  'agenda-roadmap': {
    componentName: 'VideoAgendaRoadmapScene',
    component: VideoAgendaRoadmapScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: agendaRoadmapProfile,
  },
  'section-divider': {
    componentName: 'VideoSectionDividerScene',
    component: VideoSectionDividerScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: sectionDividerProfile,
  },
  'narrative-hook': {
    componentName: 'VideoNarrativeHookScene',
    component: VideoNarrativeHookScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: narrativeHookProfile,
  },
  'concept-definition': {
    componentName: 'VideoConceptDefinitionScene',
    component: VideoConceptDefinitionScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: conceptDefinitionProfile,
  },
  'intuition-analogy': {
    componentName: 'VideoIntuitionAnalogyScene',
    component: VideoIntuitionAnalogyScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: intuitionAnalogyProfile,
  },
  'key-takeaway-quote': {
    componentName: 'VideoKeyTakeawayQuoteScene',
    component: VideoKeyTakeawayQuoteScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: keyTakeawayQuoteProfile,
  },
  'theorem-proof': {
    componentName: 'VideoTheoremProofScene',
    component: VideoTheoremProofScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: theoremProofProfile,
  },
  'theorem-corollary-edge': {
    componentName: 'VideoTheoremCorollaryScene',
    component: VideoTheoremCorollaryScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: theoremCorollaryProfile,
  },
  'property-axioms': {
    componentName: 'VideoPropertyAxiomsScene',
    component: VideoPropertyAxiomsScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: propertyAxiomsProfile,
  },
  'split-comparison': {
    componentName: 'VideoSplitComparisonScene',
    component: VideoSplitComparisonScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: splitComparisonProfile,
  },
  'pillar-grid': {
    componentName: 'VideoPillarGridScene',
    component: VideoPillarGridScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: pillarGridProfile,
  },
  'visual-spotlight': {
    componentName: 'VideoVisualSpotlightScene',
    component: VideoVisualSpotlightScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: visualSpotlightProfile,
  },
  'timeline-evolution': {
    componentName: 'VideoTimelineEvolutionScene',
    component: VideoTimelineEvolutionScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: timelineEvolutionProfile,
  },
  'data-story-chart': {
    componentName: 'VideoDataStoryChartScene',
    component: VideoDataStoryChartScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: dataStoryChartProfile,
  },
  'process-framework': {
    componentName: 'VideoProcessFrameworkScene',
    component: VideoProcessFrameworkScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: processFrameworkProfile,
  },
  'step-derivation': {
    componentName: 'VideoStepDerivationScene',
    component: VideoStepDerivationScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: stepDerivationProfile,
  },
  'code-walkthrough': {
    componentName: 'VideoCodeWalkthroughScene',
    component: VideoCodeWalkthroughScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: codeWalkthroughProfile,
  },
  'worked-example': {
    componentName: 'VideoWorkedExampleScene',
    component: VideoWorkedExampleScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: workedExampleProfile,
  },
  'summary-checklist': {
    componentName: 'VideoSummaryChecklistScene',
    component: VideoSummaryChecklistScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: summaryChecklistProfile,
  },
  'closing-qa': {
    componentName: 'VideoClosingQaScene',
    component: VideoClosingQaScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: closingQaProfile,
  },
  'system-architecture': {
    componentName: 'VideoSystemArchitectureScene',
    component: VideoSystemArchitectureScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: systemArchitectureProfile,
  },
  'function-analysis': {
    componentName: 'VideoFunctionAnalysisScene',
    component: VideoFunctionAnalysisScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: functionAnalysisProfile,
  },
  'physics-force-diagram': {
    componentName: 'VideoPhysicsForceDiagramScene',
    component: VideoPhysicsForceDiagramScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: physicsForceDiagramProfile,
  },
  'physics-experiment-lab': {
    componentName: 'VideoPhysicsExperimentLabScene',
    component: VideoPhysicsExperimentLabScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: physicsExperimentLabProfile,
  },
  'chemistry-reaction': {
    componentName: 'VideoChemistryReactionScene',
    component: VideoChemistryReactionScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: chemistryReactionProfile,
  },
  'chemistry-molecular': {
    componentName: 'VideoChemistryMolecularScene',
    component: VideoChemistryMolecularScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: chemistryMolecularProfile,
  },
  'algorithm-trace': {
    componentName: 'VideoAlgorithmTraceScene',
    component: VideoAlgorithmTraceScene as React.FC<VideoSceneTemplateBaseProps>,
    profile: algorithmTraceProfile,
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
      profile: entry.profile,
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
