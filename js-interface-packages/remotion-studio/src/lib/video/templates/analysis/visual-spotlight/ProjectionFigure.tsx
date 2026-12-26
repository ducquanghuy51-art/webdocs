import React from 'react';
import {useVideoTheme} from '@lib/core';

export type ProjectionFigureProps = Record<string, never>;

/** Hình chiếu của vectơ u lên đường thẳng sinh bởi v: u = (4; 3), v = (1; 0) nên hình chiếu là (4; 0). */
export const ProjectionFigure: React.FC<ProjectionFigureProps> = () => {
  const theme = useVideoTheme();
  const {accent, textPrimary, textSecondary, axis} = theme.colors;
  const origin = {x: 70, y: 340};
  const unit = 100;
  const tip = {x: origin.x + 4 * unit, y: origin.y - 3 * unit};
  const foot = {x: tip.x, y: origin.y};
  const label = {fontSize: 44, fontWeight: 600, fontFamily: theme.fonts.body} as const;
  const head = (x: number, y: number, angle: number, color: string) => (
    <path d="M0 0 L-24 -10 L-24 10 Z" fill={color} transform={`translate(${x} ${y}) rotate(${angle})`} />
  );
  return (
    <svg viewBox="0 0 600 420" width="100%" role="img" aria-label="Vectơ u, hình chiếu của u lên v và phần dư vuông góc">
      <line x1={20} y1={origin.y} x2={580} y2={origin.y} stroke={axis} strokeWidth={3} />
      <line x1={origin.x} y1={origin.y} x2={tip.x} y2={tip.y} stroke={textPrimary} strokeWidth={6} />
      {head(tip.x, tip.y, -36.87, textPrimary)}
      <line x1={origin.x} y1={origin.y} x2={foot.x} y2={foot.y} stroke={accent} strokeWidth={10} />
      {head(foot.x, foot.y, 0, accent)}
      <line x1={foot.x} y1={foot.y} x2={tip.x} y2={tip.y} stroke={textSecondary} strokeWidth={4} strokeDasharray="12 10" />
      <path d={`M${foot.x - 28} ${foot.y} v-28 h28`} fill="none" stroke={textSecondary} strokeWidth={3} />
      <text x={220} y={170} fill={textPrimary} {...label}>u</text>
      <text x={190} y={400} fill={accent} {...label}>proj<tspan fontSize={32} dy={8}>v</tspan><tspan dy={-8}> u</tspan></text>
      <text x={foot.x + 22} y={200} fill={textSecondary} {...label}>e</text>
    </svg>
  );
};
