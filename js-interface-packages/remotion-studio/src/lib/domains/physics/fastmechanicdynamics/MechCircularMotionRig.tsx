import React, {useContext} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface MechCircularMotionRigProps {
  radiusPx?: number;
  omega0?: number;
  /** Optional angular acceleration alpha (rad/s^2) adding tangential acceleration a_t */
  angularAccel?: number;
  initialAngleRad?: number;
  showSweptArc?: boolean;
  showVectors?: boolean;
  massLabel?: string;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const renderCircArrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 3.6
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 4) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 11;
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <polygon
        points={`${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`}
        fill={color}
      />
    </>
  );
};

export const MechCircularMotionRig: React.FC<MechCircularMotionRigProps> = ({
  radiusPx = 195,
  omega0 = 1.6,
  angularAccel = 0,
  initialAngleRad = 0,
  showSweptArc = true,
  showVectors = true,
  massLabel = 'm',
  halo = true,
  delayFrames = 0,
  width = 760,
  height = 600,
  ariaLabel = 'Circular motion and centripetal acceleration simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const cx = stageCtx ? stageCtx.origin[0] : width * 0.5;
  const cy = stageCtx ? stageCtx.origin[1] : height * 0.5;

  const theta = initialAngleRad + omega0 * t + 0.5 * angularAccel * t * t;
  const omega = omega0 + angularAccel * t;

  const mx = cx + radiusPx * Math.cos(theta);
  const my = cy - radiusPx * Math.sin(theta);

  // Tangent velocity direction (CCW for omega > 0): math (-sin theta, cos theta) -> SVG (-sin theta, -cos theta)
  const dirSign = omega >= 0 ? 1 : -1;
  const tx = -Math.sin(theta) * dirSign;
  const ty = -Math.cos(theta) * dirSign;

  // Centripetal inward unit vector
  const rx = (cx - mx) / Math.max(1, radiusPx);
  const ry = (cy - my) / Math.max(1, radiusPx);

  const vLen = Math.min(130, 52 + Math.abs(omega) * 24);
  const acLen = Math.min(120, 48 + Math.pow(Math.abs(omega), 1.4) * 18);
  const atLen = Math.abs(angularAccel) > 0.05 ? Math.min(95, Math.abs(angularAccel) * 48) : 0;
  const atSign = Math.sign(angularAccel) * dirSign;

  // Swept sector modulo 2*pi from initialAngleRad
  const sweptDelta = ((theta - initialAngleRad) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  const sx1 = cx + radiusPx * Math.cos(initialAngleRad);
  const sy1 = cy - radiusPx * Math.sin(initialAngleRad);
  const largeArc = sweptDelta > Math.PI ? 1 : 0;

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      {/* Swept sector */}
      {showSweptArc && sweptDelta > 0.04 && sweptDelta < 2 * Math.PI - 0.04 && (
        <path
          d={`M ${cx} ${cy} L ${sx1.toFixed(2)} ${sy1.toFixed(2)} A ${radiusPx} ${radiusPx} 0 ${largeArc} 0 ${mx.toFixed(2)} ${my.toFixed(2)} Z`}
          fill={theme.colors.accent}
          fillOpacity={0.14}
        />
      )}

      {/* Circular track */}
      <circle
        cx={cx}
        cy={cy}
        r={radiusPx}
        fill="none"
        stroke={theme.colors.border}
        strokeWidth={3}
        strokeDasharray="8 6"
      />

      {/* Initial ray & live radius arm */}
      <line
        x1={cx}
        y1={cy}
        x2={sx1}
        y2={sy1}
        stroke={theme.colors.textSecondary}
        strokeOpacity={0.5}
        strokeWidth={1.8}
        strokeDasharray="4 4"
      />
      <line
        x1={cx}
        y1={cy}
        x2={mx}
        y2={my}
        stroke={theme.colors.textSecondary}
        strokeWidth={2.4}
      />
      <SvgLatex
        latex="R"
        x={(cx + mx) / 2 - ry * 18}
        y={(cy + my) / 2 + rx * 18}
        fontSize={21}
        color={theme.colors.textSecondary}
        halo={halo}
      />

      {/* Kinematic vectors */}
      {showVectors && (
        <g>
          {/* Centripetal acceleration a_ht */}
          {renderCircArrow(mx, my, mx + rx * acLen, my + ry * acLen, theme.colors.tones.danger.ink)}
          <SvgLatex
            latex="\vec{a}_{ht}"
            x={mx + rx * (acLen + 24)}
            y={my + ry * (acLen + 24)}
            fontSize={21}
            color={theme.colors.tones.danger.ink}
            halo={halo}
          />

          {/* Tangential velocity v */}
          {renderCircArrow(mx, my, mx + tx * vLen, my + ty * vLen, theme.colors.tones.success.ink)}
          <SvgLatex
            latex="\vec{v}"
            x={mx + tx * (vLen + 20)}
            y={my + ty * (vLen + 20)}
            fontSize={22}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />

          {/* Optional tangential acceleration a_t */}
          {atLen > 8 && (
            <>
              {renderCircArrow(mx, my, mx + tx * atSign * atLen, my + ty * atSign * atLen, theme.colors.tones.warning.ink)}
              <SvgLatex
                latex="\vec{a}_t"
                x={mx + tx * atSign * (atLen + 22) - rx * 18}
                y={my + ty * atSign * (atLen + 22) - ry * 18}
                fontSize={20}
                color={theme.colors.tones.warning.ink}
                halo={halo}
              />
            </>
          )}
        </g>
      )}

      {/* Center O and moving body */}
      <circle cx={cx} cy={cy} r={5.5} fill={theme.colors.textPrimary} />
      <SvgLatex latex="O" x={cx - 18} y={cy + 20} fontSize={20} color={theme.colors.textSecondary} halo={halo} />

      <circle
        cx={mx}
        cy={my}
        r={15}
        fill={theme.colors.accent}
        stroke={theme.colors.background}
        strokeWidth={2.5}
      />
      {massLabel && (
        <SvgLatex
          latex={massLabel}
          x={mx}
          y={my}
          fontSize={18}
          color={theme.colors.textOnAccent}
        />
      )}
    </g>
  );

  if (stageCtx) {
    return innerContent;
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.fonts.body, ...style}}
    >
      {innerContent}
    </svg>
  );
};
