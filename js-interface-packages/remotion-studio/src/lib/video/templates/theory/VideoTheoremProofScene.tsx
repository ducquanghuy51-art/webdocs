import React from 'react';
import {toRgba, useSafeFrame, useVideoTheme} from '@lib/core';
import {useStageContext} from '../../stage/shell/VideoStageLayout';
import {VideoSceneScaffold} from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import {TheoryRichText} from './TheoryRichText';

export type ProofMethod = 'direct' | 'induction' | 'contradiction';

export interface VideoTheoremProofSceneProps extends VideoSceneTemplateBaseProps {
  statement?: string;
  proofSummary?: string;
  proofSteps?: ReadonlyArray<string>;
  proofMethod?: ProofMethod;
  /** Index of the active proof step (`undefined` = all steps equal). */
  activeStepIndex?: number;
  corollaries?: ReadonlyArray<string>;
  counterexample?: string;
  visual?: React.ReactNode;
}

const METHOD_BADGE: Record<ProofMethod, string> = {
  direct: 'Chứng minh Trực tiếp',
  induction: 'Quy nạp Toán học',
  contradiction: 'Chứng minh Phản chứng',
};

export const VideoTheoremProofScene: React.FC<VideoTheoremProofSceneProps> = ({
  statement = 'Định lý 2.1: Hàm khả vi $f$ trên tập lồi $D$ là hàm lồi khi và chỉ khi $f(y) \\ge f(x) + \\nabla f(x)^T(y - x)$ với mọi $x, y \\in D$.',
  proofSummary = 'Chứng minh 3 bước dựa trên đạo hàm theo hướng và tổ hợp lồi.',
  proofSteps = [
    'Thuận ($\\Rightarrow$): Từ tính lồi suy ra $\\frac{f(x + t(y - x)) - f(x)}{t} \\le f(y) - f(x)$ với $t \\in (0, 1]$.',
    'Qua giới hạn $t \\to 0^+$ thu được $\\nabla f(x)^T(y - x) \\le f(y) - f(x)$.',
    'Đảo ($\\Leftarrow$): Áp dụng bất đẳng thức tại $z = \\theta x + (1 - \\theta)y$ cho $x$ và $y$ rồi cộng theo trọng số. $\\blacksquare$',
  ],
  proofMethod = 'direct',
  activeStepIndex,
  corollaries = [],
  counterexample,
  visual,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {isPortrait} = useStageContext();
  const hasFocus = activeStepIndex !== undefined && activeStepIndex >= 0 && activeStepIndex < proofSteps.length;

  const mainCol = (
    <div style={{display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minWidth: 0}}>
      <div
        style={{
          padding: 16,
          borderRadius: theme.layout.radiusMd,
          backgroundColor: theme.colors.accentSoft,
          borderLeft: `4px solid ${theme.colors.accent}`,
          fontWeight: 700,
        }}
      >
        <TheoryRichText content={statement} fontSize={theme.typography.bodySize} />
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap'}}>
        <span
          style={{
            padding: '3px 10px',
            borderRadius: 999,
            backgroundColor: toRgba(theme.colors.accent, 0.16),
            color: theme.colors.accent,
            fontSize: theme.typography.captionSize,
            fontWeight: 700,
          }}
        >
          {METHOD_BADGE[proofMethod]}
        </span>
        <TheoryRichText content={proofSummary} fontSize={theme.typography.captionSize} color={theme.colors.textMuted} />
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        {proofSteps.map((step, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 5);
          const isActive = hasFocus && activeStepIndex === idx;
          const isDimmed = hasFocus && activeStepIndex !== idx;
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                padding: '10px 14px',
                borderRadius: theme.layout.radiusSm,
                backgroundColor: isActive ? toRgba(theme.colors.accent, 0.12) : theme.colors.surfaceElevated,
                border: `1px solid ${isActive ? theme.colors.accent : theme.colors.border}`,
                opacity: reveal.opacity * (isDimmed ? 0.45 : 1),
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <span style={{fontFamily: theme.typography.monoFamily, fontWeight: 800, color: theme.colors.accent}}>
                {idx + 1}.
              </span>
              <TheoryRichText
                content={step}
                fontSize={theme.typography.bodySize}
                color={isActive ? theme.colors.textPrimary : theme.colors.textSecondary}
              />
            </div>
          );
        })}
      </div>
      {corollaries.length > 0 ? (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: theme.layout.radiusSm,
            backgroundColor: toRgba(theme.colors.success, 0.1),
          }}
        >
          <strong style={{color: theme.colors.success, fontSize: theme.typography.captionSize}}>Hệ quả: </strong>
          <TheoryRichText content={corollaries.join(' · ')} fontSize={theme.typography.captionSize} />
        </div>
      ) : null}
      {counterexample ? (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: theme.layout.radiusSm,
            backgroundColor: toRgba(theme.colors.warning, 0.1),
          }}
        >
          <strong style={{color: theme.colors.warning, fontSize: theme.typography.captionSize}}>Phản ví dụ: </strong>
          <TheoryRichText content={counterexample} fontSize={theme.typography.captionSize} />
        </div>
      ) : null}
    </div>
  );

  return (
    <VideoSceneScaffold
      purpose="theorem-proof"
      groupTag="THEORY · 04"
      defaultEyebrow="Định lý & Chứng minh"
      defaultTitle="Điều kiện Bậc nhất cho Tính Lồi"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      {visual ? (
        <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.15fr 0.85fr', gap: 20, alignItems: 'center'}}>
          {mainCol}
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{visual}</div>
        </div>
      ) : (
        mainCol
      )}
      {children}
    </VideoSceneScaffold>
  );
};
