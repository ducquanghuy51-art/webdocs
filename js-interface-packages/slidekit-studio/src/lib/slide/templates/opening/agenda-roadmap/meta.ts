import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const agendaRoadmapMeta: SlidePurposeMeta = {
  purpose: 'agenda-roadmap',
  label: 'Agenda Roadmap',
  viLabel: 'Lộ trình Bài giảng',
  description:
    'Trình bày cấu trúc toàn bài gồm 3–5 chặng đánh số rõ ràng kèm mô tả ngắn và phân bổ thời lượng để định hướng người học ngay từ đầu.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'agenda-roadmap/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'AgendaRoadmapEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'agenda-roadmap/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'AgendaRoadmapKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'agenda-roadmap/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'AgendaRoadmapBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const agendaRoadmapSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'totalDuration', label: 'Tổng thời lượng', type: 'text', placeholder: '90 phút', group: 'header' },
  { key: 'title', label: 'Tiêu đề lộ trình', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Mô tả cấu trúc buổi học', type: 'textarea', group: 'content' },
  {
    key: 'items',
    label: 'Các chặng nội dung (3–5 chặng)',
    type: 'agenda-items',
    group: 'objectives',
  },
  { key: 'footerNote', label: 'Ghi chú chân trang', type: 'text', group: 'footer' },
];

export const agendaRoadmapEditorialEntryMeta: SlideEntryMeta = {
  id: 'agenda-roadmap/academic-editorial',
  purpose: 'agenda-roadmap',
  purposeLabel: agendaRoadmapMeta.label,
  purposeViLabel: agendaRoadmapMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'AgendaRoadmapEditorial',
  description:
    'Lộ trình buổi giảng dạng mục lục biên tập với chỉ số chặng Serif cỡ lớn, đường phân cách thanh mảnh và cột phân bổ thời lượng rõ ràng.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/agenda-roadmap/academic-editorial/AgendaRoadmapEditorial.tsx',
  tags: ['Syllabus', 'Time Budget', 'Editorial Serif', 'Roadmap'],
  propSchema: agendaRoadmapSchema,
  subjects: agendaRoadmapMeta.subjects,
  flowStage: agendaRoadmapMeta.flowStage,
};

export const agendaRoadmapKineticEntryMeta: SlideEntryMeta = {
  id: 'agenda-roadmap/obsidian-kinetic',
  purpose: 'agenda-roadmap',
  purposeLabel: agendaRoadmapMeta.label,
  purposeViLabel: agendaRoadmapMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'AgendaRoadmapKinetic',
  description:
    'Bản đồ nội dung keynote trên nền tối sâu với dải thẻ kính mờ đánh số nổi bật và chỉ báo thời lượng phát sáng màu sky.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/agenda-roadmap/obsidian-kinetic/AgendaRoadmapKinetic.tsx',
  tags: ['Dark Mode', 'Session Flow', 'Glass Rows', 'Spring Motion'],
  propSchema: agendaRoadmapSchema,
  subjects: agendaRoadmapMeta.subjects,
  flowStage: agendaRoadmapMeta.flowStage,
};

export const agendaRoadmapBlueprintEntryMeta: SlideEntryMeta = {
  id: 'agenda-roadmap/blueprint-studio',
  purpose: 'agenda-roadmap',
  purposeLabel: agendaRoadmapMeta.label,
  purposeViLabel: agendaRoadmapMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'AgendaRoadmapBlueprint',
  description:
    'Bảng phân bổ mô-đun kỹ thuật theo trục số thứ tự monospace, làm nổi bật thời lượng từng chặng và tổng ngân sách thời gian.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/agenda-roadmap/blueprint-studio/AgendaRoadmapBlueprint.tsx',
  tags: ['Blueprint Grid', 'Runbook', 'Module Schedule'],
  propSchema: agendaRoadmapSchema,
  subjects: agendaRoadmapMeta.subjects,
  flowStage: agendaRoadmapMeta.flowStage,
};
