import React from 'react';
import {risingStyle, TemplateText, type TemplateScene} from '../shared';

export type VerdictProps = {scene: TemplateScene; label: string; text: string; start: number};

/** Kết luận của cảnh: vạch màu nhấn phía trên, chữ lớn. */
export const Verdict: React.FC<VerdictProps> = ({
  scene,
  label,
  text,
  start,
}) => {
  const {theme, type, space, progress} = scene;
  return (
    <div
      style={{
        borderTop: `${theme.stroke.emphasis}px solid ${theme.colors.accent}`,
        paddingTop: space(16),
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        columnGap: space(24),
        ...risingStyle(progress(start, 18), space(16)),
      }}
    >
      <span style={{fontSize: type.label, fontWeight: 600, color: theme.colors.textSecondary}}>{label}</span>
      <span
        style={{
          flex: '1 1 60%',
          minWidth: 0,
          fontSize: type.subtitle,
          fontWeight: 600,
          lineHeight: theme.lineHeights.heading,
          textWrap: 'balance',
        }}
      >
        <TemplateText>{text}</TemplateText>
      </span>
    </div>
  );
};
