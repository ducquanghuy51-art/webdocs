import type {RawShowcaseItem} from '../../types';

const demos = () => import('./overlays.demos');

export const PRIMITIVES_OVERLAYS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'general-title-card',
    order: 560,
    libraryId: 'primitives' as const,
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/general',
    name: 'VideoTitleCard',
    filePath: 'src/lib/primitives/overlays/VideoTitleCard.tsx',
    summary: 'Studio title & chapter card v2 with 5 variants, ReactNode/LaTeX support, aspect-aware computeLayoutScale (sharp >= 60px on 9:16), optical centering, accent rule, and optional VideoCompositeBackdrop.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.VideoTitleCardDemo),
    usageCode: `import {Sequence} from 'remotion';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';
import {
  VideoTitleCard,
} from '@lib/primitives';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <Sequence from={0} durationInFrames={90}>
      <VideoTitleCard
        variant="glass-card"
        motionPreset="masked-rise"
        backdropPreset="studio-aurora"
        eyebrow="CHƯƠNG 01 · GIẢI TÍCH"
        title={<span>Tích phân <Latex latex="\\int_a^b f(x)\\,
  dx" fontSize={72} /></span>}
        subtitle="Trực quan hóa diện tích hình thang cong"
        showAccentRule
        fadeInFrames={18}
        outFrames={12}
        totalFrames={90}
      />
    </Sequence>
  </VideoStageLayout>
);`,
  props: [
      {name: 'title',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Main display title (plain string, JSX, or <Latex />).'},
  {name: 'subtitle',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Optional secondary subtitle line.'},
  {name: 'eyebrow',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Uppercase tracked kicker displayed above title.'},
  {name: 'chapterNumber',
  type: 'string | number',
  defaultValue: 'undefined',
  description: 'Section/chapter index shown in chapter & split-hero variants.'},
  {name: 'meta',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Metadata footer line (author, unit, duration).'},
  {name: 'variant',
  type: "'centered' | 'editorial' | 'chapter' | 'split-hero' | 'glass-card'",
  defaultValue: "'centered'",
  description: 'Visual framing archetype.'},
  {name: 'motionPreset',
  type: "'spring-slide' | 'masked-rise' | 'kinetic'",
  defaultValue: "'spring-slide'",
  description: 'Entrance choreography preset for title/subtitle.'},
  {name: 'showAccentRule',
  type: 'boolean',
  defaultValue: 'auto',
  description: 'Draws animated horizontal accent rule below title.'},
  {name: 'backdropPreset',
  type: 'BackdropStagePreset',
  defaultValue: 'undefined',
  description: 'Optional VideoCompositeBackdrop rendered behind the title card.'},
  {name: 'align',
  type: "'center' | 'left'",
  defaultValue: 'auto by variant',
  description: 'Horizontal text alignment override.'},
  {name: 'fadeInFrames',
  type: 'number',
  defaultValue: '20',
  description: 'Fade-in duration in frames.'},
  {name: 'outFrames',
  type: 'number',
  defaultValue: 'fadeOutEndFrames (0)',
  description: 'Exit fade duration before totalFrames.'},
  {name: 'totalFrames',
  type: 'number',
  defaultValue: 'useSafeVideoConfig()',
  description: 'Sequence frame count for fade-out.'},
  ],
  },
  {
    id: 'general-callout-box',
    order: 620,
  libraryId: 'primitives',
  libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
  packageName: '@lib/general',
  name: 'VideoCallout',
  filePath: 'src/lib/primitives/overlays/VideoCallout.tsx',
  summary: 'Hộp ghi chú năm sắc thái. Mỗi sắc thái có biểu tượng riêng nên nhận ra được cả khi không phân biệt được màu.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  loadDemo: () => demos().then((m) => m.VideoCalloutDemo),
  usageCode: `import {VideoCallout} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={140}>
    <VideoCallout tone="success" title="Cần nhớ" delayFrames={8}>
      {"Nếu $f'(x) > 0$ với mọi $x \\\\in K$ thì $f$ đồng biến trên $K$."}
    </VideoCallout>
  </VideoStageLayout>
);`,
  props: [
    {name: 'children', type: 'ReactNode', defaultValue: 'bắt buộc', description: 'Nội dung. Là chữ thì viết được $công thức$, **đậm** và ==điểm nhấn==.'},
    {name: 'title', type: 'ReactNode', defaultValue: 'tùy chọn', description: 'Tiêu đề, mang màu của sắc thái.'},
    {name: 'tone', type: "'neutral' | 'info' | 'success' | 'warning' | 'danger'", defaultValue: 'neutral', description: 'Sắc thái: quyết định màu và biểu tượng.'},
    {name: 'variant', type: "'accent-bar' | 'subtle' | 'outline'", defaultValue: 'accent-bar', description: 'Vạch màu bên trái, nền nhạt, hoặc khung viền mảnh.'},
    {name: 'showIcon', type: 'boolean', defaultValue: 'true', description: 'Tắt biểu tượng thì tên sắc thái được viết thành chữ khi không có tiêu đề.'},
    {name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Hiện dần và nhích lên khi vào cảnh.'},
    {name: 'delayFrames, durationFrames', type: 'number', defaultValue: '0, 18', description: 'Lúc vào cảnh và độ dài chuyển động, tính bằng khung hình.'},
  ],
  },
  {
    id: 'primitives-section-header',
    order: 630,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoSectionHeader',
    filePath: 'src/lib/primitives/overlays/VideoSectionHeader.tsx',
    summary: 'Tiêu đề mục đặt trên biểu đồ, mã nguồn hay sơ đồ, có số mục, dòng dẫn, nét nhấn và phụ đề.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.SectionHeaderDemo),
    usageCode: `import {VideoSectionHeader} from '@lib/primitives';`,
    props: [
      {name: 'title', type: 'ReactNode', defaultValue: 'bắt buộc', description: 'Tiêu đề; là chữ thì viết được $công thức$.'},
      {name: 'eyebrow, badge', type: 'ReactNode, string', defaultValue: 'tùy chọn', description: 'Dòng dẫn và số mục phía trên tiêu đề.'},
      {name: 'subtitle', type: 'ReactNode', defaultValue: 'tùy chọn', description: 'Dòng giải thích dưới tiêu đề.'},
      {name: 'align', type: "'left' | 'center'", defaultValue: 'left', description: 'Căn lề.'},
    ],
  },
  {
    id: 'primitives-floating-notice',
    order: 640,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoFloatingNotice',
    filePath: 'src/lib/primitives/overlays/VideoFloatingNotice.tsx',
    summary: 'Timed slide-in / auto-dismiss floating notice toast anchored to 6 safe screen positions.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoFloatingNoticeDemo),
    usageCode: `import {VideoFloatingNotice} from '@lib/primitives';`,
    props: [
      {name: 'position', type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", defaultValue: "'top-right'", description: 'Safe anchor corner.'},
      {name: 'holdFrames', type: 'number', defaultValue: '60', description: 'Visible duration before auto-dismiss.'},
    ],
  },
  {
    id: 'primitives-speech-bubble',
    order: 650,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoSpeechBubble',
    filePath: 'src/lib/primitives/overlays/VideoSpeechBubble.tsx',
    summary: 'Directional speech/note bubble with a 4-way pointer tail for annotating diagrams or characters.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoSpeechBubbleDemo),
    usageCode: `import {VideoSpeechBubble} from '@lib/primitives';`,
    props: [
      {name: 'tail', type: "'top' | 'bottom' | 'left' | 'right' | 'none'", defaultValue: "'bottom'", description: 'Pointer tail direction.'},
    ],
  },
  {
    id: 'primitives-topic-pill-bar',
    order: 660,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoTopicPillBar',
    filePath: 'src/lib/primitives/overlays/VideoTopicPillBar.tsx',
    summary: 'Compact breadcrumb/context pill bar for keeping multi-scene lessons oriented.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTopicPillBarDemo),
    usageCode: `import {VideoTopicPillBar} from '@lib/primitives';`,
    props: [
      {name: 'items', type: 'TopicPillItem[]', defaultValue: 'required', description: 'Breadcrumb items.'},
    ],
  },
];
