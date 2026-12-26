import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const summaryChecklistProfile: TemplateProfile<'video', 'summary-checklist'> = {
  id: 'summary-checklist',
  medium: 'video',
  purposeVi: 'Gom lại những điều phải nhớ cuối bài và chỉ việc nên làm tiếp.',
  rules: {enterFrames: 164, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    checklist: 'Mỗi mục là một câu, hoặc `title` kèm `detail`.',
    nextAction: 'Một việc cụ thể người học làm sau video.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 26, max: 32}},
    subtitle: {characters: {min: 8, ideal: 36, max: 42}},
    checklist: {items: {min: 2, ideal: 4, max: 6}, characters: {min: 6, ideal: 40, max: 46}},
    nextAction: {characters: {min: 8, ideal: 45, max: 56}},
  },
  overflow: {strategy: 'error', noteVi: 'Quá sáu ý thì người xem không nhớ nổi; giữ lại ý chính.'},
  focalPoint: {field: 'checklist', reasonVi: 'Danh sách là phần người học chụp lại để ôn.'},
  layout: 'grid',
  samples: {
    typical: {
      eyebrow: 'Giải tích 11',
      title: 'Ghi nhớ về đạo hàm',
      checklist: [
        "$f'(x_0)$ là giới hạn của tỉ số số gia",
        'Đạo hàm là hệ số góc của tiếp tuyến',
        "$(x^n)' = nx^{n-1}$ với $n$ nguyên dương",
        "$(uv)' = u'v + uv'$, không phải $u'v'$",
      ],
      nextAction: 'Làm bài 1 đến 5 về quy tắc tính đạo hàm.',
    },
    shortest: {title: 'Ghi nhớ', checklist: ['Đổi đơn vị', 'Ghi đáp số']},
    longest: {
      eyebrow: 'Vật lí 10, động lực học chất điểm',
      title: 'Sáu bước giải bài toán về lực',
      subtitle: 'Làm đúng thứ tự thì khó bỏ sót lực nào',
      checklist: [
        'Chọn vật cần xét và hệ quy chiếu quán tính',
        'Vẽ đủ các lực tác dụng lên riêng vật đó',
        'Chọn trục toạ độ dọc theo hướng gia tốc',
        'Viết $\\sum \\vec{F} = m\\vec{a}$ rồi chiếu lên từng trục',
        'Giải hệ bằng chữ trước khi thay số',
        'Kiểm đơn vị và độ lớn của kết quả',
      ],
      nextAction: 'Giải lại bài mặt phẳng nghiêng mà không xem lời giải.',
    },
  },
  docs: {
    mdx: `<VideoSummaryChecklistScene title="Ghi nhớ" checklist={['Đổi đơn vị', 'Ghi đáp số']} />`,
    jsx: `import {VideoSummaryChecklistScene} from '@lib/video';

export const Example = () => (
  <VideoSummaryChecklistScene
    title="Trước khi nộp bài"
    checklist={['Đọc lại đề', 'Kiểm đơn vị', 'Thử lại nghiệm']}
    nextAction="Làm đề ôn số 2."
  />
);`,
  },
};
