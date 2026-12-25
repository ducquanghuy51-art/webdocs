import React, {useContext} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {CollisionTrackRenderer} from '@webdocs/domain-visuals/renderers';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface MechCollisionTrackProps {
  collisionType?: 'elastic' | 'inelastic';
  m1?: number;
  m2?: number;
  v1?: number;
  v2?: number;
  x1Initial?: number;
  x2Initial?: number;
  massLabels?: [string, string];
  showMomentumBar?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const MechCollisionTrack: React.FC<MechCollisionTrackProps> = ({
  collisionType = 'elastic',
  m1 = 2.0,
  m2 = 1.2,
  v1 = 2.4,
  v2 = -1.2,
  x1Initial = -2.6,
  x2Initial = 2.2,
  massLabels = ['m_1', 'm_2'],
  showMomentumBar = true,
  delayFrames = 0,
  width = 1040,
  height = 580,
  pixelsPerMeter = 100,
  ariaLabel = '1D momentum conservation collision track',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const blockW1 = 72;
  const blockW2 = 64;
  const halfContactMeters = (blockW1 + blockW2) / (2 * pixelsPerMeter);

  const relApproach = v1 - v2;
  const initialGap = x2Initial - x1Initial - halfContactMeters;
  const hasCollision = relApproach > 1e-4 && initialGap > 0;
  const tCol = hasCollision ? initialGap / relApproach : Infinity;

  let v1After = v1;
  let v2After = v2;
  if (collisionType === 'inelastic') {
    const vCommon = (m1 * v1 + m2 * v2) / Math.max(0.05, m1 + m2);
    v1After = vCommon;
    v2After = vCommon;
  } else {
    const sumM = Math.max(0.05, m1 + m2);
    v1After = ((m1 - m2) * v1 + 2 * m2 * v2) / sumM;
    v2After = ((m2 - m1) * v2 + 2 * m1 * v1) / sumM;
  }

  const progress = hasCollision
    ? Math.max(0, Math.min(1, t / Math.max(0.25, tCol * 1.6)))
    : Math.max(0, Math.min(1, t / 1.5));

  const resolvedTheme = theme.mode === 'light' ? 'remotion-light' : 'remotion-dark';

  return (
    <div
      aria-label={ariaLabel}
      style={{display: 'inline-block', maxWidth: '100%', ...style}}
    >
      <CollisionTrackRenderer
        bodies={[
          {
            label: massLabels[0],
            mass: m1,
            velocityBefore: v1,
            velocityAfter: v1After,
          },
          {
            label: massLabels[1],
            mass: m2,
            velocityBefore: v2,
            velocityAfter: v2After,
          },
        ]}
        elastic={collisionType === 'elastic'}
        showMomentumBar={showMomentumBar}
        width={width}
        height={height}
        theme={resolvedTheme}
        medium="video"
        progress={progress}
      />
    </div>
  );
};
