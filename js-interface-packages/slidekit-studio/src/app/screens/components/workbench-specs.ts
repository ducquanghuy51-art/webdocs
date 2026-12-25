import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import { COMPUTE_VISUAL_CONTRACT } from '@webdocs/domain-visuals/schemas';
import { SLIDE_PURPOSES } from '../../../lib/slide/templates/purposes';

/** Một khung cho mỗi nhóm bố cục; tên và thứ tự lấy từ `LAYOUT_GROUPS`. */
export const SLIDE_LAYOUT_SPECS = {
  shell: { id: 'SlideLayoutShell', desc: `Vỏ khung slide chuẩn 16:9 dùng chung cho ${SLIDE_PURPOSES.length} mẫu Slide*Template.` },
  split: { id: 'SplitSlideLayout', desc: 'Chia 2 vùng tỷ lệ (60/40, 70/30, golden) cho nội dung thuyết trình và hình minh họa.' },
  grid: { id: 'GridSlideLayout', desc: 'Lưới Bento nhiều ô cân đối cho tổng hợp khái niệm hoặc số liệu.' },
  comparison: { id: 'ComparisonSlideLayout', desc: 'So sánh 2–3 cột song song trên cùng một slide.' },
  focus: { id: 'FocusSlideLayout', desc: 'Vùng trọng tâm lớn kèm ghi chú lề (marginalia) cho định lý trọng điểm.' },
} as const;

export const SLIDE_COMPUTE_SPECS = [
  {
    id: 'FastSceneView',
    title: 'Hình dựng từ gói tính toán',
    desc: `Vẽ SceneIR từ ${COMPUTE_VISUAL_CONTRACT.computePackages.length} gói js-compute (hợp đồng v${COMPUTE_VISUAL_CONTRACT.version}).`,
  },
  { id: 'FastTableView', title: 'Bảng số liệu từ gói tính toán', desc: 'Vẽ bảng số liệu từ faststats và các gói js-compute theo chuẩn slide.' },
];

export const SLIDE_CORE_SPECS = [
  { id: 'SlideCoreRendererShell', desc: `Cổng nối ${DOMAIN_CATALOG_METADATA.length} hình của @webdocs/domain-visuals vào SlideKit.` },
  { id: 'core/tokens', desc: 'Token thiết kế của bốn theme Editorial, Modern, Blueprint, Chalkboard.' },
  { id: 'core/runtime', desc: 'Quản lý bước bấm, chuyển cảnh và trạng thái URL, bản in.' },
  { id: 'SlideDeck', desc: 'Bộ máy trình chiếu: Magic Move, điều hướng bàn phím và xuất PDF (?print=1).' },
];
