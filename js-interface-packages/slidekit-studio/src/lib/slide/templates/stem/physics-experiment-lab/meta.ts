import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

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

export const physicsLabSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Chuyên đề Thực nghiệm', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã bài thí nghiệm', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề thí nghiệm', type: 'text', group: 'header' },
  { key: 'apparatusSummary', label: 'Thiết bị & quy trình đo', type: 'textarea', group: 'content' },
  { key: 'plotTitle', label: 'Tiêu đề đồ thị hồi quy', type: 'text', group: 'content' },
  { key: 'plotSubtitle', label: 'Phương trình hồi quy & R²', type: 'text', group: 'content' },
  { key: 'conclusionHeading', label: 'Tiêu đề kết luận', type: 'text', group: 'objectives' },
  { key: 'conclusionBody', label: 'Đánh giá sai số', type: 'textarea', group: 'objectives' },
  { key: 'sourceCitation', label: 'Nguồn tham khảo', type: 'text', group: 'footer' },
];

export const physicsExperimentLabEditorialEntryMeta: SlideEntryMeta = {
  id: 'physics-experiment-lab/academic-editorial',
  purpose: 'physics-experiment-lab',
  purposeLabel: physicsExperimentLabMeta.label,
  purposeViLabel: physicsExperimentLabMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'PhysicsExperimentLabEditorial',
  description:
    'Báo cáo thực nghiệm con lắc đơn gồm đồ thị phân tán hồi quy tuyến tính R² và bảng đo sai số ±ΔT².',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/physics-experiment-lab/academic-editorial/PhysicsExperimentLabEditorial.tsx',
  tags: ['Physics Lab', 'Regression', 'Uncertainty', 'Editorial'],
  subjects: physicsExperimentLabMeta.subjects,
  flowStage: physicsExperimentLabMeta.flowStage,
  supportsSteps: true,
  propSchema: physicsLabSchema,
};

export const physicsExperimentLabKineticEntryMeta: SlideEntryMeta = {
  id: 'physics-experiment-lab/obsidian-kinetic',
  purpose: 'physics-experiment-lab',
  purposeLabel: physicsExperimentLabMeta.label,
  purposeViLabel: physicsExperimentLabMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'PhysicsExperimentLabKinetic',
  description:
    'Thí nghiệm quang điện Millikan nền tối đo hằng số Planck h qua vạch quang phổ thủy ngân.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/physics-experiment-lab/obsidian-kinetic/PhysicsExperimentLabKinetic.tsx',
  tags: ['Quantum', 'Photoelectric', 'ScatterPlot', 'Dark Mode'],
  subjects: physicsExperimentLabMeta.subjects,
  flowStage: physicsExperimentLabMeta.flowStage,
  supportsSteps: true,
  propSchema: physicsLabSchema,
};

export const physicsExperimentLabBlueprintEntryMeta: SlideEntryMeta = {
  id: 'physics-experiment-lab/blueprint-studio',
  purpose: 'physics-experiment-lab',
  purposeLabel: physicsExperimentLabMeta.label,
  purposeViLabel: physicsExperimentLabMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'PhysicsExperimentLabBlueprint',
  description:
    'Phiếu hiệu chuẩn định luật Hooke chuẩn ISO với đặc tuyến lực đàn hồi và tiêu chuẩn nghiệm thu tuyến tính.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/physics-experiment-lab/blueprint-studio/PhysicsExperimentLabBlueprint.tsx',
  tags: ['Calibration', 'Hooke Law', 'Blueprint'],
  subjects: physicsExperimentLabMeta.subjects,
  flowStage: physicsExperimentLabMeta.flowStage,
  supportsSteps: true,
  propSchema: physicsLabSchema,
};
