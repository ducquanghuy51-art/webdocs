import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const agendaRoadmapProfile: TemplateProfile<'video', 'agenda-roadmap'> = {
  id: 'agenda-roadmap',
  medium: 'video',
  purposeVi: 'Người học thấy trước bài gồm những phần nào, theo thứ tự nào và mỗi phần dài bao lâu.',
  rules: {enterFrames: 136, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    agenda: 'Các phần của bài theo thứ tự; mỗi phần có tiêu đề, có thể kèm mô tả và thời lượng.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 24, max: 36}},
    subtitle: {characters: {min: 8, ideal: 36, max: 48}},
    agenda: {items: {min: 2, ideal: 4, max: 5}, characters: {min: 4, ideal: 28, max: 36}},
  },
  overflow: {strategy: 'error', noteVi: 'Quá năm phần thì chữ nhỏ và khó theo: hãy gộp các phần gần nhau.'},
  focalPoint: {field: 'agenda', reasonVi: 'Trình tự các phần là điều duy nhất người xem cần mang theo.'},
  layout: 'grid',
  samples: {
    typical: {
      eyebrow: 'Toán 11',
      title: 'Lộ trình bài đạo hàm',
      agenda: [
        {title: 'Vận tốc tức thời', detail: 'Bài toán dẫn đến đạo hàm', durationLabel: '8 phút'},
        {title: 'Định nghĩa đạo hàm', detail: 'Giới hạn của tỉ số số gia', durationLabel: '12 phút'},
        {title: 'Quy tắc tính', detail: 'Tổng, tích, thương', durationLabel: '15 phút'},
        {title: 'Luyện tập', detail: 'Tiếp tuyến của đồ thị', durationLabel: '10 phút'},
      ],
    },
    shortest: {title: 'Hai phần', agenda: ['Lí thuyết', 'Bài tập']},
    longest: {
      eyebrow: 'Sinh học 10, chương Trao đổi chất',
      title: 'Lộ trình bài quang hợp ở thực vật',
      subtitle: 'Từ ánh sáng đến phân tử glucose trong lục lạp',
      agenda: [
        {title: 'Lục lạp và các sắc tố quang hợp', detail: 'Nơi diễn ra quá trình', durationLabel: '8 phút'},
        {title: 'Pha sáng trên màng thylakoid', detail: 'Tạo ATP, NADPH và giải phóng O₂', durationLabel: '12 phút'},
        {title: 'Pha tối trong chất nền stroma', detail: 'Chu trình Calvin cố định CO₂', durationLabel: '12 phút'},
        {title: 'Các yếu tố ảnh hưởng', detail: 'Ánh sáng, CO₂ và nhiệt độ', durationLabel: '8 phút'},
        {title: 'Vận dụng vào trồng trọt', detail: 'Tăng năng suất cây trồng', durationLabel: '5 phút'},
      ],
    },
  },
  docs: {
    mdx: `<VideoAgendaRoadmapScene
  title="Lộ trình bài đạo hàm"
  agenda={[
    {title: 'Vận tốc tức thời', durationLabel: '8 phút'},
    {title: 'Định nghĩa đạo hàm', durationLabel: '12 phút'},
  ]}
/>`,
    jsx: `import {VideoAgendaRoadmapScene} from '@lib/video';

export const Example = () => (
  <VideoAgendaRoadmapScene
    title="Lộ trình bài đạo hàm"
    agenda={[
      {title: 'Vận tốc tức thời', durationLabel: '8 phút'},
      {title: 'Định nghĩa đạo hàm', durationLabel: '12 phút'},
    ]}
  />
);`,
  },
};
