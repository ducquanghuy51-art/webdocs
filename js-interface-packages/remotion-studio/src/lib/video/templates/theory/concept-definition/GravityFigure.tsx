import React from 'react';
import {useVideoTheme} from '@lib/core';
import {Latex} from '../../../../primitives/typography/Latex';

export type GravityFigureProps = Record<string, never>;

/** Hai chất điểm hút nhau: hai lực cùng độ lớn, ngược chiều, nằm trên đường nối tâm. */
export const GravityFigure: React.FC<GravityFigureProps> = () => {
  const theme = useVideoTheme();
  const {textPrimary, textSecondary, accent, axis} = theme.colors;
  const label = (latex: string, x: number, y: number, color: string) => (
    <div
      style={{
        position: 'absolute',
        left: `${(x / 600) * 100}%`,
        top: `${(y / 210) * 100}%`,
        transform: 'translate(-50%, -50%)',
        lineHeight: 1,
      }}
    >
      <Latex latex={latex} fontSize="inherit" inlineScale={1} color={color} />
    </div>
  );
  const arrow = (from: number, to: number) => {
    const back = Math.sign(from - to) * 18;
    return (
      <g stroke={accent} strokeWidth={theme.stroke.emphasis} strokeLinecap={theme.stroke.cap}>
        <line x1={from} y1={80} x2={to} y2={80} />
        <path d={`M ${to + back} 70 L ${to} 80 L ${to + back} 90`} fill="none" strokeLinejoin="round" />
      </g>
    );
  };
  return (
    <div style={{position: 'relative', width: '100%', maxWidth: 600}}>
      <svg
        viewBox="0 0 600 210"
        role="img"
        aria-label="Hai chất điểm cách nhau r, mỗi vật bị vật kia hút bằng lực có độ lớn F"
        style={{display: 'block', width: '100%', height: 'auto', overflow: 'visible'}}
      >
        <g stroke={axis} strokeWidth={theme.stroke.axis}>
          <line x1={70} y1={80} x2={530} y2={80} strokeDasharray="6 8" />
          <line x1={70} y1={160} x2={530} y2={160} />
          <line x1={70} y1={118} x2={70} y2={170} />
          <line x1={530} y1={100} x2={530} y2={170} />
        </g>
        <circle cx={70} cy={80} r={30} fill={textPrimary} />
        <circle cx={530} cy={80} r={18} fill={textPrimary} />
        {arrow(104, 224)}
        {arrow(508, 388)}
      </svg>
      {label('m_1', 70, 22, textPrimary)}
      {label('m_2', 530, 30, textPrimary)}
      {label('F', 164, 42, accent)}
      {label('F', 448, 42, accent)}
      {label('r', 300, 188, textSecondary)}
    </div>
  );
};
