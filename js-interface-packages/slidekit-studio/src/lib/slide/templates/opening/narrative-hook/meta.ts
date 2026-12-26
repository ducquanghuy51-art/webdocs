import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { openingEntryMetas } from '../meta';

export const narrativeHookMeta: SlidePurposeMeta = {
  purpose: 'narrative-hook',
  label: 'Narrative Hook',
  viLabel: 'Tình huống dẫn nhập',
  description: 'Câu hỏi trái trực giác cỡ lớn, con số gây chú ý hiện ở bước sau.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'narrative-hook/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'NarrativeHookEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'narrative-hook/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'NarrativeHookKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'narrative-hook/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'NarrativeHookBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const narrativeHookSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'title', label: 'Tên tình huống', type: 'text', group: 'content' },
  { key: 'question', label: 'Câu hỏi', type: 'textarea', group: 'content' },
  { key: 'lead', label: 'Câu bối cảnh', type: 'textarea', group: 'content' },
  { key: 'statistic', label: 'Con số gây chú ý', type: 'statistic', group: 'objectives' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const narrativeHookEntryMetas = openingEntryMetas(narrativeHookMeta, narrativeHookSchema, { tags: ['Câu hỏi mở', 'Con số'] });
