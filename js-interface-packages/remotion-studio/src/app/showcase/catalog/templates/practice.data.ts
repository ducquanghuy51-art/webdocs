import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./practice.demos');

export const TEMPLATES_PRACTICE_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'step-derivation',
    componentName: 'VideoStepDerivationScene',
    order: 3390,
    loadDemo: () => demos().then((m) => m.VideoStepDerivationSceneDemo),
  }),
  createTemplateItem({
    purpose: 'code-walkthrough',
    componentName: 'VideoCodeWalkthroughScene',
    order: 3400,
    loadDemo: () => demos().then((m) => m.VideoCodeWalkthroughSceneDemo),
  }),
  createTemplateItem({
    purpose: 'worked-example',
    componentName: 'VideoWorkedExampleScene',
    order: 3410,
    loadDemo: () => demos().then((m) => m.VideoWorkedExampleSceneDemo),
  }),
  createTemplateItem({
    purpose: 'summary-checklist',
    componentName: 'VideoSummaryChecklistScene',
    order: 3420,
    loadDemo: () => demos().then((m) => m.VideoSummaryChecklistSceneDemo),
  }),
  createTemplateItem({
    purpose: 'closing-qa',
    componentName: 'VideoClosingQaScene',
    order: 3430,
    loadDemo: () => demos().then((m) => m.VideoClosingQaSceneDemo),
  }),
  createTemplateItem({
    purpose: 'system-architecture',
    componentName: 'VideoSystemArchitectureScene',
    order: 3440,
    loadDemo: () => demos().then((m) => m.VideoSystemArchitectureSceneDemo),
  }),
];
