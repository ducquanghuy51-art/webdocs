import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'lesson-intro'>;

export const lessonIntroSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Ứng dụng đạo hàm',
    lessonNumber: 'Bài 1',
    title: 'Tính đơn điệu của hàm số',
    subtitle: 'Đọc chiều biến thiên từ dấu của đạo hàm',
    courseLabel: 'Giải tích 12',
    instructor: 'Tổ Toán',
    durationLabel: '2 tiết · 90 phút',
    objectives: [
      "Liên hệ dấu của $f'(x)$ với tính đơn điệu",
      'Lập bảng biến thiên của hàm số bậc ba',
      'Chỉ ra khoảng đồng biến, nghịch biến và cực trị',
    ],
  },
  shortest: { title: 'Tập con', objectives: ['Nêu được định nghĩa tập con'] },
  longest: {
    eyebrow: 'Chủ đề 3 · Động lực học',
    sectionCode: 'VL10-03',
    lessonNumber: 'Bài 10',
    title: 'Ba định luật Newton và phương pháp phân tích lực',
    subtitle: 'Từ chuyển động hằng ngày đến phương trình động lực học',
    courseLabel: 'Vật lý 10 · Chuyên đề',
    subject: 'Cơ học chất điểm',
    level: 'Nâng cao',
    instructor: 'Tổ Vật lý và nhóm chuyên đề',
    durationLabel: '4 tiết · 180 phút',
    objectives: [
      'Phát biểu ba định luật Newton, nêu rõ hệ quy chiếu quán tính',
      'Phân biệt cặp lực cân bằng với cặp lực và phản lực',
      'Vẽ giản đồ vật tự do, chọn hệ trục toạ độ thuận lợi',
      'Viết $\\sum \\vec{F} = m\\vec{a}$ và tính gia tốc trên mặt nghiêng',
    ],
    footer: 'Lấy g = 9,8 m/s² khi tính số.',
    source: 'Vật lí 10, chương Động lực học',
    sectionTag: 'Vật lý · Cơ học',
  },
};
