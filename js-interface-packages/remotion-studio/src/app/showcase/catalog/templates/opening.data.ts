import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';
import {
  lessonIntroProfile,
  agendaRoadmapProfile,
  sectionDividerProfile,
  narrativeHookProfile,
} from '../../../../lib/video/templates/opening';

const demos = () => import('./opening.demos');

/** Tài liệu trang demo lấy thẳng từ hồ sơ. */
const contractOf = (
  profile: {purposeVi: string; fields: Readonly<Record<string, string>>; docs: {jsx: string}},
  durationInFrames: number,
  types: Readonly<Record<string, string>> = {},
) => ({
  summary: profile.purposeVi,
  durationInFrames,
  usageCode: profile.docs.jsx,
  props: [
    {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
    ...Object.entries(profile.fields).map(([name, description]) => ({
      name,
      type: types[name] ?? 'string',
      defaultValue: 'xem hồ sơ',
      description,
    })),
  ],
});

export const TEMPLATES_OPENING_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'lesson-intro',
    componentName: 'VideoLessonIntroScene',
    order: 3230,
    loadDemo: () => demos().then((m) => m.VideoLessonIntroSceneDemo),
    contract: contractOf(lessonIntroProfile, 210, {objectives: 'ContentEntry[]'}),
  }),
  createTemplateItem({
    purpose: 'agenda-roadmap',
    componentName: 'VideoAgendaRoadmapScene',
    order: 3240,
    loadDemo: () => demos().then((m) => m.VideoAgendaRoadmapSceneDemo),
    contract: contractOf(agendaRoadmapProfile, 240, {agenda: '(string | {title, detail?, durationLabel?})[]'}),
  }),
  createTemplateItem({
    purpose: 'section-divider',
    componentName: 'VideoSectionDividerScene',
    order: 3250,
    loadDemo: () => demos().then((m) => m.VideoSectionDividerSceneDemo),
    contract: contractOf(sectionDividerProfile, 150),
  }),
  createTemplateItem({
    purpose: 'narrative-hook',
    componentName: 'VideoNarrativeHookScene',
    order: 3260,
    loadDemo: () => demos().then((m) => m.VideoNarrativeHookSceneDemo),
    contract: contractOf(narrativeHookProfile, 210, {statistic: '{value, unit?, label?, detail?}'}),
  }),
];
