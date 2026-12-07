import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export type HypothesisTailMode = 'two-tailed' | 'right-tailed' | 'left-tailed';
export interface HypothesisTestStageProps extends MotionTimingProps {
    title?: string;
    tailMode?: HypothesisTailMode;
    /** Critical threshold $z_{\alpha}$ (positive magnitude for two-tailed, signed for one-tailed). */
    criticalValue?: number;
    /** Observed test statistic ($z_{\text{obs}}$ or $t_{\text{obs}}$). */
    observedStat: number;
    pValue?: number;
    alpha?: number;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const HypothesisTestStage: React.FC<HypothesisTestStageProps>;
