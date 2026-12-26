import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'key-takeaway-quote'>;

export const keyTakeawayQuoteSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Điều cần nhớ · Tính đúng đắn của chương trình',
    quote: 'Kiểm thử chỉ cho thấy chương trình ==có lỗi==, không bao giờ cho thấy nó không còn lỗi.',
    author: 'Edsger W. Dijkstra',
    context: 'Vì vậy ta cần bất biến vòng lặp và chứng minh, bên cạnh việc chạy thử.',
    source: 'Notes on Structured Programming (1970)',
  },
  shortest: { quote: 'Tương quan không phải là nhân quả.' },
  longest: {
    eyebrow: 'Ghi nhớ · Lịch sử toán học',
    sectionCode: 'Phụ lục A',
    quote: 'Toán học là nữ hoàng của các khoa học, và số học là nữ hoàng của toán học. Bà thường hạ mình giúp thiên văn học và các khoa học tự nhiên khác, nhưng trong mọi mối quan hệ, vị trí đứng đầu vẫn thuộc về bà.',
    author: 'Carl Friedrich Gauss, theo lời thuật của đồng nghiệp',
    context: 'Số học ở đây là lí thuyết số. Phục vụ ứng dụng không làm toán học mất đi giá trị và tính độc lập của riêng nó.',
    source: 'W. Sartorius von Waltershausen, Gauss zum Gedächtniss (1856)',
    sectionTag: 'Toán · Số học',
  },
};
