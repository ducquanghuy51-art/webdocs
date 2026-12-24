import React from 'react';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { VideoMoleculeDiagram } from '../../../domains/index';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoChemistryMolecularSceneProps extends VideoSceneTemplateBaseProps {
  formula?: string;
  geometry?: string;
  properties?: ReadonlyArray<{ label: string; value: string }>;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES['chemistry-molecular'];

export const VideoChemistryMolecularScene: React.FC<VideoChemistryMolecularSceneProps> = ({
  formula = 'CO₂ (Carbon Dioxide · M = 44.01 g/mol)',
  geometry = 'Cấu trúc thẳng O=C=O, góc liên kết 180° (lai hóa sp)',
  properties = [
    { label: 'Bậc liên kết C–O', value: '2 (liên kết đôi)' },
    { label: 'Momen lưỡng cực', value: 'μ = 0 D (không phân cực)' },
    { label: 'Điểm thăng hoa', value: '−78.5 °C' },
  ],
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const visibleProps = maxItems !== undefined ? properties.slice(0, Math.max(1, maxItems)) : properties;
  const overflowCount = Math.max(0, properties.length - visibleProps.length);
  return (
    <VideoSceneScaffold
      purpose="chemistry-molecular"
      groupTag={SAMPLE.groupTag}
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={SAMPLE.defaultTitle}
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="dense"
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.25fr 1fr', gap: 18, alignItems: 'center' }}>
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
          <VideoMoleculeDiagram
            atoms={[
              { id: 'o1', element: 'O', x: 140, y: 120 },
              { id: 'c1', element: 'C', x: 240, y: 120, highlight: true },
              { id: 'o2', element: 'O', x: 340, y: 120 },
            ]}
            bonds={[
              { from: 'o1', to: 'c1', order: 2 },
              { from: 'c1', to: 'o2', order: 2 },
            ]}
            width={480}
            height={220}
            title="CO₂ (O=C=O)"
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontWeight: 800, color: theme.colors.accent, fontSize: theme.typography.bodySize }}>{formula}</div>
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary }}>{geometry}</div>
          {visibleProps.map((p, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
            return (
              <div
                key={idx}
                style={{
                  padding: '8px 12px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: theme.typography.captionSize,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <span style={{ color: theme.colors.textSecondary }}>{p.label}</span>
                <strong style={{ fontFamily: theme.typography.monoFamily, fontVariantNumeric: 'tabular-nums', color: theme.colors.textPrimary }}>{p.value}</strong>
              </div>
            );
          })}
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
              +{overflowCount} tính chất khác
            </div>
          ) : null}
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
