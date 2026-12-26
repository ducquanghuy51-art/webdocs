import React from 'react';
import type {TemplateScene} from '../shared';

export interface SectionLabelProps {
  scene: TemplateScene;
  color?: string;
  children: React.ReactNode;
}

/** Nhãn phần, nhỏ và lùi lại phía sau nội dung. */
export const SectionLabel: React.FC<SectionLabelProps> = ({
  scene,
  color,
  children,
}) => (
  <div
    style={{
      fontSize: scene.type.body,
      fontWeight: 600,
      lineHeight: scene.theme.lineHeights.heading,
      color: color ?? scene.theme.colors.textSecondary,
    }}
  >
    {children}
  </div>
);
