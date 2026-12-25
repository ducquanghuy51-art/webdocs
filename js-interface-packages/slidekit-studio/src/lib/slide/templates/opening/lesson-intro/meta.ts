import type { SlidePurposeMeta, SlideSubjectPreset } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const lessonIntroMeta: SlidePurposeMeta = {
  purpose: 'lesson-intro',
  label: 'Lesson Intro',
  viLabel: 'Mở đầu bài học',
  description:
    'Nhóm slide mở đầu tiết học hoặc chuyên đề: giới thiệu số thứ tự bài, tiêu đề trọng tâm, mục tiêu học tập và thông tin học phần.',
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

export const lessonIntroSubjectPresets: SlideSubjectPreset<any>[] = [
  {
    id: 'math-convex',
    subject: 'math',
    label: 'Toán · Giải tích Lồi',
    props: {
      lessonNumber: '03',
      subject: 'Giải tích & Tối ưu Lồi',
      seriesLabel: 'Chuyên đề Toán Cao cấp',
      title: 'Tính Lồi, Đạo hàm Hướng & Điều kiện Cực tiểu Toàn cục',
      subtitle:
        'Thiết lập cầu nối giữa hình học tập lồi, bất đẳng thức bậc nhất và tốc độ hội tụ của các thuật toán Gradient hiện đại.',
      course: 'MAT302 · Toán Ứng dụng',
    },
  },
  {
    id: 'physics-mech',
    subject: 'physics',
    label: 'Lý · Động lực học',
    props: {
      lessonNumber: '05',
      subject: 'Vật lý Đại cương · Cơ học',
      seriesLabel: 'Bài giảng Thực nghiệm',
      title: 'Định luật II Newton, Hệ quy chiếu & Phân tích Lực Ma sát',
      subtitle:
        'Phương pháp dựng Free-Body Diagram chuẩn hóa theo đơn vị SI và kỹ thuật xử lý sai số trong thí nghiệm cơ học.',
      course: 'PHY101 · Vật lý Kỹ thuật',
    },
  },
  {
    id: 'chem-kinetics',
    subject: 'chemistry',
    label: 'Hóa · Động hóa học',
    props: {
      lessonNumber: '06',
      subject: 'Hóa Lý & Hữu cơ Hiện đại',
      seriesLabel: 'Bài giảng Chuyên đề',
      title: 'Năng lượng Hoạt hóa, Xúc tác & Cơ chế Phản ứng Thế S_N2',
      subtitle:
        'Liên kết cấu trúc phân cực phân tử với hàng rào thế năng chuyển tiếp để dự đoán chiều hướng và tốc độ phản ứng.',
      course: 'CHM204 · Hóa học Đại cương',
    },
  },
  {
    id: 'cs-algo',
    subject: 'cs',
    label: 'Tin · Giải thuật & Hệ thống',
    props: {
      lessonNumber: '04',
      subject: 'Khoa học Máy tính',
      seriesLabel: 'Hệ thống & Giải thuật',
      title: 'Từ Bất biến Vòng lặp đến Kiến trúc Edge Compute 120k RPS',
      subtitle:
        'Chứng minh tính đúng đắn thuật toán bằng Loop Invariant và áp dụng tư duy độ phức tạp vào thiết kế hệ thống phân tán.',
      course: 'CS204 · Cấu trúc Dữ liệu & Hệ thống',
    },
  },
];

export const lessonIntroEditorialEntryMeta: SlideEntryMeta = {
  id: 'lesson-intro/academic-editorial',
  purpose: 'lesson-intro',
  purposeLabel: lessonIntroMeta.label,
  purposeViLabel: lessonIntroMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'LessonIntroEditorial',
  description:
    'Phong cách học thuật sáng nền trắng ngà ấm (#FAF8F4), bố cục lưới 12 cột bất đối xứng, typography Serif kết hợp Sans-serif cùng chuyển động biên tập tiết chế.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/lesson-intro/academic-editorial/LessonIntroEditorial.tsx',
  tags: ['Light Mode', 'Editorial Serif', '12-Column Grid', 'Academic'],
  propSchema: [
    { key: 'lessonNumber', label: 'Số bài học', type: 'text', placeholder: '04', group: 'header' },
    { key: 'seriesLabel', label: 'Nhãn chuyên mục', type: 'text', placeholder: 'Bài giảng Chuyên đề', group: 'header' },
    { key: 'subject', label: 'Tên môn học', type: 'text', placeholder: 'Toán Rời Rạc & Giải Thuật', group: 'header' },
    { key: 'title', label: 'Tiêu đề bài học', type: 'textarea', group: 'content' },
    { key: 'subtitle', label: 'Phụ đề trọng tâm', type: 'textarea', group: 'content' },
    { key: 'objectives', label: 'Mục tiêu bài học', type: 'objectives', group: 'objectives' },
    { key: 'instructor', label: 'Giảng viên', type: 'text', group: 'footer' },
    { key: 'duration', label: 'Thời lượng', type: 'text', group: 'footer' },
    { key: 'course', label: 'Học phần', type: 'text', group: 'footer' },
  ],
  subjects: lessonIntroMeta.subjects,
  flowStage: lessonIntroMeta.flowStage,
  subjectPresets: lessonIntroSubjectPresets,
};

export const lessonIntroKineticEntryMeta: SlideEntryMeta = {
  id: 'lesson-intro/obsidian-kinetic',
  purpose: 'lesson-intro',
  purposeLabel: lessonIntroMeta.label,
  purposeViLabel: lessonIntroMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'LessonIntroKinetic',
  description:
    'Phong cách công nghệ tối sâu (#07090F) với lưới tọa độ mờ, ánh sáng ambient indigo/cyan, tiêu đề spotlight nhấn gradient và 3 thẻ kính mờ năng lượng cao.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/lesson-intro/obsidian-kinetic/LessonIntroKinetic.tsx',
  tags: ['Dark Mode', 'Keynote Spotlight', 'Glass Cards', 'Spring Motion'],
  propSchema: [
    { key: 'moduleCode', label: 'Mã chuyên đề', type: 'text', placeholder: 'Chuyên đề 02', group: 'header' },
    { key: 'level', label: 'Cấp độ', type: 'text', placeholder: 'Nâng cao', group: 'header' },
    { key: 'duration', label: 'Thời lượng', type: 'text', placeholder: '75 phút', group: 'header' },
    { key: 'title', label: 'Tiêu đề bài học', type: 'textarea', group: 'content' },
    {
      key: 'highlightKeyword',
      label: 'Từ khóa nhấn gradient',
      type: 'text',
      helperText: 'Cụm từ nằm trong tiêu đề sẽ được tô điểm gradient sáng.',
      group: 'content',
    },
    { key: 'subtitle', label: 'Mô tả ngắn (tối đa 2 dòng)', type: 'textarea', group: 'content' },
    { key: 'objectives', label: '3 thẻ trọng tâm buổi học', type: 'objectives', group: 'objectives' },
    { key: 'instructor', label: 'Giảng viên / Tác giả', type: 'text', group: 'footer' },
    { key: 'course', label: 'Mã học phần', type: 'text', group: 'footer' },
  ],
  subjects: lessonIntroMeta.subjects,
  flowStage: lessonIntroMeta.flowStage,
  subjectPresets: lessonIntroSubjectPresets,
};

export const lessonIntroBlueprintEntryMeta: SlideEntryMeta = {
  id: 'lesson-intro/blueprint-studio',
  purpose: 'lesson-intro',
  purposeLabel: lessonIntroMeta.label,
  purposeViLabel: lessonIntroMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'LessonIntroBlueprint',
  description:
    'Bản vẽ kỹ thuật trên nền lưới tọa độ sáng (#F4F6F9), dấu định vị góc, nhãn mã kỹ thuật màu cam (#EA580C) và cấu trúc danh sách mục tiêu dạng spec card.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/lesson-intro/blueprint-studio/LessonIntroBlueprint.tsx',
  tags: ['Blueprint Grid', 'Engineering Spec', 'Technical Mono', 'Axial Motion'],
  propSchema: [
    { key: 'specCode', label: 'Mã tài liệu kỹ thuật', type: 'text', placeholder: 'SPEC-03', group: 'header' },
    { key: 'lessonNumber', label: 'Số bài học', type: 'text', placeholder: '03', group: 'header' },
    { key: 'trackLabel', label: 'Chuyên ngành / Track', type: 'text', group: 'header' },
    { key: 'title', label: 'Tiêu đề bài học', type: 'textarea', group: 'content' },
    { key: 'subtitle', label: 'Tóm tắt kỹ thuật', type: 'textarea', group: 'content' },
    { key: 'objectives', label: 'Danh sách đầu ra kỹ thuật', type: 'objectives', group: 'objectives' },
    { key: 'instructor', label: 'Giảng viên', type: 'text', group: 'footer' },
    { key: 'duration', label: 'Thời lượng', type: 'text', group: 'footer' },
    { key: 'course', label: 'Học phần', type: 'text', group: 'footer' },
  ],
  subjects: lessonIntroMeta.subjects,
  flowStage: lessonIntroMeta.flowStage,
  subjectPresets: lessonIntroSubjectPresets,
};
