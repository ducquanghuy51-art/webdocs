import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const intuitionAnalogyMeta: SlidePurposeMeta = {
  purpose: 'intuition-analogy',
  label: 'Intuition Analogy',
  viLabel: 'Cầu nối Trực giác',
  description:
    'Kết nối trực giác đời thường (bên trái) với mô hình toán học hoặc giải thuật hình thức (bên phải tích hợp KaTeX) kèm dải ánh xạ khái niệm tương ứng.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'intuition-analogy/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'IntuitionAnalogyEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'intuition-analogy/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'IntuitionAnalogyKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'intuition-analogy/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'IntuitionAnalogyBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const intuitionAnalogySchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề cầu nối', type: 'textarea', group: 'content' },
  { key: 'analogyTitle', label: 'Tiêu đề trực giác đời thường', type: 'text', group: 'content' },
  { key: 'analogyDescription', label: 'Mô tả hình ảnh trực giác', type: 'textarea', group: 'content' },
  { key: 'formalTitle', label: 'Tiêu đề mô hình hình thức', type: 'text', group: 'content' },
  { key: 'formalDescription', label: 'Mô tả mô hình toán/kỹ thuật', type: 'textarea', group: 'content' },
  {
    key: 'formalFormula',
    label: 'Công thức biểu diễn (LaTeX)',
    type: 'textarea',
    helperText: 'Render bằng KaTeX qua MathBlock.',
    group: 'content',
  },
  {
    key: 'mappings',
    label: 'Ánh xạ Trực giác ↔ Hình thức (2–3 dòng)',
    type: 'analogy-mappings',
    group: 'objectives',
  },
  { key: 'footerNote', label: 'Ghi chú sư phạm cuối trang', type: 'text', group: 'footer' },
];

export const intuitionAnalogyEditorialEntryMeta: SlideEntryMeta = {
  id: 'intuition-analogy/academic-editorial',
  purpose: 'intuition-analogy',
  purposeLabel: intuitionAnalogyMeta.label,
  purposeViLabel: intuitionAnalogyMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'IntuitionAnalogyEditorial',
  description:
    'Cầu nối hai vế đối xứng giữa ví dụ trực giác đời thường và biểu diễn toán học KaTeX kèm bảng ánh xạ từng khái niệm bên dưới.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/intuition-analogy/academic-editorial/IntuitionAnalogyEditorial.tsx',
  tags: ['KaTeX MathBlock', 'Mental Model', 'Analogy Bridge'],
  propSchema: intuitionAnalogySchema,
  subjects: intuitionAnalogyMeta.subjects,
  flowStage: intuitionAnalogyMeta.flowStage,
};

export const intuitionAnalogyKineticEntryMeta: SlideEntryMeta = {
  id: 'intuition-analogy/obsidian-kinetic',
  purpose: 'intuition-analogy',
  purposeLabel: intuitionAnalogyMeta.label,
  purposeViLabel: intuitionAnalogyMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'IntuitionAnalogyKinetic',
  description:
    'Đối chiếu hai tấm kính mờ Trực giác ↔ Mô hình hình thức nối nhau bởi nút chuyển ánh sáng cyan trên nền obsidian và dải ánh xạ bên dưới.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/intuition-analogy/obsidian-kinetic/IntuitionAnalogyKinetic.tsx',
  tags: ['Dark Mode', 'KaTeX MathBlock', 'Dual Bridge'],
  propSchema: intuitionAnalogySchema,
  subjects: intuitionAnalogyMeta.subjects,
  flowStage: intuitionAnalogyMeta.flowStage,
};

export const intuitionAnalogyBlueprintEntryMeta: SlideEntryMeta = {
  id: 'intuition-analogy/blueprint-studio',
  purpose: 'intuition-analogy',
  purposeLabel: intuitionAnalogyMeta.label,
  purposeViLabel: intuitionAnalogyMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'IntuitionAnalogyBlueprint',
  description:
    'Sơ đồ chuyển đổi mô hình kỹ thuật từ hiện tượng vật lý sang công thức định lượng KaTeX kèm bảng ánh xạ tương đương 1-1.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/intuition-analogy/blueprint-studio/IntuitionAnalogyBlueprint.tsx',
  tags: ['Blueprint Grid', 'KaTeX MathBlock', 'Model Mapping'],
  propSchema: intuitionAnalogySchema,
  subjects: intuitionAnalogyMeta.subjects,
  flowStage: intuitionAnalogyMeta.flowStage,
};
