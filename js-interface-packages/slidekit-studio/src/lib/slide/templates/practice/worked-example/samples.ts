import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'worked-example'>;

export const workedExampleSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Ví dụ mẫu · Xác suất',
    title: 'Xét nghiệm dương tính, khả năng mắc bệnh?',
    problem: 'Bệnh có tỉ lệ $1\\%$. Xét nghiệm phát hiện đúng $99\\%$ người bệnh và báo nhầm $2\\%$ người khỏe. Tính $P(B \\mid +)$.',
    strategy: { title: 'Hướng giải', detail: 'Tính xác suất dương tính toàn phần rồi dùng công thức Bayes.' },
    steps: [
      { title: 'Xác suất dương tính', latex: 'P(+) = 0{,}01 \\cdot 0{,}99 + 0{,}99 \\cdot 0{,}02 = 0{,}0297' },
      { title: 'Công thức Bayes', latex: 'P(B \\mid +) = \\dfrac{0{,}01 \\cdot 0{,}99}{0{,}0297} = \\dfrac{1}{3}' },
    ],
    answer: '$P(B \\mid +) = \\dfrac{1}{3} \\approx 33{,}3\\%$',
    insight: 'Bệnh hiếm nên phần lớn ca dương tính là báo nhầm.',
  },
  shortest: { title: 'Tỉ số phần trăm', problem: 'Tính $25\\%$ của $80$.', answer: '$20$' },
  longest: {
    eyebrow: 'Ví dụ mẫu · Cơ học',
    sectionCode: 'Bài 2.4',
    title: 'Vật ném ngang từ độ cao 45 m: bay bao xa, bao lâu?',
    problem: 'Ném ngang một vật từ độ cao $45\\,\\mathrm{m}$ với tốc độ $20\\,\\mathrm{m/s}$. Lấy $g = 10\\,\\mathrm{m/s^2}$, bỏ qua lực cản. Tìm thời gian bay, tầm xa và tốc độ chạm đất.',
    givenLatex: 'h = 45\\,\\mathrm{m},\\; v_0 = 20\\,\\mathrm{m/s}',
    strategy: { title: 'Hướng giải', detail: 'Tách chuyển động theo phương ngang (đều) và phương đứng (rơi tự do).' },
    steps: [
      { title: 'Thời gian bay', latex: 't = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{90}{10}} = 3\\,\\mathrm{s}' },
      { title: 'Tầm xa', latex: 'L = v_0 t = 20 \\cdot 3 = 60\\,\\mathrm{m}' },
      { title: 'Vận tốc đứng', latex: 'v_y = g t = 30\\,\\mathrm{m/s}' },
      { title: 'Tốc độ khi vật chạm đất', latex: 'v = \\sqrt{20^2 + 30^2} \\approx 36{,}1\\,\\mathrm{m/s}' },
    ],
    answer: '$t = 3\\,\\mathrm{s}$, $L = 60\\,\\mathrm{m}$, $v \\approx 36{,}1\\,\\mathrm{m/s}$',
    insight: 'Vận tốc đầu càng lớn thì vật bay càng xa, nhưng thời gian rơi không đổi.',
    source: 'Vật lí 10, chuyển động ném',
    sectionTag: 'Vật lí · Động học',
  },
};
