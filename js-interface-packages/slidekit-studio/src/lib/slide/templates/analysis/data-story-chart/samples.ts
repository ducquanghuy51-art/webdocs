import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'data-story-chart'>;

export const dataStoryChartSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Vật lí 10 · Chuyển động chậm dần đều',
    title: 'Chạy nhanh gấp đôi, phanh dài gấp bốn',
    chart: {
      title: 'Quãng đường phanh theo vận tốc ban đầu (km/h)',
      unit: 'm',
      categories: ['30', '60', '90', '120'],
      series: [{ values: [5, 19.8, 44.6, 79.4] }],
    },
    metrics: [{ label: 'Vận tốc 60 so với 30 km/h', value: '4', unit: 'lần' }],
    insight: 'Gia tốc hãm không đổi nên $s = \\dfrac{v^2}{2a}$: quãng đường tỉ lệ với bình phương vận tốc.',
    footer: 'Giả thiết a = 7 m/s², chưa kể thời gian phản ứng.',
  },
  shortest: {
    title: 'Sở thích',
    insight: 'Bóng đá gấp đôi cờ vua.',
    chart: { categories: ['Bóng đá', 'Cờ vua'], series: [{ values: [20, 10] }] },
  },
  longest: {
    eyebrow: 'Khoa học máy tính · Phân tích giải thuật',
    sectionCode: 'Hình 2.7',
    title: 'Sắp xếp trộn bỏ xa sắp xếp chèn khi dữ liệu lớn dần',
    subtitle: 'Số phép so sánh trong trường hợp xấu nhất, theo số phần tử $n$',
    chart: {
      title: 'Số phép so sánh xấu nhất theo n',
      categories: ['8', '16', '32', '64'],
      series: [
        { label: 'Sắp xếp chèn', values: [28, 120, 496, 2016] },
        { label: 'Sắp xếp trộn', values: [17, 49, 129, 321] },
      ],
      baseline: { value: 500, label: 'Ngân sách 500' },
    },
    metrics: [
      { label: 'Chèn, $n = 64$', value: '2016' },
      { label: 'Trộn, $n = 64$', value: '321', sparkline: [17, 49, 129, 321] },
      { label: 'Chèn so sánh nhiều gấp, $n = 64$', value: '6,3', unit: 'lần', emphasis: true },
    ],
    insight:
      'Chèn cần $\\dfrac{n(n-1)}{2}$ phép so sánh, trộn cần $n\\log_2 n - n + 1$ khi $n$ là lũy thừa của 2, nên khoảng cách giữa hai cách tăng rất nhanh theo $n$.',
    source: 'D. Knuth, The Art of Computer Programming, tập 3',
    sectionTag: 'CS · Sắp xếp',
  },
};
