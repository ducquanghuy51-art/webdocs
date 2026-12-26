import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const keyTakeawayQuoteProfile: TemplateProfile<'video', 'key-takeaway-quote'> = {
  id: 'key-takeaway-quote',
  medium: 'video',
  purposeVi: 'Người học mang theo một câu đáng nhớ, biết ai nói, nói trong bối cảnh nào và rút ra điều gì.',
  rules: {enterFrames: 148, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    quote: 'Câu cần nhớ, không kèm dấu ngoặc kép. Đặt cụm từ quan trọng trong ==…==.',
    author: 'Người nói câu đó.',
    source: 'Tác phẩm và năm, để kiểm lại được.',
    context: 'Một câu nối câu trích với bài học.',
    takeaways: 'Những ý rút ra, hiện từng ý.',
  },
  capacity: {
    title: {characters: {min: 8, ideal: 23, max: 23}},
    subtitle: {characters: {min: 8, ideal: 37, max: 37}},
    quote: {characters: {min: 20, ideal: 100, max: 180}},
    author: {characters: {min: 4, ideal: 22, max: 56}},
    source: {characters: {min: 8, ideal: 44, max: 70}},
    context: {characters: {min: 20, ideal: 80, max: 94}},
    takeaways: {items: {min: 1, ideal: 2, max: 3}, characters: {min: 10, ideal: 40, max: 44}},
  },
  overflow: {strategy: 'error', noteVi: 'Câu dài tự dùng cỡ chữ nhỏ hơn. Vượt sức chứa thì trích ngắn lại.'},
  focalPoint: {field: 'quote', reasonVi: 'Cả cảnh tồn tại để người học nhớ đúng câu này.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Điều cần nhớ',
      title: 'Kiểm thử và chứng minh',
      quote: 'Kiểm thử chỉ cho thấy chương trình ==có lỗi==, không bao giờ cho thấy nó không còn lỗi.',
      author: 'Edsger W. Dijkstra',
      source: 'Notes on Structured Programming (1970)',
      takeaways: ['Chạy thử để tìm lỗi.', 'Dùng bất biến vòng lặp để chứng minh đúng.'],
    },
    shortest: {title: 'Thống kê', quote: 'Tương quan không phải là nhân quả.'},
    longest: {
      eyebrow: 'Lịch sử toán học',
      title: 'Vị trí của lí thuyết số',
      subtitle: 'Lời Gauss được một người bạn chép lại',
      quote:
        'Toán học là nữ hoàng của các khoa học, và ==số học== là nữ hoàng của toán học. Bà thường hạ mình giúp thiên văn học, nhưng vị trí đứng đầu vẫn thuộc về bà.',
      author: 'Carl Friedrich Gauss, theo lời thuật của đồng nghiệp',
      source: 'W. Sartorius von Waltershausen, Gauss zum Gedächtniss (1856)',
      context: 'Số học ở đây là lí thuyết số. Phục vụ ứng dụng không làm toán học mất đi giá trị của riêng nó.',
      takeaways: [
        'Lí thuyết số nghiên cứu các số nguyên.',
        'Nhiều kết quả thuần túy về sau có ứng dụng.',
        'Mật mã khóa công khai dựa trên số nguyên tố.',
      ],
    },
  },
  docs: {
    mdx: `<VideoKeyTakeawayQuoteScene
  title="Thống kê"
  quote="Tương quan không phải là nhân quả."
/>`,
    jsx: `import {VideoKeyTakeawayQuoteScene} from '@lib/video';

export const Example = () => (
  <VideoKeyTakeawayQuoteScene
    title="Thống kê"
    quote="Tương quan không phải là ==nhân quả==."
    context="Hai đại lượng cùng tăng chưa chắc đại lượng này gây ra đại lượng kia."
    takeaways={['Tìm biến thứ ba.', 'Cần thí nghiệm có đối chứng.']}
  />
);`,
  },
};
