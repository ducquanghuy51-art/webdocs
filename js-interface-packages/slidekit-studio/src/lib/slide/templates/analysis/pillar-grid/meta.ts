import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const pillarGridMeta: SlidePurposeMeta = {
  purpose: 'pillar-grid',
  label: 'Pillar Grid',
  viLabel: 'Lưới 3–4 Trụ cột',
  description:
    'Trình bày 3 hoặc 4 tính chất, phân loại hoặc trụ cột hệ thống theo lưới cột đều nhau với chỉ số nổi bật và thông số chốt đáy thẻ.',
  subjects: ['presentation', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'pillar-grid/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'PillarGridEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'pillar-grid/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'PillarGridKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'pillar-grid/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'PillarGridBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const pillarGridSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề nhóm trụ cột', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Mô tả tổng quan', type: 'textarea', group: 'content' },
  {
    key: 'pillars',
    label: 'Danh sách trụ cột (tự căn 3 hoặc 4 cột)',
    type: 'pillars',
    helperText: 'Thử thêm hoặc xóa trụ cột để xem bố cục tự động thích nghi 3 ↔ 4 cột.',
    group: 'objectives',
  },
  { key: 'footerNote', label: 'Ghi chú tổng hợp', type: 'text', group: 'footer' },
];

export const pillarGridEditorialEntryMeta: SlideEntryMeta = {
  id: 'pillar-grid/academic-editorial',
  purpose: 'pillar-grid',
  purposeLabel: pillarGridMeta.label,
  purposeViLabel: pillarGridMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'PillarGridEditorial',
  description:
    'Lưới 3 hoặc 4 cột biên tập bằng nhau trình bày các tính chất cốt lõi, đánh số Serif lớn và đi kèm nhãn chỉ số cuối mỗi cột.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/pillar-grid/academic-editorial/PillarGridEditorial.tsx',
  tags: ['3-4 Columns', 'Taxonomy', 'Editorial Serif'],
  propSchema: pillarGridSchema,
  subjects: pillarGridMeta.subjects,
  flowStage: pillarGridMeta.flowStage,
};

export const pillarGridKineticEntryMeta: SlideEntryMeta = {
  id: 'pillar-grid/obsidian-kinetic',
  purpose: 'pillar-grid',
  purposeLabel: pillarGridMeta.label,
  purposeViLabel: pillarGridMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'PillarGridKinetic',
  description:
    'Dàn 3–4 thẻ kính mờ đều nhau trên nền tối sâu với dải đèn đỉnh cyan/indigo và chỉ số năng lực chốt đáy mỗi cột.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/pillar-grid/obsidian-kinetic/PillarGridKinetic.tsx',
  tags: ['Dark Mode', '3-4 Columns', 'Glass Pillars'],
  propSchema: pillarGridSchema,
  subjects: pillarGridMeta.subjects,
  flowStage: pillarGridMeta.flowStage,
};

export const pillarGridBlueprintEntryMeta: SlideEntryMeta = {
  id: 'pillar-grid/blueprint-studio',
  purpose: 'pillar-grid',
  purposeLabel: pillarGridMeta.label,
  purposeViLabel: pillarGridMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'PillarGridBlueprint',
  description:
    'Bốn hoặc ba thẻ đặc tả hệ thống sắc nét trên lưới bản vẽ, hiển thị mã cột cam kỹ thuật và thông số hiệu năng dạng monospace.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/pillar-grid/blueprint-studio/PillarGridBlueprint.tsx',
  tags: ['Blueprint Grid', '3-4 Columns', 'System Pillars'],
  propSchema: pillarGridSchema,
  subjects: pillarGridMeta.subjects,
  flowStage: pillarGridMeta.flowStage,
};
