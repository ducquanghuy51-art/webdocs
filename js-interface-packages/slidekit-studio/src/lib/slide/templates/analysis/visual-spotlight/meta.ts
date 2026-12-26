import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { analysisEntryMetas, analysisStyles } from '../meta';

export const visualSpotlightMeta: SlidePurposeMeta = {
  purpose: 'visual-spotlight',
  label: 'Visual Spotlight',
  viLabel: 'Hình trung tâm và chú thích',
  description: 'Một hình lớn kèm một đến bốn chú thích đánh mã.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'visual',
  styles: analysisStyles('visual-spotlight', 'VisualSpotlight', ['#FAF8F4', '#07090F', '#F4F6F9']),
};

export const visualSpotlightSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'diagramPreset', label: 'Sơ đồ có sẵn', type: 'select', group: 'content', options: [{ value: 'vector-projection', label: 'vector-projection' }, { value: 'gradient-descent', label: 'gradient-descent' }, { value: 'dp-dag', label: 'dp-dag' }] },
  { key: 'fastGeoPreset', label: 'Hình học có sẵn', type: 'select', group: 'content', options: [{ value: 'euler-line', label: 'euler-line' }, { value: 'circumcircle', label: 'circumcircle' }, { value: 'cube-3d', label: 'cube-3d' }] },
  { key: 'fastCalcPreset', label: 'Hình tích phân có sẵn', type: 'select', group: 'content', options: [{ value: 'riemann-rectangles', label: 'riemann-rectangles' }, { value: 'signed-area-sine', label: 'signed-area-sine' }, { value: 'two-curves-area', label: 'two-curves-area' }] },
  { key: 'figureNumber', label: 'Số hình', type: 'text', group: 'content' },
  { key: 'figureCaption', label: 'Chú thích hình', type: 'textarea', group: 'content' },
  { key: 'annotations', label: 'Chú thích trên hình', type: 'annotations', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const visualSpotlightEntryMetas = analysisEntryMetas(visualSpotlightMeta, visualSpotlightSchema, { tags: ['Hình lớn', 'Chú thích'] });
