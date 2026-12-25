import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const sectionDividerMeta: SlidePurposeMeta = {
  purpose: 'section-divider',
  label: 'Section Divider',
  viLabel: 'Ngắt chương / Chuyển phần',
  description:
    'Ngắt nhịp trực quan khi chuyển sang chương mới hoặc giai đoạn lớn tiếp theo với số thứ tự cỡ đại và câu dẫn ngắn.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'section-divider/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SectionDividerEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'section-divider/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SectionDividerKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'section-divider/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SectionDividerBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const sectionDividerSchema: SlidePropField[] = [
  { key: 'sectionNumber', label: 'Số thứ tự chương', type: 'text', placeholder: '02', group: 'header' },
  { key: 'partLabel', label: 'Nhãn phân chương', type: 'text', placeholder: 'Phần thứ hai', group: 'header' },
  { key: 'title', label: 'Tiêu đề chương mới', type: 'textarea', group: 'content' },
  { key: 'lead', label: 'Câu dẫn chuyển ý', type: 'textarea', group: 'content' },
  { key: 'deckTitle', label: 'Tên học phần / Deck', type: 'text', group: 'footer' },
  { key: 'durationHint', label: 'Ước lượng thời lượng', type: 'text', group: 'footer' },
];

export const sectionDividerEditorialEntryMeta: SlideEntryMeta = {
  id: 'section-divider/academic-editorial',
  purpose: 'section-divider',
  purposeLabel: sectionDividerMeta.label,
  purposeViLabel: sectionDividerMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'SectionDividerEditorial',
  description:
    'Trang ngắt chương theo tỷ lệ biên tập cổ điển với chỉ số chương kích thước lớn bằng Serif, đường kẻ tóc và câu dẫn tạo khoảng nghỉ cho người nghe.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/section-divider/academic-editorial/SectionDividerEditorial.tsx',
  tags: ['Chapter Break', 'Editorial Serif', 'Minimalist', 'Pacing'],
  propSchema: sectionDividerSchema,
  subjects: sectionDividerMeta.subjects,
  flowStage: sectionDividerMeta.flowStage,
};

export const sectionDividerKineticEntryMeta: SlideEntryMeta = {
  id: 'section-divider/obsidian-kinetic',
  purpose: 'section-divider',
  purposeLabel: sectionDividerMeta.label,
  purposeViLabel: sectionDividerMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'SectionDividerKinetic',
  description:
    'Trang chuyển chương phong cách sân khấu tối với số chương watermark tương phản cao, dải ánh sáng dọc cyan-indigo và chuyển động spring.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/section-divider/obsidian-kinetic/SectionDividerKinetic.tsx',
  tags: ['Dark Keynote', 'Hero Index', 'High Contrast', 'Spring Motion'],
  propSchema: sectionDividerSchema,
  subjects: sectionDividerMeta.subjects,
  flowStage: sectionDividerMeta.flowStage,
};

export const sectionDividerBlueprintEntryMeta: SlideEntryMeta = {
  id: 'section-divider/blueprint-studio',
  purpose: 'section-divider',
  purposeLabel: sectionDividerMeta.label,
  purposeViLabel: sectionDividerMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'SectionDividerBlueprint',
  description:
    'Trang mở mô-đun kỹ thuật với khung viền tọa độ, mã số mô-đun nổi bật màu cam và cấu trúc thông số gọn gàng.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/section-divider/blueprint-studio/SectionDividerBlueprint.tsx',
  tags: ['Blueprint Grid', 'Module Divider', 'Technical Spec'],
  propSchema: sectionDividerSchema,
  subjects: sectionDividerMeta.subjects,
  flowStage: sectionDividerMeta.flowStage,
};
