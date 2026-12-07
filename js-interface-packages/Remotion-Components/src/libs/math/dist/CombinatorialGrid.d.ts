import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface GridCellHighlight {
    row: number;
    col: number;
    color?: string;
    label?: string;
    delayFrames?: number;
}
export interface GridLatticePath extends MotionTimingProps {
    id?: string;
    /** Lattice vertex coordinates [col, row] in [0..cols] x [0..rows] */
    points: Array<[number, number]>;
    color?: string;
    strokeWidth?: number;
    dashed?: boolean;
    showVertices?: boolean;
    showArrow?: boolean;
    label?: string;
}
export interface CombinatorialGridProps extends MotionTimingProps {
    rows: number;
    cols: number;
    origin?: 'bottom-left' | 'top-left';
    checkerboard?: boolean;
    highlightedCells?: GridCellHighlight[];
    paths?: GridLatticePath[];
    showCoordinates?: boolean;
    cellSize?: number;
    width?: number;
    height?: number;
    staggerFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const CombinatorialGrid: React.FC<CombinatorialGridProps>;
