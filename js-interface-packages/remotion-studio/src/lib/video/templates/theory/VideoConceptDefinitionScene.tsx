import React from 'react';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {useStageContext} from '../../stage/shell/VideoStageLayout';
import {VideoSceneScaffold} from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import {TheoryRichText} from './TheoryRichText';

export interface VideoConceptDefinitionSceneProps extends VideoSceneTemplateBaseProps {
  term?: string;
  definition?: string;
  formulaText?: string;
  notations?: ReadonlyArray<{symbol: string; meaning: string}>;
  conditions?: ReadonlyArray<string>;
  visual?: React.ReactNode;
}

export const VideoConceptDefinitionScene: React.FC<VideoConceptDefinitionSceneProps> = ({
  term = 'Đại lượng Bất biến Vòng lặp (Loop Invariant)',
  definition = 'Vị từ $P(s)$ trên không gian trạng thái $S$ được gọi là bất biến nếu tính đúng của $P$ được bảo toàn từ trạng thái khởi tạo qua mọi lần lặp hợp lệ.',
  formulaText = '$P(s_0) \\land \\forall k \\ge 0: (P(s_k) \\land B(s_k) \\Rightarrow P(f(s_k))) \\Rightarrow P(s_{\\text{final}})$',
  notations = [
    {symbol: '$s_0$', meaning: 'Trạng thái khởi tạo'},
    {symbol: '$B(s_k)$', meaning: 'Điều kiện tiếp tục lặp'},
    {symbol: '$f(s_k)$', meaning: 'Hàm chuyển trạng thái'},
  ],
  conditions = [],
  visual,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {isPortrait} = useStageContext();
  const colCount = Math.min(4, Math.max(1, notations.length));

  const mainContent = (
    <div style={{display: 'flex', flexDirection: 'column', gap: 14, flex: 1, minWidth: 0}}>
      <div
        style={{
          padding: 18,
          borderLeft: `4px solid ${theme.colors.accent}`,
          backgroundColor: theme.colors.surfaceElevated,
          borderRadius: theme.layout.radiusMd,
        }}
      >
        <TheoryRichText content={definition} fontSize={theme.typography.bodySize} />
      </div>
      {formulaText ? (
        <div
          style={{
            padding: '12px 18px',
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.accentSoft,
            border: `1px solid ${theme.colors.border}`,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          <TheoryRichText
            content={formulaText}
            color={theme.colors.textPrimary}
            fontSize={theme.typography.bodySize}
            displayAllAsMath={!formulaText.includes('$') && /[\\^_{}=]/.test(formulaText)}
          />
        </div>
      ) : null}
      {notations.length > 0 ? (
        <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : `repeat(${colCount}, minmax(0, 1fr))`, gap: 12}}>
          {notations.map((item, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 6);
            return (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <div style={{fontWeight: 800, color: theme.colors.accent}}>
                  <TheoryRichText content={item.symbol} color={theme.colors.accent} fontSize={theme.typography.bodySize} />
                </div>
                <div style={{fontSize: theme.typography.captionSize, color: theme.colors.textSecondary, marginTop: 2}}>
                  <TheoryRichText content={item.meaning} color={theme.colors.textSecondary} fontSize={theme.typography.captionSize} />
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
      {conditions.length > 0 ? (
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
          {conditions.map((cond, idx) => (
            <span
              key={idx}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                fontSize: theme.typography.captionSize,
                color: theme.colors.textSecondary,
              }}
            >
              <TheoryRichText content={cond} color={theme.colors.textSecondary} fontSize={theme.typography.captionSize} />
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );

  return (
    <VideoSceneScaffold
      purpose="concept-definition"
      groupTag="THEORY · 01"
      defaultEyebrow="Định nghĩa Hình thức"
      defaultTitle={term}
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      {visual ? (
        <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.15fr 0.85fr', gap: 20, alignItems: 'center'}}>
          {mainContent}
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{visual}</div>
        </div>
      ) : (
        mainContent
      )}
      {children}
    </VideoSceneScaffold>
  );
};
