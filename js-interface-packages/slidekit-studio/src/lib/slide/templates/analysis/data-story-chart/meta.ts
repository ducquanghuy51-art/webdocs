import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { analysisEntryMetas, analysisStyles } from '../meta';

export const dataStoryChartMeta: SlidePurposeMeta = {
  purpose: 'data-story-chart',
  label: 'Data Story',
  viLabel: 'Số liệu và nhận định',
  description: 'Biểu đồ cột hoặc dãy số thống kê đặt cạnh số liệu chính và một nhận định.',
  subjects: ['presentation', 'math', 'physics', 'cs'],
  flowStage: 'visual',
  styles: analysisStyles('data-story-chart', 'DataStoryChart', ['#1E40AF', '#38BDF8', '#EA580C']),
};

export const dataStoryChartSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'fastStatsCsv', label: 'Dãy số CSV', type: 'text', group: 'content' },
  { key: 'insight', label: 'Nhận định', type: 'textarea', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const dataStoryChartEntryMetas = analysisEntryMetas(dataStoryChartMeta, dataStoryChartSchema, { tags: ['Biểu đồ', 'Số liệu'], supportsSteps: true });
