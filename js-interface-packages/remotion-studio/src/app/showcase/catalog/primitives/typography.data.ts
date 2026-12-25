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
      {name: 'fontSize', type: "number | 'inherit'", defaultValue: 'theme.textSizes.body', description: 'Base math font size in pixels or inherit from parent text.'},
      {name: 'inlineScale', type: 'number', defaultValue: '0.85', description: 'Inline height multiplier compensating KaTeX 1.21em magnification when displayMode is false.'},
      {name: 'color', type: 'string', defaultValue: 'theme.colors.textPrimary', description: 'Default rendered glyph color.'},
      {name: 'colorMap', type: 'Record<string, string | number>', defaultValue: 'undefined', description: 'Maps LaTeX sub-terms to theme series indices (0, 1, "series:2"), semantic keys ("accent", "success", "warning", "danger"), or hex/rgb colors via colorizeLatex().'},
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
    name: 'VideoKineticText',
    filePath: 'src/lib/primitives/typography/VideoKineticText.tsx',
    summary: 'Vietnamese grapheme-safe (NFC + Intl.Segmenter) kinetic typography with 5 presets (mask-up, blur-fade, spring-pop, wave-rise, typewriter), bounded totalReveal*, and WCAG aria-label.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoKineticTextDemo),
    usageCode: `import {VideoKineticText} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={80}>
    <VideoKineticText
      text="Đạo hàm & Tích phân xác định"
      splitBy="grapheme"
      preset="mask-up"
      totalRevealFrames={28}
      style={{fontSize: 56, fontWeight: 600}}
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
    name: 'VideoAnimatedNumber',
    filePath: 'src/lib/primitives/typography/VideoAnimatedNumber.tsx',
    summary: 'Tabular-nums numeric counter with NaN guards, mechanical vertical digit odometer drums, locale formatting, and direct KaTeX <Latex /> output via formatLatex.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoAnimatedNumberDemo),
    usageCode: `import {VideoAnimatedNumber} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoAnimatedNumber from={0} to={2847} mode="odometer" durationFrames={42} style={{fontSize: 72, fontWeight: 600}} />
    <VideoAnimatedNumber from={0} to={2.667} formatLatex={(v) => \`S \\\\approx \${v.toFixed(3)}\`} />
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
    id: 'primitives-video-heading',
    order: 240,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoHeading',
    filePath: 'src/lib/primitives/typography/VideoTypography.tsx',
    summary: 'Tiêu đề rời: cỡ title của theme, vào khung theo khung hình.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTypographyDemo),
    usageCode: `import {VideoHeading} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoHeading animate>Bài giảng Giải tích 12</VideoHeading>
  </VideoStageLayout>
);`,
    props: [
      {name: 'animate', type: 'boolean', defaultValue: 'false', description: 'Hiện dần từ dưới lên.'},
      {name: 'align / tone', type: 'textAlign / Tone', defaultValue: '\'left\' / màu chữ', description: 'Canh lề và sắc thái.'},
    ],
  },
  {
    id: 'primitives-video-kicker',
    order: 241,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoKicker',
    filePath: 'src/lib/primitives/typography/VideoTypography.tsx',
    summary: 'Dòng dẫn rời: cỡ label của theme, vào khung theo khung hình.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTypographyDemo),
    usageCode: `import {VideoKicker} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoKicker animate>Bài giảng Giải tích 12</VideoKicker>
  </VideoStageLayout>
);`,
    props: [
      {name: 'animate', type: 'boolean', defaultValue: 'false', description: 'Hiện dần từ dưới lên.'},
      {name: 'align / tone', type: 'textAlign / Tone', defaultValue: '\'left\' / màu chữ', description: 'Canh lề và sắc thái.'},
    ],
  },
  {
    id: 'primitives-video-body',
    order: 242,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoBody',
    filePath: 'src/lib/primitives/typography/VideoTypography.tsx',
    summary: 'Đoạn chữ rời: cỡ body của theme, vào khung theo khung hình.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTypographyDemo),
    usageCode: `import {VideoBody} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoBody animate>Bài giảng Giải tích 12</VideoBody>
  </VideoStageLayout>
);`,
    props: [
      {name: 'animate', type: 'boolean', defaultValue: 'false', description: 'Hiện dần từ dưới lên.'},
      {name: 'align / tone', type: 'textAlign / Tone', defaultValue: '\'left\' / màu chữ', description: 'Canh lề và sắc thái.'},
    ],
  },
  {
    id: 'primitives-video-caption',
    order: 243,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoCaption',
    filePath: 'src/lib/primitives/typography/VideoTypography.tsx',
    summary: 'Chú thích rời: cỡ caption của theme, vào khung theo khung hình.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTypographyDemo),
    usageCode: `import {VideoCaption} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoCaption animate>Bài giảng Giải tích 12</VideoCaption>
  </VideoStageLayout>
);`,
    props: [
      {name: 'animate', type: 'boolean', defaultValue: 'false', description: 'Hiện dần từ dưới lên.'},
      {name: 'align / tone', type: 'textAlign / Tone', defaultValue: '\'left\' / màu chữ', description: 'Canh lề và sắc thái.'},
    ],
  },
  {
    id: 'primitives-rich-math-text',
    order: 250,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoRichMathText',
    filePath: 'src/lib/primitives/typography/VideoRichMathText.tsx',
    summary: 'Chữ thường xen công thức $…$, đoạn đậm và đoạn nổi bật trên cùng một dòng cơ sở.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoRichMathTextDemo),
    usageCode: `import {VideoRichMathText} from '@lib/primitives';`,
    props: [
      {name: 'content', type: 'string', defaultValue: 'bắt buộc', description: 'Chữ xen $…$, $$…$$, **đậm**, ==nổi bật==.'},
      {name: 'align', type: '\'left\' | \'center\' | \'right\'', defaultValue: '\'left\'', description: 'Canh lề.'},
      {name: 'textSize', type: '\'display\' | \'title\' | \'subtitle\' | \'body\' | \'label\' | \'caption\' | \'code\'', defaultValue: '\'body\'', description: 'Bậc cỡ chữ của theme.'},
      {name: 'animation / lineHeight', type: '\'none\' | \'fade\' | \'mask-up\' / number', defaultValue: '\'fade\' / theme', description: 'Kiểu vào khung và giãn dòng.'},
      {name: 'delayFrames / durationFrames / animate', type: 'number / number / boolean', defaultValue: '0 / 18 / true', description: 'Nhịp vào khung; animate={false} để đứng yên.'},
    ],
  },
  {
    id: 'primitives-scientific-number',
    order: 260,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoScientificNumber',
    filePath: 'src/lib/primitives/typography/VideoScientificNumber.tsx',
    summary: 'Số khoa học a × 10^n, sai số ±, khoảng giá trị và đơn vị SI viết đứng.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoScientificNumberDemo),
    usageCode: `import {VideoScientificNumber} from '@lib/primitives';`,
    props: [
      {name: 'value', type: 'number', defaultValue: 'bắt buộc', description: 'Giá trị đích.'},
      {name: 'mode / decimals / exponent', type: '\'scientific\' | \'uncertainty\' | \'range\' | \'standard\' / number / number', defaultValue: '\'scientific\' / 2 / tự tính', description: 'Cách viết số.'},
      {name: 'uncertainty / rangeEnd / unit', type: 'number / number / string', defaultValue: '—', description: 'Sai số, cận trên, đơn vị SI.'},
      {name: 'from / uncertaintyFrom / easing', type: 'number / number / VideoEasing', defaultValue: '0 / 0 / editorialOut', description: 'Số chạy từ giá trị đầu.'},
      {name: 'title / caption', type: 'string / ReactNode', defaultValue: '—', description: 'Tiêu đề trên và chú thích dưới.'},
      {name: 'textSize', type: '\'display\' | \'title\' | \'subtitle\' | \'body\' | \'label\' | \'caption\' | \'code\'', defaultValue: '\'title\'', description: 'Bậc cỡ chữ của theme.'},
    ],
  },
  {
    id: 'primitives-bullet-reveal-list',
    order: 270,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoBulletRevealList',
    filePath: 'src/lib/primitives/typography/VideoBulletRevealList.tsx',
    summary: 'Staggered key-points list with inline LaTeX support and active-item spotlighting.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoBulletRevealListDemo),
    usageCode: `import {VideoBulletRevealList} from '@lib/primitives';`,
    props: [
      {name: 'items', type: 'VideoBulletListItem[]', defaultValue: 'required', description: 'List items with title, optional detail, and badge.'},
      {name: 'activeIndex', type: 'number', defaultValue: 'undefined', description: 'Focuses one row while dimming others.'},
    ],
  },
  {
    id: 'primitives-annotated-equation',
    order: 280,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoAnnotatedEquation',
    filePath: 'src/lib/primitives/typography/VideoAnnotatedEquation.tsx',
    summary: 'Công thức có chú thích: mỗi ký hiệu cùng màu với ý nghĩa và đơn vị của nó.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoAnnotatedEquationDemo),
    usageCode: `import {VideoAnnotatedEquation} from '@lib/primitives';`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'bắt buộc', description: 'Công thức chính.'},
      {name: 'annotations', type: '{symbolLatex?, meaning, unit?, seriesIndex?, offsetPercent?, position?, delayFrames?}[]', defaultValue: 'bắt buộc', description: 'Ký hiệu được tô cùng màu với chú thích; có offsetPercent thì dẫn thẳng vào công thức.'},
      {name: 'title / caption', type: 'string / ReactNode', defaultValue: '—', description: 'Tiêu đề trên và chú thích dưới.'},
      {name: 'textSize', type: '\'display\' | \'title\' | \'subtitle\' | \'body\' | \'label\' | \'caption\' | \'code\'', defaultValue: '\'title\'', description: 'Bậc cỡ chữ của theme.'},
    ],
  },
  {
    id: 'primitives-karaoke-caption',
    order: 290,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoKaraokeCaption',
    filePath: 'src/lib/primitives/typography/VideoKaraokeCaption.tsx',
    summary: 'Word-by-word synchronized video caption bar with active highlight and contrast backdrop.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoKaraokeCaptionDemo),
    usageCode: `import {VideoKaraokeCaption} from '@lib/primitives';`,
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
    name: 'VideoInlineEmphasisText',
    filePath: 'src/lib/primitives/typography/VideoInlineEmphasisText.tsx',
    summary: 'Sentence primitive with animated marker, underline, glow, or pop emphasis on [[keyword]] spans.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoInlineEmphasisTextDemo),
    usageCode: `import {VideoInlineEmphasisText} from '@lib/primitives';`,
    props: [
      {name: 'text', type: 'string', defaultValue: 'bắt buộc', description: 'Chữ có [[từ khóa]].'},
      {name: 'variant', type: '\'marker\' | \'underline\' | \'glow\' | \'pop\'', defaultValue: '\'marker\'', description: 'Kiểu nhấn.'},
      {name: 'tone', type: '\'neutral\' | \'info\' | \'success\' | \'warning\' | \'danger\'', defaultValue: 'màu nhấn', description: 'Sắc thái của từ khóa.'},
      {name: 'textSize', type: '\'display\' | \'title\' | \'subtitle\' | \'body\' | \'label\' | \'caption\' | \'code\'', defaultValue: '\'body\'', description: 'Bậc cỡ chữ của theme.'},
    ],
  },
  {
    id: 'primitives-rotating-text',
    order: 310,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoRotatingText',
    filePath: 'src/lib/primitives/typography/VideoRotatingText.tsx',
    summary: 'In-place rotating phrase headline cycling concepts within a fixed sentence.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoRotatingTextDemo),
    usageCode: `import {VideoRotatingText} from '@lib/primitives';`,
    props: [
      {name: 'words', type: 'string[]', defaultValue: 'bắt buộc', description: 'Các cụm từ luân phiên.'},
      {name: 'transitionPreset', type: '\'slide-up\' | \'flip\' | \'fade-scale\'', defaultValue: '\'slide-up\'', description: 'Kiểu chuyển.'},
      {name: 'tone', type: 'Tone', defaultValue: 'màu nhấn', description: 'Sắc thái cụm từ.'},
      {name: 'textSize', type: '\'display\' | \'title\' | \'subtitle\' | \'body\' | \'label\' | \'caption\' | \'code\'', defaultValue: '\'subtitle\'', description: 'Bậc cỡ chữ của theme.'},
    ],
  },
  {
    id: 'primitives-timecode-counter',
    order: 320,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoTimecodeCounter',
    filePath: 'src/lib/primitives/typography/VideoTimecodeCounter.tsx',
    summary: 'Tabular-numeral stopwatch, countdown timer, and step progress counter.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTimecodeCounterDemo),
    usageCode: `import {VideoTimecodeCounter} from '@lib/primitives';`,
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
    name: 'VideoEquationSweep',
    filePath: 'src/lib/primitives/typography/VideoEquationSweep.tsx',
    summary: 'Directional laser-beam reveal and focus-sweeping highlighter for KaTeX equations preserving trust: false.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoEquationSweepDemo),
    usageCode: `import {VideoEquationSweep} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoEquationSweep
      latex="\\int_0^2 x^2 \\, dx = \\frac{8}{3}"
      displayMode
      textSize="title"
      mode="reveal"
      durationSec={1.2}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'latex / displayMode / textSize', type: 'string / boolean / TextSizeName', defaultValue: 'optional / false', description: 'LaTeX expression rendered cleanly via <Latex> (or custom children).'},
      {name: 'mode / direction', type: "'reveal' | 'sweep-highlight' | 'dual-wave' / 'ltr' | 'rtl'", defaultValue: "'reveal' / 'ltr'", description: 'Clipped beam reveal or dim-to-lit term spotlighting sweep.'},
      {name: 'beamWidthPx / dimBaseOpacity', type: 'number / number', defaultValue: '44 / 0.28', description: 'Scan beam width and unread opacity for sweep-highlight.'},
      {name: 'delayFrames / durationFrames / exit', type: 'MotionTimingProps', defaultValue: '0 / 28 / auto|none', description: 'Timing in frames or *Sec variants with dual-phase exit.'},
    ],
  },
  {
    id: 'primitives-equation-derivation',
    order: 281,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoEquationDerivation',
    filePath: 'src/lib/primitives/typography/VideoEquationDerivation.tsx',
    summary: 'Chuỗi bước biến đổi công thức hiện lần lượt, thẳng dấu bằng, kèm lý do.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoEquationDerivationDemo),
    usageCode: `import {VideoEquationDerivation} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoEquationDerivation
      steps={[
        {latex: '2x + 4 &= 10', detail: 'Đề bài'},
        {latex: 'x &= 3', emphasis: true},
      ]}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'steps', type: '{latex, detail?, emphasis?}[]', defaultValue: 'bắt buộc', description: 'Dùng &= để thẳng dấu bằng.'},
      {name: 'title / caption', type: 'string / ReactNode', defaultValue: '—', description: 'Tiêu đề trên và chú thích dưới.'},
      {name: 'textSize', type: '\'display\' | \'title\' | \'subtitle\' | \'body\' | \'label\' | \'caption\' | \'code\'', defaultValue: '\'subtitle\'', description: 'Bậc cỡ chữ của theme.'},
      {name: 'staggerFrames', type: 'number', defaultValue: '12', description: 'Khoảng cách giữa hai bước.'},
      {name: 'delayFrames / durationFrames / animate', type: 'number / number / boolean', defaultValue: '0 / 18 / true', description: 'Nhịp vào khung; animate={false} để đứng yên.'},
    ],
  },
  {
    id: 'primitives-quote-block',
    order: 282,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoQuoteBlock',
    filePath: 'src/lib/primitives/typography/VideoQuoteBlock.tsx',
    summary: 'Trích dẫn có vạch nhấn, người nói và nguồn.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoQuoteBlockDemo),
    usageCode: `import {VideoQuoteBlock} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoQuoteBlock quote="Toán học là ngôn ngữ để viết nên vũ trụ." author="Galileo Galilei" source="Il Saggiatore, 1623" />
  </VideoStageLayout>
);`,
    props: [
      {name: 'quote', type: 'ReactNode', defaultValue: 'bắt buộc', description: 'Câu trích; chuỗi viết được $công thức$.'},
      {name: 'author / source', type: 'ReactNode', defaultValue: '—', description: 'Người nói và nguồn.'},
      {name: 'delayFrames / durationFrames / animate', type: 'number / number / boolean', defaultValue: '0 / 18 / true', description: 'Nhịp vào khung; animate={false} để đứng yên.'},
    ],
  },
];
