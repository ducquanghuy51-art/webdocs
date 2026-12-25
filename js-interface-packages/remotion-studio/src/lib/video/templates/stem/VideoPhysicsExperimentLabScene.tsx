import React from 'react';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { useVideoTheme } from '@lib/core';
import { VideoSpringOscillator } from '../../../domains/index';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoPhysicsExperimentLabSceneProps extends VideoSceneTemplateBaseProps {
  hypothesis?: string;
  measurement?: string;
  regressionNote?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES['physics-experiment-lab'];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  amplitude?: number;
  unit?: string;
  period?: number;
  massLabel?: string;
  springConstantLabel?: string;
};

export const VideoPhysicsExperimentLabScene: React.FC<VideoPhysicsExperimentLabSceneProps> = ({
  hypothesis = 'Dao động điều hòa của con lắc lò xo ngang theo chu kỳ T = 2π√(m/k).',
  measurement = 'g = 9.80 ± 0.04 m/s²',
  regressionNote = 'Hệ số xác định R² = 0.9999 · Sai lệch hệ thống +0.1%',
  delayFrames = 0,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const typeScale = resolveTemplateTypeScale(theme, stage);
  return (
    <VideoSceneScaffold
      purpose="physics-experiment-lab"
      groupTag={SAMPLE.groupTag}
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={SAMPLE.defaultTitle}
      delayFrames={delayFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="dense"
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.3fr 1fr', gap: 18, alignItems: 'center' }}>
        <div
          style={{
            padding: 12,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
            display: 'flex',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <VideoSpringOscillator
            amplitude={PAYLOAD.amplitude ?? 0.12}
            unit={PAYLOAD.unit ?? 'm'}
            period={PAYLOAD.period ?? 2}
            massLabel={PAYLOAD.massLabel ?? 'm = 0.5 kg'}
            springConstantLabel={PAYLOAD.springConstantLabel ?? 'k = 5 N/m'}
            width={580}
            height={240}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: theme.textSizes.body, color: theme.colors.textPrimary, lineHeight: 1.45 }}>
            {hypothesis}
          </div>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: theme.radius.sm,
              backgroundColor: theme.colors.accentSoft,
              fontFamily: theme.fonts.mono,
              fontVariantNumeric: 'tabular-nums',
              fontSize: typeScale.cardHeading,
              fontWeight: 600,
              color: theme.colors.textPrimary,
            }}
          >
            {measurement}
          </div>
          <div style={{ fontSize: theme.textSizes.caption, color: theme.colors.textSecondary }}>
            {regressionNote}
          </div>
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
