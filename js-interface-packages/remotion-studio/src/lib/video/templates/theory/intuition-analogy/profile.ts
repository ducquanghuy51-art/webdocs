import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const intuitionAnalogyProfile: TemplateProfile<'video', 'intuition-analogy'> = {
  id: 'intuition-analogy',
  medium: 'video',
  purposeVi: 'Người học bám vào một hình ảnh quen thuộc để hiểu khái niệm chính thức và biết phần nào ứng với phần nào.',
  rules: {enterFrames: 180, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    analogy: 'Hình ảnh quen thuộc: một chuỗi, hoặc title và detail. Hiện trước tiên.',
    concept: 'Khái niệm chính thức: một chuỗi, hoặc title và detail. Công thức viết trong $…$.',
    mappings: 'Các cặp đối chiếu từ trực giác sang khái niệm, hiện từng cặp.',
    visual: 'Hình minh họa đặt cạnh hai phần ở khổ ngang, bên dưới ở khổ dọc.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 24, max: 40}},
    subtitle: {characters: {min: 8, ideal: 40, max: 50}},
    analogy: {characters: {min: 12, ideal: 105, max: 105}},
    concept: {characters: {min: 31, ideal: 60, max: 60}},
    mappings: {items: {min: 1, ideal: 3, max: 3}, characters: {min: 6, ideal: 24, max: 29}},
  },
  overflow: {strategy: 'error', noteVi: 'Trong sức chứa, cảnh tự thu cho vừa khung. Vượt sức chứa thì tách sang cảnh sau.'},
  focalPoint: {field: 'concept', reasonVi: 'Hình ảnh chỉ là đường dẫn; khái niệm chính thức là thứ cần nhớ nên mang màu nhấn.'},
  layout: 'comparison',
  samples: {
    typical: {
      eyebrow: 'Giải tích 11',
      title: 'Vận tốc tức thời',
      analogy: {
        title: 'Kim đồng hồ tốc độ',
        detail: 'Vận tốc trung bình nói về cả chuyến đi. Kim đồng hồ cho biết xe nhanh bao nhiêu ==ngay lúc này==.',
      },
      concept: {
        title: 'Đạo hàm của quãng đường',
        detail: "Thu khoảng đo $h$ về gần $0$: $v(t_0) = s'(t_0)$ là giới hạn của $\\frac{s(t_0+h) - s(t_0)}{h}$.",
      },
      mappings: [
        {intuition: 'Số trên cột mốc', concept: 'Quãng đường $s(t)$'},
        {intuition: 'Bấm giờ thật ngắn', concept: 'Số gia $h \\to 0$'},
        {intuition: 'Số chỉ của kim tốc độ', concept: "Đạo hàm $s'(t_0)$"},
      ],
    },
    shortest: {title: 'Dòng điện', analogy: 'Như nước chảy trong ống.', concept: 'Dòng điện tích chuyển có hướng.'},
    longest: {
      eyebrow: 'Phương pháp chứng minh',
      title: 'Quy nạp toán học và hàng quân domino',
      subtitle: 'Vì sao hai bước kiểm tra đủ cho vô hạn số tự nhiên',
      analogy: {
        title: 'Hàng quân domino dài vô tận',
        detail: 'Quân đầu bị đẩy đổ, và cứ mỗi quân đổ lại làm quân ngay sau đổ theo. Khi đó không quân nào đứng lại được.',
      },
      concept: {
        title: 'Nguyên lí quy nạp',
        detail: 'Nếu $P(n_0)$ đúng, và với mọi $k \\ge n_0$ từ $P(k)$ suy ra được $P(k+1)$, thì $P(n)$ đúng với mọi $n \\ge n_0$.',
      },
      mappings: [
        {intuition: 'Đẩy đổ quân đầu tiên', concept: 'Bước cơ sở: kiểm tra $P(n_0)$'},
        {intuition: 'Quân trước đổ làm quân sau đổ', concept: 'Bước quy nạp: từ $k$ sang $k+1$'},
        {intuition: 'Mọi quân lần lượt đổ', concept: '$P(n)$ đúng với mọi $n \\ge n_0$'},
      ],
    },
  },
  docs: {
    mdx: `<VideoIntuitionAnalogyScene
  title="Dòng điện"
  analogy="Như nước chảy trong ống."
  concept="Dòng điện tích chuyển có hướng."
/>`,
    jsx: `import {VideoIntuitionAnalogyScene} from '@lib/video';

export const Example = () => (
  <VideoIntuitionAnalogyScene
    title="Dòng điện"
    analogy={{title: 'Nước chảy trong ống', detail: 'Lượng nước qua một tiết diện mỗi giây.'}}
    concept={{title: 'Cường độ dòng điện', detail: '$I = \\\\frac{q}{t}$ là điện lượng qua tiết diện trong một giây.'}}
    mappings={[{intuition: 'Lượng nước', concept: 'Điện lượng $q$'}]}
  />
);`,
  },
};
