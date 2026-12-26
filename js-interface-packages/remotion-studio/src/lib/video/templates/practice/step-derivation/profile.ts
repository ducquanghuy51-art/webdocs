import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const stepDerivationProfile: TemplateProfile<'video', 'step-derivation'> = {
  id: 'step-derivation',
  medium: 'video',
  purposeVi: 'Biến đổi một biểu thức hay một lập luận qua từng bước để người xem thấy kết quả từ đâu ra.',
  rules: {enterFrames: 179, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    steps:
      'Từng bước theo thứ tự: `title` nói bước làm gì, `latex` là biểu thức sau bước đó, `detail` nêu lý do.',
    conclusion: 'Câu chốt của cả chuỗi. Viết công thức ngắn trong $…$.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 26, max: 34}},
    subtitle: {characters: {min: 8, ideal: 36, max: 44}},
    steps: {items: {min: 2, ideal: 3, max: 4}, characters: {min: 3, ideal: 22, max: 24}},
    conclusion: {characters: {min: 7, ideal: 50, max: 54}},
  },
  overflow: {strategy: 'error', noteVi: 'Quá bốn bước thì tách thành hai cảnh nối tiếp.'},
  focalPoint: {field: 'conclusion', reasonVi: 'Mọi bước đều dẫn tới kết quả cuối; đó là điều cần nhớ.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Đại số 10',
      title: 'Công thức nghiệm bậc hai',
      steps: [
        {title: 'Chia hai vế cho $a$', latex: 'x^2 + \\frac{b}{a}x = -\\frac{c}{a}'},
        {title: 'Thêm cho đủ bình phương', latex: '\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}'},
        {title: 'Khai căn hai vế', detail: 'khi $\\Delta = b^2 - 4ac \\ge 0$', latex: 'x + \\frac{b}{2a} = \\pm\\frac{\\sqrt{\\Delta}}{2a}'},
      ],
      conclusion: '$x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ với $a \\ne 0$, $\\Delta \\ge 0$',
    },
    shortest: {
      title: 'Rút gọn',
      steps: [{title: 'Gộp', latex: '2x + 3x = (2 + 3)x'}, {title: 'Cộng', latex: '(2 + 3)x = 5x'}],
    },
    longest: {
      eyebrow: 'Giải tích 11, quy tắc tính đạo hàm',
      title: 'Đạo hàm của một tích hai hàm số',
      subtitle: 'Thêm rồi bớt một hạng tử để tách giới hạn',
      steps: [
        {title: 'Lập tỉ số số gia', latex: '\\frac{u(x+h)v(x+h) - u(x)v(x)}{h}'},
        {title: 'Thêm và bớt $u(x)v(x+h)$', latex: '\\frac{u(x+h)-u(x)}{h}v(x+h) + u(x)\\frac{v(x+h)-v(x)}{h}'},
        {title: 'Qua giới hạn khi $h \\to 0$', detail: 'vì $v$ liên tục tại $x$ nên $v(x+h) \\to v(x)$', latex: "u'(x)\\,v(x) + u(x)\\,v'(x)"},
        {title: 'Kiểm với $u = v = x$', latex: "(x^2)' = 1 \\cdot x + x \\cdot 1 = 2x"},
      ],
      conclusion: "Đạo hàm của tích: $(uv)' = u'v + uv'$, không phải tích hai đạo hàm.",
    },
  },
  docs: {
    mdx: `<VideoStepDerivationScene
  title="Rút gọn biểu thức"
  steps={[{title: 'Đặt nhân tử chung', latex: '2x + 3x = (2 + 3)x'}, {title: 'Cộng hệ số', latex: '5x'}]}
  conclusion="$2x + 3x = 5x$"
/>`,
    jsx: `import {VideoStepDerivationScene} from '@lib/video';

export const Example = () => (
  <VideoStepDerivationScene
    title="Giải phương trình bậc nhất"
    steps={[
      {title: 'Chuyển 3 sang vế phải', latex: '2x = 7 - 3'},
      {title: 'Chia hai vế cho 2', latex: 'x = 2'},
    ]}
    conclusion="Phương trình $2x + 3 = 7$ có nghiệm $x = 2$."
  />
);`,
  },
};
