import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { theoryEntryMetas, theoryStyles } from '../meta';

export const theoremCorollaryMeta: SlidePurposeMeta = {
  purpose: 'theorem-corollary-edge',
  label: 'Theorem Corollary & Edge',
  viLabel: 'Hệ quả, điều kiện & phản ví dụ',
  description: 'Định lý gốc, điều kiện giả thiết, các hệ quả và phản ví dụ khi bỏ điều kiện.',
  subjects: ['math', 'physics', 'cs'],
  flowStage: 'theory',
  styles: theoryStyles('theorem-corollary-edge', 'TheoremCorollary', ['#1E40AF', '#38BDF8', '#EA580C']),
};

export const theoremCorollarySchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'statement', label: 'Phát biểu định lý', type: 'textarea', group: 'content' },
  { key: 'conditions', label: 'Điều kiện (mỗi dòng một điều kiện)', type: 'lines', group: 'content' },
  { key: 'corollaries', label: 'Hệ quả', type: 'objectives', group: 'objectives' },
  { key: 'counterexample', label: 'Phản ví dụ', type: 'textarea', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const theoremCorollaryEntryMetas = theoryEntryMetas(theoremCorollaryMeta, theoremCorollarySchema, { tags: ['Hệ quả', 'Phản ví dụ'] });
