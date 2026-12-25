import type { SlidePropField, SlidePurposeMeta, SlideSubjectPreset } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const keyTakeawayQuoteMeta: SlidePurposeMeta = {
  purpose: 'key-takeaway-quote',
  label: 'Key Takeaway Quote',
  viLabel: 'Trích dẫn & Luận điểm',
  description:
    'Nhấn mạnh một phát biểu trọng tâm, hệ quả quan trọng hoặc trích dẫn kinh điển ở vị trí trung tâm cùng nguồn trích dẫn và ngữ cảnh ứng dụng.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'closing',
  styles: [
    {
      id: 'key-takeaway-quote/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'KeyTakeawayQuoteEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'key-takeaway-quote/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'KeyTakeawayQuoteKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'key-takeaway-quote/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'KeyTakeawayQuoteBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const keyTakeawayQuoteSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'quote', label: 'Câu phát biểu / Trích dẫn trọng tâm', type: 'textarea', group: 'content' },
  { key: 'author', label: 'Tác giả / Nguồn phát biểu', type: 'text', group: 'footer' },
  { key: 'source', label: 'Tác phẩm / Bối cảnh học thuật', type: 'text', group: 'footer' },
  { key: 'contextNote', label: 'Ý nghĩa áp dụng trong bài học', type: 'textarea', group: 'footer' },
];

export const keyTakeawayQuoteSubjectPresets: SlideSubjectPreset<any>[] = [
  {
    id: 'math-quote',
    subject: 'math',
    label: 'Toán · Carl F. Gauss',
    props: {
      kicker: 'Luận điểm Toán học · Tư duy Chứng minh',
      quote: 'Không phải tri thức, mà chính hành trình chứng minh mới mang lại niềm vui lớn nhất của Toán học.',
      author: 'Carl Friedrich Gauss',
      source: 'Thư gửi János Bolyai (1808)',
      contextNote: 'Mỗi bước biến đổi đại số đều cần gắn với trực giác hình học và điều kiện biên rõ ràng.',
    },
  },
  {
    id: 'physics-quote',
    subject: 'physics',
    label: 'Lý · Richard Feynman',
    props: {
      kicker: 'Nguyên tắc Vật lý Thực nghiệm',
      quote: 'Dù lý thuyết của bạn có đẹp đến đâu, nếu nó mâu thuẫn với kết quả thực nghiệm thì nó sai.',
      author: 'Richard P. Feynman',
      source: 'The Character of Physical Law (1964)',
      contextNote: 'Mọi mô hình lực hay trường đều phải được đối chứng bằng bảng đo có sai số ±Δx và kiểm định R².',
    },
  },
  {
    id: 'chem-quote',
    subject: 'chemistry',
    label: 'Hóa · Linus Pauling',
    props: {
      kicker: 'Nguyên lý Cấu trúc – Tính chất',
      quote: 'Tính chất hóa lý của mọi chất đều bắt nguồn trực tiếp từ kiến trúc liên kết và phân bố mật độ electron.',
      author: 'Linus Pauling',
      source: 'The Nature of the Chemical Bond',
      contextNote: 'Hiểu góc liên kết và hiệu độ âm điện Δχ cho phép dự đoán độ tan, nhiệt độ sôi và cơ chế phản ứng.',
    },
  },
  {
    id: 'cs-quote',
    subject: 'cs',
    label: 'Tin · Edsger Dijkstra',
    props: {
      kicker: 'Tư duy Khoa học Máy tính',
      quote: 'Kiểm thử chỉ có thể chứng minh sự tồn tại của lỗi, không bao giờ chứng minh sự vắng mặt của lỗi.',
      author: 'Edsger W. Dijkstra',
      source: 'Notes on Structured Programming (1970)',
      contextNote: 'Kết hợp bất biến vòng lặp (Loop Invariant) với unit test giúp đảm bảo tính đúng đắn toàn diện.',
    },
  },
];

export const keyTakeawayQuoteEditorialEntryMeta: SlideEntryMeta = {
  id: 'key-takeaway-quote/academic-editorial',
  purpose: 'key-takeaway-quote',
  purposeLabel: keyTakeawayQuoteMeta.label,
  purposeViLabel: keyTakeawayQuoteMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'KeyTakeawayQuoteEditorial',
  description:
    'Trang trích dẫn mang hơi thở xuất bản học thuật với kiểu chữ Serif nghiêng cỡ lớn, khoảng thở rộng và ghi chú nguồn chuẩn mực.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/key-takeaway-quote/academic-editorial/KeyTakeawayQuoteEditorial.tsx',
  tags: ['Pull Quote', 'Editorial Serif', 'Spotlight Thesis'],
  propSchema: keyTakeawayQuoteSchema,
  subjects: keyTakeawayQuoteMeta.subjects,
  flowStage: keyTakeawayQuoteMeta.flowStage,
  subjectPresets: keyTakeawayQuoteSubjectPresets,
};

export const keyTakeawayQuoteKineticEntryMeta: SlideEntryMeta = {
  id: 'key-takeaway-quote/obsidian-kinetic',
  purpose: 'key-takeaway-quote',
  purposeLabel: keyTakeawayQuoteMeta.label,
  purposeViLabel: keyTakeawayQuoteMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'KeyTakeawayQuoteKinetic',
  description:
    'Sân khấu tối tập trung tuyệt đối vào một thông điệp keynote cỡ lớn đặt trên nền ánh sáng ambient và dải tác giả gọn gàng.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/key-takeaway-quote/obsidian-kinetic/KeyTakeawayQuoteKinetic.tsx',
  tags: ['Dark Mode', 'Keynote Quote', 'High Impact'],
  propSchema: keyTakeawayQuoteSchema,
  subjects: keyTakeawayQuoteMeta.subjects,
  flowStage: keyTakeawayQuoteMeta.flowStage,
  subjectPresets: keyTakeawayQuoteSubjectPresets,
};

export const keyTakeawayQuoteBlueprintEntryMeta: SlideEntryMeta = {
  id: 'key-takeaway-quote/blueprint-studio',
  purpose: 'key-takeaway-quote',
  purposeLabel: keyTakeawayQuoteMeta.label,
  purposeViLabel: keyTakeawayQuoteMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'KeyTakeawayQuoteBlueprint',
  description:
    'Khung nguyên lý kỹ thuật sắc nét đóng khung câu châm ngôn hệ thống cùng mã nguồn trích dẫn và bối cảnh ứng dụng thực tế.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/key-takeaway-quote/blueprint-studio/KeyTakeawayQuoteBlueprint.tsx',
  tags: ['Blueprint Grid', 'Engineering Principle', 'Callout'],
  propSchema: keyTakeawayQuoteSchema,
  subjects: keyTakeawayQuoteMeta.subjects,
  flowStage: keyTakeawayQuoteMeta.flowStage,
  subjectPresets: keyTakeawayQuoteSubjectPresets,
};
