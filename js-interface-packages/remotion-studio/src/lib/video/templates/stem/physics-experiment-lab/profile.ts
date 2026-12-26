import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const physicsExperimentLabProfile: TemplateProfile<'video', 'physics-experiment-lab'> = {
  id: 'physics-experiment-lab',
  medium: 'video',
  purposeVi: 'Người học đọc được số đo của thí nghiệm và rút ra kết luận từ chính số đo đó.',
  rules: {enterFrames: 160, holdFrames: 60, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    measurements: 'Điều kiện đo và số đo: nhãn, giá trị, đơn vị; hoặc một câu.',
    conclusion: 'Kết luận rút ra từ số đo; là điểm nhấn bằng lời.',
    hypothesis: 'Giả thuyết cần kiểm nghiệm.',
    formulaLatex: 'Hệ thức cần kiểm nghiệm (LaTeX).',
    dataTable: 'Bảng số liệu nhiều lần đo.',
    visual: 'Hình dựng sẵn thay cho bảng, ví dụ con lắc lò xo đang dao động.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 28, max: 38}},
    subtitle: {characters: {min: 0, ideal: 44, max: 70}},
    measurements: {items: {min: 1, ideal: 2, max: 3}, characters: {min: 4, ideal: 19, max: 19}},
    conclusion: {characters: {min: 8, ideal: 58, max: 58}},
    hypothesis: {characters: {min: 0, ideal: 49, max: 49}},
  },
  overflow: {
    strategy: 'error',
    noteVi: 'Quá sức chứa thì báo lỗi nêu trường sai; bảng và cảnh tự thu cho vừa khung.',
  },
  focalPoint: {field: 'dataTable', reasonVi: 'Số đo là bằng chứng của thí nghiệm; mọi phần khác giải thích chúng.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Thực hành Vật lí 12',
      title: 'Chu kì con lắc lò xo',
      hypothesis: 'Chu kì tỉ lệ với căn bậc hai của khối lượng.',
      formulaLatex: 'T = 2\\pi\\sqrt{\\dfrac{m}{k}}',
      dataTable: {
        columns: [
          {key: 'm', label: 'm', unit: 'kg', align: 'right'},
          {key: 't10', label: 't₁₀', unit: 's', align: 'right'},
          {key: 'T', label: 'T', unit: 's', align: 'right'},
          {key: 'T2', label: 'T²', unit: 's²', align: 'right'},
        ],
        rows: [
          {id: '1', cells: {m: '0,100', t10: '8,89', T: '0,889', T2: '0,790'}},
          {id: '2', cells: {m: '0,200', t10: '12,57', T: '1,257', T2: '1,579'}},
          {id: '3', cells: {m: '0,300', t10: '15,39', T: '1,539', T2: '2,369'}},
          {id: '4', cells: {m: '0,500', t10: '19,87', T: '1,987', T2: '3,948'}},
        ],
      },
      measurements: [
        {label: 'Độ cứng lò xo', value: '5,0', unit: 'N/m'},
        {label: 'Biên độ thả', value: '4', unit: 'cm'},
      ],
      conclusion: '$T^2/m \\approx 7{,}9$ s²/kg ở cả bốn lần đo, khớp với $4\\pi^2/k$.',
    },
    shortest: {
      title: 'Chu kì',
      measurements: ['Đo: $T = 2\\ \\text{s}$'],
      conclusion: 'Tần số 0,5 Hz.',
    },
    longest: {
      eyebrow: 'Thực hành 3 · Dòng điện không đổi',
      title: 'Kiểm nghiệm định luật Ohm cho điện trở',
      hypothesis: 'Cường độ dòng điện tỉ lệ thuận với hiệu điện thế.',
      formulaLatex: 'I = \\dfrac{U}{R}',
      dataTable: {
        columns: [
          {key: 'u', label: 'U', unit: 'V', align: 'right'},
          {key: 'i', label: 'I', unit: 'A', align: 'right'},
        ],
        rows: [
          {id: '1', cells: {u: '1,5', i: '0,125'}},
          {id: '2', cells: {u: '3,0', i: '0,250'}},
          {id: '3', cells: {u: '4,5', i: '0,375'}},
          {id: '4', cells: {u: '6,0', i: '0,500'}},
        ],
      },
      measurements: [
        {label: 'Giới hạn đo vôn kế', value: '10', unit: 'V'},
        {label: 'Giới hạn đo ampe kế', value: '0,6', unit: 'A'},
        {label: 'Điện trở cần đo', value: '12', unit: 'Ω'},
      ],
      conclusion: '$U/I = 12\\ \\Omega$ ở mọi lần đo: đồ thị $I$ theo $U$ là đoạn thẳng qua gốc tọa độ.',
    },
  },
  docs: {
    mdx: `<VideoPhysicsExperimentLabScene
  title="Chu kì"
  measurements={['Đo: $T = 2\\ \\text{s}$']}
  conclusion="Tần số 0,5 Hz."
/>`,
    jsx: `import {VideoPhysicsExperimentLabScene} from '@lib/video';

export const Example = () => (
  <VideoPhysicsExperimentLabScene
    title="Chu kì"
    measurements={['Đo: $T = 2\\ \\text{s}$']}
    conclusion="Tần số 0,5 Hz."
  />
);`,
  },
};
