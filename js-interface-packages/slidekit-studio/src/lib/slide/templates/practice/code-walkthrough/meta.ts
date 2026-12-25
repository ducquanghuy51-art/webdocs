import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const codeWalkthroughMeta: SlidePurposeMeta = {
  purpose: 'code-walkthrough',
  label: 'Code Walkthrough',
  viLabel: 'Phân tích Mã nguồn',
  description:
    'Kết hợp CodeBlock bên trái (60%) với các thẻ giải thích SlideStepItem bên phải (40%), tự động đồng bộ dòng code được highlight theo từng bước giảng.',
  subjects: ['cs'],
  flowStage: 'practice',
  styles: [
    {
      id: 'code-walkthrough/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'CodeWalkthroughEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'code-walkthrough/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'CodeWalkthroughKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'code-walkthrough/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'CodeWalkthroughBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const codeWalkthroughSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề phân tích mã nguồn', type: 'textarea', group: 'content' },
  { key: 'filename', label: 'Tên tệp mã nguồn', type: 'text', placeholder: 'algorithm.ts', group: 'header' },
  { key: 'language', label: 'Ngôn ngữ hiển thị', type: 'text', placeholder: 'TypeScript', group: 'header' },
  {
    key: 'code',
    label: 'Đoạn mã nguồn (CodeBlock)',
    type: 'textarea',
    helperText: 'Tự động đánh số dòng và đồng bộ highlight theo bước đang trình chiếu.',
    group: 'content',
  },
  {
    key: 'steps',
    label: 'Các bước giải thích mã (SlideStepItem + CodeBlock)',
    type: 'code-steps',
    helperText: 'Mỗi bước khai báo vùng dòng (vd: "3-5" hoặc "7,9") để tự highlight trên khung mã.',
    group: 'objectives',
  },
  { key: 'complexityNote', label: 'Ghi chú độ phức tạp / bất biến', type: 'text', group: 'footer' },
];

export const codeWalkthroughEditorialEntryMeta: SlideEntryMeta = {
  id: 'code-walkthrough/academic-editorial',
  purpose: 'code-walkthrough',
  purposeLabel: codeWalkthroughMeta.label,
  purposeViLabel: codeWalkthroughMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'CodeWalkthroughEditorial',
  description:
    'Bố cục 60/40 đặt đoạn mã trong CodeBlock đồng bộ dòng highlight theo StepContext bên cạnh cột giải thích học thuật chi tiết.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/code-walkthrough/academic-editorial/CodeWalkthroughEditorial.tsx',
  tags: ['CodeBlock', 'SlideStepItem', 'Line Sync', '60/40 Split'],
  supportsSteps: true,
  propSchema: codeWalkthroughSchema,
  subjects: codeWalkthroughMeta.subjects,
  flowStage: codeWalkthroughMeta.flowStage,
};

export const codeWalkthroughKineticEntryMeta: SlideEntryMeta = {
  id: 'code-walkthrough/obsidian-kinetic',
  purpose: 'code-walkthrough',
  purposeLabel: codeWalkthroughMeta.label,
  purposeViLabel: codeWalkthroughMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'CodeWalkthroughKinetic',
  description:
    'Khung mã nền tối sâu tự động tô sáng vùng lệnh đang phân tích qua CodeBlock đồng bộ với chuỗi thẻ chú giải kính mờ SlideStepItem.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/code-walkthrough/obsidian-kinetic/CodeWalkthroughKinetic.tsx',
  tags: ['Dark Mode', 'CodeBlock', 'SlideStepItem', 'Line Highlight'],
  supportsSteps: true,
  propSchema: codeWalkthroughSchema,
  subjects: codeWalkthroughMeta.subjects,
  flowStage: codeWalkthroughMeta.flowStage,
};

export const codeWalkthroughBlueprintEntryMeta: SlideEntryMeta = {
  id: 'code-walkthrough/blueprint-studio',
  purpose: 'code-walkthrough',
  purposeLabel: codeWalkthroughMeta.label,
  purposeViLabel: codeWalkthroughMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'CodeWalkthroughBlueprint',
  description:
    'Phân tích mã nguồn dạng hồ sơ kỹ thuật gồm khung CodeBlock đánh số dòng sắc nét, đồng bộ bước chiếu và ghi chú độ phức tạp.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/code-walkthrough/blueprint-studio/CodeWalkthroughBlueprint.tsx',
  tags: ['Blueprint Grid', 'CodeBlock', 'SlideStepItem', 'Complexity'],
  supportsSteps: true,
  propSchema: codeWalkthroughSchema,
  subjects: codeWalkthroughMeta.subjects,
  flowStage: codeWalkthroughMeta.flowStage,
};
