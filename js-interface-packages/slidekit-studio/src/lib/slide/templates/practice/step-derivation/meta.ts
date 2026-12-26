import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const stepDerivationMeta: SlidePurposeMeta = {
  purpose: 'step-derivation',
  label: 'Step Derivation',
  viLabel: 'Biến đổi từng bước',
  description:
    'Trình diễn chuỗi chứng minh hoặc biến đổi toán học tuần tự theo từng bước bằng SlideStepItem kết hợp công thức KaTeX và chú giải bên cạnh.',
  subjects: ['math', 'physics', 'chemistry'],
  flowStage: 'practice',
  styles: [
    {
      id: 'step-derivation/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'StepDerivationEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'step-derivation/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'StepDerivationKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'step-derivation/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'StepDerivationBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const stepDerivationSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề phép biến đổi', type: 'textarea', group: 'content' },
  { key: 'problemPrompt', label: 'Đề bài / giả thiết ban đầu', type: 'textarea', group: 'content' },
  {
    key: 'initialFormula',
    label: 'Biểu thức xuất phát (LaTeX)',
    type: 'textarea',
    helperText: 'Hiển thị ở góc trên bằng KaTeX.',
    group: 'content',
  },
  {
    key: 'steps',
    label: 'Chuỗi bước biến đổi (SlideStepItem)',
    type: 'derivation-steps',
    helperText: 'Mỗi bước gắn với SlideStepItem để hiện/highlight tuần tự.',
    group: 'objectives',
  },
  { key: 'conclusion', label: 'Công thức kết luận (LaTeX)', type: 'text', group: 'footer' },
  {
    key: 'fastCalcExpression',
    label: 'Biểu thức kiểm chứng fastcalc (tùy chọn)',
    type: 'text',
    placeholder: 'VD: x^2 + 2*x',
    group: 'content',
  },
  { key: 'referenceNote', label: 'Ghi chú tham chiếu cuối trang', type: 'text', group: 'footer' },
];

export const stepDerivationEditorialEntryMeta: SlideEntryMeta = {
  id: 'step-derivation/academic-editorial',
  purpose: 'step-derivation',
  purposeLabel: stepDerivationMeta.label,
  purposeViLabel: stepDerivationMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'StepDerivationEditorial',
  description:
    'Trang chứng minh từng bước theo phong cách tạp chí toán học, dùng SlideStepItem chế độ highlight kết hợp MathBlock và kết luận Q.E.D.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/step-derivation/academic-editorial/StepDerivationEditorial.tsx',
  tags: ['SlideStepItem', 'KaTeX MathBlock', 'Proof Sheet', 'Editorial'],
  supportsSteps: true,
  propSchema: stepDerivationSchema,
  subjects: stepDerivationMeta.subjects,
  flowStage: stepDerivationMeta.flowStage,
};

export const stepDerivationKineticEntryMeta: SlideEntryMeta = {
  id: 'step-derivation/obsidian-kinetic',
  purpose: 'step-derivation',
  purposeLabel: stepDerivationMeta.label,
  purposeViLabel: stepDerivationMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'StepDerivationKinetic',
  description:
    'Chuỗi biến đổi công thức nối nhau trên trục ánh sáng dọc nền tối, làm sáng từng bước qua SlideStepItem khi người thuyết trình nhấn tiến.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/step-derivation/obsidian-kinetic/StepDerivationKinetic.tsx',
  tags: ['Dark Mode', 'SlideStepItem', 'KaTeX MathBlock', 'Vertical Rail'],
  supportsSteps: true,
  propSchema: stepDerivationSchema,
  subjects: stepDerivationMeta.subjects,
  flowStage: stepDerivationMeta.flowStage,
};

export const stepDerivationBlueprintEntryMeta: SlideEntryMeta = {
  id: 'step-derivation/blueprint-studio',
  purpose: 'step-derivation',
  purposeLabel: stepDerivationMeta.label,
  purposeViLabel: stepDerivationMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'StepDerivationBlueprint',
  description:
    'Bảng tính kỹ thuật chia cột Bước — Biểu thức — Cơ sở suy luận, hỗ trợ chiếu từng bước bằng SlideStepItem và chốt kết quả VERIFIED OUTPUT.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/step-derivation/blueprint-studio/StepDerivationBlueprint.tsx',
  tags: ['Blueprint Grid', 'SlideStepItem', 'KaTeX MathBlock', 'Ledger'],
  supportsSteps: true,
  propSchema: stepDerivationSchema,
  subjects: stepDerivationMeta.subjects,
  flowStage: stepDerivationMeta.flowStage,
};
