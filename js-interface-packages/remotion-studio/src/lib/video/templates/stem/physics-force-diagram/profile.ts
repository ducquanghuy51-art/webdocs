import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const physicsForceDiagramProfile: TemplateProfile<'video', 'physics-force-diagram'> = {
  id: 'physics-force-diagram',
  medium: 'video',
  purposeVi: 'Người học nhận ra từng lực tác dụng lên vật, hướng và độ lớn của nó.',
  rules: {enterFrames: 150, holdFrames: 60, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    quantities: 'Đại lượng đã cho và cần tìm: ký hiệu, ý nghĩa, giá trị, đơn vị; hoặc một câu.',
    forceDiagram: 'Sơ đồ lực: tên vật, góc mặt nghiêng, các vectơ. Bỏ vectors thì tính lực, gia tốc theo góc (μ = 0,20; g = 9,8 m/s²).',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 28, max: 39}},
    subtitle: {characters: {min: 0, ideal: 44, max: 53}},
    quantities: {items: {min: 1, ideal: 4, max: 6}, characters: {min: 0, ideal: 20, max: 25}},
  },
  overflow: {
    strategy: 'error',
    noteVi: 'Quá sức chứa thì báo lỗi nêu trường sai; cảnh tự thu cho vừa khung.',
  },
  focalPoint: {field: 'forceDiagram', reasonVi: 'Sơ đồ lực là nội dung chính; danh sách đại lượng chỉ chú giải cho hình.'},
  layout: 'split',
  samples: {
    typical: {
      eyebrow: 'Vật lí 10',
      title: 'Vật trượt trên mặt nghiêng',
      subtitle: 'Phân tích lực theo định luật II Newton',
      quantities: [
        {symbolLatex: 'm', meaning: 'khối lượng', value: '5,0', unit: 'kg'},
        {symbolLatex: '\\alpha', meaning: 'góc nghiêng', value: '30°'},
        {symbolLatex: '\\mu', meaning: 'hệ số ma sát trượt', value: '0,20'},
        {symbolLatex: 'a', meaning: 'gia tốc', value: '3,20', unit: 'm/s²'},
      ],
      forceDiagram: {
        bodyLabel: 'm = 5,0 kg',
        inclineAngleDeg: 30,
        vectors: [
          {label: 'Phản lực', symbolLatex: 'N', angleDeg: 120, magnitude: 42.44, valueLabel: '42,4', unit: 'N', tone: 'info'},
          {label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 49, valueLabel: '49,0', unit: 'N', tone: 'danger'},
          {label: 'Lực ma sát trượt', symbolLatex: 'F_{\\text{ms}}', angleDeg: 30, magnitude: 8.49, valueLabel: '8,5', unit: 'N', tone: 'warning'},
          {label: 'Gia tốc', symbolLatex: 'a', angleDeg: 210, magnitude: 3.2, valueLabel: '3,2', unit: 'm/s²', tone: 'success'},
        ],
      },
      caption: 'Lấy $g = 9{,}8\\ \\text{m/s}^2$; gia tốc không phải là lực.',
    },
    shortest: {
      title: 'Nằm yên',
      quantities: ['$P = N$, $a = 0$'],
      forceDiagram: {
        vectors: [
          {label: 'Phản lực', symbolLatex: 'N', angleDeg: 90, magnitude: 19.6, unit: 'N'},
          {label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 19.6, unit: 'N'},
        ],
      },
    },
    longest: {
      eyebrow: 'Bài toán 2.4 · Động lực học',
      title: 'Thùng hàng nằm yên trên ván nghiêng 20°',
      subtitle: 'Ma sát nghỉ cân bằng thành phần trọng lực dọc mặt ván',
      quantities: [
        {symbolLatex: 'm', meaning: 'khối lượng thùng', value: '12', unit: 'kg'},
        {symbolLatex: '\\alpha', meaning: 'góc nghiêng', value: '20°'},
        {symbolLatex: '\\mu_n', meaning: 'hệ số ma sát nghỉ cực đại', value: '0,50'},
        {symbolLatex: 'P', meaning: 'trọng lượng', value: '117,6', unit: 'N'},
        {symbolLatex: 'N', meaning: 'phản lực vuông góc', value: '110,5', unit: 'N'},
        '$F_{\\text{msn}} = P\\sin\\alpha \\approx 40{,}2\\ \\text{N} < \\mu_n N$',
      ],
      forceDiagram: {
        bodyLabel: 'm = 12 kg',
        inclineAngleDeg: 20,
        vectors: [
          {label: 'Phản lực', symbolLatex: 'N', angleDeg: 110, magnitude: 110.51, valueLabel: '110,5', unit: 'N', tone: 'info'},
          {label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 117.6, valueLabel: '117,6', unit: 'N', tone: 'danger'},
          {label: 'Lực ma sát nghỉ', symbolLatex: 'F_{\\text{msn}}', angleDeg: 20, magnitude: 40.22, valueLabel: '40,2', unit: 'N', tone: 'warning'},
        ],
      },
      caption: 'Lấy $g = 9{,}8\\ \\text{m/s}^2$; vật chỉ trượt khi $\\tan\\alpha > \\mu_n$.',
    },
  },
  docs: {
    mdx: `<VideoPhysicsForceDiagramScene
  title="Vật trên mặt nghiêng"
  quantities={['$\\alpha = 30°$']}
  forceDiagram={{inclineAngleDeg: 30}}
/>`,
    jsx: `import {VideoPhysicsForceDiagramScene} from '@lib/video';

export const Example = () => (
  <VideoPhysicsForceDiagramScene
    title="Vật trên mặt nghiêng"
    quantities={['$\\alpha = 30°$']}
    forceDiagram={{inclineAngleDeg: 30}}
  />
);`,
  },
};
