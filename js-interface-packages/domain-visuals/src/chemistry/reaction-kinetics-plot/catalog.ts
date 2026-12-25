import type { DomainCatalogItem } from '../../catalog.js';

export const reactionKineticsPlotCatalog: DomainCatalogItem = {
  id: 'ReactionKineticsPlotView',
  baseName: 'ReactionKineticsPlot',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Đồ thị động học phản ứng',
  descriptionVi: 'Đường cong nồng độ [C] theo thời gian, bậc phản ứng và thời gian bán hủy t½.',
  computePackages: ['fastappliedchemistry', 'fastgeneralchemistry'],
  defaultProps: {
    order: 1,
    halfLife: 3,
    series: [
      {
        label: '[A]',
        points: [
          { time: 0, concentration: 1 },
          { time: 3, concentration: 0.5 },
          { time: 6, concentration: 0.25 },
        ],
      },
    ],
  },
  props: [
    { name: 'series', type: 'readonly KineticsSeries[]', required: true, description: 'Chuỗi nồng độ theo thời gian.' },
    { name: 'order', type: '0 | 1 | 2', required: false, description: 'Bậc phản ứng.' },
    { name: 'halfLife', type: 'number', required: false, description: 'Thời gian bán hủy t½.' },
  ],
};
