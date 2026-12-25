import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./theory.demos');

export const TEMPLATES_THEORY_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'concept-definition',
    componentName: 'VideoConceptDefinitionScene',
    order: 3270,
    loadDemo: () => demos().then((m) => m.VideoConceptDefinitionSceneDemo),
  }),
  createTemplateItem({
    purpose: 'intuition-analogy',
    componentName: 'VideoIntuitionAnalogyScene',
    order: 3280,
    loadDemo: () => demos().then((m) => m.VideoIntuitionAnalogySceneDemo),
  }),
  createTemplateItem({
    purpose: 'key-takeaway-quote',
    componentName: 'VideoKeyTakeawayQuoteScene',
    order: 3290,
    loadDemo: () => demos().then((m) => m.VideoKeyTakeawayQuoteSceneDemo),
  }),
  createTemplateItem({
    purpose: 'theorem-proof',
    componentName: 'VideoTheoremProofScene',
    order: 3300,
    loadDemo: () => demos().then((m) => m.VideoTheoremProofSceneDemo),
  }),
  createTemplateItem({
    purpose: 'theorem-corollary-edge',
    componentName: 'VideoTheoremCorollaryScene',
    order: 3310,
    loadDemo: () => demos().then((m) => m.VideoTheoremCorollarySceneDemo),
  }),
  createTemplateItem({
    purpose: 'property-axioms',
    componentName: 'VideoPropertyAxiomsScene',
    order: 3320,
    loadDemo: () => demos().then((m) => m.VideoPropertyAxiomsSceneDemo),
  }),
];
