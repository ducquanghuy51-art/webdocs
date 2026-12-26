import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const systemArchitectureMeta: SlidePurposeMeta = {
  purpose: 'system-architecture',
  label: 'System Architecture',
  viLabel: 'Kiến trúc Hệ thống & Luồng Dữ liệu',
  description:
    'Bố cục kỹ thuật cho hệ thống phân tán và trình biên dịch với SlideArchitectureNodeCanvas định tuyến trực giao Manhattan, bảng thông số SLA và TerminalBlock kiểm chứng.',
  subjects: ['cs', 'presentation'],
  flowStage: 'visual',
  styles: [
    {
      id: 'system-architecture/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SystemArchitectureEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'system-architecture/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SystemArchitectureKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'system-architecture/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SystemArchitectureBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const systemArchitectureSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Chuyên đề Kiến trúc', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã sơ đồ', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề kiến trúc', type: 'text', group: 'header' },
  { key: 'canvasTitle', label: 'Tiêu đề DAG Canvas', type: 'text', group: 'content' },
  { key: 'specTitle', label: 'Tiêu đề bảng SLA / Spec', type: 'text', group: 'content' },
  { key: 'terminalTitle', label: 'Tiêu đề cửa sổ Terminal', type: 'text', group: 'content' },
  { key: 'sourceCitation', label: 'Nguồn tham khảo', type: 'text', group: 'footer' },
];

export const systemArchitectureEditorialEntryMeta: SlideEntryMeta = {
  id: 'system-architecture/academic-editorial',
  purpose: 'system-architecture',
  purposeLabel: systemArchitectureMeta.label,
  purposeViLabel: systemArchitectureMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'SystemArchitectureEditorial',
  description:
    'Kiến trúc trình biên dịch 4 tầng (Lexer → SSA IR → Optimizer → Codegen) kèm Spec Sheet và Terminal kiểm chứng.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/system-architecture/academic-editorial/SystemArchitectureEditorial.tsx',
  tags: ['Compiler', 'Architecture', 'DAG', 'Terminal'],
  subjects: systemArchitectureMeta.subjects,
  flowStage: systemArchitectureMeta.flowStage,
  supportsSteps: true,
  propSchema: systemArchitectureSchema,
};

export const systemArchitectureKineticEntryMeta: SlideEntryMeta = {
  id: 'system-architecture/obsidian-kinetic',
  purpose: 'system-architecture',
  purposeLabel: systemArchitectureMeta.label,
  purposeViLabel: systemArchitectureMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'SystemArchitectureKinetic',
  description:
    'Kiến trúc Edge Compute 120k RPS nền tối với SlideArchitectureNodeCanvas xung tín hiệu, SLO và probe terminal.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/system-architecture/obsidian-kinetic/SystemArchitectureKinetic.tsx',
  tags: ['Distributed Systems', 'Edge', 'SLO', 'Dark Mode'],
  subjects: systemArchitectureMeta.subjects,
  flowStage: systemArchitectureMeta.flowStage,
  supportsSteps: true,
  propSchema: systemArchitectureSchema,
};

export const systemArchitectureBlueprintEntryMeta: SlideEntryMeta = {
  id: 'system-architecture/blueprint-studio',
  purpose: 'system-architecture',
  purposeLabel: systemArchitectureMeta.label,
  purposeViLabel: systemArchitectureMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'SystemArchitectureBlueprint',
  description:
    'Bản vẽ kiến trúc Event-Driven Kafka 450k msg/s chuẩn CAD với định tuyến trực giao và kiểm tra độ trễ consumer.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/system-architecture/blueprint-studio/SystemArchitectureBlueprint.tsx',
  tags: ['Event-Driven', 'Kafka', 'Blueprint', 'CAD'],
  subjects: systemArchitectureMeta.subjects,
  flowStage: systemArchitectureMeta.flowStage,
  supportsSteps: true,
  propSchema: systemArchitectureSchema,
};
