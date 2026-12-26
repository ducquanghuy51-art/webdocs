import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { practiceEntryMetas, practiceStyles } from '../meta';

export const stepDerivationMeta: SlidePurposeMeta = {
  purpose: 'step-derivation',
  label: 'Step Derivation',
  viLabel: 'Biến đổi từng bước',
  description: 'Đề bài, chuỗi bước biến đổi hiện lần lượt và kết luận được nhấn.',
  subjects: ['math', 'physics', 'chemistry'],
  flowStage: 'practice',
  styles: practiceStyles('step-derivation', 'StepDerivation'),
};

export const stepDerivationSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'problem', label: 'Đề bài', type: 'textarea', group: 'content' },
  { key: 'givenLatex', label: 'Công thức đã cho (LaTeX)', type: 'textarea', group: 'content' },
  { key: 'steps', label: 'Các bước', type: 'records', group: 'objectives', itemFields: [['title', 'Tên bước'], ['detail', 'Giải thích'], ['latex', 'Công thức (LaTeX)']] },
  { key: 'conclusion', label: 'Kết luận', type: 'textarea', group: 'footer' },
  { key: 'fastCalcExpression', label: 'Biểu thức kiểm bằng fastcalc', type: 'text', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const stepDerivationEntryMetas = practiceEntryMetas(stepDerivationMeta, stepDerivationSchema, { tags: ['Từng bước', 'KaTeX'], supportsSteps: true });
