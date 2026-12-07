import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { ScalarFnInput } from './fastcalcTypes';
export interface ShadedAreaProps extends MotionTimingProps {
    fn: ScalarFnInput;
    lowerFn?: ScalarFnInput;
    fromX: number;
    toX: number;
    samples?: number;
    fill?: string;
    boundaryColor?: string;
    showBoundary?: boolean;
    pattern?: 'solid' | 'hatch' | 'crosshatch';
    hatchAngle?: number;
    hatchSpacing?: number;
}
export declare const ShadedArea: React.FC<ShadedAreaProps>;
