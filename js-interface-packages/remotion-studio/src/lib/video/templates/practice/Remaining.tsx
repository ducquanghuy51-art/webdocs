import React from 'react';
import type {TemplateScene} from '../shared';

export type RemainingProps = {scene: TemplateScene; count: number};

/** Dòng "+n" khi `maxItems` ẩn bớt mục. */
export const Remaining: React.FC<RemainingProps> = ({scene, count}) =>
  count > 0 ? (
    <div style={{fontSize: scene.type.label, color: scene.theme.colors.textSecondary}}>+{count}</div>
  ) : null;
