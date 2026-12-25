import type {RawShowcaseItem} from '../../types';

const demos = () => import('./typography.demos');

export const PRIMITIVES_TYPOGRAPHY_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-latex',
    order: 10,
  libraryId: 'primitives',
  libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
  packageName: '@lib/core',
  name: 'Latex',
  filePath: 'src/lib/primitives/typography/Latex.tsx',
  summary: 'Deterministic LaTeX renderer for HTML and inline SVG (<SvgLatex>) with colorMap / colorizeLatex() theme-synced coloring, spokenLabel accessibility, and pluggable MathRenderBackend.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.LatexDemo),
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <Latex
      latex="\\int_0^2 x^2 \\, dx = \\left[ \\frac{x^3}{3} \\right]_0^2 = \\frac{8}{3}"
      displayMode
      fontSize={64}
      colorMap={{'x^2': 0, dx: 1, '\\\\frac{8}{3}': 'success'}}
      spokenLabel="Tích phân xác định từ 0 đến 2 của x bình phương dx bằng tám phần ba"
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'required', description: 'Standard LaTeX math expression.'},
      {name: 'displayMode', type: 'boolean', defaultValue: 'false', description: 'Render block-level display math.'},
      {name: 'fontSize', type: "number | 'inherit'", defaultValue: 'theme.typography.bodySize', description: 'Base math font size in pixels or inherit from parent text.'},
      {name: 'inlineScale', type: 'number', defaultValue: '0.85', description: 'Inline height multiplier compensating KaTeX 1.21em magnification when displayMode is false.'},
      {name: 'color', type: 'string', defaultValue: 'theme.colors.textPrimary', description: 'Default rendered glyph color.'},
      {name: 'colorMap', type: 'Record<string, string | number>', defaultValue: 'undefined', description: 'Maps LaTeX sub-terms to theme seriesPalette indices (0, 1, "series:2"), semantic keys ("accent", "success", "warning", "danger"), or hex/rgb colors via colorizeLatex().'},
      {name: 'spokenLabel', type: 'string', defaultValue: 'latex', description: 'Natural-language aria-label announced by screen readers (paired with role="math" / role="img").'},
      {name: 'backend', type: 'MathRenderBackend', defaultValue: 'useMathBackend()', description: 'Optional per-instance math renderer backend override (e.g. pure-SVG MathJax/Typst backend).'},
    ],
  },
  {
    id: 'core-kinetic-text',
    order: 220,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'KineticText',
    filePath: 'src/lib/primitives/typography/KineticText.tsx',
    summary: 'Vietnamese grapheme-safe (NFC + Intl.Segmenter) kinetic typography with 5 presets (mask-up, blur-fade, spring-pop, wave-rise, typewriter), bounded totalReveal*, and WCAG aria-label.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.KineticTextDemo),
    usageCode: `import {KineticText} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={80}>
    <KineticText
      text="Đạo hàm & Tích phân xác định"
      splitBy="grapheme"
      preset="mask-up"
      totalRevealFrames={28}
      style={{fontSize: 56, fontWeight: 700}}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'text', type: 'string', defaultValue: 'required', description: 'Input string automatically NFC-normalized to preserve Vietnamese diacritics.'},
      {name: 'splitBy', type: "'word' | 'grapheme' | 'line'", defaultValue: "'word'", description: 'Tokenization granularity using Intl.Segmenter.'},
      {name: 'preset', type: "'mask-up' | 'blur-fade' | 'spring-pop' | 'wave-rise' | 'typewriter'", defaultValue: "'mask-up'", description: 'Per-token reveal choreography preset.'},
      {name: 'totalRevealFrames / totalRevealSec', type: 'number', defaultValue: 'undefined', description: 'Bounded reveal window using Manim lagRatio to prevent timeline overflow.'},
      {name: 'order / overflowPadding', type: "'forward' | 'reverse' | 'center-out' / string", defaultValue: "'forward' / '0.16em'", description: 'Cascade order and diacritic-safe clip window padding.'},
    ],
  },
  {
    id: 'core-animated-number',
    order: 230,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'AnimatedNumber',
    filePath: 'src/lib/primitives/typography/AnimatedNumber.tsx',
    summary: 'Tabular-nums numeric counter with NaN guards, mechanical vertical digit odometer drums, locale formatting, and direct KaTeX <Latex /> output via formatLatex.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.AnimatedNumberDemo),
    usageCode: `import {AnimatedNumber} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <AnimatedNumber from={0} to={2847} mode="odometer" durationFrames={42} style={{fontSize: 72, fontWeight: 700}} />
    <AnimatedNumber from={0} to={2.667} formatLatex={(v) => \`S \\\\approx \${v.toFixed(3)}\`} />
  </VideoStageLayout>
);`,
    props: [
      {name: 'from / to', type: 'number / number', defaultValue: '0 / required', description: 'Starting and target finite numbers.'},
      {name: 'mode', type: "'interpolate' | 'odometer'", defaultValue: "'interpolate'", description: 'Smooth numeric interpolation or rolling vertical digit drums (auto-degrades under reducedMotion).'},
      {name: 'decimals / locale', type: 'number / string', defaultValue: '0 / undefined', description: 'Decimal precision and Intl.NumberFormat locale.'},
      {name: 'formatValue / formatLatex', type: '(val: number) => string', defaultValue: 'undefined', description: 'Custom plain formatter or KaTeX math expression formatter.'},
    ],
  },
  {
    id: 'primitives-video-typography',
    order: 240,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoTypography',
    filePath: 'src/lib/primitives/typography/VideoTypography.tsx',
    summary: 'Theme-aware 16:9 typography scale (VideoHeading, VideoKicker, VideoBody, VideoCaption) with optional entrance animation.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTypographyDemo),
    usageCode: `import {VideoHeading, VideoKicker, VideoBody, VideoCaption} from '@lib/primitives';`,
    props: [
      {name: 'animate', type: 'boolean', defaultValue: 'false', description: 'Enables subtle fade-up entrance.'},
      {name: 'color / align', type: 'string / textAlign', defaultValue: 'theme token / left', description: 'Overrides theme text token.'},
    ],
  },
  {
    id: 'primitives-rich-math-text',
    order: 250,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'RichMathText',
    filePath: 'src/lib/primitives/typography/RichMathText.tsx',
    summary: 'Mixed scientific prose supporting $inline$, $$display$$ LaTeX, **bold**, and ==highlight== spans on a unified baseline.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.RichMathTextDemo),
    usageCode: `import {RichMathText} from '@lib/primitives';`,
    props: [
      {name: 'content', type: 'string', defaultValue: 'required', description: 'Mixed prose string with LaTeX and highlight markers.'},
      {name: 'animation', type: "'none' | 'fade' | 'mask-up'", defaultValue: "'fade'", description: 'Entrance motion preset.'},
    ],
  },
  {
    id: 'primitives-scientific-number',
    order: 260,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'ScientificNumber',
    filePath: 'src/lib/primitives/typography/ScientificNumber.tsx',
    summary: 'Animated scientific notation (a × 10^n), ± uncertainty measurements, value ranges, and upright SI units.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.ScientificNumberDemo),
    usageCode: `import {ScientificNumber} from '@lib/primitives';`,
    props: [
      {name: 'mode', type: "'scientific' | 'uncertainty' | 'range' | 'standard'", defaultValue: "'scientific'", description: 'Formatting mode.'},
      {name: 'unit', type: 'string', defaultValue: 'undefined', description: 'Upright SI unit string.'},
    ],
  },
  {
    id: 'primitives-bullet-reveal-list',
    order: 270,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'BulletRevealList',
    filePath: 'src/lib/primitives/typography/BulletRevealList.tsx',
    summary: 'Staggered key-points list with inline LaTeX support and active-item spotlighting.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.BulletRevealListDemo),
    usageCode: `import {BulletRevealList} from '@lib/primitives';`,
    props: [
      {name: 'items', type: 'BulletListItem[]', defaultValue: 'required', description: 'List items with title, optional detail, and badge.'},
      {name: 'activeIndex', type: 'number', defaultValue: 'undefined', description: 'Focuses one row while dimming others.'},
    ],
  },
  {
    id: 'primitives-annotated-equation',
    order: 280,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'AnnotatedEquation',
    filePath: 'src/lib/primitives/typography/AnnotatedEquation.tsx',
    summary: 'Central LaTeX formula with staggered top/bottom anatomical term callouts.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.AnnotatedEquationDemo),
    usageCode: `import {AnnotatedEquation} from '@lib/primitives';`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'required', description: 'Main formula LaTeX.'},
      {name: 'annotations', type: 'EquationTermAnnotation[]', defaultValue: 'required', description: 'Top/bottom term callout descriptors.'},
    ],
  },
  {
    id: 'primitives-karaoke-caption',
    order: 290,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'KaraokeCaption',
    filePath: 'src/lib/primitives/typography/KaraokeCaption.tsx',
    summary: 'Word-by-word synchronized video caption bar with active highlight and contrast backdrop.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.KaraokeCaptionDemo),
    usageCode: `import {KaraokeCaption} from '@lib/primitives';`,
    props: [
      {name: 'text / words', type: 'string / KaraokeWordTiming[]', defaultValue: 'required', description: 'Caption text or explicit per-word frame timings.'},
    ],
  },
  {
    id: 'primitives-inline-emphasis-text',
    order: 300,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'InlineEmphasisText',
    filePath: 'src/lib/primitives/typography/InlineEmphasisText.tsx',
    summary: 'Sentence primitive with animated marker, underline, glow, or pop emphasis on [[keyword]] spans.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.InlineEmphasisTextDemo),
    usageCode: `import {InlineEmphasisText} from '@lib/primitives';`,
    props: [
      {name: 'text', type: 'string', defaultValue: 'required', description: 'Text containing [[keyword]] spans.'},
      {name: 'variant', type: "'marker' | 'underline' | 'glow' | 'pop'", defaultValue: "'marker'", description: 'Emphasis animation style.'},
    ],
  },
  {
    id: 'primitives-rotating-text',
    order: 310,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'RotatingText',
    filePath: 'src/lib/primitives/typography/RotatingText.tsx',
    summary: 'In-place rotating phrase headline cycling concepts within a fixed sentence.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.RotatingTextDemo),
    usageCode: `import {RotatingText} from '@lib/primitives';`,
    props: [
      {name: 'words', type: 'string[]', defaultValue: 'required', description: 'Phrases to cycle through.'},
      {name: 'transitionPreset', type: "'slide-up' | 'flip' | 'fade-scale'", defaultValue: "'slide-up'", description: 'Transition style.'},
    ],
  },
  {
    id: 'primitives-timecode-counter',
    order: 320,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'TimecodeCounter',
    filePath: 'src/lib/primitives/typography/TimecodeCounter.tsx',
    summary: 'Tabular-numeral stopwatch, countdown timer, and step progress counter.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.TimecodeCounterDemo),
    usageCode: `import {TimecodeCounter} from '@lib/primitives';`,
    props: [
      {name: 'mode', type: "'stopwatch' | 'countdown' | 'step'", defaultValue: "'stopwatch'", description: 'Counter mode.'},
    ],
  },
  {
    id: 'core-equation-sweep',
    order: 390,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'EquationSweep',
    filePath: 'src/lib/primitives/typography/EquationSweep.tsx',
    summary: 'Directional laser-beam reveal and focus-sweeping highlighter for KaTeX equations preserving trust: false.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.EquationSweepDemo),
    usageCode: `import {EquationSweep} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <EquationSweep
      latex="\\int_0^2 x^2 \\, dx = \\frac{8}{3}"
      displayMode
      fontSize={52}
      mode="reveal"
      durationSec={1.2}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'latex / displayMode / fontSize', type: 'string / boolean / number', defaultValue: 'optional / false', description: 'LaTeX expression rendered cleanly via <Latex> (or custom children).'},
      {name: 'mode / direction', type: "'reveal' | 'sweep-highlight' | 'dual-wave' / 'ltr' | 'rtl'", defaultValue: "'reveal' / 'ltr'", description: 'Clipped beam reveal or dim-to-lit term spotlighting sweep.'},
      {name: 'beamWidthPx / beamColor / dimBaseOpacity', type: 'number / string / number', defaultValue: '44 / accent / 0.28', description: 'Scan beam width, tint, and unread opacity for sweep-highlight.'},
      {name: 'delayFrames / durationFrames / exit', type: 'MotionTimingProps', defaultValue: '0 / 28 / auto|none', description: 'Timing in frames or *Sec variants with dual-phase exit.'},
    ],
  },
];
