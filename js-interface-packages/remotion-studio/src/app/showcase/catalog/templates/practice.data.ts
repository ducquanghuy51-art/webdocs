import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./practice.demos');

export const TEMPLATES_PRACTICE_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'step-derivation',
    componentName: 'VideoStepDerivationScene',
    order: 3390,
    loadDemo: () => demos().then((m) => m.VideoStepDerivationSceneDemo),
    contract: {
      summary: 'Biến đổi một biểu thức hay một lập luận qua từng bước để người xem thấy kết quả từ đâu ra.',
      durationInFrames: 254,
      usageCode: `import {VideoStepDerivationScene} from '@lib/video';

export const Example = () => (
  <VideoStepDerivationScene
    title="Giải phương trình bậc nhất"
    steps={[
      {title: 'Chuyển 3 sang vế phải', latex: '2x = 7 - 3'},
      {title: 'Chia hai vế cho 2', latex: 'x = 2'},
    ]}
    conclusion="Phương trình $2x + 3 = 7$ có nghiệm $x = 2$."
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'steps', type: 'ReasoningEntry[]', defaultValue: 'bắt buộc', description: 'Từng bước theo thứ tự: `title` nói bước làm gì, `latex` là biểu thức sau bước đó, `detail` nêu lý do.'},
        {name: 'conclusion', type: 'string', defaultValue: 'tùy chọn', description: 'Câu chốt của cả chuỗi. Viết công thức ngắn trong $…$.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'code-walkthrough',
    componentName: 'VideoCodeWalkthroughScene',
    order: 3400,
    loadDemo: () => demos().then((m) => m.VideoCodeWalkthroughSceneDemo),
    contract: {
      summary: 'Đọc một đoạn mã ngắn theo từng chỗ cần chú ý để người xem hiểu vì sao viết như vậy.',
      durationInFrames: 225,
      usageCode: `import {VideoCodeWalkthroughScene} from '@lib/video';

export const Example = () => (
  <VideoCodeWalkthroughScene
    title="Tổng các số từ 1 đến n"
    language="python"
    code={'def tong(n):\\n    s = 0\\n    for i in range(1, n + 1):\\n        s += i\\n    return s'}
    codeNotes={[{lines: '3-4', title: 'Cộng dồn', detail: 'Lặp đúng n lần.'}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'code', type: 'string', defaultValue: 'bắt buộc', description: 'Đoạn mã, tối đa 12 dòng. Dòng không quá 42 ký tự thì ghi chú đứng cạnh mã.'},
        {name: 'language', type: 'string', defaultValue: 'bắt buộc', description: 'Tên ngôn ngữ, ví dụ `python`.'},
        {name: 'codeNotes', type: '{lines, title?, detail?}[]', defaultValue: 'bắt buộc', description: 'Ghi chú theo thứ tự giảng: `lines` như "2" hoặc "4-5", kèm `title` và `detail`.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'worked-example',
    componentName: 'VideoWorkedExampleScene',
    order: 3410,
    loadDemo: () => demos().then((m) => m.VideoWorkedExampleSceneDemo),
    contract: {
      summary: 'Giải trọn một bài toán mẫu: đọc đề, chọn hướng, làm từng bước và chốt đáp số.',
      durationInFrames: 279,
      usageCode: `import {VideoWorkedExampleScene} from '@lib/video';

export const Example = () => (
  <VideoWorkedExampleScene
    title="Diện tích hình tròn"
    problem="Tính diện tích hình tròn bán kính 3 cm."
    steps={[{title: 'Thay vào công thức', latex: 'S = \\\\pi r^2 = 9\\\\pi'}]}
    answer="$9\\\\pi \\\\approx 28{,}3$ cm²"
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'problem', type: 'string', defaultValue: 'bắt buộc', description: 'Đề bài đầy đủ số liệu. Công thức viết trong $…$.'},
        {name: 'strategy', type: 'ContentEntry', defaultValue: 'tùy chọn', description: 'Ý tưởng giải trong một, hai câu.'},
        {name: 'steps', type: 'ReasoningEntry[]', defaultValue: 'tùy chọn', description: 'Các bước tính: `title`, `latex`, `detail`.'},
        {name: 'answer', type: 'string', defaultValue: 'tùy chọn', description: 'Đáp số kèm đơn vị.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'summary-checklist',
    componentName: 'VideoSummaryChecklistScene',
    order: 3420,
    loadDemo: () => demos().then((m) => m.VideoSummaryChecklistSceneDemo),
    contract: {
      summary: 'Gom lại những điều phải nhớ cuối bài và chỉ việc nên làm tiếp.',
      durationInFrames: 239,
      usageCode: `import {VideoSummaryChecklistScene} from '@lib/video';

export const Example = () => (
  <VideoSummaryChecklistScene
    title="Trước khi nộp bài"
    checklist={['Đọc lại đề', 'Kiểm đơn vị', 'Thử lại nghiệm']}
    nextAction="Làm đề ôn số 2."
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'checklist', type: 'ContentEntry[]', defaultValue: 'bắt buộc', description: 'Mỗi mục là một câu, hoặc `title` kèm `detail`.'},
        {name: 'nextAction', type: 'string', defaultValue: 'tùy chọn', description: 'Một việc cụ thể người học làm sau video.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'closing-qa',
    componentName: 'VideoClosingQaScene',
    order: 3430,
    loadDemo: () => demos().then((m) => m.VideoClosingQaSceneDemo),
    contract: {
      summary: 'Kết bài bằng vài câu hỏi để người học tự kiểm mình và thảo luận.',
      durationInFrames: 258,
      usageCode: `import {VideoClosingQaScene} from '@lib/video';

export const Example = () => (
  <VideoClosingQaScene
    title="Câu hỏi cuối bài"
    lead="Thử trả lời trước khi xem bài sau."
    questions={['Vì sao mẫu số phải khác 0?']}
    instructor="Tổ Toán"
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'questions', type: '(string | QuestionItem)[]', defaultValue: 'bắt buộc', description: 'Câu hỏi mở: chuỗi, hoặc `question` kèm `hint` và `badge`.'},
        {name: 'lead', type: 'string', defaultValue: 'tùy chọn', description: 'Một câu dẫn nối bài học với câu hỏi.'},
        {name: 'instructor', type: 'string', defaultValue: 'tùy chọn', description: 'Tên người giảng hoặc nhóm biên soạn.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'system-architecture',
    componentName: 'VideoSystemArchitectureScene',
    order: 3440,
    loadDemo: () => demos().then((m) => m.VideoSystemArchitectureSceneDemo),
    contract: {
      summary: 'Cho thấy một hệ thống gồm những tầng nào và dữ liệu đi qua chúng theo thứ tự ra sao.',
      durationInFrames: 201,
      usageCode: `import {VideoSystemArchitectureScene} from '@lib/video';

export const Example = () => (
  <VideoSystemArchitectureScene
    title="Ứng dụng ba tầng"
    layers={[
      {title: 'Giao diện', metric: 'Web'},
      {title: 'Nghiệp vụ', metric: 'API', emphasis: true},
      {title: 'Dữ liệu', metric: 'SQL'},
    ]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'layers', type: '(string | ContentItem)[]', defaultValue: 'bắt buộc', description: 'Từng tầng từ trên xuống: chuỗi, hoặc `title`, `detail`, `metric`, `badge`. Đặt `emphasis` cho một tầng cần nhấn.'},
      ],
    },
  }),
];
