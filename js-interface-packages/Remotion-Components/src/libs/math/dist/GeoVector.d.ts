import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { GeoPointInput, GeoVectorInput } from './GeometryContext';
export interface GeoVectorProps extends MotionTimingProps {
    /** Starting point of the vector (defaults to `vector.origin` or `[0, 0]`). */
    from?: GeoPointInput;
    /** Ending point of the vector (alternative to passing `vector`). */
    to?: GeoPointInput;
    /** `fastgeo`-compatible `VectorEntity` (`{ dx, dy, origin? }`). */
    vector?: GeoVectorInput;
    color?: string;
    strokeWidth?: number;
    dashed?: boolean;
    strokeDasharray?: string;
    headSize?: number;
    label?: string;
    labelOffset?: number;
}
export declare const GeoVector: React.FC<GeoVectorProps>;
