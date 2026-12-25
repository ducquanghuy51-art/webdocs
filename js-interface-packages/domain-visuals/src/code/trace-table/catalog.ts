import type { DomainCatalogItem } from '../../catalog.js';

export const traceTableCatalog: DomainCatalogItem = {
  id: 'TraceTableView',
  baseName: 'TraceTable',
  domain: 'code',
  domainLabelVi: 'Lập trình & Thuật toán',
  titleVi: 'Bảng vết thuật toán (Trace Table)',
  descriptionVi: 'Theo dõi giá trị biến và hàng đợi ưu tiên qua từng bước chạy thuật toán.',
  computePackages: ['fastgraph'],
  defaultProps: {
    columns: ['step', 'lo', 'hi'],
    steps: [
      { step: 1, values: { step: 1, lo: 0, hi: 7 } },
      { step: 2, values: { step: 2, lo: 4, hi: 7 } },
    ],
  },
  props: [
    { name: 'columns', type: 'readonly string[]', required: true, description: 'Danh sách cột biến.' },
    { name: 'steps', type: 'readonly TraceTableStep[]', required: true, description: 'Các bước thực thi.' },
  ],
};
