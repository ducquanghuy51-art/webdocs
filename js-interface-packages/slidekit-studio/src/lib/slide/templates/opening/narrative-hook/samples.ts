import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'narrative-hook'>;

export const narrativeHookSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Tình huống mở đầu · Lý thuyết trò chơi',
    title: 'Nghịch lý Braess',
    question: 'Vì sao mở thêm một đường tắt lại có thể khiến ==tất cả cùng đi lâu hơn?==',
    lead: 'Ai cũng chọn đường nhanh nhất cho riêng mình, nhưng kết quả chung lại tệ đi.',
    statistic: { value: '80', unit: 'phút', label: 'Thời gian đi khi có đường tắt', detail: 'Trước đó là 65 phút, với cùng 4 000 xe.' },
    source: 'D. Braess (1968), Über ein Paradoxon aus der Verkehrsplanung',
  },
  shortest: { title: 'Màu trời', question: 'Vì sao trời màu xanh?' },
  longest: {
    eyebrow: 'Tình huống dẫn nhập · Xác suất',
    sectionCode: 'XS-01',
    title: 'Bài toán ngày sinh: trùng hợp dễ hơn ta tưởng',
    question:
      'Một năm có $365$ ngày, vậy vì sao chỉ cần $23$ người trong một phòng thì khả năng có hai người trùng ngày sinh đã quá một nửa?',
    lead: 'Trực giác so mọi người với một ngày định sẵn, còn bài toán so từng cặp người: $23$ người tạo ra $253$ cặp.',
    statistic: {
      value: '50,7',
      unit: '%',
      label: 'Xác suất có ít nhất hai người trùng ngày sinh',
      detail: '$23$ người, $365$ ngày sinh đồng khả năng.',
    },
    footer: 'Xác suất bằng 1 trừ xác suất để 23 ngày sinh đôi một khác nhau.',
    sectionTag: 'Toán · Xác suất',
  },
};
