import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./stem.demos');

export const TEMPLATES_STEM_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'function-analysis',
    componentName: 'VideoFunctionAnalysisScene',
    order: 3450,
    loadDemo: () => demos().then((m) => m.VideoFunctionAnalysisSceneDemo),
  }),
  createTemplateItem({
    purpose: 'physics-force-diagram',
    componentName: 'VideoPhysicsForceDiagramScene',
    order: 3460,
    loadDemo: () => demos().then((m) => m.VideoPhysicsForceDiagramSceneDemo),
  }),
  createTemplateItem({
    purpose: 'physics-experiment-lab',
    componentName: 'VideoPhysicsExperimentLabScene',
    order: 3470,
    loadDemo: () => demos().then((m) => m.VideoPhysicsExperimentLabSceneDemo),
  }),
  createTemplateItem({
    purpose: 'chemistry-reaction',
    componentName: 'VideoChemistryReactionScene',
    order: 3480,
    loadDemo: () => demos().then((m) => m.VideoChemistryReactionSceneDemo),
  }),
  createTemplateItem({
    purpose: 'chemistry-molecular',
    componentName: 'VideoChemistryMolecularScene',
    order: 3490,
    loadDemo: () => demos().then((m) => m.VideoChemistryMolecularSceneDemo),
  }),
  createTemplateItem({
    purpose: 'algorithm-trace',
    componentName: 'VideoAlgorithmTraceScene',
    order: 3500,
    loadDemo: () => demos().then((m) => m.VideoAlgorithmTraceSceneDemo),
  }),
];
