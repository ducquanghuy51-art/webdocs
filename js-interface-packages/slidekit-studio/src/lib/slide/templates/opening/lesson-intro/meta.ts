import type { SlidePropField, SlidePurposeMeta, SlideSubjectPreset } from '../../../../core/types';
import { openingEntryMetas } from '../meta';

export const lessonIntroMeta: SlidePurposeMeta = {
  purpose: 'lesson-intro',
  label: 'Lesson Intro',
  viLabel: 'Mở đầu bài học',
  description: 'Bìa bài học: số bài, tên bài cỡ lớn, người giảng và khối mục tiêu.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'lesson-intro/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'LessonIntroEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'lesson-intro/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'LessonIntroKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'lesson-intro/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'LessonIntroBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const lessonIntroSchema: SlidePropField[] = [
  { key: 'lessonNumber', label: 'Số bài', type: 'text', group: 'header' },
  { key: 'courseLabel', label: 'Môn học, lớp', type: 'text', group: 'header' },
  { key: 'subject', label: 'Lĩnh vực', type: 'text', group: 'header' },
  { key: 'level', label: 'Trình độ', type: 'text', group: 'header' },
  { key: 'title', label: 'Tên bài', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'textarea', group: 'content' },
  { key: 'objectives', label: 'Mục tiêu bài học', type: 'objectives', group: 'objectives' },
  { key: 'instructor', label: 'Người giảng', type: 'text', group: 'footer' },
  { key: 'durationLabel', label: 'Thời lượng', type: 'text', group: 'footer' },
];

export const lessonIntroSubjectPresets: SlideSubjectPreset<any>[] = [
  {
    id: 'math-convex',
    subject: 'math',
    label: 'Toán · Hàm lồi',
    props: {
      lessonNumber: 'Bài 3',
      courseLabel: 'Toán ứng dụng',
      title: 'Hàm lồi và cực tiểu toàn cục',
      subtitle: 'Vì sao cực tiểu địa phương là đủ',
      objectives: ['Nhận biết hàm lồi qua bất đẳng thức', 'Chứng minh cực tiểu địa phương là toàn cục', 'Kiểm tra tính lồi bằng đạo hàm cấp hai'],
    },
  },
  {
    id: 'physics-mech',
    subject: 'physics',
    label: 'Lý · Định luật II Newton',
    props: {
      lessonNumber: 'Bài 5',
      courseLabel: 'Vật lý 10',
      title: 'Định luật II Newton và lực ma sát',
      subtitle: 'Phân tích lực trên mặt phẳng nghiêng',
      objectives: ['Vẽ giản đồ vật tự do', 'Viết phương trình $\\sum \\vec{F} = m\\vec{a}$', 'Tính gia tốc khi có ma sát trượt'],
    },
  },
  {
    id: 'chem-kinetics',
    subject: 'chemistry',
    label: 'Hóa · Động hóa học',
    props: {
      lessonNumber: 'Bài 6',
      courseLabel: 'Hóa học 10',
      title: 'Năng lượng hoạt hóa và xúc tác',
      subtitle: 'Vì sao xúc tác làm phản ứng nhanh hơn',
      objectives: ['Nêu được ý nghĩa năng lượng hoạt hóa', 'Đọc giản đồ năng lượng của phản ứng', 'Giải thích tác dụng của chất xúc tác'],
    },
  },
  {
    id: 'cs-algo',
    subject: 'cs',
    label: 'Tin · Bất biến vòng lặp',
    props: {
      lessonNumber: 'Bài 4',
      courseLabel: 'Thuật toán',
      title: 'Chứng minh vòng lặp đúng',
      subtitle: 'Bất biến, khởi tạo, duy trì và kết thúc',
      objectives: ['Phát biểu được bất biến vòng lặp', 'Chứng minh tính đúng của tìm kiếm nhị phân', 'Chỉ ra vì sao vòng lặp dừng'],
    },
  },
];

export const lessonIntroEntryMetas = openingEntryMetas(lessonIntroMeta, lessonIntroSchema, { tags: ['Bìa bài', 'Mục tiêu'], subjectPresets: lessonIntroSubjectPresets });
