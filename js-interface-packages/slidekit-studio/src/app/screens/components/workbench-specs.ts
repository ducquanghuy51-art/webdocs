import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';

export const SLIDE_LAYOUT_SPECS = [
  { id: 'SplitSlideLayout', titleVi: 'Bố cục chia đôi 2 cột', desc: 'Chia 2 vùng tỷ lệ (60/40, 70/30, golden) cho nội dung thuyết trình và hình minh họa.' },
  { id: 'GridSlideLayout', titleVi: 'Bố cục lưới đa ô', desc: 'Lưới Bento nhiều ô cân đối cho tổng hợp khái niệm hoặc số liệu.' },
  { id: 'FocusSlideLayout', titleVi: 'Bố cục trọng tâm & lề ghi chú', desc: 'Vùng trọng tâm lớn kèm ghi chú lề (marginalia) cho định lý trọng điểm.' },
  { id: 'ComparisonSlideLayout', titleVi: 'Bố cục so sánh đối chiếu', desc: 'So sánh 2–3 cột song song trên cùng một slide.' },
  { id: 'SlideLayoutShell', titleVi: 'Vỏ khung Slide chuẩn', desc: 'Vỏ khung slide chuẩn 16:9 dùng chung cho 28 Slide*Template.' },
];

export const SLIDE_CORE_SPECS = [
  { id: 'SlideCoreRendererShell', desc: `Cổng nối ${DOMAIN_CATALOG_METADATA.length} Core Renderers của @webdocs/domain-visuals vào hệ SlideKit.` },
  { id: 'core/tokens', desc: 'Hệ thống design tokens v2.0 đồng bộ 4 CanonicalThemeId (editorial, modern, blueprint, chalkboard).' },
  { id: 'core/runtime', desc: 'Quản lý trình tự bước bấm (step), chuyển cảnh và URL/Print state.' },
  { id: 'SlideDeck', desc: 'Engine trình chiếu hỗ trợ Magic Move, điều hướng bàn phím và xuất PDF (?print=1).' },
];
