import React from 'react';
import { GeoBoundableInput } from './GeometryContext';
export interface GeometryCanvasProps {
    children?: React.ReactNode;
    xDomain?: [number, number];
    yDomain?: [number, number];
    /** Optional list of entities/points (supports fastgeo entities & nested frame arrays for union bounds) used to auto-compute `xDomain`/`yDomain` when omitted. */
    entities?: ReadonlyArray<GeoBoundableInput>;
    /** Extra margin ratio when auto-computing bounds from `entities` (default: 0.15). */
    paddingRatio?: number;
    width?: number;
    height?: number;
    padding?: {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    showGrid?: boolean;
    showAxes?: boolean;
    clipPlot?: boolean;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const GeometryCanvas: React.FC<GeometryCanvasProps>;
