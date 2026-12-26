import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { openingEntryMetas } from '../meta';

export const sectionDividerMeta: SlidePurposeMeta = {
  purpose: 'section-divider',
  label: 'Section Divider',
  viLabel: 'Chuyển phần bài giảng',
  description: 'Số hiệu phần cỡ rất lớn cạnh tên phần và lời dẫn chuyển ý.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'section-divider/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SectionDividerEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'section-divider/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SectionDividerKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'section-divider/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SectionDividerBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const sectionDividerSchema: SlidePropField[] = [
  { key: 'sectionNumber', label: 'Số hiệu phần', type: 'text', group: 'header' },
  { key: 'title', label: 'Tên phần', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'lead', label: 'Lời dẫn', type: 'textarea', group: 'content' },
  { key: 'courseLabel', label: 'Tên bài giảng', type: 'text', group: 'footer' },
  { key: 'durationLabel', label: 'Thời lượng', type: 'text', group: 'footer' },
];

export const sectionDividerEntryMetas = openingEntryMetas(sectionDividerMeta, sectionDividerSchema, { tags: ['Chuyển phần', 'Số hiệu lớn'] });
