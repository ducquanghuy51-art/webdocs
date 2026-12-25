import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeThermoCycle } from './describe.js';
import { MAX_CYCLE_LABEL, MAX_STATES } from './model.js';
import { thermoCycleDiagramRules } from './rules.js';
import { validateThermoCycleDiagram } from './schema.js';
import type { ThermoCycleDiagramData } from './types.js';

const TYPICAL: ThermoCycleDiagramData = {
  states: [
    { label: '1', volume: 1, pressure: 4 },
    { label: '2', volume: 3, pressure: 4 },
    { label: '3', volume: 3, pressure: 1.5 },
    { label: '4', volume: 1, pressure: 1.5 },
  ],
};

/**
 * Chu trình Carnot của khí đơn nguyên tử (γ = 5/3), nguồn nóng 600 K, nguồn lạnh 400 K.
 * V tăng 1,5^{3/2} = 1,837 lần và P giảm 1,5^{5/2} = 2,756 lần trên mỗi quá trình đoạn nhiệt.
 */
const EDGE: ThermoCycleDiagramData = {
  states: [
    { label: 'A', volume: 0.005, pressure: 997_680, nextProcess: 'isothermal' },
    { label: 'B', volume: 0.01, pressure: 498_840, nextProcess: 'adiabatic' },
    { label: 'C', volume: 0.018371, pressure: 181_024, nextProcess: 'isothermal' },
    { label: 'D', volume: 0.0091856, pressure: 362_048, nextProcess: 'adiabatic' },
  ],
  cycleLabel: 'Chu trình Carnot',
  pressureUnit: 'Pa',
  volumeUnit: 'm³',
};

const FRAME = ['axis', 'axis-title', 'tick', 'state', 'state-label'];
const CYCLE = [...FRAME, 'cycle-area', 'process'];
const FULL = [...CYCLE, 'direction', 'work'];

export const thermoCycleDiagramProfile: DomainVisualProfile<ThermoCycleDiagramData> = {
  identity: {
    id: 'ThermoCycleDiagramView',
    nameVi: 'Chu trình nhiệt động P–V',
    subject: 'physics',
    topicVi: 'Nhiệt động lực học, khí lí tưởng',
    purposeVi: 'Thấy khí trải qua những quá trình nào trong một chu trình, và công ứng với diện tích mà chu trình bao quanh.',
  },
  props: {
    states: {
      descriptionVi: 'Các trạng thái theo đúng thứ tự khí đi qua; trạng thái cuối nối về trạng thái đầu.',
      validVi: `Từ 2 đến ${MAX_STATES} trạng thái, bao quanh một diện tích khác 0.`,
      type: 'danh sách trạng thái',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên trạng thái.', validVi: 'Ngắn, ví dụ "1" hoặc "A".', type: 'chữ', required: true },
        volume: { descriptionVi: 'Thể tích.', validVi: 'Số dương.', type: 'số', unit: 'theo `volumeUnit`', required: true },
        pressure: { descriptionVi: 'Áp suất.', validVi: 'Số dương.', type: 'số', unit: 'theo `pressureUnit`', required: true },
        nextProcess: {
          descriptionVi: 'Quá trình đi tới trạng thái kế tiếp.',
          validVi:
            'isobaric, isochoric, isothermal, adiabatic, polytropic hoặc linear, phải khớp số liệu hai đầu. Bỏ trống thì suy từ số liệu; quá trình đoạn nhiệt luôn phải ghi.',
          type: 'loại quá trình',
          required: false,
        },
      },
    },
    cycleLabel: {
      descriptionVi: 'Tên chu trình ở góc trên bên phải.',
      validVi: `Không quá ${MAX_CYCLE_LABEL} chữ. Tên Carnot, Otto, Diesel, Stirling, Ericsson, Brayton phải đúng với các quá trình.`,
      type: 'chữ',
      required: false,
    },
    pressureUnit: { descriptionVi: 'Đơn vị áp suất in cạnh trục.', validVi: 'Ví dụ "atm", "kPa".', type: 'chữ', required: false },
    volumeUnit: { descriptionVi: 'Đơn vị thể tích in cạnh trục.', validVi: 'Ví dụ "L", "m³".', type: 'chữ', required: false },
  },
  validate: validateThermoCycleDiagram,
  rules: thermoCycleDiagramRules,
  compute: {
    packages: ['fastthermodynamics'],
    noteVi:
      'Trạng thái và loại quá trình lấy từ fastthermodynamics qua `adaptThermoCycleToProps`, hoặc do người soạn nhập. Hình tính số mũ của đường cong từ hai đầu quá trình và dấu của công từ chiều chu trình.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      // P·V tăng từ 4 lên 12 mà khai là đẳng nhiệt.
      input: { states: [{ ...TYPICAL.states[0], nextProcess: 'isothermal' }, ...TYPICAL.states.slice(1)] },
      expectedPaths: ['states[0].nextProcess'],
    },
  },
  reveal: { 0: FRAME, 25: CYCLE, 75: FULL, 100: FULL },
  describe: describeThermoCycle,
  usage: physicsUsage('ThermoCycleDiagramView', TYPICAL, 'Chu trình gồm hai quá trình đẳng áp và hai quá trình đẳng tích'),
};

export const thermoCycleDiagramCatalog = catalogItemOf(thermoCycleDiagramProfile);
