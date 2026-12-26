import type { SlidePropField, SlidePurposeMeta, SlideSubjectPreset } from '../../../../core/types';
import { theoryEntryMetas, theoryStyles } from '../meta';

export const keyTakeawayQuoteMeta: SlidePurposeMeta = {
  purpose: 'key-takeaway-quote',
  label: 'Key Takeaway Quote',
  viLabel: 'Trích dẫn & luận điểm',
  description: 'Một câu cần nhớ cỡ lớn, kèm tác giả và ý nghĩa trong bài học.',
  subjects: ['math', 'physics', 'chemistry', 'cs', 'presentation'],
  flowStage: 'closing',
  styles: theoryStyles('key-takeaway-quote', 'KeyTakeawayQuote', ['#FAF8F4', '#07090F', '#F4F6F9']),
};

export const keyTakeawayQuoteSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'quote', label: 'Câu cần nhớ', type: 'textarea', group: 'content' },
  { key: 'author', label: 'Tác giả', type: 'text', group: 'content' },
  { key: 'context', label: 'Ý nghĩa trong bài học', type: 'textarea', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const keyTakeawayQuoteSubjectPresets: SlideSubjectPreset<any>[] = [
  {
    id: 'math-quote',
    subject: 'math',
    label: 'Toán · George Pólya',
    props: {
      quote: 'Một phát minh lớn giải được một bài toán lớn, nhưng lời giải của bất kì bài toán nào cũng có một chút phát minh.',
      author: 'George Pólya',
      source: 'How to Solve It (1945), lời tựa',
    },
  },
  {
    id: 'physics-quote',
    subject: 'physics',
    label: 'Lý · Richard Feynman',
    props: {
      quote: 'Dù lý thuyết có đẹp đến đâu, nếu nó mâu thuẫn với thực nghiệm thì nó ==sai==.',
      author: 'Richard P. Feynman',
      source: 'The Character of Physical Law (1965)',
    },
  },
  {
    id: 'chem-quote',
    subject: 'chemistry',
    label: 'Hóa · Bảo toàn khối lượng',
    props: {
      quote: 'Trong một phản ứng hóa học, tổng khối lượng chất tham gia bằng tổng khối lượng sản phẩm.',
      author: 'Định luật bảo toàn khối lượng',
    },
  },
  {
    id: 'cs-quote',
    subject: 'cs',
    label: 'Tin · Edsger Dijkstra',
    props: {
      quote: 'Kiểm thử chỉ cho thấy chương trình ==có lỗi==, không bao giờ cho thấy nó không còn lỗi.',
      author: 'Edsger W. Dijkstra',
      source: 'Notes on Structured Programming (1970)',
    },
  },
];

export const keyTakeawayQuoteEntryMetas = theoryEntryMetas(keyTakeawayQuoteMeta, keyTakeawayQuoteSchema, { tags: ['Trích dẫn', 'Ghi nhớ'], subjectPresets: keyTakeawayQuoteSubjectPresets });
