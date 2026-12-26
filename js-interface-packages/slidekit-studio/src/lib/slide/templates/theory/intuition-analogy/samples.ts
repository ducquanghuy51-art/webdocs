import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'intuition-analogy'>;

export const intuitionAnalogySamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Trực giác · Giải tích',
    title: 'Vận tốc tức thời',
    analogy: {
      title: 'Đồng hồ tốc độ trên xe',
      detail: 'Vận tốc trung bình chỉ nói cả chuyến đi nhanh hay chậm. Kim đồng hồ cho biết xe nhanh bao nhiêu ==ngay lúc này==.',
    },
    concept: { title: 'Đạo hàm của quãng đường', detail: 'Thu khoảng thời gian đo $h$ quanh $t_0$ về gần $0$ rồi lấy giới hạn.' },
    formulaLatex: "v(t_0) = \\lim_{h \\to 0} \\dfrac{s(t_0+h) - s(t_0)}{h}",
    mappings: [
      { intuition: 'Số trên cột mốc', concept: 'Quãng đường $s(t)$' },
      { intuition: 'Bấm giờ thật ngắn', concept: 'Số gia $h \\to 0$' },
      { intuition: 'Số chỉ của kim tốc độ', concept: "Đạo hàm $s'(t_0)$" },
    ],
  },
  shortest: { title: 'Dòng điện', analogy: 'Như nước chảy trong ống.', concept: 'Dòng điện tích chuyển có hướng.' },
  longest: {
    eyebrow: 'Trực giác · Phương pháp chứng minh',
    sectionCode: 'Bài 3.1',
    title: 'Quy nạp toán học và hàng quân domino',
    subtitle: 'Vì sao hai bước kiểm tra đủ để kết luận cho vô hạn số tự nhiên',
    analogy: {
      title: 'Hàng quân domino dài vô tận',
      detail: 'Quân đầu tiên bị đẩy đổ, và cứ mỗi quân đổ lại làm quân ngay sau nó đổ theo. Khi đó không quân nào đứng lại được, dù ở xa đến đâu.',
    },
    concept: {
      title: 'Nguyên lí quy nạp',
      detail: 'Nếu $P(n_0)$ đúng, và với mọi $k \\ge n_0$ từ $P(k)$ suy ra được $P(k+1)$, thì $P(n)$ đúng với mọi $n \\ge n_0$.',
    },
    formulaLatex: 'P(n_0) \\wedge \\forall k \\ge n_0\\,\\bigl(P(k) \\Rightarrow P(k+1)\\bigr) \\Rightarrow \\forall n \\ge n_0\\; P(n)',
    mappings: [
      { intuition: 'Đẩy đổ quân đầu tiên', concept: 'Bước cơ sở: kiểm tra $P(n_0)$' },
      { intuition: 'Quân trước đổ làm quân sau đổ', concept: 'Bước quy nạp: từ $k$ sang $k+1$' },
      { intuition: 'Mọi quân lần lượt đổ', concept: '$P(n)$ đúng với mọi $n \\ge n_0$' },
    ],
    source: 'Hình ảnh domino chỉ để gợi ý, không thay cho chứng minh',
    sectionTag: 'Toán · Lôgic',
  },
};
