import { VideoTheme } from '../kernel/tokens';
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
export declare const DEFAULT_KATEX_FONT_SPECS: readonly CoreFontSpec[];
/**
 * Extracts the primary named font family from a CSS font stack string.
 */
export declare function extractPrimaryFontFamily(fontStack: string): string | null;
/**
 * Builds the canonical list of font specs (UI + Mono + KaTeX) required to render
 * Vietnamese text and LaTeX math cleanly without FOUT in headless Chromium / Lambda.
 */
export declare function getThemeFontSpecs(theme?: VideoTheme, includeKatex?: boolean): CoreFontSpec[];
/**
 * Waits for core UI, monospace, Vietnamese diacritic, and KaTeX font faces to finish loading.
 * Safe in SSR/Node environments (resolves immediately with `environment: 'ssr'`).
 */
export declare function waitForCoreFonts(options?: WaitForCoreFontsOptions): Promise<CoreFontsReadinessResult>;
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
export declare function useWaitForCoreFonts(options?: UseWaitForCoreFontsOptions): CoreFontsReadinessResult;
