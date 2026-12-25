import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./opening.demos');

export const TEMPLATES_OPENING_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'lesson-intro',
    componentName: 'VideoLessonIntroScene',
    order: 3230,
    loadDemo: () => demos().then((m) => m.VideoLessonIntroSceneDemo),
  }),
  createTemplateItem({
    purpose: 'agenda-roadmap',
    componentName: 'VideoAgendaRoadmapScene',
    order: 3240,
    loadDemo: () => demos().then((m) => m.VideoAgendaRoadmapSceneDemo),
  }),
  createTemplateItem({
    purpose: 'section-divider',
    componentName: 'VideoSectionDividerScene',
    order: 3250,
    loadDemo: () => demos().then((m) => m.VideoSectionDividerSceneDemo),
  }),
  createTemplateItem({
    purpose: 'narrative-hook',
    componentName: 'VideoNarrativeHookScene',
    order: 3260,
    loadDemo: () => demos().then((m) => m.VideoNarrativeHookSceneDemo),
  }),
];
