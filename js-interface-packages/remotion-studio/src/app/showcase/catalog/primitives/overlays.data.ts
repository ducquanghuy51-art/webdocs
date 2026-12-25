import type {RawShowcaseItem} from '../../types';

const demos = () => import('./overlays.demos');

export const PRIMITIVES_OVERLAYS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'general-title-card',
    order: 560,
    libraryId: 'primitives' as const,
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/general',
    name: 'TitleCard',
    filePath: 'src/lib/primitives/overlays/TitleCard.tsx',
    summary: 'Studio title & chapter card v2 with 5 variants, ReactNode/LaTeX support, aspect-aware computeLayoutScale (sharp >= 60px on 9:16), optical centering, accent rule, and optional CompositeBackdrop.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.TitleCardDemo),
    usageCode: `import {Sequence} from 'remotion';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';
import {
  TitleCard,
} from '@lib/primitives';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <Sequence from={0} durationInFrames={90}>
      <TitleCard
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
  description: 'Optional CompositeBackdrop rendered behind the title card.'},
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
  name: 'CalloutBox',
  filePath: 'src/lib/primitives/overlays/CalloutBox.tsx',
  summary: 'Highlighted definition or takeaway box styled by theme.layout tokens and animated with Fade + ClipWipe.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CalloutBoxDemo),
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  CalloutBox,
} from '@lib/primitives';

export const Example = () => (
  <VideoStageLayout padding={140}>
    <CalloutBox label="Key Definition" delayFrames={8} width={960}>
      The definite integral <Latex latex="\\int_a^b f(x)\\,
  dx" fontSize={32} /> measures signed area.
    </CalloutBox>
  </VideoStageLayout>
);`,
  props: [
      {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Header label above body.'},
  {name: 'children',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Body content or inline Latex.'},
  {name: 'accentColor',
  type: 'string',
  defaultValue: 'theme.colors.accent',
  description: 'Left accent bar and label color.'},
  {name: 'delayFrames / delaySec',
  type: 'number',
  defaultValue: '0',
  description: 'Delay before wipe starts (frames or FPS-independent seconds).'},
  {name: 'wipeDurationFrames',
  type: 'number',
  defaultValue: '26',
  description: 'ClipWipe duration in frames.'},
  ],
  },
  {
    id: 'primitives-section-header',
    order: 630,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'SectionHeader',
    filePath: 'src/lib/primitives/overlays/SectionHeader.tsx',
    summary: 'Compact scene/section header with step badge, kicker, animated accent rule, and subtitle.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.SectionHeaderDemo),
    usageCode: `import {SectionHeader} from '@lib/primitives';`,
    props: [
      {name: 'title', type: 'ReactNode', defaultValue: 'required', description: 'Section title.'},
      {name: 'stepBadge / kicker', type: 'string / ReactNode', defaultValue: 'undefined', description: 'Optional step badge and uppercase kicker.'},
    ],
  },
  {
    id: 'primitives-floating-notice',
    order: 640,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'FloatingNotice',
    filePath: 'src/lib/primitives/overlays/FloatingNotice.tsx',
    summary: 'Timed slide-in / auto-dismiss floating notice toast anchored to 6 safe screen positions.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.FloatingNoticeDemo),
    usageCode: `import {FloatingNotice} from '@lib/primitives';`,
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
    name: 'SpeechBubble',
    filePath: 'src/lib/primitives/overlays/SpeechBubble.tsx',
    summary: 'Directional speech/note bubble with a 4-way pointer tail for annotating diagrams or characters.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.SpeechBubbleDemo),
    usageCode: `import {SpeechBubble} from '@lib/primitives';`,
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
    name: 'TopicPillBar',
    filePath: 'src/lib/primitives/overlays/TopicPillBar.tsx',
    summary: 'Compact breadcrumb/context pill bar for keeping multi-scene lessons oriented.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.TopicPillBarDemo),
    usageCode: `import {TopicPillBar} from '@lib/primitives';`,
    props: [
      {name: 'items', type: 'TopicPillItem[]', defaultValue: 'required', description: 'Breadcrumb items.'},
    ],
  },
];
