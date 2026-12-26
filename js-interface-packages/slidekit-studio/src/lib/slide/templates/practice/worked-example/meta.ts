import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const workedExampleMeta: SlidePurposeMeta = {
  purpose: 'worked-example',
  label: 'Worked Example',
  viLabel: 'Ví dụ & Lời giải',
  description:
    'Tách rõ dải Đề bài & Giả thiết cố định phía trên, bên dưới chia 2 cột cho Ý tưởng chiến lược (trái) và Chuỗi bước giải tích hợp SlideStepItem + KaTeX (phải).',
  subjects: ['math', 'physics', 'chemistry', 'cs'],
  flowStage: 'practice',
  styles: [
    {
      id: 'worked-example/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'WorkedExampleEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'worked-example/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'WorkedExampleKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'worked-example/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'WorkedExampleBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const workedExampleSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề bài tập mẫu', type: 'textarea', group: 'content' },
  { key: 'problemStatement', label: 'Đề bài / Yêu cầu (dải trên)', type: 'textarea', group: 'content' },
  {
    key: 'givenFormula',
    label: 'Biểu thức giả thiết (LaTeX)',
    type: 'text',
    helperText: 'Hiển thị cạnh đề bài bằng KaTeX.',
    group: 'content',
  },
  {
    key: 'fastCalcExpression',
    label: 'Biểu thức kiểm chứng fastcalc (tùy chọn)',
    type: 'text',
    placeholder: 'VD: x^2',
    group: 'content',
  },
  { key: 'strategyTitle', label: 'Tiêu đề chiến lược giải', type: 'text', group: 'content' },
  { key: 'strategySummary', label: 'Hướng tiếp cận cốt lõi', type: 'textarea', group: 'content' },
  { key: 'keyInsight', label: 'Điểm then chốt cần lưu ý', type: 'textarea', group: 'content' },
  {
    key: 'steps',
    label: 'Các bước lời giải chi tiết (SlideStepItem)',
    type: 'worked-steps',
    helperText: 'Dùng nút Bước tiếp trên sân khấu để mở/highlight từng bước giải.',
    group: 'objectives',
  },
  { key: 'finalAnswer', label: 'Đáp số cuối cùng (LaTeX)', type: 'text', group: 'footer' },
];

export const workedExampleEditorialEntryMeta: SlideEntryMeta = {
  id: 'worked-example/academic-editorial',
  purpose: 'worked-example',
  purposeLabel: workedExampleMeta.label,
  purposeViLabel: workedExampleMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'WorkedExampleEditorial',
  description:
    'Tách rõ dải đề bài kèm công thức KaTeX ở phía trên, bên dưới chia hai vùng Ý tưởng tiếp cận và Lời giải từng bước SlideStepItem.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/worked-example/academic-editorial/WorkedExampleEditorial.tsx',
  tags: ['SlideStepItem', 'KaTeX MathBlock', 'Problem Band', 'Editorial'],
  supportsSteps: true,
  propSchema: workedExampleSchema,
  subjects: workedExampleMeta.subjects,
  flowStage: workedExampleMeta.flowStage,
};

export const workedExampleKineticEntryMeta: SlideEntryMeta = {
  id: 'worked-example/obsidian-kinetic',
  purpose: 'worked-example',
  purposeLabel: workedExampleMeta.label,
  purposeViLabel: workedExampleMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'WorkedExampleKinetic',
  description:
    'Dải đề bài nổi bật trên nền tối kèm thẻ chiến lược giải bên trái và chuỗi bước tính toán KaTeX mở dần bên phải.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/worked-example/obsidian-kinetic/WorkedExampleKinetic.tsx',
  tags: ['Dark Mode', 'SlideStepItem', 'KaTeX MathBlock', 'Worked Solution'],
  supportsSteps: true,
  propSchema: workedExampleSchema,
  subjects: workedExampleMeta.subjects,
  flowStage: workedExampleMeta.flowStage,
};

export const workedExampleBlueprintEntryMeta: SlideEntryMeta = {
  id: 'worked-example/blueprint-studio',
  purpose: 'worked-example',
  purposeLabel: workedExampleMeta.label,
  purposeViLabel: workedExampleMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'WorkedExampleBlueprint',
  description:
    'Phiếu bài tập mẫu kỹ thuật chia ngăn minh bạch giữa Giả thiết (dải trên), Chiến lược giải (trái) và Bước tính toán kèm Đáp số (phải).',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/worked-example/blueprint-studio/WorkedExampleBlueprint.tsx',
  tags: ['Blueprint Grid', 'SlideStepItem', 'KaTeX MathBlock', 'Solution Sheet'],
  supportsSteps: true,
  propSchema: workedExampleSchema,
  subjects: workedExampleMeta.subjects,
  flowStage: workedExampleMeta.flowStage,
};
