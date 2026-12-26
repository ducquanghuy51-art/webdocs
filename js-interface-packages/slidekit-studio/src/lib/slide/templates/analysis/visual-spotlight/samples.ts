import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'visual-spotlight'>;

export const visualSpotlightSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Đại số tuyến tính · Trực quan',
    title: 'Hình chiếu vuông góc và sai số nhỏ nhất',
    figureNumber: 'Hình 3.4',
    figureCaption: 'Chiếu véc-tơ $u$ lên đường thẳng sinh bởi $v$.',
    diagramPreset: 'vector-projection',
    annotations: [
      { badge: 'A1', title: 'Thành phần song song', detail: 'Hình chiếu của $u$ nằm trên đường thẳng chứa $v$.' },
      { badge: 'A2', title: 'Phần dư trực giao', detail: '$e = u - \\mathrm{proj}_v u$ thỏa $e \\cdot v = 0$.' },
      { badge: 'A3', title: 'Khoảng cách nhỏ nhất', detail: 'Trên đường thẳng, không điểm nào gần $u$ hơn.' },
    ],
  },
  shortest: {
    title: 'Parabol',
    diagramPreset: 'gradient-descent',
    annotations: [{ badge: '1', title: 'Đáy' }],
  },
  longest: {
    eyebrow: 'Quy hoạch động · Đồ thị phụ thuộc',
    sectionCode: 'Ví dụ 5.3',
    title: 'Bài toán con xếp thành đồ thị có hướng không chu trình',
    subtitle: 'Mỗi trạng thái chỉ được tính sau các trạng thái nó cần',
    figureNumber: 'Hình 5.3',
    figureCaption: 'Mỗi nút là một bài toán con; mũi tên đi từ kết quả đã có sang trạng thái cần dùng nó.',
    diagramPreset: 'dp-dag',
    annotations: [
      { badge: '01', title: 'Trạng thái gốc', detail: 'Bài toán nhỏ nhất, biết ngay đáp án mà không cần tính.' },
      { badge: '02', title: 'Cạnh phụ thuộc', detail: 'Cho biết trạng thái nào phải tính trước trạng thái nào.' },
      { badge: '03', title: 'Thứ tự tính', detail: 'Một thứ tự tô pô bảo đảm mọi giá trị cần dùng đã có.' },
      { badge: '04', title: 'Ghi nhớ kết quả', detail: 'Mỗi trạng thái tính đúng một lần rồi tra lại khi cần.' },
    ],
    footer: 'Nếu đồ thị có chu trình thì không có thứ tự tính như vậy.',
    source: 'Cormen và cộng sự, Introduction to Algorithms',
    sectionTag: 'CS · Quy hoạch động',
  },
};
