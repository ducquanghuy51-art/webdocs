import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { ScalarFnInput } from './fastcalcTypes';
export interface SolidOfRevolutionProps extends MotionTimingProps {
    fn: ScalarFnInput;
    lowerFn?: ScalarFnInput;
    fromX: number;
    toX: number;
    samples?: number;
    ringCount?: number;
    ellipseAspect?: number;
    sliceAtX?: number | ((progress: number) => number);
    sliceThickness?: number;
    sliceLabel?: string;
    showMirrorCurve?: boolean;
    fill?: string;
    stroke?: string;
    sliceColor?: string;
}
export declare const SolidOfRevolution: React.FC<SolidOfRevolutionProps>;
