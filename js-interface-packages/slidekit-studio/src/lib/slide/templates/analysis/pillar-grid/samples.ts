import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'pillar-grid'>;

export const pillarGridSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Toán rời rạc · Chứng minh',
    title: 'Ba bước chứng minh vòng lặp đúng',
    subtitle: 'Dùng một bất biến $P$ cho vòng lặp có điều kiện lặp $B$',
    pillars: [
      { badge: '01', title: 'Khởi tạo', detail: '$P$ đúng ngay trước lần lặp đầu tiên.', metric: 'Trước vòng lặp' },
      { badge: '02', title: 'Duy trì', detail: 'Nếu $P \\wedge B$ đúng trước thân vòng lặp thì $P$ vẫn đúng sau đó.', metric: 'Mỗi lần lặp' },
      { badge: '03', title: 'Kết thúc', detail: 'Khi dừng, $P \\wedge \\neg B$ cho ra kết quả cần chứng minh.', metric: 'Sau vòng lặp' },
    ],
    source: 'Cormen và cộng sự, Introduction to Algorithms',
  },
  shortest: { title: 'Sự sôi', pillars: ['Bay hơi', 'Ngưng tụ'] },
  longest: {
    eyebrow: 'Vật lí 12 · Tổng quan',
    sectionCode: 'Mục 7.1',
    title: 'Bốn tương tác cơ bản trong tự nhiên hiện nay',
    subtitle: 'Cường độ so sánh gần đúng, lấy tương tác mạnh làm mốc bằng 1',
    pillars: [
      { badge: '01', title: 'Mạnh', detail: 'Giữ các quark trong proton, neutron và giữ các nucleon trong hạt nhân.', metric: 'Cường độ 1' },
      { badge: '02', title: 'Điện từ', detail: 'Tác dụng giữa các hạt mang điện; tạo nên nguyên tử, phân tử và ánh sáng.', metric: 'Cỡ $10^{-2}$' },
      { badge: '03', title: 'Yếu', detail: 'Gây ra phân rã beta và tham gia chuỗi phản ứng nhiệt hạch trong Mặt Trời.', metric: 'Cỡ $10^{-6}$' },
      { badge: '04', title: 'Hấp dẫn', detail: 'Hút mọi vật có năng lượng; chi phối chuyển động của hành tinh và thiên hà.', metric: 'Cỡ $10^{-39}$' },
    ],
    footer: 'Tầm tác dụng của tương tác mạnh và yếu chỉ ở cỡ hạt nhân.',
    source: 'Sách giáo khoa Vật lí 12',
    sectionTag: 'Lý · Hạt cơ bản',
  },
};
