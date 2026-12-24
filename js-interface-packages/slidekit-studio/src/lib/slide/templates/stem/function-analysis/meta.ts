import type { SlidePurposeMeta } from '../../../../core/types';

export const functionAnalysisMeta: SlidePurposeMeta = {
  purpose: 'function-analysis',
  label: 'Function & Graph Analysis',
  viLabel: 'Khảo sát Hàm số & Đồ thị Trực quan',
  description:
    'Hệ trục tọa độ thuần SVG tính toán đường cong giải tích, điểm cực trị, miền tích phân xác định ghép đồng bộ với LiveFormulaInspector giải phẫu tham số.',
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
