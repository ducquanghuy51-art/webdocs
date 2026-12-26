import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const functionAnalysisProfile: TemplateProfile<'video', 'function-analysis'> = {
  id: 'function-analysis',
  medium: 'video',
  purposeVi: 'Người học đọc được chiều biến thiên và cực trị của hàm số từ bảng biến thiên.',
  rules: {enterFrames: 150, holdFrames: 60, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    formulaLatex: 'Công thức của hàm số (LaTeX không có dấu $).',
    domainLatex: 'Tập xác định (LaTeX).',
    keyPoints: 'Điểm đặc biệt: nhãn, giá trị, đơn vị.',
    variationTable: 'Bảng biến thiên: các mốc x, dấu đạo hàm, giá trị y.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 28, max: 48}},
    subtitle: {characters: {min: 0, ideal: 44, max: 70}},
    keyPoints: {items: {min: 1, ideal: 3, max: 4}, characters: {min: 2, ideal: 8, max: 8}},
  },
  overflow: {
    strategy: 'error',
    noteVi: 'Quá sức chứa thì báo lỗi nêu trường sai; bảng và công thức tự vừa bề rộng.',
  },
  focalPoint: {field: 'variationTable', reasonVi: 'Bảng biến thiên là kết quả của cả phép khảo sát; công thức chỉ là đầu vào.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Giải tích 12',
      title: 'Khảo sát hàm số bậc ba',
      formulaLatex: 'y = x^3 - 3x + 2',
      domainLatex: 'D = \\mathbb{R}',
      variationTable: {
        xValues: ['-∞', '-1', '1', '+∞'],
        derivativeSigns: ['+', '0', '-', '0', '+'],
        yValues: ['-∞', '4', '0', '+∞'],
      },
      keyPoints: [
        {label: 'Đạo hàm', value: "$y' = 3x^2 - 3$"},
        {label: 'Cực đại', value: '$(-1;\\,4)$'},
        {label: 'Cực tiểu', value: '$(1;\\,0)$'},
      ],
    },
    shortest: {
      title: 'Parabol',
      formulaLatex: 'y = x^2',
      variationTable: {xValues: ['-∞', '0', '+∞'], derivativeSigns: ['-', '0', '+'], yValues: ['+∞', '0', '+∞']},
    },
    longest: {
      eyebrow: 'Ví dụ 4.3 · Giải tích 12',
      title: 'Khảo sát hàm số phân thức bậc hai trên bậc nhất',
      formulaLatex: 'y = \\dfrac{x^2 - x + 1}{x - 1} = x + \\dfrac{1}{x - 1}',
      domainLatex: 'D = \\mathbb{R} \\setminus \\{1\\}',
      variationTable: {
        xValues: ['-∞', '0', '1', '2', '+∞'],
        derivativeSigns: ['+', '0', '-', '||', '-', '0', '+'],
        yValues: ['-∞', '-1', '-∞ || +∞', '3', '+∞'],
      },
      keyPoints: [
        {label: 'Đạo hàm', value: "$y' = \\dfrac{x(x-2)}{(x-1)^2}$"},
        {label: 'Cực đại', value: '$(0;\\,-1)$'},
        {label: 'Cực tiểu', value: '$(2;\\,3)$'},
        {label: 'Tiệm cận', value: '$x = 1$ và $y = x$'},
      ],
    },
  },
  docs: {
    mdx: `<VideoFunctionAnalysisScene
  title="Parabol"
  formulaLatex="y = x^2"
  variationTable={{xValues: ['-∞', '0', '+∞'], derivativeSigns: ['-', '0', '+'], yValues: ['+∞', '0', '+∞']}}
/>`,
    jsx: `import {VideoFunctionAnalysisScene} from '@lib/video';

export const Example = () => (
  <VideoFunctionAnalysisScene
    title="Parabol"
    formulaLatex="y = x^2"
    variationTable={{xValues: ['-∞', '0', '+∞'], derivativeSigns: ['-', '0', '+'], yValues: ['+∞', '0', '+∞']}}
  />
);`,
  },
};
