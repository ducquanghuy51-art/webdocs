import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'timeline-evolution'>;

export const timelineEvolutionSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Lịch sử khoa học máy tính',
    title: 'Bốn cột mốc của lí thuyết tính toán',
    milestones: [
      { time: '1936', title: 'Máy Turing', detail: 'Chứng minh bài toán dừng không giải được.' },
      { time: '1948', title: 'Shannon', detail: 'Lí thuyết thông tin và entropy.' },
      { time: '1971', title: 'Cook và Levin', detail: 'SAT là bài toán NP-đầy đủ.' },
      { time: '1994', title: 'Shor', detail: 'Thuật toán lượng tử phân tích thừa số.', emphasis: true },
    ],
  },
  shortest: {
    title: 'Cơ học',
    milestones: [
      { time: '1687', title: 'Newton' },
      { time: '1905', title: 'Einstein' },
    ],
  },
  longest: {
    eyebrow: 'Hóa học 10 · Cấu tạo nguyên tử',
    sectionCode: 'Bài 2',
    title: 'Sáu bước hình thành mô hình nguyên tử hiện đại',
    subtitle: 'Mỗi phát hiện bổ sung hoặc thay thế một phần của mô hình trước đó',
    milestones: [
      { time: '1803', title: 'Dalton', detail: 'Chất gồm các nguyên tử, coi là không chia được.' },
      { time: '1897', title: 'Thomson', detail: 'Tìm ra electron mang điện âm trong nguyên tử.' },
      { time: '1911', title: 'Rutherford', detail: 'Điện tích dương tập trung ở hạt nhân rất nhỏ.' },
      { time: '1913', title: 'Bohr', detail: 'Electron ở các mức năng lượng xác định.' },
      { time: '1926', title: 'Schrödinger', detail: 'Mô tả electron bằng hàm sóng xác suất.' },
      { time: '1932', title: 'Chadwick', detail: 'Phát hiện neutron, hạt không mang điện.' },
    ],
    footer: 'Mô hình Bohr vẫn đúng cho phổ vạch của nguyên tử hydrogen.',
    source: 'Sách giáo khoa Hóa học 10',
    sectionTag: 'Hóa · Nguyên tử',
  },
};
