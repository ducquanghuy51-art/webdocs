import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'agenda-roadmap'>;

export const agendaRoadmapSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Thuật toán · Tính đúng đắn',
    title: 'Lộ trình bài bất biến vòng lặp',
    subtitle: 'Bốn chặng để chứng minh một vòng lặp đúng',
    durationLabel: 'Tổng thời lượng 90 phút',
    agenda: [
      { title: 'Trực giác về đại lượng không đổi', durationLabel: '15 phút' },
      { title: 'Phát biểu bất biến', detail: 'Khởi tạo, duy trì và kết thúc', durationLabel: '25 phút' },
      { title: 'Tìm kiếm nhị phân', detail: 'Giá trị cần tìm không bị loại mất', durationLabel: '30 phút', emphasis: true },
      { title: 'Bài tập và tổng kết', durationLabel: '20 phút' },
    ],
  },
  shortest: { title: 'Ôn tập', agenda: ['Lý thuyết', 'Bài tập'] },
  longest: {
    eyebrow: 'Chuyên đề 4 · Xác suất',
    sectionCode: 'XS-04',
    title: 'Lộ trình chuyên đề xác suất có điều kiện và Bayes',
    subtitle: 'Từ không gian mẫu đến bài toán chẩn đoán',
    durationLabel: 'Tổng thời lượng 210 phút',
    agenda: [
      { title: 'Ôn lại không gian mẫu và biến cố', durationLabel: '20 phút' },
      { title: 'Xác suất có điều kiện', detail: 'Thu hẹp không gian mẫu khi đã biết một biến cố', durationLabel: '35 phút' },
      { title: 'Quy tắc nhân và sơ đồ cây', detail: 'Nhân dọc nhánh, cộng giữa các nhánh', durationLabel: '30 phút' },
      { title: 'Công thức xác suất toàn phần', durationLabel: '40 phút' },
      { title: 'Định lý Bayes', detail: 'Đi từ $P(B \\mid A)$ đến $P(A \\mid B)$', durationLabel: '40 phút', emphasis: true },
      { title: 'Bài toán chẩn đoán bệnh', detail: 'Vì sao dương tính chưa đủ để kết luận', durationLabel: '45 phút' },
    ],
    footer: 'Thời lượng tính cho lớp học; tự đọc có thể lâu hơn.',
    sectionTag: 'Toán · Xác suất',
  },
};
