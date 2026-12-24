import React from 'react';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { useVideoTheme } from '@lib/core';
import { VideoEnergyProfile } from '../../../domains/index';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import { TheoryRichText } from '../theory/TheoryRichText';

export interface VideoChemistryReactionSceneProps extends VideoSceneTemplateBaseProps {
  equation?: string;
  enthalpy?: string;
  mechanismNote?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES['chemistry-reaction'];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  reactantsEnergy?: number;
  activationEnergy?: number;
  productsEnergy?: number;
};

export const VideoChemistryReactionScene: React.FC<VideoChemistryReactionSceneProps> = ({
  equation = 'HO⁻ + CH₃Br → CH₃OH + Br⁻',
  enthalpy = 'ΔH° = −75 kJ/mol · Ea = 83 kJ/mol',
  mechanismNote = 'Phản ứng thế S_N2 một giai đoạn, đảo cấu hình Walden tại trạng thái chuyển tiếp ‡.',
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
      purpose="chemistry-reaction"
      groupTag={SAMPLE.groupTag}
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={SAMPLE.defaultTitle}
      delayFrames={delayFrames}
      archetype="stage-caption-strip"
      chromeVariant="standard"
      density="dense"
      {...rest}
    >
      <div
        style={{
          padding: '10px 16px',
          borderRadius: theme.layout.radiusSm,
          backgroundColor: theme.colors.accentSoft,
          fontWeight: 800,
          textAlign: 'center',
        }}
      >
        <TheoryRichText content={equation} fontSize={typeScale.cardHeading} color={theme.colors.textPrimary} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.3fr 1fr', gap: 18, alignItems: 'center' }}>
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
          <VideoEnergyProfile
            reactantsEnergy={PAYLOAD.reactantsEnergy ?? 60}
            activationEnergy={PAYLOAD.activationEnergy ?? 45}
            productsEnergy={PAYLOAD.productsEnergy ?? 22}
            reactantsLabel="Chất đầu"
            productsLabel="Sản phẩm"
            deltaHLabel="ΔH < 0"
            width={520}
            height={230}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: theme.typography.bodySize, color: theme.colors.textPrimary }}>
            {enthalpy}
          </div>
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary, lineHeight: 1.5 }}>
            <TheoryRichText content={mechanismNote} fontSize={theme.typography.captionSize} color={theme.colors.textSecondary} />
          </div>
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
