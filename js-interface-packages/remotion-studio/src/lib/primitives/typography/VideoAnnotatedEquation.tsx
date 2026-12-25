import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {Latex} from './Latex';
import {BlockFigure, revealStyle, useBlockProgress, useBlockType} from './blockFrame';

export type VideoAnnotatedEquationProps = CorePrimitiveProps<'video', 'AnnotatedEquation'>;
export type VideoEquationAnnotation = VideoAnnotatedEquationProps['annotations'][number];

type Placed = VideoEquationAnnotation & {series: number; delay: number};

/** Đơn vị có mũ, chỉ số hay lệnh LaTeX thì viết bằng `\mathrm`, còn lại là chữ thường. */
const Unit: React.FC<{unit: string}> = ({unit}) =>
  /[\^_\\]/.test(unit) ? <Latex latex={`\\mathrm{${unit}}`} fontSize="inherit" inlineScale={1} color="inherit" /> : <>{unit}</>;

const Meaning: React.FC<{item: Placed}> = ({item}) => {
  const {theme, type} = useBlockType();
  return (
    <span style={{textAlign: 'center', lineHeight: 1.3}}>
      <span style={{fontSize: type.label, fontWeight: 600, color: theme.colors.series[item.series]}}>
        {item.meaning}
      </span>
      {item.unit ? (
        <span style={{display: 'block', fontSize: type.caption, color: theme.colors.textSecondary}}>
          <Unit unit={item.unit} />
        </span>
      ) : null}
    </span>
  );
};

/** Chú thích đặt trên hoặc dưới công thức, tại `offsetPercent` theo bề ngang. */
const Leader: React.FC<{item: Placed; durationFrames: number; animate: boolean}> = ({
  item,
  durationFrames,
  animate,
}) => {
  const {theme, space} = useBlockType();
  const progress = useBlockProgress({delayFrames: item.delay, durationFrames, animate});
  const top = (item.position ?? 'top') === 'top';
  const color = theme.colors.series[item.series];

  return (
    <div
      style={{
        position: 'absolute',
        left: `${item.offsetPercent}%`,
        ...(top ? {bottom: '100%'} : {top: '100%'}),
        transform: `translate(-50%, ${((1 - progress) * (top ? 10 : -10)).toFixed(2)}px)`,
        opacity: progress,
        display: 'flex',
        flexDirection: top ? 'column' : 'column-reverse',
        alignItems: 'center',
        gap: space(4),
        whiteSpace: 'nowrap',
      }}
    >
      <Meaning item={item} />
      <span style={{width: Math.max(2, theme.stroke.axis), height: space(24), background: color}} />
    </div>
  );
};

/**
 * Công thức ở giữa, mỗi ký hiệu được tô cùng màu với chú thích của nó. Chú thích có `offsetPercent`
 * được dẫn thẳng vào công thức; không có thì liệt kê thành hàng phía dưới.
 */
export const VideoAnnotatedEquation: React.FC<VideoAnnotatedEquationProps> = ({
  latex,
  annotations,
  title,
  caption,
  textSize = 'title',
  staggerFrames = 6,
  animate = true,
  delayFrames = 0,
  durationFrames = 20,
  className,
  style,
}) => {
  const {theme, type, space} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const items: Placed[] = annotations.map((item, index) => ({
    ...item,
    series: ((item.seriesIndex ?? (index % 6) + 1) - 1) % theme.colors.series.length,
    delay: item.delayFrames ?? delayFrames + 12 + index * staggerFrames,
  }));
  const placed = items.filter((item) => item.offsetPercent !== undefined);
  const listed = items.filter((item) => item.offsetPercent === undefined);
  const room = (side: 'top' | 'bottom') =>
    placed.some((item) => (item.position ?? 'top') === side)
      ? Math.round(type.label * 1.3 + type.caption * 1.3) + space(32)
      : 0;
  const colorMap = Object.fromEntries(
    items.flatMap((item) => (item.symbolLatex ? [[item.symbolLatex, item.series]] : [])),
  );

  return (
    <BlockFigure
      title={title}
      caption={caption}
      progress={progress}
      className={className}
      style={{alignItems: 'center', textAlign: 'center', ...style}}
    >
      <div style={{padding: `${room('top')}px ${space(48)}px ${room('bottom')}px`}}>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <Latex latex={latex} mathStyle="display" inlineScale={1} fontSize={type[textSize]} colorMap={colorMap} />
          {placed.map((item, index) => (
            <Leader key={index} item={item} durationFrames={durationFrames} animate={animate} />
          ))}
        </div>
      </div>
      {listed.length ? (
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `${space(16)}px ${space(48)}px`}}>
          {listed.map((item, index) => (
            <ListedMeaning key={index} item={item} durationFrames={durationFrames} animate={animate} />
          ))}
        </div>
      ) : null}
    </BlockFigure>
  );
};

const ListedMeaning: React.FC<{item: Placed; durationFrames: number; animate: boolean}> = ({
  item,
  durationFrames,
  animate,
}) => {
  const {type, space} = useBlockType();
  const progress = useBlockProgress({delayFrames: item.delay, durationFrames, animate});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: space(12), ...revealStyle(progress)}}>
      {item.symbolLatex ? (
        <Latex latex={item.symbolLatex} fontSize={type.body} inlineScale={1} colorMap={{[item.symbolLatex]: item.series}} />
      ) : null}
      <Meaning item={item} />
    </div>
  );
};
