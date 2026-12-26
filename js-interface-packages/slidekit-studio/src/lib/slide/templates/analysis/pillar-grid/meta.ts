import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { analysisEntryMetas, analysisStyles } from '../meta';

export const pillarGridMeta: SlidePurposeMeta = {
  purpose: 'pillar-grid',
  label: 'Pillar Grid',
  viLabel: 'Lưới 2–4 trụ cột',
  description: 'Hai đến bốn trụ cột ngang hàng, mỗi cột một ý và một số liệu chốt.',
  subjects: ['presentation', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: analysisStyles('pillar-grid', 'PillarGrid', ['#FAF8F4', '#07090F', '#F4F6F9']),
};

export const pillarGridSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'pillars', label: 'Các trụ cột', type: 'pillars', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const pillarGridEntryMetas = analysisEntryMetas(pillarGridMeta, pillarGridSchema, { tags: ['Lưới cột', 'Phân loại'] });
