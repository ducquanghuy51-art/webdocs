import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface ComplexPlaneProps {
    /** Real axis domain (default `[-4, 4]`). */
    reDomain?: [number, number];
    /** Imaginary axis domain (default `[-3, 3]`). */
    imDomain?: [number, number];
    /** Draw the unit circle $|z| = 1$. */
    showUnitCircle?: boolean;
    /** Draw coordinate grid lines. */
    showGrid?: boolean;
    width?: number;
    height?: number;
    children?: React.ReactNode;
    style?: React.CSSProperties;
}
export declare const ComplexPlane: React.FC<ComplexPlaneProps>;
export interface ComplexVectorProps extends MotionTimingProps {
    /** Complex number `(re, im)`. */
    z: {
        re: number;
        im: number;
    } | readonly [number, number];
    /** Optional tail `(re, im)` (defaults to origin `(0, 0)`). */
    origin?: {
        re: number;
        im: number;
    } | readonly [number, number];
    /** Draw dashed projections onto Re and Im axes. */
    showProjections?: boolean;
    /** Draw argument angle arc $\varphi$. */
    showArgument?: boolean;
    /** Optional LaTeX label at the tip. */
    label?: string;
    color?: string;
    strokeWidth?: number;
}
export declare const ComplexVector: React.FC<ComplexVectorProps>;
