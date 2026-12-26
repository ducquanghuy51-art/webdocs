import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { theoryEntryMetas, theoryStyles } from '../meta';

export const propertyAxiomsMeta: SlidePurposeMeta = {
  purpose: 'property-axioms',
  label: 'Property & Axioms',
  viLabel: 'Hệ tiên đề & tính chất',
  description: 'Hai đến sáu tiên đề hoặc tính chất, mỗi ô một công thức và lời giải thích ngắn.',
  subjects: ['math', 'physics', 'cs'],
  flowStage: 'theory',
  styles: theoryStyles('property-axioms', 'PropertyAxioms', ['#1E40AF', '#38BDF8', '#EA580C']),
};

export const propertyAxiomsSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'axioms', label: 'Tiên đề, tính chất', type: 'objectives', group: 'objectives' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const propertyAxiomsEntryMetas = theoryEntryMetas(propertyAxiomsMeta, propertyAxiomsSchema, { tags: ['Tiên đề', 'Công thức'] });
