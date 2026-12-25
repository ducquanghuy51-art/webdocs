import type {RawShowcaseItem} from '../../types';

const demos = () => import('./media.demos');

export const PRIMITIVES_MEDIA_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'primitives-media-frame',
    order: 520,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoMediaFrame',
    filePath: 'src/lib/primitives/media/VideoMediaFrame.tsx',
    summary: 'Khung ảnh hoặc nội dung tùy ý, kèm tiêu đề, chú thích và nguồn.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoMediaFrameDemo),
    usageCode: `import {VideoMediaFrame} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoMediaFrame title="Sơ đồ con lắc đơn" caption="Hình 1" source="SGK Vật lí 11">
      <span>Nội dung hình</span>
    </VideoMediaFrame>
  </VideoStageLayout>
);`,
    props: [
      {name: 'src + alt | children', type: 'string + string | ReactNode', defaultValue: 'bắt buộc', description: 'Ảnh phải có mô tả thay thế.'},
      {name: 'aspectRatio / fit', type: 'string / \'contain\' | \'cover\' | \'fill\'', defaultValue: '\'16 / 9\' / \'contain\'', description: 'Tỷ lệ khung và cách đặt ảnh.'},
      {name: 'source', type: 'string', defaultValue: '—', description: 'Nguồn ảnh.'},
      {name: 'title / caption', type: 'string / ReactNode', defaultValue: '—', description: 'Tiêu đề trên và chú thích dưới.'},
      {name: 'delayFrames / durationFrames / animate', type: 'number / number / boolean', defaultValue: '0 / 18 / true', description: 'Nhịp vào khung; animate={false} để đứng yên.'},
    ],
  },
  {
    id: 'primitives-before-after',
    order: 521,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoBeforeAfterCompare',
    filePath: 'src/lib/primitives/media/VideoBeforeAfterCompare.tsx',
    summary: 'So sánh trước và sau: hai cột, khung dọc thì xếp chồng; phần sau hiện sau.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoBeforeAfterCompareDemo),
    usageCode: `import {VideoBeforeAfterCompare} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoBeforeAfterCompare before="$x^2 - 5x + 6 = 0$" after="$(x-2)(x-3) = 0$" title="Phân tích thành nhân tử" />
  </VideoStageLayout>
);`,
    props: [
      {name: 'before / after', type: 'ReactNode', defaultValue: 'bắt buộc', description: 'Chuỗi viết được $công thức$.'},
      {name: 'beforeLabel / afterLabel', type: 'string', defaultValue: '\'Trước\' / \'Sau\'', description: 'Nhãn hai cột.'},
      {name: 'title / caption', type: 'string / ReactNode', defaultValue: '—', description: 'Tiêu đề trên và chú thích dưới.'},
      {name: 'staggerFrames', type: 'number', defaultValue: '18', description: 'Phần sau hiện trễ.'},
      {name: 'delayFrames / durationFrames / animate', type: 'number / number / boolean', defaultValue: '0 / 18 / true', description: 'Nhịp vào khung; animate={false} để đứng yên.'},
    ],
  },
];
