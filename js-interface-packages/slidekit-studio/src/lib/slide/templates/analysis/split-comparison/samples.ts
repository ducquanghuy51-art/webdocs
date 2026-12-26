import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'split-comparison'>;

export const splitComparisonSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Giải thuật đồ thị · Đối chiếu',
    title: 'Duyệt theo chiều rộng và chiều sâu',
    left: { title: 'BFS', detail: 'Mở rộng từng lớp quanh đỉnh gốc' },
    right: { title: 'DFS', detail: 'Đi hết một nhánh rồi quay lui' },
    rows: [
      { criterion: 'Cấu trúc dữ liệu', left: 'Hàng đợi (vào trước, ra trước)', right: 'Ngăn xếp hoặc đệ quy' },
      { criterion: 'Đường đi ít cạnh nhất', left: 'Luôn tìm được', right: 'Không bảo đảm' },
      { criterion: 'Thời gian', left: '$O(V + E)$', right: '$O(V + E)$' },
      { criterion: 'Ứng dụng', left: 'Tìm đường ngắn nhất không trọng số', right: 'Sắp xếp tô pô, phát hiện chu trình' },
    ],
    verdict: 'Cùng độ phức tạp thời gian; khác nhau ở thứ tự thăm đỉnh.',
  },
  shortest: {
    title: 'Chẵn, lẻ',
    left: 'Số chẵn',
    right: 'Số lẻ',
    rows: [
      { criterion: 'Dạng', left: '$2k$', right: '$2k+1$' },
      { criterion: 'Ví dụ', left: '$4$', right: '$7$' },
    ],
  },
  longest: {
    eyebrow: 'Hóa học 10 · Liên kết hóa học',
    sectionCode: 'Bảng 3.2',
    title: 'Liên kết ion và liên kết cộng hóa trị có gì khác nhau?',
    subtitle: 'Đối chiếu theo cách hình thành, loại hạt và tính chất chất tạo thành',
    left: { title: 'Liên kết ion', detail: 'Lực hút tĩnh điện giữa hai ion trái dấu' },
    right: { title: 'Liên kết cộng hóa trị', detail: 'Hai nguyên tử dùng chung cặp electron' },
    rows: [
      { criterion: 'Cách hình thành', left: 'Nhường và nhận electron tạo ion', right: 'Góp chung một hay nhiều cặp electron' },
      { criterion: 'Thường gặp giữa', left: 'Kim loại điển hình và phi kim điển hình', right: 'Các nguyên tử phi kim với nhau' },
      { criterion: 'Trạng thái thường', left: 'Tinh thể rắn ở điều kiện thường', right: 'Có thể là khí, lỏng hoặc rắn' },
      { criterion: 'Nhiệt độ nóng chảy', left: 'Thường cao', right: 'Tinh thể phân tử: thường thấp' },
      { criterion: 'Dẫn điện', left: 'Dẫn khi nóng chảy hoặc tan trong nước', right: 'Chất không phân li thì không dẫn điện' },
    ],
    verdict: 'Ranh giới không tuyệt đối: hiệu độ âm điện càng lớn, liên kết càng mang tính ion.',
    footer: 'Kim cương là tinh thể nguyên tử nên nóng chảy ở nhiệt độ rất cao.',
    source: 'Sách giáo khoa Hóa học 10',
    sectionTag: 'Hóa · Liên kết',
  },
};
