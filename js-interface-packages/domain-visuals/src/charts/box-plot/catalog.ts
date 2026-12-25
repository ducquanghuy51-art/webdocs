import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { axisNameProps, chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeBoxPlot } from './describe.js';
import { MAX_GROUPS } from './model.js';
import { boxPlotScienceRules, validateBoxPlot } from './schema.js';
import type { BoxPlotData } from './types.js';

const TYPICAL: BoxPlotData = {
  xLabel: 'Lớp',
  yLabel: 'Điểm kiểm tra (thang điểm 10)',
  groups: [
    { label: 'Lớp A', min: 4, q1: 6, median: 7.5, q3: 8.5, max: 10 },
    { label: 'Lớp B', min: 3, q1: 5.5, median: 7, q3: 8, max: 9.5 },
  ],
};

/** Đủ mọi thành phần: điểm ngoại lai hai phía, số trung bình, đường tham chiếu, nhóm được nhấn, số âm. */
const EDGE: BoxPlotData = {
  xLabel: 'Trạm khí tượng',
  yLabel: 'Nhiệt độ (°C)',
  groups: [
    { id: 'north', label: 'Trạm Mẫu Sơn', min: -2, q1: 4, median: 9, q3: 13, max: 21, mean: 8.4, outliers: [-10.5] },
    { id: 'coast', label: 'Trạm Bạch Long Vĩ', min: 14, q1: 19, median: 24, q3: 27, max: 31, mean: 23.1 },
    { id: 'south', label: 'Trạm Tân Sơn Hòa', min: 24, q1: 26.5, median: 27.8, q3: 29, max: 32, mean: 28.1, outliers: [21.5, 34.2, 35.6] },
  ],
  showMean: true,
  referenceLine: 25,
  highlightGroupId: 'north',
};

const flag = (descriptionVi: string, fallback: boolean) => ({
  descriptionVi,
  validVi: `true hoặc false; bỏ trống là ${fallback}.`,
  type: 'bật/tắt',
  required: false as const,
});
const value = (descriptionVi: string, validVi: string) => ({ descriptionVi, validVi, type: 'số', required: true as const });

export const boxPlotProfile: DomainVisualProfile<BoxPlotData> = {
  identity: {
    id: 'BoxPlotView',
    nameVi: 'Biểu đồ hộp',
    subject: 'charts',
    topicVi: 'Các số đặc trưng đo độ phân tán',
    purposeVi: 'So sánh trung vị, khoảng tứ phân vị và điểm ngoại lai giữa các nhóm số liệu.',
  },
  props: {
    ...axisNameProps,
    groups: {
      descriptionVi: 'Các nhóm số liệu, mỗi nhóm một hộp.',
      validVi: `Từ 1 đến ${MAX_GROUPS} nhóm.`,
      type: 'danh sách nhóm',
      required: true,
      fields: {
        id: { descriptionVi: 'Mã để nhấn nhóm này.', validVi: 'Chữ, bỏ trống thì dùng tên nhóm.', type: 'chữ', required: false },
        label: { descriptionVi: 'Tên nhóm.', validVi: 'Chữ, không trùng nhau.', type: 'chữ', required: true },
        min: value('Đầu râu dưới: giá trị nhỏ nhất không phải ngoại lai.', 'Không lớn hơn Q₁.'),
        q1: value('Tứ phân vị thứ nhất: trung vị của nửa dưới mẫu (cỡ mẫu lẻ thì không kể trung vị).', 'Không lớn hơn trung vị.'),
        median: value('Trung vị.', 'Từ Q₁ đến Q₃.'),
        q3: value('Tứ phân vị thứ ba: trung vị của nửa trên mẫu (cỡ mẫu lẻ thì không kể trung vị).', 'Không nhỏ hơn trung vị.'),
        max: value('Đầu râu trên: giá trị lớn nhất không phải ngoại lai.', 'Không nhỏ hơn Q₃.'),
        mean: {
          descriptionVi: 'Số trung bình, vẽ khi bật showMean.',
          validVi: 'Nằm giữa giá trị nhỏ nhất và lớn nhất.',
          type: 'số',
          required: false,
        },
        outliers: {
          descriptionVi: 'Các điểm ngoại lai.',
          validVi: 'Mỗi điểm cách hộp hơn 1,5 lần khoảng tứ phân vị.',
          type: 'danh sách số',
          required: false,
        },
      },
    },
    orientation: {
      descriptionVi: 'Hướng của hộp.',
      validVi: '"vertical" (mặc định) hoặc "horizontal".',
      type: 'lựa chọn',
      required: false,
    },
    domain: {
      descriptionVi: 'Hai đầu trục số; bỏ trống thì tự chọn.',
      validVi: 'Hai số tăng dần, chứa mọi giá trị được vẽ.',
      type: 'cặp số',
      required: false,
    },
    showOutliers: flag('Vẽ các điểm ngoại lai.', true),
    showMean: flag('Vẽ số trung bình của các nhóm có ghi mean.', false),
    referenceLine: { descriptionVi: 'Giá trị của đường tham chiếu.', validVi: 'Số hữu hạn.', type: 'số', required: false },
    highlightGroupId: { descriptionVi: 'Nhóm được nhấn.', validVi: 'Mã hoặc tên của một nhóm.', type: 'chữ', required: false },
  },
  validate: validateBoxPlot,
  rules: boxPlotScienceRules,
  compute: {
    packages: ['faststats'],
    noteVi: 'Số liệu gốc (ví dụ của faststats) đi qua adaptDatasetToBoxGroup: tứ phân vị là trung vị của hai nửa mẫu như sách giáo khoa, không dùng phân vị nội suy của statSummary; hoặc người soạn nhập năm số.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: {
        groups: [
          { label: 'Lớp A', min: 4, q1: 6, median: 9, q3: 8.5, max: 10 },
          { label: 'Lớp B', min: 3, q1: 5.5, median: 7, q3: 8, max: 9.5, outliers: [2] },
        ],
      },
      expectedPaths: ['groups[0].q3', 'groups[1].outliers[0]'],
    },
  },
  reveal: {
    0: ['axis', 'tick', 'axis-title', 'category', 'whisker', 'box', 'median', 'note'],
    25: ['axis', 'tick', 'axis-title', 'category', 'whisker', 'box', 'median', 'note'],
    75: ['axis', 'tick', 'axis-title', 'category', 'whisker', 'box', 'median', 'note'],
    100: ['axis', 'tick', 'axis-title', 'category', 'whisker', 'box', 'median', 'note'],
  },
  describe: describeBoxPlot,
  usage: chartUsage('BoxPlotView', TYPICAL, 'Biểu đồ hộp so sánh điểm kiểm tra của hai lớp'),
};

export const boxPlotCatalog = chartCatalogItem(boxPlotProfile);
