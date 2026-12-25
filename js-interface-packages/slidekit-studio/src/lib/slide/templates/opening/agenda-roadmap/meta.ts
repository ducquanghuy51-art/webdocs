import type { SlidePurposeMeta } from '../../../../core/types';

export const agendaRoadmapMeta: SlidePurposeMeta = {
  purpose: 'agenda-roadmap',
  label: 'Agenda Roadmap',
  viLabel: 'Lộ trình Bài giảng',
  description:
    'Trình bày cấu trúc toàn bài gồm 3–5 chặng đánh số rõ ràng kèm mô tả ngắn và phân bổ thời lượng để định hướng người học ngay từ đầu.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'agenda-roadmap/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'AgendaRoadmapEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'agenda-roadmap/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'AgendaRoadmapKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'agenda-roadmap/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'AgendaRoadmapBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
