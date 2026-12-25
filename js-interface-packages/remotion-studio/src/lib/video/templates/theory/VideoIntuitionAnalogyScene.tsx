import React from 'react';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {useStageContext} from '../../stage/shell/VideoStageLayout';
import {VideoSceneScaffold} from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import {TheoryRichText} from './TheoryRichText';

export interface VideoIntuitionAnalogySceneProps extends VideoSceneTemplateBaseProps {
  analogy?: string;
  formalModel?: string;
  mappings?: ReadonlyArray<{intuition: string; formal: string}>;
  visual?: React.ReactNode;
}

export const VideoIntuitionAnalogyScene: React.FC<VideoIntuitionAnalogySceneProps> = ({
  analogy = 'Tốc độ tức thời trên đồng hồ công-tơ-mét là quãng đường đi được trong khoảnh khắc bấm giây tiến về $0$.',
  formalModel = "$v(t_0) = s'(t_0) = \\lim_{\\Delta t \\to 0} \\frac{s(t_0 + \\Delta t) - s(t_0)}{\\Delta t}$",
  mappings = [
    {intuition: 'Vị trí chiếc xe', formal: 'Hàm số $s(t)$'},
    {intuition: 'Khoảng bấm giây', formal: 'Gia số $\\Delta t \\to 0$'},
    {intuition: 'Kim đồng hồ tốc độ', formal: "Độ dốc $s'(t_0)$"},
  ],
  visual,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {isPortrait} = useStageContext();
  const mapCols = Math.min(4, Math.max(1, mappings.length));

  const body = (
    <div style={{display: 'flex', flexDirection: 'column', gap: 14, flex: 1, minWidth: 0}}>
      <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1fr 1fr', gap: 18}}>
        <div
          style={{
            padding: 16,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <div style={{fontFamily: theme.typography.monoFamily, fontSize: theme.typography.captionSize, fontWeight: 700, color: theme.colors.accent, marginBottom: 6}}>
            TRỰC GIÁC
          </div>
          <TheoryRichText content={analogy} color={theme.colors.textSecondary} fontSize={theme.typography.bodySize} />
        </div>
        <div
          style={{
            padding: 16,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.accentSoft,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <div style={{fontFamily: theme.typography.monoFamily, fontSize: theme.typography.captionSize, fontWeight: 700, color: theme.colors.textPrimary, marginBottom: 6}}>
            HÌNH THỨC
          </div>
          <div style={{fontWeight: 700}}>
            <TheoryRichText content={formalModel} color={theme.colors.textPrimary} fontSize={theme.typography.bodySize} />
          </div>
        </div>
      </div>
      {mappings.length > 0 ? (
        <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : `repeat(${mapCols}, minmax(0, 1fr))`, gap: 12}}>
          {mappings.map((m, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 6);
            return (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <TheoryRichText content={m.intuition} color={theme.colors.textSecondary} fontSize={theme.typography.captionSize} />
                <span style={{color: theme.colors.accent, fontWeight: 800}}>→</span>
                <span style={{fontWeight: 700}}>
                  <TheoryRichText content={m.formal} color={theme.colors.textPrimary} fontSize={theme.typography.captionSize} />
                </span>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );

  return (
    <VideoSceneScaffold
      purpose="intuition-analogy"
      groupTag="THEORY · 02"
      defaultEyebrow="Cầu nối Tư duy"
      defaultTitle="Từ Trực giác Đời thường đến Mô hình Hình thức"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="stage-caption-strip"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      {visual ? (
        <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.2fr 0.8fr', gap: 20, alignItems: 'center'}}>
          {body}
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{visual}</div>
        </div>
      ) : (
        body
      )}
      {children}
    </VideoSceneScaffold>
  );
};
