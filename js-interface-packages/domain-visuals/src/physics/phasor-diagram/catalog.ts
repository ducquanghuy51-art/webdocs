import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describePhasorDiagram } from './describe.js';
import { MAX_PHASORS, MAX_PHASOR_LABEL } from './model.js';
import { phasorDiagramRules } from './rules.js';
import { validatePhasorDiagram } from './schema.js';
import type { PhasorDiagramData } from './types.js';

const TYPICAL: PhasorDiagramData = {
  phasors: [
    { label: 'U_R', magnitude: 80, angleDeg: 0 },
    { label: 'U_L', magnitude: 90, angleDeg: 90 },
    { label: 'U_C', magnitude: 30, angleDeg: -90 },
    { label: 'U', magnitude: 100, angleDeg: 36.87 },
  ],
  phaseAngleLabel: 'φ = 36,9°',
};
const EDGE: PhasorDiagramData = {
  phasors: [
    { label: 'U_R', magnitude: 120, angleDeg: 0 },
    { label: 'U_L', magnitude: 50, angleDeg: 90 },
    { label: 'U_C', magnitude: 210, angleDeg: -90 },
    { label: 'U', magnitude: 200, angleDeg: -53.13 },
  ],
  phaseAngleLabel: 'φ = −53,1°',
};

const BASE = ['reference-circle', 'reference-axis', 'quadrature-axis', 'reference-label'];
const VECTORS = [...BASE, 'phasor', 'phasor-label'];
const FULL = [...VECTORS, 'projection', 'phase-arc', 'phase-label'];

export const phasorDiagramProfile: DomainVisualProfile<PhasorDiagramData> = {
  identity: {
    id: 'PhasorDiagramView',
    nameVi: 'Giản đồ vectơ quay',
    subject: 'physics',
    topicVi: 'Dao động và dòng điện xoay chiều',
    purposeVi: 'Thấy độ lớn, độ lệch pha của các đại lượng điều hòa và phép cộng vectơ giữa chúng.',
  },
  props: {
    phasors: {
      descriptionVi: 'Các vectơ quay.',
      validVi: `Từ 1 đến ${MAX_PHASORS} vectơ.`,
      type: 'danh sách vectơ',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên đại lượng.', validVi: `Không quá ${MAX_PHASOR_LABEL} chữ, ví dụ "U_R".`, type: 'chữ', required: true },
        magnitude: { descriptionVi: 'Độ lớn.', validVi: 'Số không âm.', type: 'số', required: true },
        angleDeg: {
          descriptionVi: 'Góc so với trục chuẩn, ngược chiều kim đồng hồ là dương.',
          validVi: 'Từ −360 đến 360. Đại lượng trên R, L, C phải đúng pha: trục i thì U_R là 0, U_L là 90, U_C là −90; trục u (song song) thì I_R là 0, I_L là −90, I_C là 90.',
          type: 'số',
          unit: '°',
          required: true,
        },
        dashed: { descriptionVi: 'Vẽ nét chấm cho đại lượng phụ.', validVi: 'true hoặc false.', type: 'đúng/sai', required: false },
        resultant: {
          descriptionVi: 'Vectơ này là tổng của các vectơ còn lại.',
          validVi: 'true chỉ cho một vectơ; độ lớn và góc phải đúng bằng tổng. Vectơ "U" bên cạnh U_R, U_L, U_C (hoặc "I" bên cạnh I_R, I_L, I_C) tự được coi là tổng.',
          type: 'đúng/sai',
          required: false,
        },
      },
    },
    referenceLabel: { descriptionVi: 'Tên trục chuẩn.', validVi: 'Chữ ngắn, mặc định "I".', type: 'chữ', required: false },
    phaseAngleLabel: {
      descriptionVi: 'Nhãn của cung góc pha giữa trục chuẩn và vectơ tổng.',
      validVi: 'Chữ ngắn; nếu có số đo độ thì phải đúng với góc của vectơ. Bỏ trống thì không vẽ cung.',
      type: 'chữ',
      required: false,
    },
  },
  validate: validatePhasorDiagram,
  rules: phasorDiagramRules,
  compute: {
    packages: ['fastelectromagnetics'],
    noteVi: 'Độ lớn và góc do người soạn nhập hoặc lấy từ fastelectromagnetics qua `adaptPhasorToProps`; hình kiểm phép cộng vectơ và góc pha.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: { input: { ...TYPICAL, phaseAngleLabel: 'φ = 63,4°' }, expectedPaths: ['phaseAngleLabel'] },
  },
  reveal: { 0: BASE, 25: VECTORS, 75: FULL, 100: FULL },
  describe: describePhasorDiagram,
  usage: physicsUsage('PhasorDiagramView', TYPICAL, 'Giản đồ vectơ của đoạn mạch RLC nối tiếp có tính cảm kháng'),
};

export const phasorDiagramCatalog = catalogItemOf(phasorDiagramProfile);
