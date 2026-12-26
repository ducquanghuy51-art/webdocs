import type {RawShowcaseItem} from '../../types';

const demos = () => import('./runtime.demos');

export const CORE_RUNTIME_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-math-backend-provider',
    order: 20,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MathBackendProvider & Fonts',
    filePath: 'src/lib/core/runtime/MathBackendContext.tsx',
    summary: 'Pluggable MathRenderBackend context (enabling pure-SVG math without <foreignObject>) paired with waitForCoreFonts() / useWaitForCoreFonts() headless FOUT guard.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.MathBackendProviderDemo),
    usageCode: `import {
  MathBackendProvider,
  type MathRenderBackend,
  useWaitForCoreFonts,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

const myVectorBackend: MathRenderBackend = {
  id: 'typst-svg',
  supportsPureSvg: true,
  render: ({latex}) => ({kind: 'svg', viewBox: '0 0 300 60', svgMarkup: \`<text y="40">\${latex}</text>\`}),
};

export const Example = () => {
  useWaitForCoreFonts(); // Holds Remotion delayRender until UI + KaTeX fonts load
  return (
    <MathBackendProvider backend={myVectorBackend}>
      <VideoStageLayout>
        <svg viewBox="0 0 600 120">
          <SvgLatex latex="E = mc^2" x={300} y={60} spokenLabel="E equals m c squared" />
        </svg>
      </VideoStageLayout>
    </MathBackendProvider>
  );
};`,
    props: [
      {name: 'backend', type: 'MathRenderBackend', defaultValue: 'KATEX_DOM_BACKEND', description: 'Renderer implementing {id, supportsPureSvg, render(req)}. Pure-SVG backends bypass <foreignObject> in <SvgLatex>.'},
      {name: 'waitForCoreFonts(opts)', type: 'Promise<CoreFontsReadinessResult>', defaultValue: 'async helper', description: 'Loads UI + Vietnamese diacritics + Mono + KaTeX font faces with timeout safety; resolves immediately in SSR/Node.'},
      {name: 'useWaitForCoreFonts(opts)', type: 'CoreFontsReadinessResult', defaultValue: 'React hook', description: 'Calls Remotion delayRender()/continueRender() automatically inside compositions to eliminate frame-0 FOUT.'},
    ],
  },
  {
    id: 'core-seed-provider',
    order: 80,
  libraryId: 'core',
  libraryLabel: 'Core Primitives',
  packageName: '@lib/core',
  name: 'SeedProvider',
  filePath: 'src/lib/core/runtime/SeedContext.tsx',
  summary: 'Hierarchical deterministic PRNG scope paired with useSvgId() so multiple sibling VideoParticleField or VideoHighlighterSweep instances differ cleanly yet reproduce 100%.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.SeedProviderDemo),
  usageCode: `import {
  SeedProvider,
} from '@lib/core';
import {
  VideoParticleField,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

export const Example = () => (
  <SeedProvider seed="lesson-gravity">
    <VideoStageLayout>
      <VideoParticleField preset="electrons" />
      <VideoParticleField preset="dust" />
    </VideoStageLayout>
  </SeedProvider>
);`,
    props: [
      {name: 'seed', type: 'string', defaultValue: 'required', description: 'Hierarchical scope identifier prepended to nested useDeterministicSeed() keys.'},
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Subtree sharing the seeded PRNG scope.'},
    ],
  },
  {
    id: 'core-theme-provider',
    order: 90,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'VideoThemeProvider',
    filePath: 'src/lib/core/runtime/ThemeContext.tsx',
    summary: 'Context provider supplying one of the four shared themes (editorial, modern, blueprint, chalkboard) across all 7 libraries.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoThemeProviderDemo),
    usageCode: `import {VideoThemeProvider} from '@lib/core';
import {VideoStageLayout} from '@lib/video';
import {
  VideoCallout,
} from '@lib/primitives';

export const Example = () => (
  <VideoThemeProvider theme="editorial">
    <VideoStageLayout padding={80}>
      <VideoCallout title="Editorial Paper">Uses ivory background and crisp layout tokens.</VideoCallout>
    </VideoStageLayout>
  </VideoThemeProvider>
);`,
  props: [
      {name: 'theme',
  type: 'CanonicalThemeId | VideoTheme',
  defaultValue: 'inherited',
  description: 'Theme id (editorial, modern, blueprint, chalkboard) or a theme returned by useVideoTheme(). Values come from @webdocs/scene-renderer/theme.'},
  {name: 'children',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Subtree receiving the active VideoTheme.'},
  ],
  },
  {
    id: 'core-static-frame-provider',
    order: 100,
  libraryId: 'core',
  libraryLabel: 'Core Primitives',
  packageName: '@lib/core',
  name: 'StaticFrameProvider',
  filePath: 'src/lib/core/timeline/TimelineContext.tsx',
  summary: 'Timeline abstraction enabling static web rendering (defaults to frame 120) plus composable sub-timeline transforms (offsetFrames, playbackRate, loopFrames) without Remotion <Sequence>.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.StaticFrameProviderDemo),
  usageCode: `import {
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import {
  BarChart} from '@lib/charts';

export const SubTimelineExample = () => (
  <VideoThemeProvider theme="editorial">
    {/* Pinned static snapshot */}
    <StaticFrameProvider frame={120} fps={30}>
      <BarChart data={[{label: 'A',
  value: 40},
  {label: 'B',
  value: 85}]} />
    </StaticFrameProvider>

    {/* Live sub-timeline: 0.5x slow-motion,
  shifted by 12 frames,
  looping every 45 frames */}
    <StaticFrameProvider offsetFrames={12} playbackRate={0.5} loopFrames={45}>
      <BarChart data={[{label: 'A',
  value: 40},
  {label: 'B',
  value: 85}]} />
    </StaticFrameProvider>
  </VideoThemeProvider>
);`,
  props: [
      {name: 'frame',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Explicit frame to pin animations to (overrides Remotion timeline and parent sub-timeline transforms when set).'},
  {name: 'offsetFrames',
  type: 'number',
  defaultValue: '0',
  description: 'Sub-timeline frame shift subtracted from the base frame (equivalent to a lightweight <Sequence from={offsetFrames}>).'},
  {name: 'playbackRate',
  type: 'number',
  defaultValue: '1',
  description: 'Sub-timeline speed multiplier (e.g. 0.5 for slow-motion, 2 for 2x fast-forward).'},
  {name: 'loopFrames',
  type: 'number',
  defaultValue: 'undefined',
  description: 'When > 0, wraps transformed local frame cyclically within [0, loopFrames).'},
  {name: 'defaultFrame',
  type: 'number',
  defaultValue: '120',
  description: 'Settled fallback frame when rendered outside Remotion without explicit frame.'},
  {name: 'fps / width / height / durationInFrames',
  type: 'number',
  defaultValue: '30 / 1920 / 1080 / 180',
  description: 'Fallback video config outside Remotion.'},
  ],
  },
  {
    id: 'core-render-capabilities-provider',
    order: 110,
  libraryId: 'core',
  libraryLabel: 'Core Primitives',
  packageName: '@lib/core',
  name: 'RenderCapabilitiesProvider',
  filePath: 'src/lib/core/runtime/RenderCapabilitiesContext.tsx',
  summary: 'Global execution capabilities provider coordinating quality tier, reducedMotion accessibility, staticBehavior, and runtime environment across nested subtrees.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.RenderCapabilitiesProviderDemo),
  usageCode: `import {
  pickReadableTextColor,
  RenderCapabilitiesProvider,
  useSafeTime,
} from '@lib/core';
import {
  VideoTiltCard3D,
  VideoHeading,
  VideoKicker,
  VideoBody,
  VideoCaption,
  VideoRichMathText,
  VideoScientificNumber,
  VideoBulletRevealList,
  VideoAnnotatedEquation,
  VideoKaraokeCaption,
  VideoInlineEmphasisText,
  VideoRotatingText,
  VideoTimecodeCounter,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

export const Example = () => {
  const {seconds} = useSafeTime();
  return (
    <RenderCapabilitiesProvider quality="balanced" reducedMotion={false}>
      <VideoStageLayout padding={80}>
        <VideoTiltCard3D durationSec={0.8} periodSec={4}>
          <div style={{color: pickReadableTextColor('#0f172a')}}>
            Synced time: {seconds.toFixed(2)}s
          </div>
        </VideoTiltCard3D>
      </VideoStageLayout>
    </RenderCapabilitiesProvider>
  );
};`,
    props: [
      {name: 'quality', type: "'fast' | 'balanced' | 'high'", defaultValue: "'balanced'", description: 'Default rasterization tier inherited by effects (VideoParticleField, VideoFilmGrainOverlay, VideoMotionBlurTrail, VideoSpotlightMask, VideoTiltCard3D) unless overridden per component.'},
      {name: 'reducedMotion', type: 'boolean', defaultValue: 'false', description: 'Eliminates oscillations, motion blur ghosts, kinetic tilts, and slow entrance transitions, settling content cleanly.'},
      {name: 'staticBehavior', type: "'final' | 'rest' | 'disabled'", defaultValue: "'final'", description: 'Default fallback behavior outside Remotion when no explicit StaticFrameProvider frame is provided.'},
      {name: 'environment', type: "'remotion' | 'player' | 'static'", defaultValue: 'auto-detected', description: 'Explicit runtime tag or auto-detected via useSafeVideoConfig().isStatic.'},
    ],
  },
  {
    id: 'core-use-motion-progress',
    order: 120,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'useMotionProgress',
    filePath: 'src/lib/core/timeline/useMotionProgress.ts',
    summary: 'Unified M1 motion kernel hook with dual-unit timing (*Frames/*Sec), cubic-bezier presets, perceptual springs (springPreset/bounce), Manim RATE_FUNCTIONS, dual-phase exit, and analytical velocity.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.UseMotionProgressDemo),
    usageCode: `import {useMotionProgress} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => {
  const {progress, velocity, phase} = useMotionProgress({
    delaySec: 0.2,
    springPreset: 'bouncy',
    totalSec: 3.0,
    exit: 'auto',
  });
  return (
    <VideoStageLayout>
      <div style={{opacity: Math.min(1, progress), transform: \`scale(\${0.85 + 0.15 * progress})\`}}>
        Phase: {phase} · v={velocity.toFixed(2)}
      </div>
    </VideoStageLayout>
  );
};`,
    props: [
      {name: 'delayFrames / delaySec', type: 'number', defaultValue: '0', description: 'Relative 0-based frame delay or FPS-independent delay in seconds.'},
      {name: 'durationFrames / durationSec', type: 'number', defaultValue: '24 frames', description: 'Transition duration in frames or seconds (or spring settling duration when using springPreset/bounce).'},
      {name: 'easing', type: 'EasingPreset | ((t: number) => number)', defaultValue: "'easeOutCubic'", description: 'Supports editorialOut, emphasizedDecelerate, emphasizedAccelerate, easeOutBack, anticipate, custom fn, or spring.'},
      {name: 'springPreset / bounce', type: "SpringPresetName | number", defaultValue: 'undefined', description: 'Perceptual SwiftUI/M3 spring preset (spatial, effects, snappy, gentle, bouncy, editorial) or bounce [-0.95..0.95].'},
      {name: 'rateFunction', type: 'RateFunctionName | ((t: number) => number)', defaultValue: 'undefined', description: 'Non-monotonic Manim-inspired rate function (thereAndBack, wiggle, runningStart, doubleSmooth, lingering).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Enables dual-phase exit envelope and populates inProgress, outProgress, velocity, and phase.'},
    ],
  },
];
