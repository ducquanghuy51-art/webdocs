import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const closingQaProfile: TemplateProfile<'video', 'closing-qa'> = {
  id: 'closing-qa',
  medium: 'video',
  purposeVi: 'Kết bài bằng vài câu hỏi để người học tự kiểm mình và thảo luận.',
  rules: {enterFrames: 168, holdFrames: 90, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    questions: 'Câu hỏi mở: chuỗi, hoặc `question` kèm `hint` và `badge`.',
    lead: 'Một câu dẫn nối bài học với câu hỏi.',
    instructor: 'Tên người giảng hoặc nhóm biên soạn.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 24, max: 36}},
    subtitle: {characters: {min: 8, ideal: 36, max: 46}},
    questions: {items: {min: 1, ideal: 3, max: 3}, characters: {min: 18, ideal: 55, max: 58}},
    lead: {characters: {min: 8, ideal: 60, max: 72}},
    instructor: {characters: {min: 2, ideal: 26, max: 36}},
  },
  overflow: {strategy: 'error', noteVi: 'Chỉ giữ tối đa ba câu; câu còn lại đưa vào phiếu học tập.'},
  focalPoint: {field: 'questions', reasonVi: 'Câu hỏi là việc người xem phải làm tiếp.'},
  layout: 'split',
  samples: {
    typical: {
      eyebrow: 'Thảo luận',
      title: 'Bạn đã hiểu đạo hàm?',
      lead: 'Đạo hàm đo tốc độ thay đổi ==tại đúng một điểm==.',
      questions: [
        'Hàm $y = |x|$ có đạo hàm tại $x = 0$ không?',
        'Hàm liên tục thì có chắc có đạo hàm không?',
        'Tiếp tuyến nằm ngang cho biết điều gì về $f\'(x_0)$?',
      ],
      instructor: 'Tổ Toán, khối 11',
    },
    shortest: {title: 'Hỏi đáp', questions: ['Số 0 có phải số chẵn?']},
    longest: {
      eyebrow: 'Sinh học 10, trao đổi chất qua màng',
      title: 'Thẩm thấu trong đời sống hằng ngày',
      subtitle: 'Nước đi từ nơi thế nước cao đến nơi thấp hơn',
      lead: 'Màng tế bào cho nước đi qua dễ hơn nhiều so với phần lớn chất tan.',
      questions: [
        {question: 'Vì sao rau héo tươi lại sau khi ngâm trong nước sạch?', hint: 'so nồng độ trong và ngoài tế bào'},
        {question: 'Vì sao ướp muối giúp thực phẩm lâu bị hỏng?', hint: 'vi khuẩn mất nước'},
        {question: 'Truyền nước cất vào tĩnh mạch thì hồng cầu ra sao?', hint: 'nước đi vào trong tế bào'},
      ],
      instructor: 'Nhóm biên soạn Sinh học phổ thông',
    },
  },
  docs: {
    mdx: `<VideoClosingQaScene title="Hỏi đáp" questions={['Số 0 có phải số chẵn?']} />`,
    jsx: `import {VideoClosingQaScene} from '@lib/video';

export const Example = () => (
  <VideoClosingQaScene
    title="Câu hỏi cuối bài"
    lead="Thử trả lời trước khi xem bài sau."
    questions={['Vì sao mẫu số phải khác 0?']}
    instructor="Tổ Toán"
  />
);`,
  },
};
