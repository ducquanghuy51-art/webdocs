import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const workedExampleProfile: TemplateProfile<'video', 'worked-example'> = {
  id: 'worked-example',
  medium: 'video',
  purposeVi: 'Giải trọn một bài toán mẫu: đọc đề, chọn hướng, làm từng bước và chốt đáp số.',
  rules: {enterFrames: 204, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    problem: 'Đề bài đầy đủ số liệu. Công thức viết trong $…$.',
    strategy: 'Ý tưởng giải trong một, hai câu.',
    steps: 'Các bước tính: `title`, `latex`, `detail`.',
    answer: 'Đáp số kèm đơn vị.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 26, max: 32}},
    subtitle: {characters: {min: 8, ideal: 36, max: 52}},
    problem: {characters: {min: 20, ideal: 100, max: 150}},
    strategy: {characters: {min: 8, ideal: 50, max: 80}},
    steps: {items: {min: 1, ideal: 3, max: 3}, characters: {min: 8, ideal: 22, max: 24}},
    answer: {characters: {min: 3, ideal: 30, max: 52}},
  },
  overflow: {strategy: 'error', noteVi: 'Bài nhiều hơn ba bước thì tách lời giải sang cảnh biến đổi từng bước.'},
  focalPoint: {field: 'answer', reasonVi: 'Đáp số khép lại bài toán và là chỗ người xem đối chiếu bài làm.'},
  layout: 'split',
  samples: {
    typical: {
      eyebrow: 'Xác suất 12',
      title: 'Xét nghiệm dương tính',
      problem:
        'Một bệnh có tỉ lệ mắc 1%. Xét nghiệm có độ nhạy 99% và tỉ lệ dương tính giả 2%. Người có kết quả dương tính mắc bệnh với xác suất bao nhiêu?',
      strategy: 'Tính xác suất dương tính trên cả dân số rồi dùng công thức Bayes.',
      steps: [
        {title: 'Xác suất dương tính', latex: 'P(+) = 0{,}01 \\cdot 0{,}99 + 0{,}99 \\cdot 0{,}02 = 0{,}0297'},
        {title: 'Công thức Bayes', latex: 'P(B \\mid +) = \\frac{0{,}01 \\cdot 0{,}99}{0{,}0297}'},
        {title: 'Rút gọn', latex: 'P(B \\mid +) = \\frac{0{,}0099}{0{,}0297} = \\frac{1}{3}'},
      ],
      answer: 'Chỉ khoảng 33,3% người dương tính mắc bệnh.',
    },
    shortest: {
      title: 'Vận tốc',
      problem: 'Đi 100 m trong 20 s thì vận tốc là bao nhiêu?',
      answer: '5 m/s',
    },
    longest: {
      eyebrow: 'Vật lí 10, chuyển động biến đổi đều',
      title: 'Quãng đường phanh của một ô tô',
      subtitle: 'Vì sao đi nhanh gấp đôi thì phanh dài gấp bốn',
      problem:
        'Một ô tô đang chạy 72 km/h thì hãm phanh, chuyển động chậm dần đều với gia tốc có độ lớn 5 m/s². Tính thời gian và quãng đường đến khi dừng.',
      strategy: 'Đổi đơn vị trước, rồi dùng hai công thức của chuyển động biến đổi đều.',
      steps: [
        {title: 'Đổi đơn vị vận tốc', latex: 'v_0 = 72\\,\\text{km/h} = 20\\,\\text{m/s}'},
        {title: 'Thời gian đến khi dừng', latex: 't = \\frac{v_0}{a} = \\frac{20}{5} = 4\\,\\text{s}'},
        {title: 'Quãng đường phanh', latex: 's = \\frac{v_0^2}{2a} = \\frac{400}{10} = 40\\,\\text{m}'},
      ],
      answer: 'Xe dừng sau 4 s và đi thêm 40 m kể từ lúc phanh.',
    },
  },
  docs: {
    mdx: `<VideoWorkedExampleScene
  title="Tính vận tốc"
  problem="Đi 100 m trong 20 s thì vận tốc là bao nhiêu?"
  answer="5 m/s"
/>`,
    jsx: `import {VideoWorkedExampleScene} from '@lib/video';

export const Example = () => (
  <VideoWorkedExampleScene
    title="Diện tích hình tròn"
    problem="Tính diện tích hình tròn bán kính 3 cm."
    steps={[{title: 'Thay vào công thức', latex: 'S = \\\\pi r^2 = 9\\\\pi'}]}
    answer="$9\\\\pi \\\\approx 28{,}3$ cm²"
  />
);`,
  },
};
