import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const narrativeHookProfile: TemplateProfile<'video', 'narrative-hook'> = {
  id: 'narrative-hook',
  medium: 'video',
  purposeVi: 'Người học tò mò và tự đoán câu trả lời trước khi vào bài.',
  rules: {enterFrames: 132, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    question: 'Câu hỏi gây tò mò, gắn với điều bài sẽ giải thích.',
    statistic: 'Con số bất ngờ, hiện sau câu hỏi: giá trị, đơn vị, nhãn và lời so sánh.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 24, max: 40}},
    subtitle: {characters: {min: 8, ideal: 28, max: 36}},
    question: {characters: {min: 16, ideal: 80, max: 115}},
    statistic: {characters: {min: 1, ideal: 30, max: 52}},
  },
  overflow: {strategy: 'error', noteVi: 'Câu hỏi quá dài không còn là câu hỏi mở đầu: hãy rút gọn.'},
  focalPoint: {field: 'question', reasonVi: 'Câu hỏi mở đầu giữ người xem; con số chỉ làm nó thêm bất ngờ.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Toán 11 · Cấp số nhân',
      title: 'Gấp giấy lên tới đâu?',
      question: 'Gấp đôi một tờ giấy dày 0,1 mm liên tiếp ==42 lần==, chồng giấy sẽ dày bao nhiêu?',
      statistic: {
        label: 'Bề dày sau 42 lần gấp',
        value: '439 805',
        unit: 'km',
        detail: 'Xa hơn Mặt Trăng, vốn cách khoảng 384 400 km.',
      },
    },
    shortest: {title: 'Thử đoán', question: 'Vì sao trời xanh?'},
    longest: {
      eyebrow: 'Xác suất 11 · Biến cố đối',
      title: 'Nghịch lí ngày sinh trong lớp học',
      subtitle: 'Trực giác thường đoán sai rất xa',
      question:
        'Trong một lớp chỉ có ==23 học sinh==, khả năng có ít nhất hai bạn trùng ngày sinh là cao hay thấp hơn một nửa?',
      statistic: {
        label: 'Xác suất có hai bạn trùng',
        value: '50,7',
        unit: '%',
        detail: 'Giả sử 365 ngày sinh đồng khả năng, độc lập.',
      },
    },
  },
  docs: {
    mdx: `<VideoNarrativeHookScene
  title="Gấp giấy lên tới đâu?"
  question="Gấp đôi tờ giấy dày 0,1 mm 42 lần thì dày bao nhiêu?"
  statistic={{value: '439 805', unit: 'km', label: 'Bề dày chồng giấy'}}
/>`,
    jsx: `import {VideoNarrativeHookScene} from '@lib/video';

export const Example = () => (
  <VideoNarrativeHookScene
    title="Gấp giấy lên tới đâu?"
    question="Gấp đôi tờ giấy dày 0,1 mm 42 lần thì dày bao nhiêu?"
    statistic={{value: '439 805', unit: 'km', label: 'Bề dày chồng giấy'}}
  />
);`,
  },
};
