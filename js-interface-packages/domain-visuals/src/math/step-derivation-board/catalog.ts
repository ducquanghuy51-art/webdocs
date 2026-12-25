import type { DomainCatalogItem } from '../../catalog.js';

export const stepDerivationBoardCatalog: DomainCatalogItem = {
  id: 'StepDerivationBoardView',
  baseName: 'StepDerivationBoard',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Bảng biến đổi từng bước',
  descriptionVi: 'Trình bày chuỗi biến đổi đại số/giải tích kèm lý do cho từng dòng.',
  computePackages: ['fastcalc'],
  defaultProps: {
    steps: [
      { expression: '2x + 3 = 7', reason: 'Phương trình ban đầu' },
      { expression: '2x = 4', reason: 'Trừ 3 hai vế' },
      { expression: 'x = 2', reason: 'Chia 2 hai vế' },
    ],
  },
  props: [
    { name: 'steps', type: 'readonly DerivationBoardStep[]', required: true, description: 'Các bước biểu thức & lý do.' },
    { name: 'activeStep', type: 'number', required: false, description: 'Chỉ số bước đang nhấn mạnh.' },
  ],
};
