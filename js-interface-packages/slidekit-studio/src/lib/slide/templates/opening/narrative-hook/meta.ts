import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const narrativeHookMeta: SlidePurposeMeta = {
  purpose: 'narrative-hook',
  label: 'Narrative Hook',
  viLabel: 'Mở đầu Kịch tính & Nghịch lý',
  description:
    'Tạo sức hút ngay từ phút đầu bài giảng hoặc bài thuyết trình bằng nghịch lý khoa học, con số đối chứng cỡ lớn và câu hỏi dẫn dắt trung tâm.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'narrative-hook/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'NarrativeHookEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'narrative-hook/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'NarrativeHookKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'narrative-hook/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'NarrativeHookBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const narrativeHookSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Nhãn dẫn đầu', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'headlineLead', label: 'Tiêu đề phần đầu', type: 'text', group: 'content' },
  { key: 'headlineHighlight', label: 'Cụm từ nhấn mạnh', type: 'text', group: 'content' },
  { key: 'headlineTail', label: 'Tiêu đề phần kết', type: 'text', group: 'content' },
  { key: 'paradoxStatement', label: 'Diễn giải nghịch lý', type: 'textarea', group: 'content' },
  { key: 'centralQuestion', label: 'Câu hỏi trung tâm', type: 'textarea', group: 'content' },
  { key: 'statValue', label: 'Chỉ số nổi bật', type: 'text', group: 'objectives' },
  { key: 'statUnit', label: 'Đơn vị chỉ số', type: 'text', group: 'objectives' },
  { key: 'statCaption', label: 'Chú thích chỉ số', type: 'textarea', group: 'objectives' },
  { key: 'sourceCitation', label: 'Nguồn trích dẫn', type: 'text', group: 'footer' },
  { key: 'sectionTag', label: 'Thẻ chân trang', type: 'text', group: 'footer' },
];

export const narrativeHookEditorialEntryMeta: SlideEntryMeta = {
  id: 'narrative-hook/academic-editorial',
  purpose: 'narrative-hook',
  purposeLabel: narrativeHookMeta.label,
  purposeViLabel: narrativeHookMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'NarrativeHookEditorial',
  description:
    'Mở đầu bài giảng bằng nghịch lý khoa học, cụm nhấn Sumi-Ink, thẻ chỉ số đối chứng và câu hỏi dẫn dắt trung tâm.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/narrative-hook/academic-editorial/NarrativeHookEditorial.tsx',
  tags: ['Storytelling', 'Hook', 'Paradox', 'SumiInk'],
  subjects: narrativeHookMeta.subjects,
  flowStage: narrativeHookMeta.flowStage,
  propSchema: narrativeHookSchema,
};

export const narrativeHookKineticEntryMeta: SlideEntryMeta = {
  id: 'narrative-hook/obsidian-kinetic',
  purpose: 'narrative-hook',
  purposeLabel: narrativeHookMeta.label,
  purposeViLabel: narrativeHookMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'NarrativeHookKinetic',
  description:
    'Mở màn Keynote nền tối sâu với tuyên ngôn độ trễ/điểm gãy kiến trúc cùng thẻ số liệu LiquidGlassPanel.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/narrative-hook/obsidian-kinetic/NarrativeHookKinetic.tsx',
  tags: ['Keynote', 'Dark Mode', 'LiquidGlass', 'Opening'],
  subjects: narrativeHookMeta.subjects,
  flowStage: narrativeHookMeta.flowStage,
  propSchema: narrativeHookSchema,
};

export const narrativeHookBlueprintEntryMeta: SlideEntryMeta = {
  id: 'narrative-hook/blueprint-studio',
  purpose: 'narrative-hook',
  purposeLabel: narrativeHookMeta.label,
  purposeViLabel: narrativeHookMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'NarrativeHookBlueprint',
  description:
    'Đặt vấn đề kỹ thuật trên lưới CAD với chỉ số biên sai số màu cam kỹ thuật và khung câu hỏi kỹ sư.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/narrative-hook/blueprint-studio/NarrativeHookBlueprint.tsx',
  tags: ['Blueprint', 'Engineering', 'Problem Framing'],
  subjects: narrativeHookMeta.subjects,
  flowStage: narrativeHookMeta.flowStage,
  propSchema: narrativeHookSchema,
};
