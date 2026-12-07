import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GeoPointInput } from './GeometryContext';
export interface GeoLocusProps extends MotionTimingProps {
    /** Sampled locus points (directly compatible with `fastgeo` `computeLocusSamples`). */
    samples: GeoPointInput[];
    /** Optional synchronized driver point samples $M(t)$ that generate the locus. */
    driverSamples?: GeoPointInput[];
    /** Draw a dashed link segment between the moving driver $M(t)$ and locus point $N(t)$. */
    showLinkSegment?: boolean;
    /** Highlight the active moving point at the tip of the trace. */
    showMovingPoint?: boolean;
    /** Optional LaTeX label for the moving locus point. */
    pointLabel?: string;
    /** Optional LaTeX label for the moving driver point. */
    driverLabel?: string;
    stroke?: string;
    strokeWidth?: number;
    dashed?: boolean;
}
export declare const GeoLocus: React.FC<GeoLocusProps>;
