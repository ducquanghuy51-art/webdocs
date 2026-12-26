import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'physics-experiment-lab'>;

export const physicsExperimentLabSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Vật lý 11 · Thực hành',
    sectionCode: 'Thí nghiệm 3',
    title: 'Đo gia tốc rơi tự do bằng con lắc đơn',
    apparatus: 'Đo 20 dao động nhỏ ($\\theta_0 < 6°$) bằng cổng quang điện.',
    scatterPlot: {
      xLabel: 'l',
      yLabel: 'T²',
      xUnit: ' m',
      yUnit: ' s²',
      points: [
        { x: 0.25, y: 1.01 },
        { x: 0.4, y: 1.62 },
        { x: 0.55, y: 2.21 },
        { x: 0.7, y: 2.83 },
        { x: 0.85, y: 3.42 },
        { x: 1, y: 4.03 },
      ],
    },
    dataTable: {
      columns: [
        { key: 'l', label: 'l', unit: 'm', align: 'right', numeric: true },
        { key: 't', label: 'T', unit: 's', align: 'right', numeric: true },
        { key: 't2', label: 'T²', unit: 's²', align: 'right', numeric: true },
      ],
      rows: [
        { id: 'r1', cells: { l: '0,250', t: '1,005', t2: '1,010' } },
        { id: 'r2', cells: { l: '0,400', t: '1,273', t2: '1,620' } },
        { id: 'r3', cells: { l: '0,700', t: '1,682', t2: '2,830' } },
        { id: 'r4', cells: { l: '1,000', t: '2,007', t2: '4,030' } },
      ],
    },
    conclusion: 'Độ dốc $k \\approx 4{,}02\\ \\text{s}^2/\\text{m}$ nên $g = 4\\pi^2/k \\approx 9{,}81\\ \\text{m/s}^2$.',
  },
  shortest: {
    title: 'Mạch điện',
    circuit: { elements: [{ id: 'nguon', kind: 'source', label: 'U', value: '6 V' }, { id: 'tro', kind: 'resistor', label: 'R', value: '12 Ω' }] },
    conclusion: 'Cường độ dòng điện là $I = U/R = 0{,}5\\ \\text{A}$.',
  },
  longest: {
    eyebrow: 'Vật lý 11 · Dòng điện không đổi',
    sectionCode: 'Thực hành 4',
    title: 'Kiểm nghiệm định luật Ohm cho một điện trở thuần',
    subtitle: 'Đo cường độ dòng điện khi thay đổi hiệu điện thế hai đầu',
    apparatus: 'Vôn kế mắc song song, ampe kế mắc nối tiếp; đóng khóa K chỉ khi đọc số.',
    circuit: {
      elements: [
        { id: 'nguon', kind: 'source', label: 'U', value: '6 V' },
        { id: 'khoa', kind: 'switch', label: 'K', state: 'closed' },
        { id: 'tro', kind: 'resistor', label: 'R', value: '12 Ω' },
      ],
      currentLabel: 'I = 0,5 A',
    },
    dataTable: {
      columns: [
        { key: 'u', label: 'U', unit: 'V', align: 'right', numeric: true },
        { key: 'i', label: 'I', unit: 'A', align: 'right', numeric: true },
      ],
      rows: [
        { id: '1', cells: { u: '1,5', i: '0,125' } },
        { id: '2', cells: { u: '3,0', i: '0,250' } },
        { id: '3', cells: { u: '4,5', i: '0,375' } },
        { id: '4', cells: { u: '6,0', i: '0,500' } },
      ],
    },
    conclusion: 'Tỉ số $U/I = 12\\ \\Omega$ ở mọi lần đo: $I$ tỉ lệ thuận với $U$, đồ thị là đoạn thẳng qua gốc.',
    source: 'Số liệu lý tưởng hóa: bỏ qua sai số dụng cụ và điện trở dây nối.',
  },
};
