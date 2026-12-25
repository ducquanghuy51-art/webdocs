import type { DomainCatalogItem } from '../../catalog.js';

export const hypothesisTestStageCatalog: DomainCatalogItem = {
  id: 'HypothesisTestStageView',
  baseName: 'HypothesisTestStage',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Kiểm định giả thuyết thống kê',
  descriptionVi: 'Phân phối chuẩn kèm miền bác bỏ, giá trị thống kê kiểm định và p-value.',
  computePackages: ['faststats'],
  defaultProps: { h0: 'μ = 0', h1: 'μ ≠ 0', statisticValue: 2.3, criticalValue: 1.96, pValue: 0.021 },
  props: [
    { name: 'h0', type: 'string', required: true, description: 'Giả thuyết không H₀.' },
    { name: 'h1', type: 'string', required: true, description: 'Đối thuyết H₁.' },
    { name: 'statisticValue', type: 'number', required: true, description: 'Giá trị thống kê kiểm định.' },
    { name: 'criticalValue', type: 'number', required: true, description: 'Ngưỡng tới hạn.' },
  ],
};
