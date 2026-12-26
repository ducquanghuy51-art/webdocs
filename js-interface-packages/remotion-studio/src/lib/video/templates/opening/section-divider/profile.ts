import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const sectionDividerProfile: TemplateProfile<'video', 'section-divider'> = {
  id: 'section-divider',
  medium: 'video',
  purposeVi: 'Người học biết bài vừa sang phần mới và phần đó trả lời câu hỏi gì.',
  rules: {enterFrames: 78, holdFrames: 60, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    sectionNumber: 'Số của phần, hiện cỡ rất lớn.',
    lead: 'Một câu nối phần trước với phần này.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 26, max: 48}},
    subtitle: {characters: {min: 8, ideal: 30, max: 40}},
    sectionNumber: {characters: {min: 1, ideal: 2, max: 2}},
    lead: {characters: {min: 16, ideal: 90, max: 105}},
  },
  overflow: {strategy: 'error', noteVi: 'Câu dẫn dài hơn sức chứa thì chuyển bớt sang cảnh giải thích.'},
  focalPoint: {field: 'sectionNumber', reasonVi: 'Con số báo ngay vị trí trong bài trước khi người xem đọc chữ.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Vật lí 10',
      title: 'Bảo toàn động lượng',
      sectionNumber: '02',
      lead: 'Hai vật va chạm đổi vận tốc cho nhau, nhưng ==tổng động lượng== của hệ kín thì giữ nguyên.',
    },
    shortest: {title: 'Ôn tập', sectionNumber: '3'},
    longest: {
      eyebrow: 'Giải tích 12, chương Nguyên hàm và tích phân',
      title: 'Ứng dụng tích phân tính thể tích khối tròn',
      subtitle: 'Quay một hình phẳng quanh trục hoành',
      sectionNumber: '04',
      lead: 'Cắt khối tròn xoay thành vô số lát mỏng, mỗi lát gần như một hình trụ, rồi ==cộng tất cả lại== bằng $V = \\pi\\int_a^b f^2(x)\\,dx$.',
    },
  },
  docs: {
    mdx: `<VideoSectionDividerScene
  title="Bảo toàn động lượng"
  sectionNumber="02"
  lead="Tổng động lượng của hệ kín giữ nguyên."
/>`,
    jsx: `import {VideoSectionDividerScene} from '@lib/video';

export const Example = () => (
  <VideoSectionDividerScene
    title="Bảo toàn động lượng"
    sectionNumber="02"
    lead="Tổng động lượng của hệ kín giữ nguyên."
  />
);`,
  },
};
