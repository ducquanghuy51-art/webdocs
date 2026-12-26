import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { practiceEntryMetas, practiceStyles } from '../meta';

export const workedExampleMeta: SlidePurposeMeta = {
  purpose: 'worked-example',
  label: 'Worked Example',
  viLabel: 'Ví dụ giải mẫu',
  description: 'Đề bài và hướng giải bên trái, lời giải từng bước và đáp số bên phải.',
  subjects: ['math', 'physics', 'chemistry', 'cs'],
  flowStage: 'practice',
  styles: practiceStyles('worked-example', 'WorkedExample'),
};

export const workedExampleSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'problem', label: 'Đề bài', type: 'textarea', group: 'content' },
  { key: 'givenLatex', label: 'Dữ kiện (LaTeX)', type: 'textarea', group: 'content' },
  { key: 'strategy', label: 'Hướng giải', type: 'content-item', group: 'content' },
  { key: 'steps', label: 'Các bước giải', type: 'records', group: 'objectives', itemFields: [['title', 'Tên bước'], ['detail', 'Giải thích'], ['latex', 'Công thức (LaTeX)']] },
  { key: 'answer', label: 'Đáp số', type: 'textarea', group: 'footer' },
  { key: 'insight', label: 'Nhận định rút ra', type: 'textarea', group: 'footer' },
  { key: 'fastCalcExpression', label: 'Biểu thức kiểm bằng fastcalc', type: 'text', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const workedExampleEntryMetas = practiceEntryMetas(workedExampleMeta, workedExampleSchema, { tags: ['Ví dụ mẫu', 'Đáp số'], supportsSteps: true });
