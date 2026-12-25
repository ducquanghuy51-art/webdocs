import type { PrimitiveCategory, PrimitiveCategoryMeta } from './types';

export const PRIMITIVE_CATEGORY_META: Record<PrimitiveCategory, PrimitiveCategoryMeta> = {
  core: {
    id: 'core',
    label: 'Học thuật & Lập trình',
    shortLabel: 'Core',
    description: 'KaTeX, biến đổi công thức, mã nguồn có syntax highlight, diff, terminal và khung sơ đồ.',
  },
  data: {
    id: 'data',
    label: 'Biểu đồ & Bảng dữ liệu',
    shortLabel: 'Data',
    description: 'Biểu đồ cột, đường, vòng tròn, phân tán, bảng Keynote và khối KPI thuần SVG.',
  },
  diagrams: {
    id: 'diagrams',
    label: 'SmartArt & Sơ đồ cấu trúc',
    shortLabel: 'Diagrams',
    description: 'Quy trình, cây phân cấp, chu trình, ma trận 2×2, Venn, timeline và mũi tên chú thích.',
  },
  media: {
    id: 'media',
    label: 'Đa phương tiện & Biên tập',
    shortLabel: 'Media',
    description: 'Khung cắt ảnh Keynote, khung thiết bị tối giản, so sánh trước/sau, hộp định nghĩa và trích dẫn.',
  },
  signature: {
    id: 'signature',
    label: 'Signature Thẩm mỹ Vượt trội',
    shortLabel: 'Signature',
    description: 'Các khối trình diễn độc quyền SlideKit: Knuth Theorem, Tufte Marginalia, Liquid Glass, CAD & Formula Dissector.',
  },
};
