import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { analysisEntryMetas, analysisStyles } from '../meta';

export const splitComparisonMeta: SlidePurposeMeta = {
  purpose: 'split-comparison',
  label: 'Split Comparison',
  viLabel: 'So sánh hai phương án',
  description: 'Hai phương án đặt cạnh nhau, đối chiếu theo từng tiêu chí, có kết luận.',
  subjects: ['presentation', 'math', 'physics', 'cs'],
  flowStage: 'theory',
  styles: analysisStyles('split-comparison', 'SplitComparison', ['#1E40AF', '#38BDF8', '#EA580C']),
};

export const splitComparisonSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'left', label: 'Phương án trái', type: 'content-item', group: 'content' },
  { key: 'right', label: 'Phương án phải', type: 'content-item', group: 'content' },
  { key: 'rows', label: 'Các tiêu chí so sánh', type: 'comparison-rows', group: 'content' },
  { key: 'verdict', label: 'Kết luận', type: 'textarea', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const splitComparisonEntryMetas = analysisEntryMetas(splitComparisonMeta, splitComparisonSchema, { tags: ['So sánh', 'Bảng'], supportsSteps: true });
