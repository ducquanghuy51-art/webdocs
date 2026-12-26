import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'chemistry-molecular'>;

export const chemistryMolecularSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Hóa học 11 · Alcohol',
    sectionCode: 'Bài 16',
    title: 'Ethanol và liên kết hydrogen',
    formulaLatex: '\\mathrm{C_2H_5OH}',
    moleculeName: 'Ethanol',
    geometry: 'Góc C–O–H khoảng $108°$',
    atoms: [
      { id: 'c1', element: 'CH₃', x: -130, y: 20 },
      { id: 'c2', element: 'CH₂', x: -40, y: -20 },
      { id: 'o1', element: 'O', x: 50, y: 20, polarity: 'delta-', emphasis: true },
      { id: 'h1', element: 'H', x: 125, y: -25, polarity: 'delta+', emphasis: true },
    ],
    bonds: [
      { from: 'c1', to: 'c2', label: '154 pm' },
      { from: 'c2', to: 'o1', label: '143 pm' },
      { from: 'o1', to: 'h1', label: '96 pm' },
    ],
    properties: [
      { label: 'Khối lượng mol', value: '46,07', unit: 'g/mol' },
      { label: 'Momen lưỡng cực', value: '1,69', unit: 'D' },
      { label: 'Nhiệt độ sôi', value: '78,4', unit: '°C' },
    ],
    insight: 'Liên kết hydrogen làm ethanol sôi cao hơn đồng phân dimethyl ether khoảng $103°\\text{C}$.',
  },
  shortest: {
    title: 'Phân tử hydrogen',
    formulaLatex: '\\mathrm{H_2}',
    atoms: [{ id: 'h1', element: 'H', x: -40, y: 0 }, { id: 'h2', element: 'H', x: 40, y: 0 }],
    bonds: [{ from: 'h1', to: 'h2' }],
  },
  longest: {
    eyebrow: 'Hóa học 11 · Hợp chất carbonyl',
    sectionCode: 'Mục 3.4',
    title: 'Phân tử acetone và liên kết đôi C=O phân cực mạnh',
    subtitle: 'Một nhóm carbonyl phẳng nằm giữa hai nhóm methyl tứ diện',
    formulaLatex: '\\mathrm{CH_3COCH_3}',
    moleculeName: 'Acetone (propanone)',
    geometry: 'Góc C–C–C khoảng $116°$; quanh C carbonyl là tam giác phẳng',
    atoms: [
      { id: 'c', element: 'C', x: 0, y: 0, polarity: 'delta+', emphasis: true },
      { id: 'o', element: 'O', x: 0, y: -75, polarity: 'delta-' },
      { id: 'c1', element: 'C', x: -68, y: 42 },
      { id: 'c2', element: 'C', x: 68, y: 42 },
      { id: 'h11', element: 'H', x: -68, y: 104 },
      { id: 'h12', element: 'H', x: -122, y: 74 },
      { id: 'h13', element: 'H', x: -124, y: 14 },
      { id: 'h21', element: 'H', x: 68, y: 104 },
      { id: 'h22', element: 'H', x: 122, y: 74 },
      { id: 'h23', element: 'H', x: 124, y: 14 },
    ],
    bonds: [
      { from: 'c', to: 'o', order: 2, label: '121 pm' },
      { from: 'c', to: 'c1' },
      { from: 'c', to: 'c2' },
      { from: 'c1', to: 'h11' },
      { from: 'c1', to: 'h12' },
      { from: 'c1', to: 'h13' },
      { from: 'c2', to: 'h21' },
      { from: 'c2', to: 'h22' },
      { from: 'c2', to: 'h23' },
    ],
    properties: [
      { label: 'Khối lượng mol', value: '58,08', unit: 'g/mol' },
      { label: 'Độ dài liên kết C=O', value: '121', unit: 'pm' },
      { label: 'Momen lưỡng cực', value: '2,9', unit: 'D' },
      { label: 'Nhiệt độ sôi', value: '56', unit: '°C' },
    ],
    insight: 'Phân tử acetone không có O–H nên không tạo liên kết hydrogen với nhau.',
    source: 'Số liệu cấu trúc ở thể khí, đã làm tròn.',
  },
};
