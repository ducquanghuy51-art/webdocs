import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {useVideoTheme} from './ThemeContext';
import {useSafeVideoConfig} from '../timeline/TimelineContext';
import {DEFAULT_THEME, VideoTheme} from '../kernel/tokens';

export interface CoreFontSpec {
  family: string;
  weight?: string | number;
  style?: 'normal' | 'italic';
  sampleText?: string;
}

export interface FontFaceSetLike {
  ready: Promise<unknown>;
  load: (font: string, text?: string) => Promise<unknown>;
  check: (font: string, text?: string) => boolean;
}

export interface WaitForCoreFontsOptions {
  /** Active VideoTheme whose UI and monospace font stacks should be loaded. */
  theme?: VideoTheme;
  /** Additional font families or full specs to verify alongside theme + KaTeX fonts. */
  extraFonts?: Array<string | CoreFontSpec>;
  /** Whether to verify KaTeX math font faces (`KaTeX_Main`, `KaTeX_Math`, `KaTeX_Size1`, `KaTeX_Size2`). Default: true. */
  includeKatex?: boolean;
  /** Safety timeout in milliseconds so headless renders never hang indefinitely on missing fonts. Default: 5000. */
  timeoutMs?: number;
  /** Optional FontFaceSet override for deterministic testing. */
  fontSet?: FontFaceSetLike | null;
}

export interface CoreFontsReadinessResult {
  ready: boolean;
  environment: 'browser' | 'ssr';
  loaded: string[];
  missing: string[];
  timedOut: boolean;
}

const VIETNAMESE_SAMPLE = 'ÁÂĂĐÊÔƠƯáâăđêôơư0123456789';
const MATH_SAMPLE = '∫∑π∞x²+y²=z²';

export const DEFAULT_KATEX_FONT_SPECS: readonly CoreFontSpec[] = [
  {family: 'KaTeX_Main', weight: 400, style: 'normal', sampleText: MATH_SAMPLE},
  {family: 'KaTeX_Main', weight: 700, style: 'normal', sampleText: MATH_SAMPLE},
  {family: 'KaTeX_Math', weight: 400, style: 'italic', sampleText: 'xyzαβγ'},
  {family: 'KaTeX_Size1', weight: 400, style: 'normal', sampleText: '()[]{}'},
  {family: 'KaTeX_Size2', weight: 400, style: 'normal', sampleText: '∫∑'},
];

const GENERIC_FONT_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-sans-serif',
  'ui-serif',
  'ui-monospace',
  '-apple-system',
  'blinkmacsystemfont',
  'segoe ui',
]);

/**
 * Extracts the primary named font family from a CSS font stack string.
 */
