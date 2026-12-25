import React from 'react';
import type {ComparisonLayoutProps, ComparisonSide} from '@webdocs/domain-visuals/contracts';
import {useStageContext} from '../../video/stage/shell/VideoStageLayout';
import {LayoutFit} from '../shell/LayoutFit';
import {LayoutHeader} from '../shell/LayoutHeader';
import {LayoutReveal} from '../shell/LayoutReveal';
import {LayoutSurface, type LayoutSurfaceVariant} from '../shell/LayoutSurface';
import {insetPadding, useLayoutFrame, type LayoutFrameProps} from '../shell/useLayoutFrame';

export type ComparisonConnector = 'vs' | 'arrow' | 'neq' | 'line' | 'none';

export interface ComparisonFrameProps extends ComparisonLayoutProps, LayoutFrameProps {
  header?: React.ReactNode;
  /** Ký hiệu giữa hai phương án kề nhau. */
  connector?: ComparisonConnector;
  columnSurface?: LayoutSurfaceVariant;
  staggerFrames?: number;
}

/** Đặt các phương án cạnh nhau rồi kết luận; khổ dọc xếp chồng. */
export const ComparisonFrame: React.FC<ComparisonFrameProps> = ({
  left,
  right,
  others = [],
  verdict,
  gap = 24,
  header,
  connector = 'vs',
  columnSurface = 'card',
  density,
  padding,
  respectSafeArea,
  delayFrames = 0,
  durationFrames = 18,
  staggerFrames = 8,
  animate,
  className,
  style,
}) => {
  const frame = useLayoutFrame(useStageContext(), {density, padding, respectSafeArea, animate});
  const {theme, stage, type, space, insets} = frame;
  const sides = [left, right, ...others];
  const isRow = stage.isLandscape || (stage.isSquare && sides.length <= 2);
  const symbol = {vs: 'VS', arrow: isRow ? '→' : '↓', neq: '≠', line: null, none: null}[connector];
  const thickness = Math.max(1, theme.stroke.axis);

  const renderConnector = (index: number) => {
    const rule = (
      <div
        style={{
          flex: '1 1 0%',
          [isRow ? 'width' : 'height']: thickness,
          background: theme.colors.border,
        }}
      />
    );
    return (
      <LayoutReveal
        frame={frame}
        delayFrames={delayFrames + (index + 1) * staggerFrames}
        durationFrames={durationFrames}
        style={{alignSelf: 'stretch', flexShrink: 0, display: 'flex'}}
      >
        <div
          aria-hidden="true"
          data-comparison-connector={connector}
          data-comparison-connector-orientation={isRow ? 'horizontal' : 'vertical'}
          style={{
            flex: '1 1 auto',
            display: 'flex',
            flexDirection: isRow ? 'column' : 'row',
            alignItems: 'center',
            gap: space(12),
          }}
        >
          {rule}
          {symbol ? (
            <span
              data-comparison-connector-symbol={symbol}
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: type.label,
                fontWeight: 600,
                lineHeight: 1,
                color: theme.colors.textSecondary,
              }}
            >
              {symbol}
            </span>
          ) : null}
          {symbol ? rule : null}
        </div>
      </LayoutReveal>
    );
  };

  const renderSide = (side: ComparisonSide, index: number) => {
    const toneName = side.tone ?? 'neutral';
    const tone = theme.colors.tones[toneName];
    const muted = theme.colors.textSecondary;
    return (
      <div
        data-comparison-column={index}
        data-comparison-tone={toneName}
        style={{flex: isRow ? '1 1 0%' : '0 0 auto', minWidth: 0, minHeight: 0}}
      >
        <LayoutReveal
          frame={frame}
          delayFrames={delayFrames + index * staggerFrames}
          durationFrames={durationFrames}
          style={{height: '100%'}}
        >
          <LayoutSurface
            frame={frame}
            variant={columnSurface}
            borderColor={toneName === 'neutral' ? undefined : tone.border}
            style={{height: '100%', gap: space(16)}}
          >
            {side.badge ? (
              <span
                style={{
                  alignSelf: 'flex-start',
                  padding: `${space(4)}px ${space(12)}px`,
                  borderRadius: theme.radius.sm,
                  background: tone.soft,
                  color: tone.ink,
                  fontSize: type.caption,
                  fontWeight: 600,
                  lineHeight: theme.lineHeights.heading,
                }}
              >
                {side.badge}
              </span>
            ) : null}
            {side.title || side.subtitle ? (
              <div style={{display: 'flex', flexDirection: 'column', gap: space(4)}}>
                {side.title ? (
                  <div
                    style={{
                      fontFamily: theme.fonts.display,
                      fontWeight: theme.fonts.displayWeight,
                      fontSize: type.subtitle,
                      lineHeight: theme.lineHeights.heading,
                      textWrap: 'balance',
                    }}
                  >
                    {side.title}
                  </div>
                ) : null}
                {side.subtitle ? (
                  <div style={{fontSize: type.label, color: muted}}>{side.subtitle}</div>
                ) : null}
              </div>
            ) : null}
            <div style={{flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column'}}>
              {side.content}
            </div>
            {side.summary ? (
              <div
                style={{
                  paddingTop: space(16),
                  borderTop: `${thickness}px solid ${theme.colors.borderSubtle}`,
                  fontSize: type.label,
                  fontWeight: 600,
                  lineHeight: theme.lineHeights.heading,
                  color: toneName === 'neutral' ? muted : tone.ink,
                }}
              >
                {side.summary}
              </div>
            ) : null}
          </LayoutSurface>
        </LayoutReveal>
      </div>
    );
  };

  return (
    <div
      data-comparison-frame="true"
      data-comparison-direction={isRow ? 'row' : 'column'}
      data-comparison-count={sides.length}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        ...insetPadding(insets),
        fontFamily: theme.fonts.body,
        fontSize: type.body,
        lineHeight: theme.lineHeights.body,
        color: theme.colors.textPrimary,
        ...style,
      }}
    >
      <LayoutFit frame={frame} gap={space(32)}>
        {header ? <LayoutHeader frame={frame}>{header}</LayoutHeader> : null}
        <div
          style={{
            flexShrink: 0,
            width: '100%',
            display: 'flex',
            flexDirection: isRow ? 'row' : 'column',
            alignItems: 'stretch',
            gap: space(gap),
          }}
        >
          {sides.map((side, index) => (
            <React.Fragment key={index}>
              {index > 0 && connector !== 'none' ? renderConnector(index - 1) : null}
              {renderSide(side, index)}
            </React.Fragment>
          ))}
        </div>
        {verdict ? (
          <div data-comparison-verdict="true" style={{flexShrink: 0, fontWeight: 600}}>
            <LayoutReveal
              frame={frame}
              delayFrames={delayFrames + sides.length * staggerFrames}
              durationFrames={durationFrames}
            >
              {verdict}
            </LayoutReveal>
          </div>
        ) : null}
      </LayoutFit>
    </div>
  );
};
