import React from 'react';
import type { IntervalSetInput } from './fastcalcTypes';
export type BracketEndpoint = '(' | '[' | ')' | ']' | 'open' | 'closed';
export interface NumberInterval {
    from: number | '-inf';
    to: number | '+inf';
    leftBracket?: '(' | '[' | 'open' | 'closed';
    rightBracket?: ')' | ']' | 'open' | 'closed';
    color?: string;
    mode?: 'keep' | 'exclude';
    label?: string;
}
export interface NumberLineTick {
    value: number;
    latex: string;
}
export interface NumberLineProps {
    domain?: [number, number];
    ticks?: NumberLineTick[];
    intervals?: NumberInterval[];
    intervalSet?: IntervalSetInput;
    bracketStyle?: 'vn' | 'dot';
    axisLabel?: string;
    width?: number;
    height?: number;
    delayFrames?: number;
    staggerFrames?: number;
    style?: React.CSSProperties;
}
export declare const NumberLine: React.FC<NumberLineProps>;
