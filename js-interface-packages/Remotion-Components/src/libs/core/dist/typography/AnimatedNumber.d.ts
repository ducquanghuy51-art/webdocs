import React from 'react';
import { EasingPreset, SpringPresetName, StaticBehavior } from '../timeline/useMotionProgress';
import type { MotionTimingProps } from '../kernel/tokens';
export type AnimatedNumberMode = 'interpolate' | 'odometer';
export interface AnimatedNumberProps extends MotionTimingProps {
    /** Starting numeric value (default `0`). */
    from?: number;
    /** Target numeric value. */
    to: number;
    /** Display mode: smooth numeric interpolation or mechanical vertical digit drums (default `'interpolate'`). */
    mode?: AnimatedNumberMode;
    /** Fixed decimal places (default `0`). */
    decimals?: number;
    /** Optional string prefix (e.g. `'$'`, `'+'`). */
    prefix?: string;
    /** Optional string suffix (e.g. `'%'`, `' m/s'`). */
    suffix?: string;
    /** BCP-47 locale for `Intl.NumberFormat` (e.g. `'vi-VN'`, `'en-US'`). */
    locale?: string;
    /** Custom numeric text formatter overriding `decimals`/`locale`. */
    formatValue?: (value: number) => string;
    /** When provided, renders the formatted value through `<Latex />` in scientific typography. */
    formatLatex?: (value: number) => string;
    /** Optional LaTeX font size when `formatLatex` is used. */
    latexFontSize?: number | 'inherit';
    easing?: EasingPreset;
    springPreset?: SpringPresetName;
    bounce?: number;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const AnimatedNumber: React.FC<AnimatedNumberProps>;
