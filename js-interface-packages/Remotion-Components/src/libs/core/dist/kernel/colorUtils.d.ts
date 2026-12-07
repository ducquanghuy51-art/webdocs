export declare const parseHexRgb: (hex: string) => [number, number, number] | null;
/**
 * Parses hex (`#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`) or CSS `rgb(...)` / `rgba(...)` strings
 * into an `[r, g, b]` tuple clamped to `[0, 255]`.
 */
export declare const parseRgbColor: (colorStr: string) => [number, number, number] | null;
export declare const toRgba: (color: string, alpha: number, fallback?: string) => string;
export declare const lerpRgbColor: (c1: string, c2: string, t: number) => string;
export declare const isBrightColor: (colorStr: string) => boolean;
/**
 * Computes WCAG 2.1 relative luminance in `[0, 1]` using sRGB linearization.
 * Returns `0` for unparseable color strings.
 */
export declare const getRelativeLuminance: (color: string) => number;
/**
 * Computes WCAG 2.1 contrast ratio in `[1, 21]` between two CSS hex or rgb(a) colors.
 */
export declare const getContrastRatio: (fg: string, bg: string) => number;
/**
 * Picks whichever candidate text color (`lightText` or `darkText`) yields higher WCAG contrast
 * against the supplied background color.
 */
export declare const pickReadableTextColor: (bg: string, lightText?: string, darkText?: string) => string;
