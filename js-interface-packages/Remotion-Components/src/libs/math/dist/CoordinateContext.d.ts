import React from 'react';
import { AsymptotesInput, ParametricFnInput, Point2DInput, ScalarFnInput } from './fastcalcTypes';
export interface CoordinateContextValue {
    xDomain: [number, number];
    yDomain: [number, number];
    viewBoxWidth: number;
    viewBoxHeight: number;
    aspectRatio: 'auto' | 'equal';
    plotClipId?: string;
    plotBounds: {
        left: number;
        right: number;
        top: number;
        bottom: number;
    };
    toSvgX: (x: number) => number;
    toSvgY: (y: number) => number;
}
export type MathBoundTarget = ScalarFnInput | Point2DInput | {
    readonly fn: ScalarFnInput;
    readonly fromX?: number | undefined;
    readonly toX?: number | undefined;
    readonly asymptotes?: readonly number[] | AsymptotesInput | undefined;
} | {
    readonly parametric: ParametricFnInput;
    readonly tDomain?: readonly [number, number] | undefined;
} | {
    readonly vertices: ReadonlyArray<Point2DInput>;
} | {
    readonly points: ReadonlyArray<Point2DInput>;
};
export interface ComputeMathDomainsOptions {
    readonly xDomain?: readonly [number, number] | undefined;
    readonly samples?: number | undefined;
    readonly asymptotes?: readonly number[] | AsymptotesInput | undefined;
    readonly asymptoteExclusion?: number | undefined;
    readonly maxAbsY?: number | undefined;
    readonly paddingRatio?: number | undefined;
    readonly includeOrigin?: boolean | undefined;
}
/**
 * Compute deterministic `[xDomain, yDomain]` bounds for functions, parametric curves,
 * points, feasible region vertices, or ODE trajectories while filtering asymptote spikes.
 */
export declare function computeMathDomains(targets: MathBoundTarget | ReadonlyArray<MathBoundTarget>, options?: ComputeMathDomainsOptions): {
    xDomain: [number, number];
    yDomain: [number, number];
};
export declare const CoordinateContext: React.Context<CoordinateContextValue | null>;
export declare const useCoordinateSystem: () => CoordinateContextValue;
