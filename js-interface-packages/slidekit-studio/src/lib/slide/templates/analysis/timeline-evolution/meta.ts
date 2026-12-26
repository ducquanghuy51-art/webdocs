import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { analysisEntryMetas, analysisStyles } from '../meta';

export const timelineEvolutionMeta: SlidePurposeMeta = {
  purpose: 'timeline-evolution',
  label: 'Timeline Evolution',
  viLabel: 'Dòng thời gian',
  description: 'Các mốc theo thứ tự thời gian, hiện lần lượt từng mốc.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: analysisStyles('timeline-evolution', 'TimelineEvolution', ['#FAF8F4', '#07090F', '#F4F6F9']),
};

export const timelineEvolutionSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'milestones', label: 'Các mốc thời gian', type: 'milestones', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const timelineEvolutionEntryMetas = analysisEntryMetas(timelineEvolutionMeta, timelineEvolutionSchema, { tags: ['Lịch sử', 'Dòng thời gian'], supportsSteps: true });
