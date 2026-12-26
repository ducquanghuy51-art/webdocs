import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const chemistryMolecularProfile: TemplateProfile<'video', 'chemistry-molecular'> = {
  id: 'chemistry-molecular',
  medium: 'video',
  purposeVi: 'Người học hình dung được hình dạng phân tử và liên hệ nó với tính chất.',
  rules: {enterFrames: 140, holdFrames: 60, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    formulaLatex: 'Công thức phân tử (LaTeX, dùng \\mathrm{…}).',
    atoms: 'Các nguyên tử và vị trí trên hình.',
    bonds: 'Các liên kết và bậc liên kết.',
    geometry: 'Dạng hình học, góc liên kết.',
    properties: 'Tính chất: nhãn, giá trị, đơn vị.',
  },
  capacity: {
    bonds: {items: {min: 0, ideal: 2, max: 11}, characters: {min: 0, ideal: 8, max: 24}},
    title: {characters: {min: 4, ideal: 28, max: 36}},
    subtitle: {characters: {min: 0, ideal: 44, max: 44}},
    geometry: {characters: {min: 0, ideal: 48, max: 59}},
    properties: {items: {min: 1, ideal: 3, max: 4}, characters: {min: 2, ideal: 16, max: 34}},
    atoms: {items: {min: 1, ideal: 3, max: 12}, characters: {min: 1, ideal: 3, max: 6}},
  },
  overflow: {
    strategy: 'error',
    noteVi: 'Quá sức chứa thì báo lỗi nêu trường sai; hình vẽ lại theo bề rộng cột.',
  },
  focalPoint: {field: 'atoms', reasonVi: 'Hình cấu trúc nói được điều công thức không nói: góc và hướng liên kết.'},
  layout: 'split',
  samples: {
    typical: {
      eyebrow: 'Hóa học 10',
      title: 'Phân tử carbon dioxide',
      subtitle: 'Liên kết phân cực, phân tử không phân cực',
      formulaLatex: '\\mathrm{CO_2}',
      atoms: [
        {id: 'o1', element: 'O', x: -90, y: 0, polarity: 'delta-'},
        {id: 'c', element: 'C', x: 0, y: 0, polarity: 'delta+', emphasis: true},
        {id: 'o2', element: 'O', x: 90, y: 0, polarity: 'delta-'},
      ],
      bonds: [
        {from: 'o1', to: 'c', order: 2},
        {from: 'c', to: 'o2', order: 2},
      ],
      geometry: 'Đường thẳng, góc O–C–O bằng 180°',
      properties: [
        {label: 'Độ dài C=O', value: '116', unit: 'pm'},
        {label: 'Momen lưỡng cực', value: '0', unit: 'D'},
        {label: 'Khối lượng mol', value: '44,01', unit: 'g/mol'},
      ],
    },
    shortest: {
      title: 'Hydrogen',
      formulaLatex: '\\mathrm{H_2}',
      atoms: [
        {id: 'h1', element: 'H', x: -40, y: 0},
        {id: 'h2', element: 'H', x: 40, y: 0},
      ],
      bonds: [{from: 'h1', to: 'h2'}],
    },
    longest: {
      eyebrow: 'Mục 3.4 · Liên kết cộng hóa trị',
      title: 'Acetone và liên kết đôi C=O phân cực',
      subtitle: 'Nhóm carbonyl phẳng nằm giữa hai nhóm methyl',
      formulaLatex: '\\mathrm{CH_3COCH_3}',
      atoms: [
        { id: 'carbon-nhom-carbonyl', element: 'C', x: 0, y: 0, polarity: 'delta+', emphasis: true },
        { id: 'oxygen', element: 'O', x: 0, y: -75, polarity: 'delta-' },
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
        { from: 'carbon-nhom-carbonyl', to: 'oxygen', order: 2 },
        { from: 'carbon-nhom-carbonyl', to: 'c1' },
        { from: 'carbon-nhom-carbonyl', to: 'c2' },
        { from: 'c1', to: 'h11' },
        { from: 'c1', to: 'h12' },
        { from: 'c1', to: 'h13' },
        { from: 'c2', to: 'h21' },
        { from: 'c2', to: 'h22' },
        { from: 'c2', to: 'h23' },
      ],
      geometry: 'Khung C–C–C phẳng, góc khoảng 116°; hai nhóm methyl tứ diện',
      properties: [
        {label: 'Độ dài C=O', value: '121', unit: 'pm'},
        {label: 'Momen lưỡng cực', value: '2,9', unit: 'D'},
        {label: 'Khối lượng mol', value: '58,08', unit: 'g/mol'},
        {label: 'Liên kết hydrogen giữa các phân tử', value: 'không'},
      ],
      footer: 'Số liệu cấu trúc ở thể khí, đã làm tròn.',
    },
  },
  docs: {
    mdx: `<VideoChemistryMolecularScene
  title="Hydrogen"
  formulaLatex="\\mathrm{H_2}"
  atoms={[{id: 'h1', element: 'H', x: -40, y: 0}, {id: 'h2', element: 'H', x: 40, y: 0}]}
  bonds={[{from: 'h1', to: 'h2'}]}
/>`,
    jsx: `import {VideoChemistryMolecularScene} from '@lib/video';

export const Example = () => (
  <VideoChemistryMolecularScene
    title="Hydrogen"
    formulaLatex="\\mathrm{H_2}"
    atoms={[{id: 'h1', element: 'H', x: -40, y: 0}, {id: 'h2', element: 'H', x: 40, y: 0}]}
    bonds={[{from: 'h1', to: 'h2'}]}
  />
);`,
  },
};
