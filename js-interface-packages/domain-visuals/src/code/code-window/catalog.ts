import type { DomainCatalogItem } from '../../catalog.js';

export const codeWindowCatalog: DomainCatalogItem = {
  id: 'CodeWindowView',
  baseName: 'CodeWindow',
  domain: 'code',
  domainLabelVi: 'Lập trình & Thuật toán',
  titleVi: 'Cửa sổ mã nguồn',
  descriptionVi: 'Khung hiển thị đoạn mã có đánh số dòng, ngôn ngữ và tô sáng dòng đang chạy.',
  computePackages: [],
  defaultProps: { code: 'function sum(a: number, b: number) {\n  return a + b;\n}', language: 'ts' },
  props: [
    { name: 'code', type: 'string', required: true, description: 'Nội dung mã nguồn.' },
    { name: 'language', type: 'string', required: false, description: 'Tên ngôn ngữ hiển thị.' },
  ],
};
