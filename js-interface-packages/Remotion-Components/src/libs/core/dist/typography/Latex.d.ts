import React from 'react';
import { MathRenderBackend } from '../runtime/MathBackendContext';
import { VideoTheme } from '../kernel/tokens';
export type LatexColorValue = string | number;
export type LatexColorMap = Record<string, LatexColorValue>;
/**
 * Safely wraps matched LaTeX tokens in `\\textcolor{<color>}{<token>}` compatible
 * with KaTeX `trust: false`. Supports direct colors, semantic theme color keys
 * (`'accent'`, `'success'`, `'warning'`, `'danger'`), and `seriesPalette` indices (`0`, `1`, `'series:2'`).
 */
export declare function colorizeLatex(latex: string, tokenColors: LatexColorMap, theme?: VideoTheme): string;
export interface LatexProps {
    latex: string;
    displayMode?: boolean;
    /** Force `\displaystyle` sizing for fractions/radicals while keeping inline-block layout. */
    mathStyle?: 'display' | 'inline';
    fontSize?: number | 'inherit';
    inlineScale?: number;
    color?: string;
    /** Optional map of LaTeX sub-expressions to colors or theme series indices (0, 1, 'accent', 'success', ...). */
    colorMap?: LatexColorMap;
    /** Accessible natural-language description for screen readers (defaults to raw `latex`). */
    spokenLabel?: string;
    /** Optional per-instance math renderer backend override (defaults to `MathBackendProvider` / KaTeX DOM). */
    backend?: MathRenderBackend;
    style?: React.CSSProperties;
}
export declare const Latex: React.FC<LatexProps>;
export interface SvgLatexProps {
    latex: string;
    x: number;
    y: number;
    fontSize?: number;
    color?: string;
    /** Optional map of LaTeX sub-expressions to colors or theme series indices. */
    colorMap?: LatexColorMap;
    /** Accessible natural-language description for screen readers (defaults to raw `latex`). */
    spokenLabel?: string;
    /** Optional per-instance math renderer backend override. */
    backend?: MathRenderBackend;
    anchor?: 'start' | 'center' | 'end';
    vAnchor?: 'top' | 'center' | 'bottom';
    opacity?: number;
    boxWidth?: number;
    boxHeight?: number;
    halo?: boolean | string;
    rotation?: number;
    /** Prevent line wrapping inside `<foreignObject>` for single-line math labels. */
    nowrap?: boolean;
    /** Force `\displaystyle` sizing for fractions/radicals inside SVG labels. */
    mathStyle?: 'display' | 'inline';
}
/**
 * Deterministic, pure-JS recursive estimator for the rendered pixel width of a LaTeX expression.
 * Avoids DOM measurement (`getBoundingClientRect`) so layouts remain 100% SSR & seek-safe.
 */
export declare function measureLatexWidthPx(latex: string, fontSize?: number, mathStyle?: 'display' | 'inline'): number;
/**
 * Deterministic height estimator (in px) for a LaTeX expression so vertical table rows
 * and padding adapt cleanly to tall `\displaystyle` fractions and nested radicals.
 */
export declare function measureLatexHeightPx(latex: string, fontSize?: number, mathStyle?: 'display' | 'inline'): number;
/**
 * Renders a LaTeX expression inside an inline <svg>.
 * Uses pure vector SVG placement when a pure-SVG `MathRenderBackend` (e.g. MathJax SVG / Typst WASM)
 * is provided, and falls back to `<foreignObject>` + KaTeX for the default DOM backend.
 */
export declare const SvgLatex: React.FC<SvgLatexProps>;
