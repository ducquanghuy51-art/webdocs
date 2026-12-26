import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {useBlockProgress, useBlockType} from '../typography/blockFrame';
import {Rich} from './shared';

export type VideoConnectorAnnotationProps = CorePrimitiveProps<'video', 'ConnectorAnnotation'>;

/**
 * Đường gấp khúc từ điểm được chỉ (`from`) tới chỗ đặt nhãn (`to`), vẽ dần rồi mới hiện nhãn.
 * Nhãn nằm phía ngoài điểm `to`. Không có `tone` thì dùng màu nhấn của theme.
 */
export const VideoConnectorAnnotation: React.FC<VideoConnectorAnnotationProps> = ({
  from,
  to,
  title,
  tone,
  width = 480,
  height = 240,
  delayFrames = 0,
  staggerFrames = 10,
  durationFrames = 18,
  animate = true,
  className,
  style,
}) => {
  const {theme, type} = useBlockType();
  const line = useBlockProgress({delayFrames, durationFrames, animate});
  const label = useBlockProgress({delayFrames: delayFrames + staggerFrames, durationFrames, animate});
  const color = tone ? theme.colors.tones[tone].ink : theme.colors.accent;
  const midX = (from.x + to.x) / 2;
  const rightward = to.x >= from.x;
  const pad = 8;
  const room = Math.max(width * 0.4, rightward ? width - to.x - pad : to.x - pad);
  const boxHeight = type.label * 4;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={title?.normalize('NFC') ?? 'Đường chú thích'}
      style={{display: 'block', maxWidth: '100%', height: 'auto', overflow: 'visible', ...style}}
    >
      {line > 0.002 ? (
        <>
          <path
            d={`M ${from.x} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`}
            pathLength={1}
            fill="none"
            stroke={color}
            strokeWidth={theme.stroke.primary}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={line < 1 ? `${line} 1` : undefined}
          />
          <circle cx={from.x} cy={from.y} r={theme.stroke.emphasis * 1.5} fill={color} />
        </>
      ) : null}
      {title ? (
        <foreignObject
          x={rightward ? to.x + pad : to.x - pad - room}
          y={to.y - boxHeight / 2}
          width={room}
          height={boxHeight}
          style={{overflow: 'visible'}}
        >
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              fontFamily: theme.fonts.body,
              fontSize: type.label,
              fontWeight: 600,
              lineHeight: theme.lineHeights.heading,
              color: theme.colors.textPrimary,
              opacity: label,
            }}
          >
            <Rich text={title} align={rightward ? 'left' : 'right'} />
          </div>
        </foreignObject>
      ) : null}
    </svg>
  );
};
