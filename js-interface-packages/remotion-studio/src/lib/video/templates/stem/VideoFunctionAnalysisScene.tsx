import React from 'react';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { useVideoTheme } from '@lib/core';
import { VideoVariationTable } from '../../../domains/index';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import { TheoryRichText } from '../theory/TheoryRichText';

export interface VideoFunctionAnalysisSceneProps extends VideoSceneTemplateBaseProps {
  expression?: string;
  domain?: string;
  extrema?: ReadonlyArray<{ label: string; value: string }>;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES['function-analysis'];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  xValues?: readonly string[];
  derivativeSigns?: readonly ('+' | '-' | '0' | '||')[];
  yValues?: readonly string[];
};

export const VideoFunctionAnalysisScene: React.FC<VideoFunctionAnalysisSceneProps> = ({
  expression = 'f(x) = x³/3 − x²/2 − 2x + 1',
  domain = 'x ∈ [−3, 4]',
  extrema = [
    { label: 'Cực đại địa phương', value: 'x = −1, y = 13/6' },
    { label: 'Điểm uốn f″(x)=0', value: 'x = 0.5, y = −0.08' },
    { label: 'Cực tiểu địa phương', value: 'x = 2, y = −7/3' },
  ],
  maxItems,
  delayFrames = 0,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const visibleExtrema = maxItems !== undefined ? extrema.slice(0, Math.max(1, maxItems)) : extrema;
  const overflowCount = Math.max(0, extrema.length - visibleExtrema.length);
  return (
    <VideoSceneScaffold
      purpose="function-analysis"
      groupTag={SAMPLE.groupTag}
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={SAMPLE.defaultTitle}
      delayFrames={delayFrames}
      archetype="full-bleed-visual"
      chromeVariant="standard"
      density="dense"
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.35fr 1fr', gap: 18, alignItems: 'center' }}>
        <div
          style={{
            padding: 12,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
            display: 'flex',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <VideoVariationTable
            xValues={PAYLOAD.xValues ?? ['-∞', '-1', '2', '+∞']}
            derivativeSigns={PAYLOAD.derivativeSigns ?? ['+', '0', '-', '0', '+']}
            yValues={PAYLOAD.yValues ?? ['-∞', '13/6', '-7/3', '+∞']}
            width={620}
            height={230}
            title="Bảng biến thiên f(x)"
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontWeight: 800 }}>
            <TheoryRichText content={expression} fontSize={theme.typography.bodySize} color={theme.colors.accent} />
          </div>
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
            Miền xác định: <TheoryRichText content={domain} fontSize={theme.typography.captionSize} color={theme.colors.textMuted} />
          </div>
          {visibleExtrema.map((e, idx) => (
            <div
              key={idx}
              style={{
                padding: '8px 12px',
                borderRadius: theme.layout.radiusSm,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 8,
                fontSize: theme.typography.captionSize,
              }}
            >
              <span style={{ color: theme.colors.textSecondary }}>{e.label}</span>
              <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                <TheoryRichText content={e.value} fontSize={theme.typography.captionSize} color={theme.colors.textPrimary} />
              </strong>
            </div>
          ))}
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
              +{overflowCount} điểm khác
            </div>
          ) : null}
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
