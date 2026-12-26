import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'summary-checklist'>;

export const summaryChecklistSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Tổng kết · Giải tích',
    title: 'Sau bài này bạn làm được gì?',
    checklist: [
      { title: 'Phát biểu định nghĩa đạo hàm', detail: 'Là giới hạn của tỉ số $\\Delta y / \\Delta x$ khi $\\Delta x \\to 0$.' },
      { title: 'Đọc được ý nghĩa hình học', detail: "$f'(x_0)$ là hệ số góc tiếp tuyến tại $x_0$." },
      { title: 'Tính đạo hàm cơ bản', detail: '$(x^n)\' = nx^{n-1}$, $(\\sin x)\' = \\cos x$.' },
    ],
    nextAction: 'Làm bài 1 đến 5 trang 157.',
    nextLesson: 'Quy tắc tính đạo hàm',
    reading: 'Toán 11, chương Đạo hàm',
  },
  shortest: { title: 'Ôn tập', checklist: ['Nhớ định luật Ôm: $I = U/R$.'] },
  longest: {
    eyebrow: 'Tổng kết · Hóa học',
    sectionCode: 'Chương 3',
    title: 'Những điều cần nắm về liên kết hóa học',
    checklist: [
      { title: 'Quy tắc octet', detail: 'Nguyên tử có xu hướng đạt 8 electron lớp ngoài cùng.' },
      { title: 'Liên kết ion', detail: 'Lực hút tĩnh điện giữa các ion trái dấu.' },
      { title: 'Liên kết cộng hóa trị', detail: 'Hai nguyên tử dùng chung cặp electron.' },
      { title: 'Hiệu độ âm điện', detail: 'Dùng để dự đoán loại liên kết và độ phân cực.' },
      { title: 'Liên kết hydrogen', detail: 'Làm nước sôi cao bất thường so với $\\mathrm{H_2S}$.' },
    ],
    nextAction: 'Vẽ công thức Lewis của $\\mathrm{H_2O}$, $\\mathrm{CO_2}$ và $\\mathrm{NH_3}$.',
    nextLesson: 'Tốc độ phản ứng hóa học',
    reading: 'Hóa học 10, chương Liên kết hóa học',
    sectionTag: 'Hóa học · Ôn tập',
  },
};
