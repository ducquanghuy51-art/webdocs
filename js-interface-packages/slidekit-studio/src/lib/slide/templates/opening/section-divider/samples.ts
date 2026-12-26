import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'section-divider'>;

export const sectionDividerSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Phần tiếp theo',
    sectionNumber: '2',
    title: 'Bất biến vòng lặp',
    lead: 'Từ việc chạy thử vài đầu vào sang một lập luận bảo đảm thuật toán đúng với mọi đầu vào.',
    courseLabel: 'Thuật toán cơ bản',
    durationLabel: '25 phút',
  },
  shortest: { title: 'Số phức', sectionNumber: '4' },
  longest: {
    eyebrow: 'Dung dịch và cân bằng ion',
    sectionCode: 'HH11-12',
    sectionNumber: '12.10',
    title: 'Chuẩn độ acid yếu bằng base mạnh và chọn chất chỉ thị',
    subtitle: 'Vì sao điểm tương đương không nằm ở pH bằng 7',
    lead: 'Phần trước đã tính pH của dung dịch đệm. Phần này ghép các phép tính thành cả đường cong chuẩn độ, tính bước nhảy pH rồi chọn chất chỉ thị phù hợp.',
    courseLabel: 'Hóa học 11 · Chuyên đề',
    durationLabel: '45 phút · 1 tiết',
    footer: 'Mọi giá trị pH ứng với nhiệt độ 25 °C.',
    sectionTag: 'Hóa học · Dung dịch',
  },
};
