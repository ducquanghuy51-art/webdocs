import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const functionAnalysisMeta: SlidePurposeMeta = {
  purpose: 'function-analysis',
  label: 'Function & Graph Analysis',
  viLabel: 'Khảo sát Hàm số & Đồ thị Trực quan',
  description:
    'Hệ trục tọa độ thuần SVG tính toán đường cong giải tích, điểm cực trị, miền tích phân xác định ghép đồng bộ với SlideLiveFormulaInspector giải phẫu tham số.',
  subjects: ['math', 'physics'],
  flowStage: 'visual',
  styles: [
    {
      id: 'function-analysis/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'FunctionAnalysisEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'function-analysis/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'FunctionAnalysisKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'function-analysis/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'FunctionAnalysisBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const functionAnalysisSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'text', group: 'header' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'header' },
  { key: 'equationNumber', label: 'Số hiệu công thức', type: 'text', group: 'content' },
  { key: 'fastCalcExpression', label: 'Biểu thức vẽ đồ thị', type: 'text', placeholder: 'x^3 - 3*x + 2', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const functionAnalysisEditorialEntryMeta: SlideEntryMeta = {
  id: 'function-analysis/academic-editorial',
  purpose: 'function-analysis',
  purposeLabel: functionAnalysisMeta.label,
  purposeViLabel: functionAnalysisMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'FunctionAnalysisEditorial',
  description:
    'Hệ trục tọa độ giải tích thuần SVG tô miền tích phân xác định ghép SlideLiveFormulaInspector giải phẫu hệ số.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/function-analysis/academic-editorial/FunctionAnalysisEditorial.tsx',
  tags: ['Calculus', 'Graph', 'Integral', 'LiveFormula'],
  subjects: functionAnalysisMeta.subjects,
  flowStage: functionAnalysisMeta.flowStage,
  supportsSteps: true,
  propSchema: functionAnalysisSchema,
};

export const functionAnalysisKineticEntryMeta: SlideEntryMeta = {
  id: 'function-analysis/obsidian-kinetic',
  purpose: 'function-analysis',
  purposeLabel: functionAnalysisMeta.label,
  purposeViLabel: functionAnalysisMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'FunctionAnalysisKinetic',
  description:
    'Đồ thị hàm mật độ chuẩn Gaussian nền tối với miền tin cậy ±σ và giải phẫu hàm mật độ tương tác.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/function-analysis/obsidian-kinetic/FunctionAnalysisKinetic.tsx',
  tags: ['Probability', 'Gaussian', 'Plot', 'Dark Mode'],
  subjects: functionAnalysisMeta.subjects,
  flowStage: functionAnalysisMeta.flowStage,
  supportsSteps: true,
  propSchema: functionAnalysisSchema,
};

export const functionAnalysisBlueprintEntryMeta: SlideEntryMeta = {
  id: 'function-analysis/blueprint-studio',
  purpose: 'function-analysis',
  purposeLabel: functionAnalysisMeta.label,
  purposeViLabel: functionAnalysisMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'FunctionAnalysisBlueprint',
  description:
    'Đồ thị dao động tắt dần kiểu máy hiện sóng Oscilloscope ghép phương trình ly độ và các tham số điều khiển.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/function-analysis/blueprint-studio/FunctionAnalysisBlueprint.tsx',
  tags: ['ODE', 'Oscillation', 'Blueprint'],
  subjects: functionAnalysisMeta.subjects,
  flowStage: functionAnalysisMeta.flowStage,
  supportsSteps: true,
  propSchema: functionAnalysisSchema,
};
