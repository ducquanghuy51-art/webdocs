import type { SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const propertyAxiomsMeta: SlidePurposeMeta = {
  purpose: 'property-axioms',
  label: 'Property & Axioms',
  viLabel: 'Hệ Tiên đề & Tính chất',
  description:
    'Trình bày hệ tiên đề hoặc danh sách tính chất Toán – Lý kèm biểu thức KaTeX và điều kiện áp dụng.',
  subjects: ['math', 'physics', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'property-axioms/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'PropertyAxiomsEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'property-axioms/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'PropertyAxiomsKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'property-axioms/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'PropertyAxiomsBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const propertyAxiomsEditorialEntryMeta: SlideEntryMeta = {
  id: 'property-axioms/academic-editorial',
  purpose: 'property-axioms',
  purposeLabel: propertyAxiomsMeta.label,
  purposeViLabel: propertyAxiomsMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'PropertyAxiomsEditorial',
  description: propertyAxiomsMeta.description,
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/theory/property-axioms/SlidePropertyAxiomsTemplate.tsx',
  tags: ['Axioms', 'Properties', 'KaTeX'],
  subjects: propertyAxiomsMeta.subjects,
  flowStage: propertyAxiomsMeta.flowStage,
  propSchema: [],
};

export const propertyAxiomsKineticEntryMeta: SlideEntryMeta = {
  id: 'property-axioms/obsidian-kinetic',
  purpose: 'property-axioms',
  purposeLabel: propertyAxiomsMeta.label,
  purposeViLabel: propertyAxiomsMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'PropertyAxiomsKinetic',
  description: propertyAxiomsMeta.description,
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/theory/property-axioms/SlidePropertyAxiomsTemplate.tsx',
  tags: ['Axioms', 'Properties', 'KaTeX'],
  subjects: propertyAxiomsMeta.subjects,
  flowStage: propertyAxiomsMeta.flowStage,
  propSchema: [],
};

export const propertyAxiomsBlueprintEntryMeta: SlideEntryMeta = {
  id: 'property-axioms/blueprint-studio',
  purpose: 'property-axioms',
  purposeLabel: propertyAxiomsMeta.label,
  purposeViLabel: propertyAxiomsMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'PropertyAxiomsBlueprint',
  description: propertyAxiomsMeta.description,
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/theory/property-axioms/SlidePropertyAxiomsTemplate.tsx',
  tags: ['Axioms', 'Properties', 'KaTeX'],
  subjects: propertyAxiomsMeta.subjects,
  flowStage: propertyAxiomsMeta.flowStage,
  propSchema: [],
};
