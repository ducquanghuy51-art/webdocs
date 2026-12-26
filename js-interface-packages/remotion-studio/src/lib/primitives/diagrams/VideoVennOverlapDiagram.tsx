import React from 'react';
import type {CorePrimitiveProps, VennSet} from '@webdocs/domain-visuals/contracts';
import {toRgba} from '@lib/core';
import {BlockFigure, useBlockProgress, useBlockType} from '../typography/blockFrame';
import {Badge, ItemText, Rich, useItemProgress, type ItemTiming} from './shared';

export type VideoVennOverlapDiagramProps = CorePrimitiveProps<'video', 'VennOverlapDiagram'>;

/** Hai hoặc ba tập giao nhau; chữ của mỗi tập nằm ở phần riêng của nó. */
export const VideoVennOverlapDiagram: React.FC<VideoVennOverlapDiagramProps> = ({
  sets,
  intersectionLabel,
  width,
  height,
  title,
  caption,
  delayFrames = 0,
  staggerFrames = 8,
  durationFrames = 18,
  animate = true,
  className,
  style,
}) => {
  const {theme, type, portrait} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const three = sets.length === 3;
  const W = width ?? Math.round((portrait ? 940 : 1100) * type.unit);
  const H = height ?? Math.round((three ? 800 : 640) * type.unit);
  // Ba tập: tâm xếp tam giác đều cạnh 1,15r; hai tập: tâm cách nhau 1,15r.
  const r = three ? Math.min(H / 3, W / 3.2) : Math.min(H / 2.05, W / 3.2);
  const half = r * 0.575;
  const rise = r;
  const top = (H - (2 * r + (three ? rise : 0))) / 2 + r;
  const circles = three
    ? [
        {x: W / 2 - half, y: top, tx: W / 2 - half - r * 0.33, ty: top - r * 0.2},
        {x: W / 2 + half, y: top, tx: W / 2 + half + r * 0.33, ty: top - r * 0.2},
        {x: W / 2, y: top + rise, tx: W / 2, ty: top + rise + r * 0.4},
      ]
    : [
        {x: W / 2 - half, y: H / 2, tx: W / 2 - r * 0.99, ty: H / 2},
        {x: W / 2 + half, y: H / 2, tx: W / 2 + r * 0.99, ty: H / 2},
      ];
  const boxWidth = r * (three ? 0.92 : 0.94);
  const middle = {x: W / 2, y: three ? top + rise * 0.34 : H / 2, width: r * (three ? 0.62 : 0.74)};
  const timing = {delayFrames, staggerFrames, durationFrames, animate};

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        role="img"
        aria-label={(title ?? sets.map((set) => set.title).join(', ')).normalize('NFC')}
        style={{display: 'block', maxWidth: '100%', height: 'auto', margin: '0 auto', overflow: 'visible'}}
      >
        {sets.map((set, index) => (
          <Circle key={set.id ?? index} set={set} index={index} x={circles[index]!.x} y={circles[index]!.y} r={r} timing={timing} />
        ))}
        {sets.map((set, index) => (
          <SetText
            key={set.id ?? index}
            set={set}
            index={index}
            x={circles[index]!.tx}
            y={circles[index]!.ty}
            width={boxWidth}
            timing={timing}
          />
        ))}
        {intersectionLabel ? (
          <Label x={middle.x} y={middle.y} width={middle.width} height={r}>
            <div style={{fontSize: type.label, fontWeight: 600, color: theme.colors.textPrimary}}>
              <Rich text={intersectionLabel} align="center" />
            </div>
          </Label>
        ) : null}
      </svg>
    </BlockFigure>
  );
};

/** Khối chữ căn giữa tại điểm `(x, y)`. */
const Label: React.FC<{x: number; y: number; width: number; height: number; children: React.ReactNode}> = ({
  x,
  y,
  width,
  height,
  children,
}) => {
  const {theme} = useBlockType();
  return (
    <foreignObject x={x - width / 2} y={y - height / 2} width={width} height={height} style={{overflow: 'visible'}}>
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: theme.fonts.body,
          lineHeight: theme.lineHeights.heading,
          color: theme.colors.textPrimary,
        }}
      >
        {children}
      </div>
    </foreignObject>
  );
};

const Circle: React.FC<{set: VennSet; index: number; x: number; y: number; r: number; timing: ItemTiming}> = ({
  set,
  index,
  x,
  y,
  r,
  timing,
}) => {
  const {theme} = useBlockType();
  const progress = useItemProgress(timing, index);
  const series = theme.colors.series[index % theme.colors.series.length] ?? theme.colors.accent;
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={toRgba(series, set.emphasis ? 0.26 : 0.12)}
      stroke={series}
      strokeWidth={set.emphasis ? theme.stroke.emphasis : theme.stroke.primary}
      style={{opacity: progress}}
    />
  );
};

const SetText: React.FC<{set: VennSet; index: number; x: number; y: number; width: number; timing: ItemTiming}> = ({
  set,
  index,
  x,
  y,
  width,
  timing,
}) => {
  const {theme, type, space} = useBlockType();
  const progress = useItemProgress(timing, index);
  const series = theme.colors.series[index % theme.colors.series.length] ?? theme.colors.accent;
  return (
    <Label x={x} y={y} width={width} height={width}>
      <div
        data-emphasis={set.emphasis || undefined}
        style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space(4), opacity: progress}}
      >
        {set.badge ? <Badge text={set.badge} color={series} /> : null}
        <ItemText title={set.title} detail={set.detail} align="center" compact />
        {set.items?.map((entry) => (
          <div key={entry} style={{fontSize: type.caption}}>
            <Rich text={entry} align="center" />
          </div>
        ))}
      </div>
    </Label>
  );
};
