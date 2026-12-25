import type { DomainCatalogItem } from '../../catalog.js';

export const orbitalBoxCatalog: DomainCatalogItem = {
  id: 'OrbitalBoxView',
  baseName: 'OrbitalBox',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Ô lượng tử (Orbital Box)',
  descriptionVi: 'Biểu diễn cấu hình electron theo ô lượng tử và quy tắc Hund/Pauli.',
  computePackages: ['fastgeneralchemistry'],
  defaultProps: {
    orbitals: [
      { subshell: '1s', boxes: ['both'] },
      { subshell: '2s', boxes: ['both'] },
      { subshell: '2p', boxes: ['up', 'up', 'empty'] },
    ],
  },
  props: [{ name: 'orbitals', type: 'readonly OrbitalBoxItem[]', required: true, description: 'Danh sách phân lớp orbital.' }],
};
