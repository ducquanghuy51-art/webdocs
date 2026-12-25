import type {RawShowcaseItem} from '../../types';

const demos = () => import('./code.demos');

export const PRIMITIVES_CODE_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'primitives-code-block',
    order: 510,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoCodeBlock',
    filePath: 'src/lib/primitives/code/VideoCodeBlock.tsx',
    summary: 'Khối mã nguồn đứng yên có số dòng và dòng nổi bật; xem mã theo từng bước thì dùng CodeWindow.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoCodeBlockDemo),
    usageCode: `import {VideoCodeBlock} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoCodeBlock title="tong.py" language="python" highlightLines="2-3" code={"def tong(a):\\n    s = 0\\n    for x in a: s += x\\n    return s"} />
  </VideoStageLayout>
);`,
    props: [
      {name: 'code', type: 'string', defaultValue: 'bắt buộc', description: 'Mã nguồn.'},
      {name: 'language', type: 'string', defaultValue: '—', description: 'Tên ngôn ngữ.'},
      {name: 'highlightLines', type: 'number[] | string', defaultValue: '—', description: 'Dòng nổi bật, ví dụ "1,3-5".'},
      {name: 'showLineNumbers', type: 'boolean', defaultValue: 'true', description: 'Hiện số dòng.'},
      {name: 'title / caption', type: 'string / ReactNode', defaultValue: '—', description: 'Tiêu đề trên và chú thích dưới.'},
      {name: 'textSize', type: '\'display\' | \'title\' | \'subtitle\' | \'body\' | \'label\' | \'caption\' | \'code\'', defaultValue: '\'code\'', description: 'Bậc cỡ chữ của theme.'},
      {name: 'delayFrames / durationFrames / animate', type: 'number / number / boolean', defaultValue: '0 / 18 / true', description: 'Nhịp vào khung; animate={false} để đứng yên.'},
    ],
  },
];
