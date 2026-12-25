import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./analysis.demos');

export const TEMPLATES_ANALYSIS_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'split-comparison',
    componentName: 'VideoSplitComparisonScene',
    order: 3330,
    loadDemo: () => demos().then((m) => m.VideoSplitComparisonSceneDemo),
  }),
  createTemplateItem({
    purpose: 'pillar-grid',
    componentName: 'VideoPillarGridScene',
    order: 3340,
    loadDemo: () => demos().then((m) => m.VideoPillarGridSceneDemo),
  }),
  createTemplateItem({
    purpose: 'visual-spotlight',
    componentName: 'VideoVisualSpotlightScene',
    order: 3350,
    loadDemo: () => demos().then((m) => m.VideoVisualSpotlightSceneDemo),
  }),
  createTemplateItem({
    purpose: 'timeline-evolution',
    componentName: 'VideoTimelineEvolutionScene',
    order: 3360,
    loadDemo: () => demos().then((m) => m.VideoTimelineEvolutionSceneDemo),
  }),
  createTemplateItem({
    purpose: 'data-story-chart',
    componentName: 'VideoDataStoryChartScene',
    order: 3370,
    loadDemo: () => demos().then((m) => m.VideoDataStoryChartSceneDemo),
  }),
  createTemplateItem({
    purpose: 'process-framework',
    componentName: 'VideoProcessFrameworkScene',
    order: 3380,
    loadDemo: () => demos().then((m) => m.VideoProcessFrameworkSceneDemo),
  }),
];
