import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface TheoremAssertionBadgeProps extends MotionTimingProps {
    /** Verification result from `fastgeo` predicates (`isCollinear`, `isConcyclic`, `assertRelation`, etc.). */
    passed: boolean;
    /** Short plain-text statement of the verified relation. */
    label?: string;
    /** Optional LaTeX statement rendered with `<Latex />` (preferred for math expressions). */
    labelLatex?: string;
    /** Optional secondary LaTeX expression (e.g., computed power or invariant value). */
    detailLatex?: string;
    /** Override badge accent color (defaults to `theme.colors.success` / `theme.colors.danger`). */
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const TheoremAssertionBadge: React.FC<TheoremAssertionBadgeProps>;
