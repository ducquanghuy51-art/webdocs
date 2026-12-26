import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const propertyAxiomsProfile: TemplateProfile<'video', 'property-axioms'> = {
  id: 'property-axioms',
  medium: 'video',
  purposeVi: 'Người học gọi tên được từng tiên đề hay tính chất và đọc được công thức của nó.',
  rules: {enterFrames: 124, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    axioms: 'Mỗi mục gồm latex (bắt buộc), title và hoặc detail. Hiện từng mục.',
    activeIndex: 'Chỉ số mục đang giảng, tính từ 0; các mục khác lùi về màu phụ.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 26, max: 34}},
    subtitle: {characters: {min: 8, ideal: 36, max: 44}},
    axioms: {items: {min: 2, ideal: 3, max: 6}, characters: {min: 4, ideal: 34, max: 40}},
  },
  overflow: {strategy: 'error', noteVi: 'Quá sáu mục thì chia thành hai cảnh, giữ nguyên số thứ tự bằng badge.'},
  focalPoint: {field: 'axioms', reasonVi: 'Công thức mang màu nhấn; tên và lời giải thích đỡ cho công thức.'},
  layout: 'grid',
  samples: {
    typical: {
      eyebrow: 'Xác suất 11',
      title: 'Ba tiên đề Kolmogorov',
      subtitle: 'Trên không gian mẫu $\\Omega$ với họ biến cố $\\mathcal{F}$',
      axioms: [
        {title: 'Không âm', latex: 'P(A) \\ge 0', detail: 'Đúng với mọi biến cố $A \\in \\mathcal{F}$.'},
        {title: 'Chuẩn hóa', latex: 'P(\\Omega) = 1', detail: 'Biến cố chắc chắn có xác suất bằng $1$.'},
        {
          title: 'Cộng tính đếm được',
          latex: 'P\\Big(\\bigcup_{i=1}^{\\infty} A_i\\Big) = \\sum_{i=1}^{\\infty} P(A_i)',
          detail: 'Khi các biến cố $A_i$ đôi một xung khắc.',
        },
      ],
    },
    shortest: {
      title: 'Lũy thừa',
      axioms: [
        {title: 'Tích', latex: 'a^m a^n = a^{m+n}'},
        {title: 'Bậc', latex: '(a^m)^n = a^{mn}'},
      ],
    },
    longest: {
      eyebrow: 'Đại số tuyến tính',
      title: 'Không gian vectơ: phép nhân với số',
      subtitle: 'Với mọi vectơ $u, v \\in V$ và mọi số thực $\\alpha, \\beta$ cho trước',
      axioms: [
        {title: 'Có vectơ không', latex: '\\exists\\,0:\\; u + 0 = u', detail: 'Vectơ $0$ dùng chung cho mọi $u$.'},
        {title: 'Có vectơ đối', latex: 'u + (-u) = 0', detail: 'Nhờ đó định nghĩa được phép trừ.'},
        {title: 'Phân phối theo vectơ', latex: '\\alpha(u+v) = \\alpha u + \\alpha v', detail: 'Số nhân vào từng vectơ.'},
        {title: 'Phân phối theo số', latex: '(\\alpha+\\beta)u = \\alpha u + \\beta u', detail: 'Vectơ nhân với từng số.'},
        {title: 'Kết hợp với số', latex: '\\alpha(\\beta u) = (\\alpha\\beta)u', detail: 'Nhân hai lần bằng nhân một lần với tích.'},
        {title: 'Phần tử đơn vị', latex: '1u = u', detail: 'Số $1$ giữ nguyên mọi vectơ.'},
      ],
    },
  },
  docs: {
    mdx: `<VideoPropertyAxiomsScene
  title="Lũy thừa"
  axioms={[{title: 'Tích', latex: 'a^m a^n = a^{m+n}'}, {title: 'Bậc', latex: '(a^m)^n = a^{mn}'}]}
/>`,
    jsx: `import {VideoPropertyAxiomsScene} from '@lib/video';

export const Example = () => (
  <VideoPropertyAxiomsScene
    title="Lũy thừa"
    axioms={[
      {title: 'Tích', latex: 'a^m a^n = a^{m+n}', detail: 'Cùng cơ số thì cộng số mũ.'},
      {title: 'Bậc', latex: '(a^m)^n = a^{mn}', detail: 'Lũy thừa của lũy thừa thì nhân số mũ.'},
    ]}
  />
);`,
  },
};
