import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender} from 'remotion';
import {useVideoTheme} from './ThemeContext';
import {useSafeVideoConfig} from '../timeline/TimelineContext';
import {DEFAULT_THEME, VIDEO_THEMES, type VideoTheme} from '../tokens';

export interface CoreFontSpec {
  family: string;
  weight?: string | number;
  style?: 'normal' | 'italic';
  sampleText?: string;
}

export interface FontFaceSetLike {
  ready: Promise<unknown>;
  /**
   * Không có họ phông nào khớp thì trả về danh sách rỗng, không báo lỗi. Có họ phông nhưng thiếu
   * độ đậm thì trả về độ đậm gần nhất, nên phải đọc `weight` và `style` của kết quả.
   */
  load: (font: string, text?: string) => Promise<ArrayLike<Pick<FontFace, 'weight' | 'style'>>>;
}

export interface WaitForCoreFontsOptions {
  /** Theme, or several themes, whose real font faces should be loaded. */
  theme?: VideoTheme | readonly VideoTheme[];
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

const VIETNAMESE_SAMPLE = 'Đạo hàm ở mỗi điểm 0123456789';
const MATH_SAMPLE = '∫∑π∞x²+y²=z²';

export const DEFAULT_KATEX_FONT_SPECS: readonly CoreFontSpec[] = [
  {family: 'KaTeX_Main', weight: 400, style: 'normal', sampleText: MATH_SAMPLE},
  {family: 'KaTeX_Main', weight: 700, style: 'normal', sampleText: MATH_SAMPLE},
  {family: 'KaTeX_Math', weight: 400, style: 'italic', sampleText: 'xyzαβγ'},
  {family: 'KaTeX_Size1', weight: 400, style: 'normal', sampleText: '()[]{}'},
  {family: 'KaTeX_Size2', weight: 400, style: 'normal', sampleText: '∫∑'},
];

/** Kiểu chữ có thật của theme (theo `faces` của nguồn), kèm phông KaTeX nếu cần. */
export function getThemeFontSpecs(
  theme: VideoTheme = DEFAULT_THEME,
  includeKatex = true
): CoreFontSpec[] {
  const specs: CoreFontSpec[] = theme.typography.fontFaces.map(({family, weight, style}) => ({
    family,
    weight,
    style,
    sampleText: VIETNAMESE_SAMPLE,
  }));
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

const CSS_WEIGHT_NAMES: Readonly<Record<string, string>> = {normal: '400', bold: '700'};
const normalizeWeight = (weight: string | number) => CSS_WEIGHT_NAMES[weight] ?? String(weight);

/** Kiểu chữ nạp được có đúng độ đậm và dáng đã hỏi không, hay chỉ là kiểu gần nhất. */
function isRequestedFace(face: Pick<FontFace, 'weight' | 'style'>, spec: CoreFontSpec): boolean {
  return (
    normalizeWeight(face.weight) === normalizeWeight(spec.weight ?? 400) &&
    face.style === (spec.style ?? 'normal')
  );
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

  const themes = 'id' in theme ? [theme] : theme;
  const requested = [
    ...themes.flatMap((entry) => getThemeFontSpecs(entry, false)),
    ...(includeKatex ? DEFAULT_KATEX_FONT_SPECS : []),
    ...normalizedExtras,
  ];
  // Bốn theme dùng chung nhiều kiểu chữ, mỗi kiểu chỉ cần nạp một lần.
  const specs = [
    ...new Map(requested.map((spec) => [formatCssFontDescriptor(spec), spec])).values(),
  ];
  const loadedSpecs = new Set<CoreFontSpec>();
  let timedOut = false;

  const loadWork = (async () => {
    await Promise.allSettled(
      specs.map(async (spec) => {
        const faces = await fontSet.load(formatCssFontDescriptor(spec), spec.sampleText);
        if (Array.from(faces).some((face) => isRequestedFace(face, spec))) {
          loadedSpecs.add(spec);
        }
      })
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

  // Thiếu một độ đậm cũng là thiếu: trình duyệt sẽ tự làm đậm giả hoặc lấy phông khác.
  const missing = [
    ...new Set(specs.filter((spec) => !loadedSpecs.has(spec)).map((spec) => spec.family)),
  ];
  const loaded = [...new Set(specs.map((spec) => spec.family))].filter(
    (family) => !missing.includes(family)
  );

  return {
    ready: !timedOut && missing.length === 0,
    environment: 'browser',
    loaded,
    missing,
    timedOut,
  };
}

/**
 * Giữ việc xuất hình cho tới khi phông của cả bốn theme và KaTeX nạp xong. Gọi một lần ở tệp
 * đăng ký composition. Thiếu phông thì dừng hẳn: không xuất video bằng phông thay thế.
 */
export function holdRenderForThemeFonts(): void {
  const handle = delayRender('Chờ phông của bốn theme');
  waitForCoreFonts({theme: Object.values(VIDEO_THEMES), timeoutMs: 20_000})
    .then(({ready, missing, timedOut}) => {
      if (!ready) {
        throw new Error(
          `${timedOut ? 'Quá thời gian chờ phông' : 'Không nạp được phông'}: ${missing.join(', ')}.`
        );
      }
      continueRender(handle);
    })
    .catch((error: unknown) => cancelRender(error));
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
