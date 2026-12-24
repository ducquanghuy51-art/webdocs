import type { SlidePurposeMeta } from '../../../../core/types';

export const algorithmTraceMeta: SlidePurposeMeta = {
  purpose: 'algorithm-trace',
  label: 'Algorithm State Trace',
  viLabel: 'Truy vết Giải thuật & Bất biến Mảng',
  description:
    'Mô phỏng từng bước trạng thái mảng, con trỏ (lo/mid/hi/pivot) hoặc bảng Quy hoạch động đồng bộ dòng mã CodeBlock và biểu thức bất biến.',
  subjects: ['cs'],
  flowStage: 'practice',
  styles: [
    {
      id: 'algorithm-trace/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'AlgorithmTraceEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'algorithm-trace/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'AlgorithmTraceKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'algorithm-trace/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'AlgorithmTraceBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
