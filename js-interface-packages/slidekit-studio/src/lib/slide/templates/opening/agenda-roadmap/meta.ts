import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { openingEntryMetas } from '../meta';

export const agendaRoadmapMeta: SlidePurposeMeta = {
  purpose: 'agenda-roadmap',
  label: 'Agenda Roadmap',
  viLabel: 'Lộ trình bài giảng',
  description: 'Các chặng của bài theo cột (đến bốn chặng) hoặc hai cột hàng, kèm thời lượng.',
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

export const agendaRoadmapSchema: SlidePropField[] = [
  { key: 'title', label: 'Tiêu đề lộ trình', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Mô tả ngắn', type: 'textarea', group: 'content' },
  { key: 'agenda', label: 'Các chặng (2 đến 6)', type: 'agenda-items', group: 'objectives' },
  { key: 'durationLabel', label: 'Tổng thời lượng', type: 'text', group: 'footer' },
];

export const agendaRoadmapEntryMetas = openingEntryMetas(agendaRoadmapMeta, agendaRoadmapSchema, { tags: ['Lộ trình', 'Thời lượng'] });