export function extractPrimaryFontFamily(fontStack: string): string | null {
  const parts = fontStack.split(',');
  for (const raw of parts) {
    const cleaned = raw.trim().replace(/^['"]|['"]$/g, '').trim();
    if (!cleaned) {
      continue;
    }
    if (!GENERIC_FONT_FAMILIES.has(cleaned.toLowerCase())) {
      return cleaned;
    }
  }
  return null;
}

/**
 * Builds the canonical list of font specs (UI + Mono + KaTeX) required to render
 * Vietnamese text and LaTeX math cleanly without FOUT in headless Chromium / Lambda.
 */
export function getThemeFontSpecs(
  theme: VideoTheme = DEFAULT_THEME,
  includeKatex = true
): CoreFontSpec[] {
  const specs: CoreFontSpec[] = [];
  const uiFamily = extractPrimaryFontFamily(theme.typography.fontFamily);
  const monoFamily = extractPrimaryFontFamily(theme.typography.monoFamily);

  if (uiFamily) {
    for (const weight of [400, 500, 600, 700]) {
      specs.push({
        family: uiFamily,
        weight,
        style: 'normal',
        sampleText: VIETNAMESE_SAMPLE,
      });
    }
  }

  if (monoFamily && monoFamily !== uiFamily) {
    for (const weight of [400, 600]) {
      specs.push({
        family: monoFamily,
        weight,
        style: 'normal',
        sampleText: 'const x = 42;',
      });
    }
  }

  if (includeKatex) {
    specs.push(...DEFAULT_KATEX_FONT_SPECS);
  }

  return specs;
}

function formatCssFontDescriptor(spec: CoreFontSpec): string {
  const style = spec.style ?? 'normal';
  const weight = spec.weight ?? 400;
  const quotedFamily = spec.family.includes(' ')
    ? `"${spec.family}"`
    : spec.family;
  return `${style} ${weight} 16px ${quotedFamily}`;
}

/**
 * Waits for core UI, monospace, Vietnamese diacritic, and KaTeX font faces to finish loading.
 * Safe in SSR/Node environments (resolves immediately with `environment: 'ssr'`).
 */
export async function waitForCoreFonts(
  options: WaitForCoreFontsOptions = {}
): Promise<CoreFontsReadinessResult> {
  const {
    theme = DEFAULT_THEME,
    extraFonts = [],
    includeKatex = true,
    timeoutMs = 5000,
    fontSet: explicitFontSet,
  } = options;

  const fontSet: FontFaceSetLike | null =
    explicitFontSet !== undefined
      ? explicitFontSet
      : typeof document !== 'undefined' && 'fonts' in document && document.fonts
        ? (document.fonts as unknown as FontFaceSetLike)
        : null;

  if (!fontSet) {
    return {
      ready: true,
      environment: 'ssr',
      loaded: [],
      missing: [],
      timedOut: false,
    };
  }

  const normalizedExtras: CoreFontSpec[] = extraFonts.map((entry) =>
    typeof entry === 'string'
      ? {family: entry, weight: 400, style: 'normal', sampleText: VIETNAMESE_SAMPLE}
      : entry
  );

  const specs = [...getThemeFontSpecs(theme, includeKatex), ...normalizedExtras];
  let timedOut = false;

  const loadWork = (async () => {
    await Promise.allSettled(
      specs.map((spec) =>
        fontSet.load(formatCssFontDescriptor(spec), spec.sampleText)
      )
    );
    await fontSet.ready;
  })();

  if (timeoutMs > 0 && Number.isFinite(timeoutMs)) {
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const timeoutPromise = new Promise<void>((resolve) => {
      timerId = setTimeout(() => {
        timedOut = true;
        resolve();
      }, timeoutMs);
    });
    await Promise.race([loadWork, timeoutPromise]);
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
  } else {
    await loadWork;
  }

  const loadedSet = new Set<string>();
  const missingSet = new Set<string>();

  for (const spec of specs) {
    const descriptor = formatCssFontDescriptor(spec);
    let isLoaded = false;
    try {
      isLoaded = fontSet.check(descriptor, spec.sampleText);
    } catch {
      isLoaded = false;
    }
    if (isLoaded) {
      loadedSet.add(spec.family);
    } else {
      missingSet.add(spec.family);
    }
  }

  for (const family of loadedSet) {
    missingSet.delete(family);
  }

  return {
    ready: !timedOut && missingSet.size === 0,
    environment: 'browser',
    loaded: Array.from(loadedSet),
    missing: Array.from(missingSet),
    timedOut,
  };
}

export interface UseWaitForCoreFontsOptions extends WaitForCoreFontsOptions {
  /** When true inside a Remotion composition/render, holds rendering via `delayRender()` until fonts settle. Default: true. */
  delayRemotionRender?: boolean;
  /** Label shown in Remotion render logs while waiting. */
  renderLabel?: string;
}

/**
 * Optional React hook to guarantee headless Remotion renders and interactive previews wait
 * for KaTeX + Vietnamese UI fonts before capturing frame 0 (preventing FOUT).
 */
export function useWaitForCoreFonts(
  options: UseWaitForCoreFontsOptions = {}
): CoreFontsReadinessResult {
  const activeTheme = useVideoTheme();
  const {isStatic} = useSafeVideoConfig();
  const {
    theme = activeTheme,
    extraFonts,
    includeKatex = true,
    timeoutMs = 5000,
    fontSet,
    delayRemotionRender = true,
    renderLabel = 'Waiting for @lib/core UI & KaTeX fonts',
  } = options;

  const isBrowser = typeof document !== 'undefined';
  const [result, setResult] = useState<CoreFontsReadinessResult>(() => ({
    ready: !isBrowser,
    environment: isBrowser ? 'browser' : 'ssr',
    loaded: [],
    missing: [],
    timedOut: false,
  }));

  useEffect(() => {
    if (typeof document === 'undefined' && fontSet === undefined) {
      return;
    }

    let cancelled = false;
    let handle: number | null = null;
    if (delayRemotionRender && !isStatic) {
      try {
        handle = delayRender(renderLabel);
      } catch {
        handle = null;
      }
    }

    waitForCoreFonts({
      theme,
      extraFonts,
      includeKatex,
      timeoutMs,
      fontSet,
    }).then((res) => {
      if (!cancelled) {
        setResult(res);
      }
      if (handle !== null) {
        try {
          continueRender(handle);
        } catch {
          // Render already continued or cancelled
        }
      }
    });

    return () => {
      cancelled = true;
      if (handle !== null) {
        try {
          continueRender(handle);
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [theme, extraFonts, includeKatex, timeoutMs, fontSet, delayRemotionRender, isStatic, renderLabel]);

  return result;
}
