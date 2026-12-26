import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'closing-qa'>;

export const closingQaSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Kết bài · Thảo luận',
    title: 'Cảm ơn bạn đã theo dõi',
    lead: 'Một mô hình tốt giúp ta thấy đại lượng nào không đổi.',
    questions: [
      { question: 'Vì sao hàm lồi chỉ có cực tiểu toàn cục?', hint: 'Xét đoạn thẳng nối hai điểm.' },
      { question: 'Khi nào nên dừng phương pháp hạ gradient?', hint: 'So chuẩn gradient với sai số đo.' },
    ],
    instructor: 'TS. Trần Minh',
    instructorRole: 'Khoa Toán – Tin học',
    contact: 'minh.tran@truong.edu.vn',
  },
  shortest: { title: 'Hỏi và đáp', questions: ['Bạn còn câu hỏi nào?'] },
  longest: {
    eyebrow: 'Kết bài · Thảo luận mở',
    sectionCode: 'Buổi 12',
    title: 'Tổng kết môn Vật lí đại cương',
    lead: 'Các định luật bảo toàn cho phép giải bài toán mà không cần biết mọi chi tiết của lực.',
    questions: [
      { badge: 'A', question: 'Va chạm mềm có bảo toàn động năng không? Phần mất đi đã chuyển thành gì?', hint: 'Nghĩ đến nhiệt và biến dạng.' },
      { badge: 'B', question: 'Vì sao vệ tinh chuyển động tròn đều mà lực hấp dẫn không sinh công?', hint: 'Xét góc giữa lực và độ dịch chuyển.' },
      { badge: 'C', question: 'Trong đời sống, hệ nào gần đúng là hệ cô lập theo phương ngang?', hint: 'Ví dụ sân băng, đệm khí.' },
    ],
    instructor: 'PGS.TS. Nguyễn Thị Hồng Nhung',
    instructorRole: 'Khoa Vật lí, Đại học Sư phạm',
    contact: 'hongnhung@truong.edu.vn · Phòng B204',
    source: 'Giáo trình Vật lí đại cương, tập 1',
    sectionTag: 'Vật lí · Ôn tập',
  },
};
