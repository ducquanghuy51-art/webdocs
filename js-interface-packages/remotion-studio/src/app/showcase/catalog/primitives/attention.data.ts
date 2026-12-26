import type {RawShowcaseItem} from '../../types';

const demos = () => import('./attention.demos');

export const PRIMITIVES_ATTENTION_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-spotlight-mask',
    order: 350,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoSpotlightMask',
    filePath: 'src/lib/primitives/effects/attention/VideoSpotlightMask.tsx',
    summary: 'Keyframed SVG spotlight overlay supporting simultaneous multi-target groups, zero-blur radial gradients, editorial easing, and optional target labels.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoSpotlightMaskDemo),
    usageCode: `import {VideoSpotlightMask} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div>Slide Content</div>
    <VideoSpotlightMask
      featherPx={14}
      blurMode="auto"
      transitionFrames={20}
      targets={[
        {atSec: 0, group: 'a', x: 480, y: 540, width: 420, height: 320, label: {text: 'Step A'}},
        {atSec: 1.5, group: 'compare', x: 480, y: 540, width: 420, height: 320},
        {atSec: 1.5, group: 'compare', x: 1440, y: 540, width: 420, height: 320},
      ]}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'targets', type: 'SpotlightTarget[]', defaultValue: 'required', description: 'Targets {atFrame/atSec, group, x, y, width, height, shape, label}; targets sharing a group illuminate simultaneously.'},
      {name: 'blurMode', type: "'auto' | 'gradient' | 'filter'", defaultValue: "'auto'", description: "Selects zero-blur radial gradients for circles or quality-capped Gaussian blur."},
      {name: 'transitionEasing / rateFunction', type: 'EasingPreset / RateFunctionName', defaultValue: "'editorialOut'", description: 'Motion curve used when gliding and morphing between spotlight steps.'},
      {name: 'featherPx / showRing', type: 'number / boolean', defaultValue: '12 / true', description: 'Soft cutout edge radius and themed spotlight border ring.'},
    ],
  },
  {
    id: 'core-highlighter-sweep',
    order: 360,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoHighlighterSweep',
    filePath: 'src/lib/primitives/effects/attention/VideoHighlighterSweep.tsx',
    summary: 'Deterministic highlighter marker, hand-drawn underlines, algebraic cross cancellation, strikethrough, box, and wave strokes with dual-phase exit.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoHighlighterSweepDemo),
    usageCode: `import {VideoHighlighterSweep, Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoHighlighterSweep variant="cross" delayFrames={12} durationFrames={22} exit="auto" totalFrames={90}>
      <Latex latex="2x" fontSize={48} />
    </VideoHighlighterSweep>
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'marker' | 'underline' | 'double-underline' | 'circle' | 'bracket' | 'strikethrough' | 'cross' | 'box' | 'underline-wave'", defaultValue: "'underline'", description: 'Callout stroke, box, marker, or algebraic cancellation style.'},
      {name: 'organicRoughness', type: 'number', defaultValue: '0.35', description: 'Deterministic Bézier jitter simulating hand-drawn strokes.'},
      {name: 'easing / exit / totalFrames', type: 'EasingPreset / auto|none / number', defaultValue: "'editorialOut'", description: 'Custom draw curve and symmetric or accelerated exit retraction.'},
      {name: 'delayFrames / durationFrames', type: 'number', defaultValue: '0 / 20', description: 'Sweep start delay and draw duration (also accepts *Sec variants).'},
    ],
  },
  {
    id: 'core-pulse-wave',
    order: 370,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoPulseWave',
    filePath: 'src/lib/primitives/effects/attention/VideoPulseWave.tsx',
    summary: 'Concentric attention pulse rings supporting circle, rect/pill border ripple, and crosshair radar lock for DOM and SVG (<VideoSvgPulseWave>).',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoPulseWaveDemo),
    usageCode: `import {VideoPulseWave} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoPulseWave shape="rect" boxWidth={220} boxHeight={80} maxRadius={56} mode="loop">
      <div>Target Card</div>
    </VideoPulseWave>
  </VideoStageLayout>
);`,
    props: [
      {name: 'shape', type: "'circle' | 'rect' | 'pill' | 'crosshair'", defaultValue: "'circle'", description: 'Wave ring shape (rounded rectangle ripples or crosshair target lock).'},
      {name: 'rings / minRadius / maxRadius', type: 'number', defaultValue: '3 / 8 / 64', description: 'Ring count (1–5) and expansion radii in pixels.'},
      {name: 'mode / easing', type: "'loop' | 'impulse' / EasingPreset", defaultValue: "'loop' / 'easeOutCubic'", description: 'Continuous rhythmic beacon or single impulse wave.'},
      {name: 'boxWidth / boxHeight / borderRadius', type: 'number', defaultValue: 'minRadius*2 / 14', description: 'Base card dimensions when shape is rect or pill.'},
    ],
  },
  {
    id: 'core-leader-callout',
    order: 380,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoLeaderCallout',
    filePath: 'src/lib/primitives/effects/attention/VideoLeaderCallout.tsx',
    summary: 'Editorial scientific leader-line callouts (<VideoLeaderCallout>, <VideoSvgLeaderCallout>, <VideoLeaderCalloutGroup>) with 45°/orthogonal elbow routing, optical halo, LaTeX support, and deterministic vertical de-overlap.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoLeaderCalloutDemo),
    usageCode: `import {VideoLeaderCalloutGroup} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoLeaderCalloutGroup
      minGapPx={72}
      items={[
        {id: 'a', anchorX: 640, anchorY: 320, title: 'Cực đại', latex: "f'(x_0) = 0", routing: 'elbow-45'},
        {id: 'b', anchorX: 820, anchorY: 350, title: 'Điểm uốn', latex: "f''(x_1) = 0", routing: 'orthogonal'},
      ]}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'anchorX / anchorY / placement', type: 'number / CalloutPlacement', defaultValue: "required / 'auto'", description: 'Target anchor coordinate and automatic quadrant placement.'},
      {name: 'routing / marker / halo', type: "'elbow-45' | 'orthogonal' | 'straight' / CalloutAnchorMarker / boolean", defaultValue: "'elbow-45' / 'dot' / true", description: 'Leader line routing geometry, anchor endpoint style, and background stroke halo.'},
      {name: 'latex / title / subtitle / badgeVariant', type: "string / 'glass' | 'solid' | 'minimal'", defaultValue: "'glass'", description: 'LaTeX formula or text badge rendered synchronously after line draw.'},
      {name: 'VideoLeaderCalloutGroup (minGapPx)', type: 'number', defaultValue: '64', description: 'Deterministic 1D vertical label spacing relaxation preventing overlapping badges.'},
    ],
  },
];
