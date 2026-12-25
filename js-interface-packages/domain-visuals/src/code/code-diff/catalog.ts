import type { DomainCatalogItem } from '../../catalog.js';

export const codeDiffCatalog: DomainCatalogItem = {
  id: 'CodeDiffView',
  baseName: 'CodeDiff',
  domain: 'code',
  domainLabelVi: 'Lập trình & Thuật toán',
  titleVi: 'So sánh thay đổi mã (Diff)',
  descriptionVi: 'Hiển thị các dòng thêm (+), xóa (-) và giữ nguyên khi tái cấu trúc mã.',
  computePackages: [],
  defaultProps: {
    lines: [
      { type: 'remove', text: 'while (lo < hi) {' },
      { type: 'add', text: 'while (lo <= hi) {' },
    ],
  },
  props: [{ name: 'lines', type: 'readonly CodeDiffLine[]', required: true, description: 'Danh sách dòng diff.' }],
};
