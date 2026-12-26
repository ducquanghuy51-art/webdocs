import type {RawShowcaseItem} from '../../types';

const demos = () => import('./stages.demos');

export const LAYOUTS_STAGES_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-stage-layout',
    order: 60,
    libraryId: 'general',
    libraryLabel: 'Layouts & Stages',
    packageName: '@lib/core',
    name: 'VideoStageLayout',
    filePath: 'src/lib/video/stage/shell/VideoStageLayout.tsx',
    summary: 'Multi-aspect StageContext provider & AbsoluteFill wrapper delivering orientation, 1080p scale, STAGE_Z_LAYERS, broadcast/social safeInsets, and authoring guides.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.StageLayoutDemo),
    usageCode: `import {VideoSafeAreaBox, VideoStageLayout, useStageContext} from '@lib/video';

export const Example = () => {
  const {orientation} = useStageContext();
  return (
    <VideoStageLayout safeArea="broadcast-title" showSafeGuides>
      <VideoSafeAreaBox>
        <h1 style={{fontSize: 48, margin: 0}}>Stage ({orientation})</h1>
      </VideoSafeAreaBox>
    </VideoStageLayout>
  );
};`,
    props: [
      {name: 'backgroundColor', type: 'string', defaultValue: 'theme.colors.background', description: 'Canvas fill color.'},
      {name: 'padding', type: 'number', defaultValue: '0', description: 'Extra inner padding in pixels.'},
      {name: 'align', type: "'center' | 'start'", defaultValue: "'center'", description: 'Flex alignment inside AbsoluteFill.'},
      {name: 'safeArea', type: "'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'", defaultValue: "'none'", description: 'Computes safeInsets in StageContext for broadcast or vertical social HUDs.'},
      {name: 'applySafeInsets', type: 'boolean', defaultValue: 'false', description: 'Pads VideoStageLayout itself by safeInsets (leave false when using full-bleed backdrops + VideoSafeAreaBox).'},
      {name: 'showSafeGuides', type: 'boolean', defaultValue: 'false', description: 'Overlays non-interactive dashed safe-area bounds during slide authoring.'},
    ],
  },
  {
    id: 'core-safe-area-box',
    order: 70,
    libraryId: 'general',
    libraryLabel: 'Layouts & Stages',
    packageName: '@lib/core',
    name: 'VideoSafeAreaBox',
    filePath: 'src/lib/video/stage/view/VideoSafeAreaBox.tsx',
    summary: 'Foreground safe-zone container inheriting StageContext safeInsets (or custom preset) while keeping background layers edge-to-edge.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.SafeAreaBoxDemo),
    usageCode: `import {VideoAuroraMeshBackdrop} from '@lib/primitives';
import {VideoSafeAreaBox, VideoStageLayout} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="social-vertical" showSafeGuides>
    <VideoAuroraMeshBackdrop />
    <VideoSafeAreaBox>
      <SplitFrame primary={<div>Visual</div>} secondary={<div>Auto portrait stack</div>} />
    </VideoSafeAreaBox>
  </VideoStageLayout>
);`,
  props: [
      {name: 'safeArea',
  type: "'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'",
  defaultValue: 'inherited',
  description: 'Optional safe-zone preset override.'},
  {name: 'extraPadding',
  type: 'number',
  defaultValue: '0',
  description: 'Additional uniform padding added on top of safeInsets.'},
  {name: 'align / justify',
  type: 'Flex alignment',
  defaultValue: "'stretch' / 'center'",
  description: 'Child alignment inside safe area.'},
  ],
  },
  {
    id: 'general-lower-third',
    order: 670,
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'VideoLowerThird',
  filePath: 'src/lib/video/navigation/overlays/VideoLowerThird.tsx',
  summary: 'Corner overlay label anchored to StageContext safeInsets on STAGE_Z_LAYERS.hud with horizontal SpringSlide.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  loadDemo: () => demos().then((m) => m.LowerThirdDemo),
  usageCode: `import {Sequence} from 'remotion';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  VideoLowerThird,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <Sequence from={0} durationInFrames={90}>
      <VideoLowerThird
        heading="Definite Integrals"
        subheading="Section 02 · Fundamental Theorem"
        position="bottom-left"
        outFrames={12}
        totalFrames={90}
      />
    </Sequence>
  </VideoStageLayout>
);`,
  props: [
      {name: 'heading',
  type: 'string',
  defaultValue: 'required',
  description: 'Primary overlay title.'},
  {name: 'subheading',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional subtitle below heading.'},
  {name: 'position',
  type: "'bottom-left' | 'bottom-right'",
  defaultValue: "'bottom-left'",
  description: 'Corner placement inside safe area.'},
  {name: 'outFrames',
  type: 'number',
  defaultValue: '0',
  description: 'Fade-out duration at end of sequence.'},
  {name: 'totalFrames',
  type: 'number',
  defaultValue: 'useSafeVideoConfig()',
  description: 'Sequence frame count for fade-out.'},
  ],
  },
  {
    id: 'general-step-badge',
    order: 680,
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'VideoStepBadge',
  filePath: 'src/lib/video/navigation/overlays/VideoStepBadge.tsx',
  summary: 'Numbered step indicator with spring-scaled badge and staggered horizontal text reveal.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.StepBadgeDemo),
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  VideoStepBadge,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout align="start" padding={160}>
    <VideoStepBadge
      step={1}
      label="Define the interval"
      description="Set integration bounds from x = 0 to x = 2."
      delayFrames={4}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'step',
  type: 'number | string',
  defaultValue: 'required',
  description: 'Step number or short marker.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'required',
  description: 'Step title text.'},
  {name: 'description',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional explanation below label.'},
  {name: 'accentColor',
  type: 'string',
  defaultValue: 'theme.colors.accent',
  description: 'Circular badge fill color.'},
  {name: 'delayFrames / delaySec',
  type: 'number',
  defaultValue: '0',
  description: 'Local delay before step appears.'},
  ],
  },
  {
    id: 'general-youtube-landscape-stage',
    order: 3100,
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'VideoYoutubeStage',
    filePath: 'src/lib/video/stage/view/VideoYoutubeStage.tsx',
    summary: 'Stage wrapper chuẩn 16:9 (1920×1080) cho YouTube Video & Facebook Video ngang với safeArea broadcast-action.',
    durationInFrames: 150,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoYoutubeStageDemo),
    usageCode: `<VideoYoutubeStage platform="youtube-16x9">\n  <SplitFrame primary={<div />} secondary={<div />} />\n</VideoYoutubeStage>`,
    props: [{name: 'platform', type: "'youtube-16x9' | 'facebook-video-16x9'", defaultValue: "'youtube-16x9'", description: 'Target landscape profile.'}],
  },
  {
    id: 'general-vertical-short-stage',
    order: 3110,
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'VideoVerticalShortStage',
    filePath: 'src/lib/video/stage/view/VideoVerticalShortStage.tsx',
    summary: 'Stage wrapper chuẩn 9:16 (1080×1920) cho TikTok, YouTube Shorts, Facebook Reels; tự bật social-vertical safe area và hỗ trợ hookBanner.',
    durationInFrames: 150,
    fps: 30,
    width: 1080,
    height: 1920,
    loadDemo: () => demos().then((m) => m.VideoVerticalShortStageDemo),
    usageCode: `<VideoVerticalShortStage platform="tiktok-9x16" hookBanner="Hook">\n  <SplitFrame primary={<div />} secondary={<div />} />\n</VideoVerticalShortStage>`,
    props: [
      {name: 'platform', type: "'tiktok-9x16' | 'youtube-shorts-9x16' | 'facebook-reels-9x16'", defaultValue: "'tiktok-9x16'", description: 'Target vertical short profile.'},
      {name: 'hookBanner', type: 'React.ReactNode', defaultValue: 'undefined', description: 'Optional top hook pill below safeInsets.top.'},
    ],
  },
  {
    id: 'general-social-feed-stage',
    order: 3120,
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'VideoSocialFeedStage',
    filePath: 'src/lib/video/stage/view/VideoSocialFeedStage.tsx',
    summary: 'Stage wrapper chuẩn 4:5 (1080×1350) & 1:1 (1080×1080) cho Facebook/Instagram Feed.',
    durationInFrames: 150,
    fps: 30,
    width: 1080,
    height: 1350,
    loadDemo: () => demos().then((m) => m.VideoSocialFeedStageDemo),
    usageCode: `<VideoSocialFeedStage platform="facebook-feed-4x5">\n  <FocusInsetFrame main={<div />} />\n</VideoSocialFeedStage>`,
    props: [{name: 'platform', type: "'facebook-feed-4x5' | 'square-1x1'", defaultValue: "'facebook-feed-4x5'", description: 'Target feed aspect profile.'}],
  },
];
