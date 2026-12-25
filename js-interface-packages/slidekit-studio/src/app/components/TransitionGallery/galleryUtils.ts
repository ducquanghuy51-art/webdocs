import { DEFAULT_TRANSITION_ACCENT } from '../../../lib/core/transitions/resolver';
import type {
  SlideStyleTag,
  TransitionCategory,
  TransitionOrigin,
  TransitionPreset,
  TransitionRuntimeConfig,
} from '../../../lib/core/transitions/types';

export type TransitionOriginFilter = 'all' | 'keynote' | 'powerpoint' | 'signature';
export type TransitionStyleFilter = 'all' | SlideStyleTag;
export type SlidePairPresetId = 'contrast' | 'blueprint' | 'magic-move' | 'trio' | 'custom';

export interface TransitionFilterCriteria {
  category: 'all' | TransitionCategory;
  origin: TransitionOriginFilter;
  style: TransitionStyleFilter;
  query: string;
}

export interface SlidePairPresetMeta {
  id: SlidePairPresetId;
  label: string;
  shortLabel: string;
  description: string;
}

export const SLIDE_PAIR_PRESETS: SlidePairPresetMeta[] = [
  {
    id: 'contrast',
    label: 'Light ↔ Dark Contrast',
    shortLabel: 'Light ↔ Dark',
    description: 'Academic Editorial ↔ Obsidian Kinetic — kiểm tra độ mượt khi đổi tông màu đối lập.',
  },
  {
    id: 'blueprint',
    label: 'Same-Tone Technical',
    shortLabel: 'Blueprint CAD',
    description: 'VisualSpotlight ↔ CodeWalkthrough — thử nghiệm nhịp điệu kỹ thuật cùng tông.',
  },
  {
    id: 'magic-move',
    label: 'Magic Move Dedicated Pair',
    shortLabel: 'Magic Move Pair',
    description: 'Cặp slide chia sẻ 5 SlideMorphElement (tiêu đề, KaTeX, sơ đồ, KPI) dành riêng cho Morph.',
  },
  {
    id: 'trio',
    label: '3 Phong cách SlideKit',
    shortLabel: '3 Phong cách',
    description: 'Xoay vòng qua đủ cả 3 phong cách Editorial → Kinetic → Blueprint.',
  },
  {
    id: 'custom',
    label: 'Custom Pair (42 slides)',
    shortLabel: 'Tự chọn A ↔ B',
    description: 'Chọn bất kỳ 2 slide nào trong toàn bộ thư viện 42 slide để thử nghiệm.',
  },
];

export const ACCENT_SWATCHES: Array<{ hex: string; label: string }> = [
  { hex: '#38BDF8', label: 'Cyan Optics' },
  { hex: '#EA580C', label: 'Blueprint Orange' },
  { hex: '#1E40AF', label: 'Editorial Cobalt' },
  { hex: '#07090F', label: 'Obsidian Void' },
  { hex: '#FAF8F4', label: 'Ivory Paper' },
  { hex: '#A855F7', label: 'Prism Violet' },
];

export function matchesOriginFilter(
  origin: TransitionOrigin,
  filter: TransitionOriginFilter,
): boolean {
  if (filter === 'all') return true;
  if (filter === 'keynote') return origin === 'keynote' || origin === 'both';
  if (filter === 'powerpoint') return origin === 'powerpoint' || origin === 'both';
  if (filter === 'signature') return origin === 'signature';
  return true;
}

export function filterTransitionPresets(
  presets: TransitionPreset[],
  criteria: TransitionFilterCriteria,
): TransitionPreset[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  return presets.filter((preset) => {
    if (criteria.category !== 'all' && preset.category !== criteria.category) {
      return false;
    }
    if (!matchesOriginFilter(preset.origin, criteria.origin)) {
      return false;
    }
    if (criteria.style !== 'all' && !preset.recommendedStyles.includes(criteria.style)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = `${preset.id} ${preset.name} ${preset.tagline} ${preset.description}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export interface TransitionExportSnippets {
  mdxFrontmatter: string;
  jsxDeck: string;
  jsonConfig: string;
}

/**
 * Generates clean, copy-ready MDX frontmatter, JSX `<SlideDeck />`, and JSON
 * configuration snippets from the active preset and runtime tuning parameters.
 */
export function buildTransitionExportSnippets(
  preset: TransitionPreset,
  config: TransitionRuntimeConfig,
): TransitionExportSnippets {
  const cleanConfig: Record<string, string | number> = {};

  if (config.durationMs !== undefined && config.durationMs !== preset.defaultDurationMs) {
    cleanConfig.durationMs = config.durationMs;
  }
  if (config.direction && config.direction !== 'auto') {
    cleanConfig.direction = config.direction;
  }
  if (config.easing && config.easing !== 'default') {
    cleanConfig.easing = config.easing;
  }
  if (config.intensity !== undefined && Math.abs(config.intensity - 1) > 0.001) {
    cleanConfig.intensity = Number(config.intensity.toFixed(2));
  }
  if (
    config.accentColor &&
    config.accentColor.trim().toUpperCase() !== DEFAULT_TRANSITION_ACCENT.toUpperCase()
  ) {
    cleanConfig.accentColor = config.accentColor.trim();
  }

  const hasCustomConfig = Object.keys(cleanConfig).length > 0;

  // 1. MDX Frontmatter
  const yamlLines = [
    '---',
    'title: "Bài giảng Chuyên đề SlideKit"',
    `transition: "${preset.id}"`,
  ];
  if (hasCustomConfig) {
    yamlLines.push('transitionConfig:');
    for (const [key, val] of Object.entries(cleanConfig)) {
      const formatted = typeof val === 'string' ? `"${val}"` : String(val);
      yamlLines.push(`  ${key}: ${formatted}`);
    }
  }
  yamlLines.push('---');
  if (preset.id === 'magic-move') {
    yamlLines.push(
      '',
      '<!-- Gắn cùng morphId trên các khối muốn biến hình mượt giữa 2 slide -->',
      '<SlideMorphElement morphId="hero-formula">',
      '  <SlideMathBlock latex="T(n) = 2T(n/2) + cn" displayMode />',
      '</SlideMorphElement>',
    );
  }
  const mdxFrontmatter = yamlLines.join('\n');

  // 2. JSX <SlideDeck />
  const jsxConfigBlock = hasCustomConfig
    ? `\n  transitionConfig={{\n${Object.entries(cleanConfig)
        .map(([k, v]) => `    ${k}: ${typeof v === 'string' ? `'${v}'` : v},`)
        .join('\n')}\n  }}`
    : '';
  const jsxDeck = `import { SlideDeck } from '@/lib';\n\n<SlideDeck\n  slides={slides}\n  transition="${preset.id}"${jsxConfigBlock}\n  syncUrl={true}\n/>`;

  // 3. JSON Config & Per-Slide Override
  const jsonPayload = {
    transition: preset.id,
    category: preset.category,
    renderMode: preset.renderMode,
    transitionConfig: {
      durationMs: config.durationMs ?? preset.defaultDurationMs,
      direction: config.direction ?? 'auto',
      easing: config.easing ?? 'default',
      intensity: Number((config.intensity ?? 1).toFixed(2)),
      accentColor: config.accentColor ?? DEFAULT_TRANSITION_ACCENT,
    },
  };
  const jsonConfig = JSON.stringify(jsonPayload, null, 2);

  return {
    mdxFrontmatter,
    jsxDeck,
    jsonConfig,
  };
}

export function formatOriginBadge(origin: TransitionOrigin): string {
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
