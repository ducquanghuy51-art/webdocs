import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface GridTilePlacement {
    id: string;
    cells: Array<[number, number]>;
    color?: string;
}
export interface GridTilingBoardProps extends MotionTimingProps {
    rows: number;
    cols: number;
    /** Blocked/removed cells `[row, col]` (`0`-based). */
    blockedCells?: Array<[number, number]>;
    /** Sequential tile placements (domino / tromino / polyomino). */
    tiles: GridTilePlacement[];
    cellSize?: number;
    style?: React.CSSProperties;
}
export declare const GridTilingBoard: React.FC<GridTilingBoardProps>;
