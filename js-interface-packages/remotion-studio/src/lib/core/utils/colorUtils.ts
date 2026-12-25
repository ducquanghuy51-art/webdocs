import {VIDEO_THEMES, type VideoTheme} from '../tokens';

const clampByte = (value: number): number =>
  Math.max(0, Math.min(255, Math.round(value)));

export const parseHexRgb = (hex: string): [number, number, number] | null => {
  const clean = hex.trim().replace('#', '');
  if (clean.length === 3 && /^[0-9a-fA-F]{3}$/.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 4 && /^[0-9a-fA-F]{4}$/.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 6 && /^[0-9a-fA-F]{6}$/.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
  }
  if (clean.length === 8 && /^[0-9a-fA-F]{8}$/.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
  }
  return null;
};

/**
 * Parses hex (`#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`) or CSS `rgb(...)` / `rgba(...)` strings
 * into an `[r, g, b]` tuple clamped to `[0, 255]`.
 */
export const parseRgbColor = (
  colorStr: string
): [number, number, number] | null => {
  const trimmed = colorStr.trim();
  const hex = parseHexRgb(trimmed);
  if (hex) {
    return hex;
  }

  const rgbMatch = trimmed.match(/^rgba?\(\s*([^)]+)\s*\)$/i);
  if (rgbMatch) {
    const rawBody = rgbMatch[1].split('/')[0].trim();
    const parts = rawBody.includes(',')
      ? rawBody.split(',').map((p) => p.trim())
      : rawBody.split(/\s+/);
    if (parts.length >= 3) {
      const r = Number(parts[0]);
      const g = Number(parts[1]);
      const b = Number(parts[2]);
      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
        return [clampByte(r), clampByte(g), clampByte(b)];
      }
    }
  }

  return null;
};

export const toRgba = (color: string, alpha: number, fallback?: string): string => {
  const a = Math.max(0, Math.min(1, alpha));
  const alphaStr = Number(a.toFixed(3)).toString();
  const rgb = parseRgbColor(color);
  if (rgb) {
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alphaStr})`;
  }
  return fallback ?? color;
};

export const lerpRgbColor = (c1: string, c2: string, t: number): string => {
  const clamped = Math.max(0, Math.min(1, t));
  const a = parseRgbColor(c1);
  const b = parseRgbColor(c2);
  if (!a || !b) {
    return c2;
  }
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
  return `rgb(${r}, ${g}, ${bl})`;
};

export const isBrightColor = (colorStr: string): boolean => {
  const rgb = parseRgbColor(colorStr);
  if (!rgb) {
    return false;
  }
  const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return lum > 0.6;
};

const linearizeSrgbChannel = (channel255: number): number => {
  const srgb = channel255 / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
};

/**
 * Computes WCAG 2.1 relative luminance in `[0, 1]` using sRGB linearization.
 * Returns `0` for unparseable color strings.
 */
export const getRelativeLuminance = (color: string): number => {
  const rgb = parseRgbColor(color);
  if (!rgb) {
    return 0;
  }
  const r = linearizeSrgbChannel(rgb[0]);
  const g = linearizeSrgbChannel(rgb[1]);
  const b = linearizeSrgbChannel(rgb[2]);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/**
 * Computes WCAG 2.1 contrast ratio in `[1, 21]` between two CSS hex or rgb(a) colors.
 */
export const getContrastRatio = (fg: string, bg: string): number => {
  if (!parseRgbColor(fg) || !parseRgbColor(bg)) {
    return 1;
  }
  const l1 = getRelativeLuminance(fg);
  const l2 = getRelativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * Picks whichever candidate text color (`lightText` or `darkText`) yields higher WCAG contrast
 * against the supplied background color.
 */
export const pickReadableTextColor = (
  bg: string,
  lightText: string = VIDEO_THEMES.modern.colors.textPrimary,
  darkText: string = VIDEO_THEMES.editorial.colors.textPrimary
): string => {
  if (!parseRgbColor(bg)) {
    return lightText;
  }
  const lightContrast = getContrastRatio(lightText, bg);
  const darkContrast = getContrastRatio(darkText, bg);
  return darkContrast >= lightContrast ? darkText : lightText;
};

/** Ba màu nhấn của theme, dùng cho phông nền nhiều màu. */
export const getAccentPalette = ({accent, secondary, highlight}: VideoTheme['colors']): string[] => [
  accent,
  secondary,
  highlight,
];
