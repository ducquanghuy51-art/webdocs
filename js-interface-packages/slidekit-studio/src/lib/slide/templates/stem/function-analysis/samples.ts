import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'function-analysis'>;

export const functionAnalysisSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Giải tích 12 · Khảo sát hàm số',
    sectionCode: 'Ví dụ 1.4',
    title: 'Chiều biến thiên và cực trị của hàm bậc ba',
    formulaParts: [{ latex: 'y = ' }, { latex: 'x^3', termId: 'cubic' }, { latex: ' - 3x', termId: 'linear' }, { latex: ' + 2', termId: 'constant' }],
    formulaTerms: [
      { id: 'cubic', symbolLatex: 'x^3', title: 'Số hạng dẫn', detail: 'Quyết định giới hạn ở hai đầu.', seriesIndex: 1 },
      { id: 'linear', symbolLatex: '-3x', title: 'Tạo cực trị', detail: 'y′ = 3x² − 3 đổi dấu tại ±1.', seriesIndex: 2 },
      { id: 'constant', symbolLatex: '2', title: 'Tung độ gốc', detail: 'Đồ thị cắt Oy tại (0; 2).', seriesIndex: 3 },
    ],
    variationTable: {
      xValues: ['-∞', '-1', '1', '+∞'],
      derivativeSigns: ['+', '0', '-', '0', '+'],
      yValues: ['-∞', '4', '0', '+∞'],
    },
  },
  shortest: {
    title: 'Parabol $y = x^2$',
    variationTable: { xValues: ['-∞', '0', '+∞'], derivativeSigns: ['-', '0', '+'], yValues: ['+∞', '0', '+∞'] },
  },
  longest: {
    eyebrow: 'Giải tích 12 · Hàm phân thức bậc hai trên bậc nhất',
    sectionCode: 'Ví dụ 4.3',
    equationNumber: '(4.3)',
    title: 'Khảo sát hàm số phân thức bậc hai có cực đại, cực tiểu',
    subtitle: 'Một tiệm cận đứng $x = 1$, một tiệm cận xiên $y = x$ và hai cực trị phân biệt',
    formulaParts: [{ latex: 'y = \\dfrac{x^2 - x + 1}{x - 1} = ', termId: 'whole' }, { latex: 'x', termId: 'slant' }, { latex: ' + ' }, { latex: '\\dfrac{1}{x - 1}', termId: 'pole' }],
    formulaTerms: [
      { id: 'whole', symbolLatex: 'y', title: 'Phân thức đã cho', detail: 'Tử bậc hai, mẫu bậc nhất nên chia được.' },
      { id: 'slant', symbolLatex: 'x', title: 'Tiệm cận xiên', detail: 'y − x → 0 khi x → ±∞.', seriesIndex: 1 },
      { id: 'pole', symbolLatex: '\\tfrac{1}{x - 1}', title: 'Tiệm cận đứng', detail: 'Không xác định tại x = 1.', seriesIndex: 2 },
    ],
    variationTable: {
      xValues: ['-∞', '0', '1', '2', '+∞'],
      derivativeSigns: ['+', '0', '-', '||', '-', '0', '+'],
      yValues: ['-∞', '-1', '-∞ || +∞', '3', '+∞'],
    },
    footer: 'Cực đại −1 nhỏ hơn cực tiểu 3: cực trị chỉ so với các điểm lân cận.',
    source: 'Đạo hàm: y′ = x(x − 2)/(x − 1)².',
  },
};
