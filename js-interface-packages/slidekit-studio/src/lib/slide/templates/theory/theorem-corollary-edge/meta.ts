import type { SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const theoremCorollaryMeta: SlidePurposeMeta = {
  purpose: 'theorem-corollary-edge',
  label: 'Theorem Corollary & Edge',
  viLabel: 'Hệ quả, Điều kiện & Phản ví dụ',
  description:
    'Trình bày định lý gốc kèm điều kiện giả thiết, các hệ quả trực tiếp và phản ví dụ khi vi phạm điều kiện biên.',
  subjects: ['math', 'physics', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'theorem-corollary-edge/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'TheoremCorollaryEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'theorem-corollary-edge/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'TheoremCorollaryKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'theorem-corollary-edge/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'TheoremCorollaryBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const theoremCorollaryEdgeEditorialEntryMeta: SlideEntryMeta = {
  id: 'theorem-corollary-edge/academic-editorial',
  purpose: 'theorem-corollary-edge',
  purposeLabel: theoremCorollaryMeta.label,
  purposeViLabel: theoremCorollaryMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'TheoremCorollaryEditorial',
  description: theoremCorollaryMeta.description,
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/theory/theorem-corollary-edge/SlideTheoremCorollaryEdgeTemplate.tsx',
  tags: ['Theorem', 'Corollary', 'Counterexample'],
  subjects: theoremCorollaryMeta.subjects,
  flowStage: theoremCorollaryMeta.flowStage,
  propSchema: [],
};

export const theoremCorollaryEdgeKineticEntryMeta: SlideEntryMeta = {
  id: 'theorem-corollary-edge/obsidian-kinetic',
  purpose: 'theorem-corollary-edge',
  purposeLabel: theoremCorollaryMeta.label,
  purposeViLabel: theoremCorollaryMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'TheoremCorollaryKinetic',
  description: theoremCorollaryMeta.description,
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/theory/theorem-corollary-edge/SlideTheoremCorollaryEdgeTemplate.tsx',
  tags: ['Theorem', 'Corollary', 'Counterexample'],
  subjects: theoremCorollaryMeta.subjects,
  flowStage: theoremCorollaryMeta.flowStage,
  propSchema: [],
};

export const theoremCorollaryEdgeBlueprintEntryMeta: SlideEntryMeta = {
  id: 'theorem-corollary-edge/blueprint-studio',
  purpose: 'theorem-corollary-edge',
  purposeLabel: theoremCorollaryMeta.label,
  purposeViLabel: theoremCorollaryMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'TheoremCorollaryBlueprint',
  description: theoremCorollaryMeta.description,
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/theory/theorem-corollary-edge/SlideTheoremCorollaryEdgeTemplate.tsx',
  tags: ['Theorem', 'Corollary', 'Counterexample'],
  subjects: theoremCorollaryMeta.subjects,
  flowStage: theoremCorollaryMeta.flowStage,
  propSchema: [],
};
