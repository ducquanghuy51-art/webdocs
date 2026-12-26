import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'process-framework'>;

export const processFrameworkSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Phương pháp nghiên cứu',
    title: 'Chu trình kiểm chứng một giả thuyết',
    stages: [
      { title: 'Đặt giả thuyết', detail: 'Nêu rõ biến thay đổi và biến giữ nguyên.' },
      { title: 'Dự đoán', detail: 'Tính trước kết quả nếu giả thuyết đúng.' },
      { title: 'Thí nghiệm', detail: 'Đo lặp lại và có mẫu đối chứng.' },
      { title: 'Đối chiếu', detail: 'So số đo với dự đoán, kể cả sai số.' },
    ],
    principle: { title: 'Nguyên tắc', detail: 'Mỗi lần chỉ thay đổi một biến độc lập.' },
    limitation: { title: 'Giới hạn', detail: 'Phù hợp dữ liệu chỉ cho thấy giả thuyết chưa bị bác bỏ.' },
  },
  shortest: { title: 'Đo đạc', stages: ['Cân', 'Đọc số'] },
  longest: {
    eyebrow: 'Kĩ thuật phần mềm · Giải thuật',
    sectionCode: 'Khung 1.4',
    title: 'Năm giai đoạn đi từ đề bài đến chương trình tin được',
    subtitle: 'Sai ở giai đoạn nào thì quay lại giai đoạn đó, không vá ở cuối',
    stages: [
      { title: 'Đặc tả', detail: 'Ghi rõ dữ liệu vào, kết quả ra và các ràng buộc.' },
      { title: 'Thiết kế', detail: 'Chọn cấu trúc dữ liệu và ý tưởng giải thuật.' },
      { title: 'Chứng minh', detail: 'Nêu bất biến và lí do vòng lặp luôn dừng.' },
      { title: 'Phân tích', detail: 'Ước lượng thời gian và bộ nhớ trong ca xấu nhất.' },
      { title: 'Kiểm thử', detail: 'Chạy ca biên, ca ngẫu nhiên, đối chiếu vét cạn.', emphasis: true },
    ],
    principle: { title: 'Nguyên tắc', detail: 'Viết bất biến trước khi viết vòng lặp, rồi kiểm lại từng bước theo bất biến đó.' },
    limitation: { title: 'Giới hạn', detail: 'Kiểm thử chỉ tìm ra lỗi, không chứng minh được chương trình không còn lỗi.' },
    footer: 'Các giai đoạn thường lặp lại vài vòng trước khi hoàn thiện.',
    source: 'Sách giáo khoa Tin học 11',
    sectionTag: 'CS · Quy trình',
  },
};
