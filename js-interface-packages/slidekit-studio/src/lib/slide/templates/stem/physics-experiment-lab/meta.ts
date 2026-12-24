import type { SlidePurposeMeta } from '../../../../core/types';

export const physicsExperimentLabMeta: SlidePurposeMeta = {
  purpose: 'physics-experiment-lab',
  label: 'Physics Experiment Lab',
  viLabel: 'Thí nghiệm Vật lý & Xử lý Sai số',
  description:
    'Phân tích thực nghiệm chuẩn phòng lab gồm biểu đồ phân tán hồi quy tuyến tính OLS (R²), bảng số liệu đo kèm sai số ±Δx và đánh giá sai số hệ thống.',
  subjects: ['physics', 'chemistry'],
  flowStage: 'practice',
  styles: [
    {
      id: 'physics-experiment-lab/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'PhysicsExperimentLabEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'physics-experiment-lab/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'PhysicsExperimentLabKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'physics-experiment-lab/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'PhysicsExperimentLabBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
