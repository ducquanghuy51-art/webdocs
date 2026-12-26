import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'physics-force-diagram'>;

export const physicsForceDiagramSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Vật lý 10 · Động lực học',
    sectionCode: 'Bài 2.3',
    title: 'Vật trượt trên mặt phẳng nghiêng',
    quantities: [
      { symbolLatex: 'm', meaning: 'Khối lượng', value: '5,0', unit: 'kg' },
      { symbolLatex: '\\alpha', meaning: 'Góc nghiêng', value: '30°' },
      { symbolLatex: '\\mu', meaning: 'Hệ số ma sát trượt', value: '0,20' },
      { symbolLatex: 'a', meaning: 'Gia tốc', value: '3,20', unit: 'm/s²' },
    ],
    forceDiagram: {
      bodyLabel: 'm = 5,0 kg',
      inclineAngleDeg: 30,
      vectors: [
        { label: 'Phản lực', symbolLatex: 'N', angleDeg: 120, magnitude: 42.44, valueLabel: '42,4', unit: 'N', tone: 'info' },
        { label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 49, valueLabel: '49,0', unit: 'N', tone: 'danger' },
        { label: 'Lực ma sát trượt', symbolLatex: 'F_{\\text{ms}}', angleDeg: 30, magnitude: 8.49, valueLabel: '8,5', unit: 'N', tone: 'warning' },
        { label: 'Gia tốc', symbolLatex: 'a', angleDeg: 210, magnitude: 3.2, valueLabel: '3,20', unit: 'm/s²', tone: 'success' },
      ],
    },
    figureCaption: 'Lấy $g = 9{,}8\\ \\text{m/s}^2$; gia tốc vẽ nét gạch vì không phải là lực.',
    steps: ['$N = mg\\cos\\alpha$', '$a = g(\\sin\\alpha - \\mu\\cos\\alpha)$'],
  },
  shortest: {
    title: 'Vật nằm yên',
    quantities: ['$P = N$, $a = 0$'],
    forceDiagram: {
      vectors: [
        { label: 'Phản lực', symbolLatex: 'N', angleDeg: 90, magnitude: 19.6, unit: 'N' },
        { label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 19.6, unit: 'N' },
      ],
    },
  },
  longest: {
    eyebrow: 'Vật lý 10 · Cân bằng của vật trên mặt nghiêng',
    sectionCode: 'Bài toán 2.4',
    title: 'Thùng hàng nằm yên trên tấm ván đặt nghiêng góc 20°',
    subtitle: 'Ma sát nghỉ cân bằng thành phần trọng lực dọc theo mặt nghiêng',
    quantities: [
      { symbolLatex: 'm', meaning: 'Khối lượng thùng hàng', value: '12', unit: 'kg' },
      { symbolLatex: '\\alpha', meaning: 'Góc nghiêng của tấm ván', value: '20°' },
      { symbolLatex: '\\mu_n', meaning: 'Hệ số ma sát nghỉ cực đại', value: '0,50' },
      { symbolLatex: 'P', meaning: 'Trọng lượng $mg$', value: '117,6', unit: 'N' },
      { symbolLatex: 'N', meaning: 'Phản lực vuông góc', value: '110,5', unit: 'N' },
      '$F_{\\text{msn}} = P\\sin\\alpha \\approx 40{,}2\\ \\text{N} < \\mu_n N$',
    ],
    forceDiagram: {
      bodyLabel: 'm = 12 kg',
      inclineAngleDeg: 20,
      vectors: [
        { label: 'Phản lực', symbolLatex: 'N', angleDeg: 110, magnitude: 110.51, valueLabel: '110,5', unit: 'N', tone: 'info' },
        { label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 117.6, valueLabel: '117,6', unit: 'N', tone: 'danger' },
        { label: 'Lực ma sát nghỉ', symbolLatex: 'F_{\\text{msn}}', angleDeg: 20, magnitude: 40.22, valueLabel: '40,2', unit: 'N', tone: 'warning' },
      ],
    },
    figureCaption: 'Vật chỉ trượt khi $\\tan\\alpha > \\mu_n$, tức $\\alpha$ lớn hơn khoảng $26{,}6°$.',
    steps: ['Chọn trục dọc mặt nghiêng và trục vuông góc', '$F_{\\text{msn}} = P\\sin\\alpha$', '$N = P\\cos\\alpha$'],
    source: 'Lấy g = 9,8 m/s².',
  },
};
