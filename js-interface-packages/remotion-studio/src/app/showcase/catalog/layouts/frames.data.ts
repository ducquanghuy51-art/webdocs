import type {RawShowcaseItem} from '../../types';

const demos = () => import('./frames.demos');

export const LAYOUTS_FRAMES_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'general-split-frame',
    order: 570,
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'SplitFrame',
  filePath: 'src/lib/layouts/split/SplitFrame.tsx',
  summary: 'Adaptive two-pane frame v2 with header/footer slots, hairline/gradient dividers, pane surfaces (none/subtle/card/glass), portraitRatio, swapOnPortrait, and intrinsic vertical stacking.',
  durationInFrames: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  loadDemo: () => demos().then((m) => m.SplitFrameDemo),
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  VideoStepBadge,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="social-vertical">
    <SplitFrame
      ratio={[1.2,
  1]}
      divider="gradient"
      paneSurface="glass"
      verticalAlign="stretch"
      animatePanes
      respectSafeArea
      header={<VideoStepBadge step={1} label="Trực quan & Công thức" />}
      left={<VisualContent />}
      right={<FormulaContent />}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'left',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Primary visual or graph pane.'},
  {name: 'right',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Explanation or formula pane.'},
  {name: 'header / footer',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Shared header and footer strips spanning both panes.'},
  {name: 'ratio',
  type: '[number, number]',
  defaultValue: '[1.3, 1]',
  description: 'Horizontal flex ratio between left and right panes.'},
  {name: 'portraitRatio',
  type: '[number, number]',
  defaultValue: 'undefined (intrinsic)',
  description: 'Optional height ratio when stacked on 9:16 portrait.'},
  {name: 'swapOnPortrait',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Swaps pane order vertically on portrait stages.'},
  {name: 'divider',
  type: "'none' | 'hairline' | 'gradient'",
  defaultValue: "'none'",
  description: 'Divider rendered between the two panes.'},
  {name: 'paneSurface',
  type: "'none' | 'subtle' | 'card' | 'glass'",
  defaultValue: "'none'",
  description: 'Container surface wrapping each pane.'},
  {name: 'verticalAlign',
  type: "'center' | 'start' | 'stretch'",
  defaultValue: "'center'",
  description: 'Cross-axis alignment across row panes.'},
  {name: 'animatePanes',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Staggers MaskedRise + Fade across panes.'},
  {name: 'direction',
  type: "'row' | 'column'",
  defaultValue: 'auto (stage.orientation)',
  description: 'Optional explicit stack direction override.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Adds StageContext safeInsets around outer padding.'},
  {name: 'gap / padding',
  type: 'number',
  defaultValue: '64 / 80 (36 / 42 portrait)',
  description: 'Pane spacing and outer padding in pixels.'},
  ],
  },
  {
    id: 'general-slide-frame',
    order: 580,
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'VideoFrame',
  filePath: 'src/lib/layouts/shell/VideoFrame.tsx',
  summary: 'Master presentation slide container integrating CompositeBackdrop, structured header (step badge, kicker, title, slide counter), flexible body, and bottom progress bar.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  loadDemo: () => demos().then((m) => m.SlideFrameDemo),
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoSafeAreaBox,
  VideoStageLayout,
} from '@lib/video';
import {
  VideoFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action">
    <VideoFrame
      kicker="PHẦN 2 · GIẢI TÍCH"
      title="Định lý Cơ bản của Giải tích"
      step={2}
      slideNumber={2}
      totalSlides={6}
      showProgressBar
      backdropPreset="topographic-zen"
      footerLeft="Toán 12 · Tích phân"
    >
      <Latex latex="\\int_a^b f(x)\\,
  dx = F(b) - F(a)" fontSize={48} />
    </VideoFrame>
  </VideoStageLayout>
);`,
  props: [
      {name: 'kicker / title / subtitle',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Header eyebrow, main heading, and secondary description.'},
  {name: 'step',
  type: 'string | number',
  defaultValue: 'undefined',
  description: 'Optional step number badge anchored left of the header.'},
  {name: 'slideNumber / totalSlides',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Displays formatted counter pill and computes bottom progress bar.'},
  {name: 'showProgressBar',
  type: 'boolean',
  defaultValue: 'auto (when slideNumber & totalSlides set)',
  description: 'Shows bottom completion progress bar.'},
  {name: 'backdropPreset',
  type: 'BackdropStagePreset',
  defaultValue: 'undefined',
  description: 'Optional CompositeBackdrop preset rendered beneath the slide.'},
  {name: 'contentAlign',
  type: "'center' | 'start' | 'stretch'",
  defaultValue: "'stretch'",
  description: 'Alignment of the flex body zone.'},
  {name: 'footerLeft / footerRight',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Footer metadata slots above the progress bar.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Wraps layout inside VideoSafeAreaBox honoring StageContext safeInsets.'},
  ],
  },
  {
    id: 'general-bento-grid-frame',
    order: 590,
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'BentoGridFrame',
  filePath: 'src/lib/layouts/grid/BentoGridFrame.tsx',
  summary: 'Asymmetric modular Bento grid supporting colSpan/rowSpan, card/glass/muted/outline surfaces, automatic 3→2→1 portrait reflow, and bounded staggered ScalePop reveal.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  loadDemo: () => demos().then((m) => m.BentoGridFrameDemo),
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  BentoGridFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action" padding={48}>
    <BentoGridFrame
      columns={3}
      defaultSurface="glass"
      items={[
        {
          id: 'main',
  colSpan: 2,
  eyebrow: 'ĐỊNH LÝ',
  title: 'Tổng Riemann',
  content: <Latex latex="\\int_a^b f(x)\\,
  dx" fontSize={40} />,
  },
  {
          id: 'rule',
  eyebrow: 'LŨY THỪA',
  title: 'Hàm đa thức',
  surface: 'card',
  content: <Latex latex="\\int x^n\\,
  dx = \\frac{x^{n+1}}{n+1}+C" fontSize={28} />,
  },
  ]}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'items',
  type: 'BentoItem[]',
  defaultValue: 'required',
  description: 'Array of Bento cells with id, colSpan, rowSpan, surface, eyebrow, badge, title, content, and footer.'},
  {name: 'columns',
  type: 'number',
  defaultValue: '3',
  description: 'Landscape grid columns (1..4); clamps to <= 2 on square stages.'},
  {name: 'portraitColumns',
  type: '1 | 2',
  defaultValue: '1',
  description: 'Grid columns when automatically reflowed onto 9:16 portrait stages.'},
  {name: 'defaultSurface',
  type: "'card' | 'glass' | 'muted' | 'outline'",
  defaultValue: "'card'",
  description: 'Default surface style for items without explicit surface.'},
  {name: 'animateItems',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Staggers ScalePop entrance cleanly within maxStaggerWindowFrames.'},
  {name: 'staggerFrames / maxStaggerWindowFrames',
  type: 'number',
  defaultValue: '5 / 24',
  description: 'Per-card stagger and bounded total stagger window in frames.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Adds StageContext safeInsets when rendered standalone outside VideoFrame.'},
  ],
  },
  {
    id: 'general-comparison-frame',
    order: 600,
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'ComparisonFrame',
  filePath: 'src/lib/layouts/comparison/ComparisonFrame.tsx',
  summary: '2–3 column semantic contrast frame with themed badges (neutral/accent/positive/negative/warning), center connector (VS / arrow / neq) that flips vertically on 9:16, and staggered reveal.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  loadDemo: () => demos().then((m) => m.ComparisonFrameDemo),
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  ComparisonFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action" padding={48}>
    <ComparisonFrame
      connector="vs"
      surface="glass"
      columns={[
        {
          id: 'a',
  badge: 'CÁCH 1',
  title: 'Xấp xỉ Riemann',
  tone: 'warning',
  content: <Latex latex="\\sum f(x_i^*)\\Delta x" fontSize={32} />,
  },
  {
          id: 'b',
  badge: 'CÁCH 2',
  title: 'Newton – Leibniz',
  tone: 'positive',
  content: <Latex latex="F(b) - F(a)" fontSize={32} />,
  },
  ]}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'columns',
  type: 'ComparisonColumn[]',
  defaultValue: 'required',
  description: '2–3 comparison columns with id, badge, title, tone, content, and summary.'},
  {name: 'connector',
  type: "'vs' | 'arrow' | 'neq' | 'line' | 'none'",
  defaultValue: "'vs'",
  description: 'Center motif bridging columns (rotates vertically on 9:16).'},
  {name: 'surface',
  type: "'card' | 'glass' | 'subtle'",
  defaultValue: "'card'",
  description: 'Container surface across columns.'},
  {name: 'header / footer',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Shared header and footer strips above/below columns.'},
  {name: 'animateColumns',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Staggers MaskedRise + Fade and connector ScalePop.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Adds StageContext safeInsets when rendered standalone.'},
  ],
  },
  {
    id: 'general-focus-inset-frame',
    order: 610,
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'FocusInsetFrame',
  filePath: 'src/lib/layouts/focus/FocusInsetFrame.tsx',
  summary: 'Dual-mode focus layout: Tufte 70/30 marginalia rail (stacks cleanly on 9:16) OR full-bleed 100% primary stage with safe-inset-aware corner PiP GlassSurface overlay.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  loadDemo: () => demos().then((m) => m.FocusInsetFrameDemo),
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  FocusInsetFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="social-vertical">
    <FocusInsetFrame
      mode="pip"
      pipCorner="bottom-right"
      insetSurface="glass"
      insetTitle="Công thức"
      primary={<MainDiagram />}
      inset={<Latex latex="\\int_0^2 x^2\\,
  dx = \\frac{8}{3}" fontSize={28} />}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'primary / inset',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Primary full-stage visual and secondary rail / PiP inset content.'},
  {name: 'mode',
  type: "'marginalia' | 'pip'",
  defaultValue: "'marginalia'",
  description: '70/30 Tufte rail or 100% primary + floating corner PiP overlay.'},
  {name: 'marginaliaSide / marginaliaRatio',
  type: "'left' | 'right' / number",
  defaultValue: "'right' / 0.30",
  description: 'Side and width fraction (0.22..0.42) in marginalia mode.'},
  {name: 'pipCorner / pipWidthPct / pipMarginPx',
  type: 'corner / number / number',
  defaultValue: "'bottom-right' / auto / 28",
  description: 'Corner anchor, width %, and margin added to StageContext safeInsets in pip mode.'},
  {name: 'insetSurface',
  type: "'glass' | 'card' | 'subtle'",
  defaultValue: "'glass' (pip) / 'card' (marginalia)",
  description: 'Visual container surface for the inset slot.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Keeps PiP and marginalia clear of StageContext safeInsets (e.g. social-vertical bottom 28%).'},
  ],
  },
];
