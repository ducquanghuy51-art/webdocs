import React from 'react';
import { ComputeMathDomainsOptions, MathBoundTarget } from './CoordinateContext';
export type TickFormatPreset = 'number' | 'pi' | ((value: number) => string);
export interface CoordinatePlaneProps {
    children?: React.ReactNode;
    xDomain?: [number, number];
    yDomain?: [number, number];
    targets?: MathBoundTarget | ReadonlyArray<MathBoundTarget>;
    domainOptions?: ComputeMathDomainsOptions;
    width?: number;
    height?: number;
    padding?: {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    aspectRatio?: 'auto' | 'equal';
    showGrid?: boolean;
    showMinorGrid?: boolean;
    showArrows?: boolean;
    originLabel?: string | false;
    clipPlot?: boolean;
    xTicks?: number[];
    yTicks?: number[];
    xStep?: number;
    yStep?: number;
    xTickFormat?: TickFormatPreset;
    yTickFormat?: TickFormatPreset;
    xLabel?: string;
    yLabel?: string;
    axisColor?: string;
    gridColor?: string;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const CoordinatePlane: React.FC<CoordinatePlaneProps>;
