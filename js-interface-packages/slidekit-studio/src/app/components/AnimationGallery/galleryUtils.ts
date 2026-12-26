import { DEFAULT_ANIMATION_ACCENT } from '../../../lib/core/motion/physics';
import type {
  AnimationName,
  AnimationOrigin,
  AnimationPhase,
  AnimationPreset,
  AnimationRuntimeConfig,
  AnimationTargetKind,
  AnimationTrigger,
} from '../../../lib/core/animation/types';
import type { SlideStyleTag } from '../../../lib/core/transitions/types';

export type AnimationOriginFilter = 'all' | 'keynote' | 'powerpoint' | 'signature';
export type AnimationTargetFilter = 'all' | Exclude<AnimationTargetKind, 'any'>;
export type AnimationStyleFilter = 'all' | SlideStyleTag;
export type AnimationSubjectId = 'typography' | 'math' | 'cards' | 'svg-code' | 'full-slide';
export type AnimationBackdropId = SlideStyleTag;

export interface AnimationFilterCriteria {
  phase: 'all' | AnimationPhase;
  origin: AnimationOriginFilter;
  target: AnimationTargetFilter;
  style: AnimationStyleFilter;
  query: string;
}

export interface AnimationSubjectMeta {
  id: AnimationSubjectId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface AnimationBackdropMeta {
  id: AnimationBackdropId;
  label: string;
  shortLabel: string;
  tone: 'light' | 'dark';
  swatchHex: string;
  defaultAccent: string;
}

export interface BuildOrderDemoTrack {
  id: string;
  label: string;
  roleLabel: string;
  animation: AnimationName;
  trigger: AnimationTrigger;
  order?: number;
  delayMs: number;
  durationMs: number;
  staggerCount?: number;
  staggerMs?: number;
}

export const ANIMATION_SUBJECT_OPTIONS: AnimationSubjectMeta[] = [
  {
    id: 'typography',
    label: 'Typography Hero',
    shortLabel: 'Typography',
    description: 'Tiêu đề tiếng Việt có dấu + phụ đề + nhãn chương cho Kinetic Typography.',
  },
  {
    id: 'math',
    label: 'KaTeX Math & KPI',
    shortLabel: 'KaTeX Math',
    description: 'Công thức toán học thật render bằng SlideMathBlock kèm chỉ số KPI Odometer.',
  },
  {
    id: 'cards',
    label: 'Pillar Cards Trio',
    shortLabel: '3 Cards',
    description: 'Bộ 3 thẻ kiến trúc ngang để thử Stagger Cascade, Origami Unfold & Spotlight.',
  },
  {
    id: 'svg-code',
    label: 'SVG Diagram & Code',
    shortLabel: 'SVG & Code',
    description: 'Sơ đồ hình học SVG Line Draw, quỹ đạo Motion Path & SlideCodeBlock Line Tracer.',
  },
  {
    id: 'full-slide',
    label: 'Full Slide Context',
    shortLabel: 'Full Slide',
    description: 'Bối cảnh bài giảng 1280×720 đầy đủ theo đúng phong cách nền đang chọn.',
  },
];

export const ANIMATION_BACKDROP_OPTIONS: AnimationBackdropMeta[] = [
  {
    id: 'academic-editorial',
    label: 'Academic Editorial',
    shortLabel: 'Editorial',
    tone: 'light',
    swatchHex: '#FAF8F4',
    defaultAccent: '#1E40AF',
  },
  {
    id: 'obsidian-kinetic',
    label: 'Obsidian Kinetic',
    shortLabel: 'Kinetic',
    tone: 'dark',
    swatchHex: '#07090F',
    defaultAccent: '#38BDF8',
  },
  {
    id: 'blueprint-studio',
    label: 'Blueprint Studio',
    shortLabel: 'Blueprint',
    tone: 'light',
    swatchHex: '#F4F6F9',
    defaultAccent: '#EA580C',
  },
];

export const ANIMATION_ACCENT_SWATCHES: Array<{ hex: string; label: string }> = [
  { hex: '#38BDF8', label: 'Cyan Optics' },
  { hex: '#EA580C', label: 'Blueprint Orange' },
  { hex: '#1E40AF', label: 'Editorial Cobalt' },
  { hex: '#D97706', label: 'Amber Marker' },
  { hex: '#10B981', label: 'Emerald Signal' },
  { hex: '#8B5CF6', label: 'Prism Violet' },
];

export const DEFAULT_BUILD_ORDER_TRACKS: BuildOrderDemoTrack[] = [
  {
    id: 'track-title',
    label: '01. Tiêu đề chính',
    roleLabel: 'Headline',
    animation: 'editorial-mask-rise',
    trigger: 'on-step',
    order: 1,
    delayMs: 0,
    durationMs: 640,
    staggerCount: 2,
    staggerMs: 70,
  },
  {
    id: 'track-formula',
    label: '02. Công thức KaTeX',
    roleLabel: 'SlideMathBlock',
    animation: 'math-term-unfold',
    trigger: 'after-previous',
    delayMs: 80,
    durationMs: 760,
  },
  {
    id: 'track-highlight',
    label: '03. Điểm nhấn định lý',
    roleLabel: 'Callout',
    animation: 'highlighter-sweep',
    trigger: 'on-step',
    order: 2,
    delayMs: 0,
    durationMs: 660,
  },
  {
    id: 'track-cad-note',
    label: '04. Khung chú giải CAD',
    roleLabel: 'Annotation',
    animation: 'blueprint-draft-trace',
    trigger: 'with-previous',
    delayMs: 140,
    durationMs: 840,
  },
];

export function matchesAnimationOriginFilter(
  origin: AnimationOrigin,
  filter: AnimationOriginFilter,
): boolean {
  if (filter === 'all') return true;
  if (filter === 'keynote') return origin === 'keynote' || origin === 'both';
  if (filter === 'powerpoint') return origin === 'powerpoint' || origin === 'both';
  if (filter === 'signature') return origin === 'signature';
  return true;
}

export function matchesAnimationTargetFilter(
  targetKinds: AnimationTargetKind[],
  filter: AnimationTargetFilter,
): boolean {
  if (filter === 'all') return true;
  return targetKinds.includes(filter) || targetKinds.includes('any');
}

export function filterAnimationPresets(
  presets: AnimationPreset[],
  criteria: AnimationFilterCriteria,
): AnimationPreset[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  return presets.filter((preset) => {
    if (criteria.phase !== 'all' && preset.phase !== criteria.phase) {
      return false;
    }
    if (!matchesAnimationOriginFilter(preset.origin, criteria.origin)) {
      return false;
    }
    if (!matchesAnimationTargetFilter(preset.targetKinds, criteria.target)) {
      return false;
    }
    if (criteria.style !== 'all' && !preset.recommendedStyles.includes(criteria.style)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack =
        `${preset.id} ${preset.name} ${preset.tagline} ${preset.description} ${preset.phase} ${preset.targetKinds.join(' ')}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

/**
 * Recommends the most illustrative Subject Sandbox for a newly picked animation preset
 * so specialized effects (Kinetic Typography, KaTeX Math, SVG Line Draw, Code Tracer)
 * can be inspected immediately in their native element context.
 */
export function resolveRecommendedSubject(presetId: AnimationName): AnimationSubjectId {
  switch (presetId) {
    case 'editorial-mask-rise':
    case 'kinetic-word-blur':
    case 'typewriter-cursor-cad':
    case 'cipher-decode-reveal':
    case 'ink-brush-underline':
      return 'typography';
    case 'math-term-unfold':
    case 'highlighter-sweep':
    case 'number-counter-roll':
      return 'math';
    case 'stagger-cascade-grid':
    case 'scale-spotlight':
    case 'origami-card-unfold':
    case 'magnetic-card-tilt-in':
    case 'liquid-glass-shimmer':
    case 'blueprint-draft-trace':
    case 'border-beam-trace':
      return 'cards';
    case 'line-draw-stroke':
    case 'path-arc-glide':
    case 'path-orbit-loop':
    case 'spring-magnet-snap':
    case 'code-line-spotlight':
      return 'svg-code';
    default:
      return 'cards';
  }
}

export function formatAnimationOriginLabel(origin: AnimationOrigin): string {
  switch (origin) {
    case 'both':
      return 'Keynote · PPT';
    case 'keynote':
      return 'Keynote';
    case 'powerpoint':
      return 'PowerPoint';
    case 'signature':
      return 'Signature';
    default:
      return 'Universal';
  }
}

export function formatAnimationPhaseLabel(phase: AnimationPhase): string {
  switch (phase) {
    case 'entrance':
      return 'Build In';
    case 'emphasis':
      return 'Action';
    case 'exit':
      return 'Build Out';
    case 'motion-path':
      return 'Motion Path';
    case 'signature':
      return 'Signature';
  }
}

export function formatTriggerLabel(trigger: AnimationTrigger): string {
  switch (trigger) {
    case 'on-mount':
      return 'On Mount';
    case 'on-step':
      return 'On Step';
    case 'with-previous':
      return 'With Previous';
    case 'after-previous':
      return 'After Previous';
    case 'hover':
      return 'Hover';
    case 'loop':
      return 'Loop';
  }
}

export interface AnimationExportSnippets {
  motionBlockJsx: string;
  stepItemJsx: string;
  specializedHelper: string;
  specializedHelperLabel: string;
  specializedHelperFilename: string;
  mdxAndJson: string;
}

const KINETIC_PRESET_IDS = new Set<AnimationName>([
  'editorial-mask-rise',
  'kinetic-word-blur',
  'typewriter-cursor-cad',
  'cipher-decode-reveal',
]);

const MOTION_PATH_TRACK_MAP: Partial<Record<AnimationName, 'arc' | 'orbit' | 'waypoints'>> = {
  'path-arc-glide': 'arc',
  'path-orbit-loop': 'orbit',
  'spring-magnet-snap': 'waypoints',
};

function buildCleanRuntimeConfig(
  preset: AnimationPreset,
  config: AnimationRuntimeConfig,
): Record<string, string | number> {
  const clean: Record<string, string | number> = {};

  if (
    preset.id !== 'appear' &&
    config.durationMs !== undefined &&
    config.durationMs !== preset.defaultDurationMs
  ) {
    clean.durationMs = config.durationMs;
  }
  if (config.delayMs !== undefined && config.delayMs > 0) {
    clean.delayMs = config.delayMs;
  }
  if (config.staggerMs !== undefined && config.staggerMs > 0) {
    clean.staggerMs = config.staggerMs;
  }
  if (config.direction && config.direction !== 'auto') {
    clean.direction = config.direction;
  }
  if (config.easing && config.easing !== 'default') {
    clean.easing = config.easing;
  }
  if (config.intensity !== undefined && Math.abs(config.intensity - 1) > 0.001) {
    clean.intensity = Number(config.intensity.toFixed(2));
  }
  if (
    config.accentColor &&
    config.accentColor.trim().toUpperCase() !== DEFAULT_ANIMATION_ACCENT.toUpperCase()
  ) {
    clean.accentColor = config.accentColor.trim();
  }

  return clean;
}

function formatObjectLiteralProp(
  propName: string,
  entries: Array<[string, string | number]>,
  indent = '  ',
): string {
  if (entries.length === 0) return '';
  const body = entries
    .map(([key, value]) => `${indent}  ${key}: ${typeof value === 'string' ? `'${value}'` : value},`)
    .join('\n');
  return `\n${indent}${propName}={{\n${body}\n${indent}}}`;
}

/**
 * Generates copy-ready JSX `<SlideMotionBlock />`, `<SlideStepItem />`, specialized helper
 * (`<SlideKineticText />`, `<SlideSvgPathDraw />`, `<SlideMotionPathTrack />`, `<SlideCodeBlock />`, or `<AnimationSequence />`),
 * and MDX + JSON preset configuration from the active animation and tuning state.
 */
export function buildAnimationExportSnippets(
  preset: AnimationPreset,
  config: AnimationRuntimeConfig,
  trigger: AnimationTrigger = 'on-step',
): AnimationExportSnippets {
  const cleanConfig = buildCleanRuntimeConfig(preset, config);
  const configEntries = Object.entries(cleanConfig);
  const configPropBlock = formatObjectLiteralProp('config', configEntries);
  const stepConfigPropBlock = formatObjectLiteralProp('animationConfig', configEntries);

  const isStepBased =
    trigger === 'on-step' || trigger === 'with-previous' || trigger === 'after-previous';
  const orderLine = trigger === 'on-step' ? '\n  order={1}' : '';

  // 1. JSX <SlideMotionBlock />
  const motionBlockSampleChild =
    preset.id === 'number-counter-roll'
      ? '  99.8%'
      : preset.id === 'math-term-unfold'
        ? '  <SlideMathBlock latex="T(n) = 2T(n/2) + \\Theta(n \\log n)" displayMode />'
        : KINETIC_PRESET_IDS.has(preset.id)
          ? '  Kiến trúc Chuyển động Học thuật Chuẩn 1280×720'
          : '  <div className="p-6 rounded-xl border border-zinc-200 bg-white">\n    Nội dung khối trình chiếu\n  </div>';

  const motionBlockJsx = `import { SlideMotionBlock } from '@/lib';\n\n<SlideMotionBlock\n  animation="${preset.id}"\n  trigger="${trigger}"${orderLine}${configPropBlock}\n>\n${motionBlockSampleChild}\n</SlideMotionBlock>`;

  // 2. Step-synced <SlideStepItem />
  const stepTriggerLine = trigger !== 'on-step' ? `\n  trigger="${trigger}"` : '';
  const stepItemJsx = `import { SlideStepItem } from '@/lib';\n\n<SlideStepItem\n  order={1}\n  animation="${preset.id}"${stepTriggerLine}${stepConfigPropBlock}\n>\n  <p className="text-[20px] leading-relaxed">\n    Ý chính mở ra đồng bộ theo phím → trong SlideDeck.\n  </p>\n</SlideStepItem>`;

  // 3. Specialized Helper (<SlideKineticText />, <SlideSvgPathDraw />, <SlideMotionPathTrack />, <SlideCodeBlock />, or <AnimationSequence />)
  let specializedHelper = '';
  let specializedHelperLabel = '<AnimationSequence />';
  let specializedHelperFilename = 'BuildOrderSlide.tsx';

  if (KINETIC_PRESET_IDS.has(preset.id)) {
    specializedHelperLabel = '<SlideKineticText />';
    specializedHelperFilename = 'KineticHeading.tsx';
    specializedHelper = `import { SlideKineticText } from '@/lib';\n\n<SlideKineticText\n  as="h1"\n  mode="${preset.id}"\n  text="Phân tích Độ phức tạp Thuật toán"\n  trigger="${trigger}"${orderLine}${configPropBlock}\n  className="text-[48px] font-semibold leading-[1.15]"\n/>`;
  } else if (preset.id === 'line-draw-stroke') {
    specializedHelperLabel = '<SlideSvgPathDraw />';
    specializedHelperFilename = 'KeynoteLineDraw.tsx';
    specializedHelper = `import { SlideDiagramFrame, SlideSvgPathDraw } from '@/lib';\n\n<SlideDiagramFrame aspectRatio="16/9" figureNumber="Fig. 1.1" caption="Đường cong đạo hàm">\n  <svg viewBox="0 0 480 220" className="w-full h-full">\n    <SlideSvgPathDraw\n      d="M 32 184 Q 170 28 448 64"\n      stroke="${config.accentColor ?? DEFAULT_ANIMATION_ACCENT}"\n      strokeWidth={3}\n      showPenTip={true}\n      trigger="${trigger}"${orderLine}${configPropBlock}\n    />\n  </svg>\n</SlideDiagramFrame>`;
  } else if (MOTION_PATH_TRACK_MAP[preset.id]) {
    const trackMode = MOTION_PATH_TRACK_MAP[preset.id]!;
    specializedHelperLabel = '<SlideMotionPathTrack />';
    specializedHelperFilename = 'MotionPathDemo.tsx';
    const modeProps =
      trackMode === 'orbit'
        ? '\n  radiusX={54}\n  radiusY={30}\n  showGuidePath={true}'
        : trackMode === 'waypoints'
          ? '\n  waypoints={[{ x: -96, y: 18 }, { x: -24, y: -32 }, { x: 0, y: 0 }]}\n  showGuidePath={true}'
          : '\n  from={{ x: -110, y: 24 }}\n  to={{ x: 0, y: 0 }}\n  curvaturePx={56}\n  showGuidePath={true}';
    specializedHelper = `import { SlideMotionPathTrack } from '@/lib';\n\n<SlideMotionPathTrack\n  mode="${trackMode}"${modeProps}\n  trigger="${trigger}"${orderLine}${configPropBlock}\n>\n  <div className="px-4 py-2 rounded-lg bg-zinc-900 text-white font-mono text-sm">\n    Node A → B\n  </div>\n</SlideMotionPathTrack>`;
  } else if (preset.id === 'code-line-spotlight') {
    specializedHelperLabel = '<SlideCodeBlock />';
    specializedHelperFilename = 'CodeSpotlight.tsx';
    specializedHelper = `import { SlideCodeBlock } from '@/lib';\n\n<SlideCodeBlock\n  title="quicksort.ts"\n  language="typescript"\n  enableSpotlight={true}\n  stepHighlightMap={{\n    1: '1-2',\n    2: '4-6',\n    3: '8',\n  }}\n  code={sourceCode}\n/>`;
  } else {
    specializedHelperLabel = '<AnimationSequence />';
    specializedHelperFilename = 'BuildOrderChoreography.tsx';
    specializedHelper = `import { AnimationSequence, SlideMotionBlock } from '@/lib';\n\n<AnimationSequence baseOrder={1}>\n  <SlideMotionBlock animation="editorial-mask-rise" trigger="on-step" order={1}>\n    Tiêu đề chính mở màn\n  </SlideMotionBlock>\n  <SlideMotionBlock\n    animation="${preset.id}"\n    trigger="${isStepBased ? 'after-previous' : trigger}"${configPropBlock}\n  >\n    Nội dung nối tiếp theo Build Order\n  </SlideMotionBlock>\n</AnimationSequence>`;
  }

  // 4. MDX + JSON Preset Config
  const jsonPayload = {
    animation: preset.id,
    phase: preset.phase,
    origin: preset.origin,
    trigger,
    config: {
      durationMs: preset.id === 'appear' ? 0 : (config.durationMs ?? preset.defaultDurationMs),
      delayMs: config.delayMs ?? 0,
      staggerMs: config.staggerMs ?? 0,
      direction: config.direction ?? 'auto',
      easing: config.easing ?? 'default',
      intensity: Number((config.intensity ?? 1).toFixed(2)),
      accentColor: config.accentColor ?? DEFAULT_ANIMATION_ACCENT,
    },
  };

  const mdxInlineConfig =
    configEntries.length > 0
      ? ` config={{ ${configEntries
          .map(([k, v]) => `${k}: ${typeof v === 'string' ? `'${v}'` : v}`)
          .join(', ')} }}`
      : '';

  const mdxAndJson = `{/* MDX Slide Usage */}\n<SlideMotionBlock animation="${preset.id}" trigger="${trigger}"${
    trigger === 'on-step' ? ' order={1}' : ''
  }${mdxInlineConfig}>\n  **Luận điểm cốt lõi:** Hiển thị tức thì khi ?print=1 bật.\n</SlideMotionBlock>\n\n/* JSON Preset Snapshot */\n${JSON.stringify(
    jsonPayload,
    null,
    2,
  )}`;

  return {
    motionBlockJsx,
    stepItemJsx,
    specializedHelper,
    specializedHelperLabel,
    specializedHelperFilename,
    mdxAndJson,
  };
}
