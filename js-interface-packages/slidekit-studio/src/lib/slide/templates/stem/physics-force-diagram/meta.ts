import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const physicsForceDiagramMeta: SlidePurposeMeta = {
  purpose: 'physics-force-diagram',
  label: 'Physics Force Diagram',
  viLabel: 'Sơ đồ Lực & Hệ quy chiếu Vật lý',
  description:
    'Biểu diễn Free-Body Diagram và trường vectơ thuần SVG đồng bộ cùng phương trình chiếu trục KaTeX và bảng đại lượng SI tách biệt trị số – đơn vị.',
  subjects: ['physics'],
  flowStage: 'visual',
  styles: [
    {
      id: 'physics-force-diagram/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'PhysicsForceDiagramEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'physics-force-diagram/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'PhysicsForceDiagramKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'physics-force-diagram/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'PhysicsForceDiagramBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const physicsForceSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Chuyên đề Vật lý', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã sơ đồ lực', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề bài toán', type: 'text', group: 'header' },
  { key: 'diagramLabel', label: 'Chú thích hệ quy chiếu', type: 'textarea', group: 'content' },
  { key: 'bodyLabel', label: 'Nhãn vật khảo sát', type: 'text', group: 'content' },
  { key: 'equationTitle', label: 'Tiêu đề hệ phương trình', type: 'text', group: 'content' },
  { key: 'sourceCitation', label: 'Nguồn tham khảo', type: 'text', group: 'footer' },
];

export const physicsForceDiagramEditorialEntryMeta: SlideEntryMeta = {
  id: 'physics-force-diagram/academic-editorial',
  purpose: 'physics-force-diagram',
  purposeLabel: physicsForceDiagramMeta.label,
  purposeViLabel: physicsForceDiagramMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'PhysicsForceDiagramEditorial',
  description:
    'Sơ đồ lực tự do mặt phẳng nghiêng thuần SVG đồng bộ phương trình Định luật II Newton và dải thông số SI.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/physics-force-diagram/academic-editorial/PhysicsForceDiagramEditorial.tsx',
  tags: ['Physics', 'FBD', 'Newton', 'Vectors', 'SI'],
  subjects: physicsForceDiagramMeta.subjects,
  flowStage: physicsForceDiagramMeta.flowStage,
  supportsSteps: true,
  propSchema: physicsForceSchema,
};

export const physicsForceDiagramKineticEntryMeta: SlideEntryMeta = {
  id: 'physics-force-diagram/obsidian-kinetic',
  purpose: 'physics-force-diagram',
  purposeLabel: physicsForceDiagramMeta.label,
  purposeViLabel: physicsForceDiagramMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'PhysicsForceDiagramKinetic',
  description:
    'Sơ đồ từ trường đều và lực Lorentz hướng tâm nền tối kèm suy dẫn bán kính quỹ đạo Cyclotron.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/physics-force-diagram/obsidian-kinetic/PhysicsForceDiagramKinetic.tsx',
  tags: ['Electromagnetism', 'Lorentz', 'Cyclotron', 'Dark Mode'],
  subjects: physicsForceDiagramMeta.subjects,
  flowStage: physicsForceDiagramMeta.flowStage,
  supportsSteps: true,
  propSchema: physicsForceSchema,
};

export const physicsForceDiagramBlueprintEntryMeta: SlideEntryMeta = {
  id: 'physics-force-diagram/blueprint-studio',
  purpose: 'physics-force-diagram',
  purposeLabel: physicsForceDiagramMeta.label,
  purposeViLabel: physicsForceDiagramMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'PhysicsForceDiagramBlueprint',
  description:
    'Bản vẽ tĩnh học kết cấu nút treo cân bằng ∑F = 0 chuẩn CAD kèm góc cung và bảng tải trọng an toàn.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/physics-force-diagram/blueprint-studio/PhysicsForceDiagramBlueprint.tsx',
  tags: ['Statics', 'CAD', 'Equilibrium', 'Blueprint'],
  subjects: physicsForceDiagramMeta.subjects,
  flowStage: physicsForceDiagramMeta.flowStage,
  supportsSteps: true,
  propSchema: physicsForceSchema,
};
