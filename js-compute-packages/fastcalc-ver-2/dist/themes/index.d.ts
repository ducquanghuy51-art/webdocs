import type { ThemeId, ThemeSpec } from '../types/index.js';
export declare const THEME_IDS: readonly ThemeId[];
export declare const THEMES: Readonly<Record<ThemeId, ThemeSpec>>;
export declare function relativeLuminance(hex: string): number;
export declare function contrastRatio(fg: string, bg: string): number;
export declare function resolveContrastSafeColor(preferred: string, fallback: string, background: string, minRatio?: number): string;
export declare function getTheme(id: string): ThemeSpec;
export declare function defineTheme(id: string, spec: ThemeSpec): ThemeSpec;
export declare function resolveTheme(themeOrId?: string | ThemeSpec, overrides?: Partial<Omit<ThemeSpec, 'slots'>> & {
    readonly slots?: Partial<ThemeSpec['slots']>;
}): ThemeSpec;
export declare function withTheme<T>(themeOrId: string | ThemeSpec, fn: (active: ThemeSpec) => T): T;
export declare function toThemeCssVars(themeOrId?: string | ThemeSpec): Readonly<Record<string, string>>;
