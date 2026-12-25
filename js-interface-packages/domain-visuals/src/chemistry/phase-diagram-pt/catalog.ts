import type { DomainCatalogItem } from '../../catalog.js';

export const phaseDiagramPTCatalog: DomainCatalogItem = {
  id: 'PhaseDiagramPTView',
  baseName: 'PhaseDiagramPT',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Giản đồ pha P–T',
  descriptionVi: 'Biểu diễn vùng Rắn–Lỏng–Khí, điểm ba, điểm tới hạn và trạng thái chất.',
  computePackages: ['fastgeneralchemistry', 'fastthermodynamics'],
  defaultProps: {
    substance: 'H₂O',
    triplePoint: { t: 0.35, p: 0.2 },
    criticalPoint: { t: 0.85, p: 0.75 },
    state: { t: 0.6, p: 0.5, label: 'Lỏng' },
  },
  props: [
    { name: 'triplePoint', type: '{ t: number; p: number; label?: string }', required: true, description: 'Tọa độ điểm ba (0..1).' },
    { name: 'criticalPoint', type: '{ t: number; p: number; label?: string }', required: true, description: 'Tọa độ điểm tới hạn (0..1).' },
  ],
};
