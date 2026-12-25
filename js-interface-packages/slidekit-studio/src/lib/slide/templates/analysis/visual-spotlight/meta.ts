import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const visualSpotlightMeta: SlidePurposeMeta = {
  purpose: 'visual-spotlight',
  label: 'Visual Spotlight',
  viLabel: 'Trình diễn Trực quan',
  description:
    'Bố cục tỷ lệ 70/30 dành riêng cho sơ đồ hình học, biểu đồ dữ liệu và kiến trúc hệ thống bọc trong DiagramFrame đi kèm chú giải bên phải.',
  subjects: ['math', 'physics', 'chemistry', 'cs'],
  flowStage: 'visual',
  styles: [
    {
      id: 'visual-spotlight/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'VisualSpotlightEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'visual-spotlight/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'VisualSpotlightKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'visual-spotlight/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'VisualSpotlightBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const visualSpotlightSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'figureNumber', label: 'Số hiệu hình vẽ', type: 'text', placeholder: 'Hình 3.4', group: 'header' },
  { key: 'title', label: 'Tiêu đề minh họa', type: 'textarea', group: 'content' },
  {
    key: 'diagramPreset',
    label: 'Mẫu sơ đồ minh họa (SVG)',
    type: 'select',
    options: [
      { value: 'vector-projection', label: 'Chiếu trực giao véc-tơ (Linear Algebra)' },
      { value: 'gradient-descent', label: 'Quỹ đạo hội tụ Gradient Descent' },
      { value: 'dp-dag', label: 'Đồ thị phụ thuộc mảng trượt DP' },
    ],
    group: 'content',
  },
  {
    key: 'fastGeoPreset',
    label: 'Hình học fastgeo 2D/3D (tùy chọn)',
    type: 'select',
    options: [
      { value: '', label: 'Dùng sơ đồ SVG mặc định' },
      { value: 'euler-line', label: 'Đường thẳng Euler (2D)' },
      { value: 'circumcircle', label: 'Đường tròn ngoại tiếp (2D)' },
      { value: 'cube-3d', label: 'Hình lập phương 3D (project3D)' },
    ],
    group: 'content',
  },
  { key: 'caption', label: 'Chú thích dưới hình', type: 'textarea', group: 'content' },
  { key: 'annotations', label: 'Điểm chú giải bên lề', type: 'annotations', group: 'objectives' },
];

export const visualSpotlightEditorialEntryMeta: SlideEntryMeta = {
  id: 'visual-spotlight/academic-editorial',
  purpose: 'visual-spotlight',
  purposeLabel: visualSpotlightMeta.label,
  purposeViLabel: visualSpotlightMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'VisualSpotlightEditorial',
  description:
    'Bố cục 65/35 đặt sơ đồ trực quan trong DiagramFrame ở bên trái cùng cột chú giải học thuật có mã định vị bên phải.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/visual-spotlight/academic-editorial/VisualSpotlightEditorial.tsx',
  tags: ['DiagramFrame', 'SVG Preset', '65/35 Split', 'Editorial'],
  propSchema: visualSpotlightSchema,
  subjects: visualSpotlightMeta.subjects,
  flowStage: visualSpotlightMeta.flowStage,
};

export const visualSpotlightKineticEntryMeta: SlideEntryMeta = {
  id: 'visual-spotlight/obsidian-kinetic',
  purpose: 'visual-spotlight',
  purposeLabel: visualSpotlightMeta.label,
  purposeViLabel: visualSpotlightMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'VisualSpotlightKinetic',
  description:
    'Sân khấu đồ thị tối sâu nổi bật đường nét phát sáng trong DiagramFrame cùng chuỗi thẻ giải thích điểm nhấn bên phải.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/visual-spotlight/obsidian-kinetic/VisualSpotlightKinetic.tsx',
  tags: ['Dark Mode', 'DiagramFrame', 'Data Visual', 'Spotlight'],
  propSchema: visualSpotlightSchema,
  subjects: visualSpotlightMeta.subjects,
  flowStage: visualSpotlightMeta.flowStage,
};

export const visualSpotlightBlueprintEntryMeta: SlideEntryMeta = {
  id: 'visual-spotlight/blueprint-studio',
  purpose: 'visual-spotlight',
  purposeLabel: visualSpotlightMeta.label,
  purposeViLabel: visualSpotlightMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'VisualSpotlightBlueprint',
  description:
    'Bản vẽ schematic kỹ thuật đóng khung chuẩn tỷ lệ trong DiagramFrame kèm bảng callout mã hóa màu cam và chú thích kỹ thuật.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/visual-spotlight/blueprint-studio/VisualSpotlightBlueprint.tsx',
  tags: ['Blueprint Grid', 'DiagramFrame', 'Schematic Callouts'],
  propSchema: visualSpotlightSchema,
  subjects: visualSpotlightMeta.subjects,
  flowStage: visualSpotlightMeta.flowStage,
};
