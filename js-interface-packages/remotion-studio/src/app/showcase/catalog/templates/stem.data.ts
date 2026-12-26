import type {RawShowcaseItem} from '../../types';
import {
  functionAnalysisProfile,
  physicsForceDiagramProfile,
  physicsExperimentLabProfile,
  chemistryReactionProfile,
  chemistryMolecularProfile,
  algorithmTraceProfile,
} from '../../../../lib/video/templates/stem';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./stem.demos');

export const TEMPLATES_STEM_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'function-analysis',
    componentName: 'VideoFunctionAnalysisScene',
    order: 3450,
    loadDemo: () => demos().then((m) => m.VideoFunctionAnalysisSceneDemo),
    contract: {summary: functionAnalysisProfile.purposeVi, durationInFrames: 300, props: [], usageCode: functionAnalysisProfile.docs.jsx},
  }),
  createTemplateItem({
    purpose: 'physics-force-diagram',
    componentName: 'VideoPhysicsForceDiagramScene',
    order: 3460,
    loadDemo: () => demos().then((m) => m.VideoPhysicsForceDiagramSceneDemo),
    contract: {summary: physicsForceDiagramProfile.purposeVi, durationInFrames: 300, props: [], usageCode: physicsForceDiagramProfile.docs.jsx},
  }),
  createTemplateItem({
    purpose: 'physics-experiment-lab',
    componentName: 'VideoPhysicsExperimentLabScene',
    order: 3470,
    loadDemo: () => demos().then((m) => m.VideoPhysicsExperimentLabSceneDemo),
    contract: {summary: physicsExperimentLabProfile.purposeVi, durationInFrames: 300, props: [], usageCode: physicsExperimentLabProfile.docs.jsx},
  }),
  createTemplateItem({
    purpose: 'chemistry-reaction',
    componentName: 'VideoChemistryReactionScene',
    order: 3480,
    loadDemo: () => demos().then((m) => m.VideoChemistryReactionSceneDemo),
    contract: {summary: chemistryReactionProfile.purposeVi, durationInFrames: 300, props: [], usageCode: chemistryReactionProfile.docs.jsx},
  }),
  createTemplateItem({
    purpose: 'chemistry-molecular',
    componentName: 'VideoChemistryMolecularScene',
    order: 3490,
    loadDemo: () => demos().then((m) => m.VideoChemistryMolecularSceneDemo),
    contract: {summary: chemistryMolecularProfile.purposeVi, durationInFrames: 300, props: [], usageCode: chemistryMolecularProfile.docs.jsx},
  }),
  createTemplateItem({
    purpose: 'algorithm-trace',
    componentName: 'VideoAlgorithmTraceScene',
    order: 3500,
    loadDemo: () => demos().then((m) => m.VideoAlgorithmTraceSceneDemo),
    contract: {summary: algorithmTraceProfile.purposeVi, durationInFrames: 300, props: [], usageCode: algorithmTraceProfile.docs.jsx},
  }),
];
