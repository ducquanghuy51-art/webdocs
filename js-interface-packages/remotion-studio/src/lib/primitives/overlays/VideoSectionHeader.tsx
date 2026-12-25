import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {toRgba} from '@lib/core';
import {VideoRichMathText} from '../typography/VideoRichMathText';
import {revealStyle, useBlockProgress, useBlockType} from '../typography/blockFrame';

export type VideoSectionHeaderProps = CorePrimitiveProps<'video', 'SectionHeader'>;

/** Tiêu đề mục đặt trên biểu đồ, mã nguồn hay sơ đồ, có nét nhấn vẽ dần. */
export const VideoSectionHeader: React.FC<VideoSectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  badge,
  align = 'left',
  textSize = 'title',
  showAccentRule = true,
  delayFrames = 0,
  staggerFrames = 6,
  durationFrames = 22,
  animate = true,
  className,
  style,
}) => {
  const {theme, type, space} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const rule = useBlockProgress({delayFrames: delayFrames + staggerFrames, durationFrames, animate});
  const isCenter = align === 'center';
  const rich = (node: React.ReactNode) =>
    typeof node === 'string' ? (
      <VideoRichMathText
        content={node.normalize('NFC')}
        align={align}
        animation="none"
        style={{fontFamily: 'inherit', fontSize: 'inherit', fontWeight: 'inherit', color: 'inherit', lineHeight: 'inherit'}}
      />
    ) : (
      node
    );

  return (
    <header
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCenter ? 'center' : 'flex-start',
        textAlign: align,
        gap: space(8),
        fontFamily: theme.fonts.body,
        color: theme.colors.textPrimary,
        ...revealStyle(progress),
        ...style,
      }}
    >
      {eyebrow || badge ? (
        <div style={{display: 'flex', alignItems: 'center', gap: space(12), fontSize: type.label, fontWeight: 600}}>
          {badge ? (
            <span
              style={{
                padding: `0 ${space(12)}px`,
                borderRadius: theme.radius.sm,
                backgroundColor: toRgba(theme.colors.accent, 0.16),
                fontFamily: theme.fonts.mono,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {badge}
            </span>
          ) : null}
          {eyebrow ? (
            <span style={{color: theme.colors.accent, letterSpacing: '0.08em', textTransform: 'uppercase'}}>
              {eyebrow}
            </span>
          ) : null}
        </div>
      ) : null}
      <h2
        style={{
          margin: 0,
          maxWidth: `${theme.measureCh}ch`,
          fontFamily: theme.fonts.display,
          fontSize: type[textSize],
          fontWeight: theme.fonts.displayWeight,
          lineHeight: theme.lineHeights.heading,
          letterSpacing: theme.letterSpacing.heading,
          textWrap: 'balance',
        }}
      >
        {rich(title)}
      </h2>
      {showAccentRule ? (
        <span
          aria-hidden="true"
          style={{
            width: Math.round(space(64) * 1.5 * rule),
            height: theme.stroke.emphasis,
            borderRadius: theme.radius.sm,
            backgroundColor: theme.colors.accent,
          }}
        />
      ) : null}
      {subtitle ? (
        <div
          style={{
            maxWidth: `${theme.measureCh}ch`,
            fontSize: type.body,
            lineHeight: theme.lineHeights.body,
            color: theme.colors.textSecondary,
          }}
        >
          {rich(subtitle)}
        </div>
      ) : null}
    </header>
  );
};
