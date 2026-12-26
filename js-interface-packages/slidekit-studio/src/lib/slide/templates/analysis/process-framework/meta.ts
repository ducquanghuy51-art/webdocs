import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { analysisEntryMetas, analysisStyles } from '../meta';

export const processFrameworkMeta: SlidePurposeMeta = {
  purpose: 'process-framework',
  label: 'Process Framework',
  viLabel: 'Khung quy trình',
  description: 'Các giai đoạn nối tiếp, kèm nguyên tắc và giới hạn áp dụng.',
  subjects: ['presentation', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: analysisStyles('process-framework', 'ProcessFramework', ['#1E40AF', '#38BDF8', '#EA580C']),
};

export const processFrameworkSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'stages', label: 'Các giai đoạn', type: 'objectives', group: 'content' },
  { key: 'principle', label: 'Nguyên tắc', type: 'content-item', group: 'content' },
  { key: 'limitation', label: 'Giới hạn áp dụng', type: 'content-item', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const processFrameworkEntryMetas = analysisEntryMetas(processFrameworkMeta, processFrameworkSchema, { tags: ['Quy trình', 'Mũi tên'], supportsSteps: true });
