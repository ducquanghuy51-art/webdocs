import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeReactionKineticsPlot } from './describe.js';
import { reactionKineticsPlotRules, validateReactionKineticsPlot } from './schema.js';
import type { ReactionKineticsPlotData } from './types.js';

const typical: ReactionKineticsPlotData = {
  order: 1,
  halfLife: 3,
  rateConstantLabel: 'k = 0,231 s⁻¹',
  series: [
    {
      label: '[A]',
      points: [
        { time: 0, concentration: 1 },
        { time: 3, concentration: 0.5 },
        { time: 6, concentration: 0.25 },
        { time: 9, concentration: 0.125 },
      ],
    },
  ],
};

export const reactionKineticsPlotProfile: DomainVisualProfile<ReactionKineticsPlotData> = {
  identity: {
    id: 'ReactionKineticsPlotView',
    nameVi: 'Đồ thị động học phản ứng',
    subject: 'chemistry',
    topicVi: 'Tốc độ phản ứng',
    purposeVi: 'Người học thấy nồng độ các chất đổi theo thời gian, dạng đường theo bậc phản ứng và chu kì bán hủy.',
  },
  props: {
    series: {
      type: 'danh sách chất',
      required: true,
      descriptionVi: 'Nồng độ theo thời gian của từng chất.',
      validVi: 'từ 1 đến 6 chất',
      fields: {
        label: { type: 'chữ', required: true, descriptionVi: 'Tên ghi cạnh đường.', validVi: 'ngắn, ví dụ "[A]"' },
        points: {
          type: 'danh sách điểm',
          required: true,
          descriptionVi: 'Số liệu của chất đó; hình đánh dấu từng điểm.',
          validVi: 'từ 2 điểm, thời gian tăng dần',
          fields: {
            time: { type: 'số', required: true, unit: 'theo timeUnit', descriptionVi: 'Thời điểm đo.', validVi: 'từ 0 trở lên' },
            concentration: { type: 'số', required: true, unit: 'mol/L', descriptionVi: 'Nồng độ lúc đó.', validVi: 'từ 0 trở lên' },
          },
        },
      },
    },
    order: {
      type: 'số',
      required: false,
      descriptionVi: 'Bậc phản ứng theo chất đầu tiên có nồng độ giảm; đường của chất đó vẽ theo định luật tốc độ.',
      validVi: '0, 1 hoặc 2, khớp với số liệu',
    },
    halfLife: {
      type: 'số',
      required: false,
      unit: 'theo timeUnit',
      descriptionVi: 'Chu kì bán hủy; hình đánh dấu lúc nồng độ còn một nửa.',
      validVi: 'lớn hơn 0, khớp với số liệu',
    },
    reactantCoefficient: {
      type: 'số',
      required: false,
      descriptionVi: 'Hệ số tỉ lượng a của chất phản ứng đó trong phương trình; tốc độ là v = −(1/a)Δ[A]/Δt = k[A]ⁿ.',
      validVi: 'lớn hơn 0, mặc định 1; ví dụ 2 cho 2NO₂ → 2NO + O₂',
    },
    rateConstantLabel: { type: 'chữ', required: false, descriptionVi: 'Hằng số tốc độ ghi trên đồ thị.', validVi: 'ví dụ "k = 0,231 s⁻¹"; đơn vị đúng bậc, số khớp chu kì bán hủy hoặc số liệu' },
    timeUnit: { type: 'chữ', required: false, descriptionVi: 'Đơn vị thời gian, mặc định là giây.', validVi: 'ví dụ "s", "phút"' },
  },
  validate: validateReactionKineticsPlot,
  rules: reactionKineticsPlotRules,
  compute: {
    packages: ['fastappliedchemistry', 'fastgeneralchemistry'],
    noteVi: 'Số liệu từ gói tính toán đi qua adaptKineticsToPlotProps. Khi biết bậc, hình tự tính đường của chất phản ứng để nối các số liệu.',
  },
  samples: {
    typical,
    edge: {
      order: 2,
      halfLife: 10,
      reactantCoefficient: 2,
      timeUnit: 'phút',
      rateConstantLabel: 'k = 0,25 L·mol⁻¹·phút⁻¹',
      series: [
        { label: '[NO₂]', points: [0, 10, 30, 50].map((time) => ({ time, concentration: 0.2 / (1 + time / 10) })) },
        { label: '[NO]', points: [0, 10, 30, 50].map((time) => ({ time, concentration: 0.2 - 0.2 / (1 + time / 10) })) },
        { label: '[O₂]', points: [0, 10, 30, 50].map((time) => ({ time, concentration: 0.1 - 0.1 / (1 + time / 10) })) },
      ],
    },
    // Số liệu giảm đều theo đường thẳng (bậc 0) nhưng khai là bậc 1.
    invalid: {
      input: {
        order: 1,
        halfLife: 5,
        series: [{ label: '[A]', points: [0, 2.5, 5, 7.5, 10].map((time) => ({ time, concentration: 1 - time / 10 })) }],
      },
      expectedPaths: ['series[0].points[1].concentration', 'series[0].points[4].concentration'],
    },
  },
  reveal: {
    0: ['axes', 'info'],
    25: ['axes', 'info', 'series-reactant', 'series-label'],
    75: ['axes', 'info', 'series-reactant', 'series-label', 'half-life', 'half-life-label'],
    100: ['axes', 'info', 'series-reactant', 'series-label', 'half-life', 'half-life-label'],
  },
  describe: describeReactionKineticsPlot,
  usage: chemistryUsage('ReactionKineticsPlotView', typical, 'Nồng độ chất A trong phản ứng bậc 1'),
};

export const reactionKineticsPlotCatalog: DomainCatalogItem = {
  id: 'ReactionKineticsPlotView',
  baseName: 'ReactionKineticsPlot',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Đồ thị động học phản ứng',
  descriptionVi: 'Đường cong nồng độ [C] theo thời gian, bậc phản ứng và chu kì bán hủy t½.',
  computePackages: ['fastappliedchemistry', 'fastgeneralchemistry'],
  defaultProps: { ...typical },
  props: [
    { name: 'series', type: 'readonly KineticsSeries[]', required: true, description: 'Chuỗi nồng độ theo thời gian.' },
    { name: 'order', type: '0 | 1 | 2', required: false, description: 'Bậc phản ứng.' },
    { name: 'halfLife', type: 'number', required: false, description: 'Chu kì bán hủy t½.' },
    { name: 'reactantCoefficient', type: 'number', required: false, description: 'Hệ số tỉ lượng của chất phản ứng.' },
    { name: 'rateConstantLabel', type: 'string', required: false, description: 'Hằng số tốc độ ghi trên đồ thị.' },
    { name: 'timeUnit', type: 'string', required: false, description: 'Đơn vị thời gian.' },
  ],
};
