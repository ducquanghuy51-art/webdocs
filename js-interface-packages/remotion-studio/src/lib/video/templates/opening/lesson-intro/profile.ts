import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const lessonIntroProfile: TemplateProfile<'video', 'lesson-intro'> = {
  id: 'lesson-intro',
  medium: 'video',
  purposeVi: 'Người học biết bài này nói về gì và sau bài sẽ làm được những gì.',
  rules: {enterFrames: 140, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    objectives: 'Các mục tiêu học tập, mỗi mục bắt đầu bằng một động từ đo được.',
    courseLabel: 'Tên môn hoặc khóa học.',
    lessonNumber: 'Số thứ tự bài, hiện cỡ lớn.',
    instructor: 'Người giảng.',
    durationLabel: 'Thời lượng của bài.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 24, max: 44}},
    subtitle: {characters: {min: 8, ideal: 48, max: 72}},
    objectives: {items: {min: 1, ideal: 3, max: 4}, characters: {min: 8, ideal: 48, max: 72}},
    courseLabel: {characters: {min: 3, ideal: 12, max: 22}},
    lessonNumber: {characters: {min: 1, ideal: 2, max: 2}},
    instructor: {characters: {min: 3, ideal: 16, max: 24}},
    durationLabel: {characters: {min: 3, ideal: 8, max: 16}},
  },
  overflow: {strategy: 'error', noteVi: 'Quá bốn mục tiêu thì người xem không nhớ nổi: hãy gộp hoặc tách bài.'},
  focalPoint: {field: 'objectives', reasonVi: 'Mục tiêu là lời hứa của bài; số bài và lớp học chỉ định vị.'},
  layout: 'split',
  samples: {
    typical: {
      eyebrow: 'Mở đầu bài học',
      title: 'Dao động điều hòa',
      courseLabel: 'Vật lí 11',
      lessonNumber: '01',
      instructor: 'Cô Trần Thu Hà',
      durationLabel: '45 phút',
      objectives: [
        'Viết được phương trình $x = A\\cos(\\omega t + \\varphi)$',
        'Phân biệt biên độ, chu kì và pha dao động',
        'Tính được chu kì con lắc lò xo $T = 2\\pi\\sqrt{m/k}$',
      ],
    },
    shortest: {title: 'Tập hợp', objectives: ['Nêu được tập con']},
    longest: {
      eyebrow: 'Mở đầu bài học',
      title: 'Cân bằng hóa học và chuyển dịch cân bằng',
      subtitle: 'Vì sao đổi nhiệt độ hay áp suất làm hiệu suất phản ứng thay đổi',
      courseLabel: 'Hóa học 11, chương 1',
      lessonNumber: '02',
      instructor: 'Thầy Nguyễn Hoàng Long',
      durationLabel: '2 tiết, 90 phút',
      objectives: [
        'Nêu được trạng thái cân bằng động của một phản ứng thuận nghịch',
        'Viết được biểu thức hằng số cân bằng $K_C$ cho hệ đồng thể',
        'Dự đoán chiều chuyển dịch theo nguyên lí Le Chatelier',
        'Giải thích điều kiện dùng khi tổng hợp amonia trong công nghiệp',
      ],
    },
  },
  docs: {
    mdx: `<VideoLessonIntroScene
  title="Dao động điều hòa"
  courseLabel="Vật lí 11"
  lessonNumber="01"
  objectives={['Viết được phương trình li độ', 'Phân biệt biên độ, chu kì và pha']}
/>`,
    jsx: `import {VideoLessonIntroScene} from '@lib/video';

export const Example = () => (
  <VideoLessonIntroScene
    title="Dao động điều hòa"
    courseLabel="Vật lí 11"
    lessonNumber="01"
    durationLabel="45 phút"
    objectives={['Viết được phương trình li độ', 'Phân biệt biên độ, chu kì và pha']}
  />
);`,
  },
};
