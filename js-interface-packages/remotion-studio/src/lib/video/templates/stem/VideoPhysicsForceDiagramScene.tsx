import React from 'react';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import {
  useRenderCapabilities,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import { VideoForceVector } from '../../../domains/index';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoPhysicsForceDiagramSceneProps extends VideoSceneTemplateBaseProps {
  forces?: ReadonlyArray<string>;
  inclineDeg?: number;
  maxItems?: number;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES['physics-force-diagram'];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  objectLabel?: string;
  vectors?: readonly { label: string; angleDeg: number; magnitude: number; color?: string }[];
};

export const VideoPhysicsForceDiagramScene: React.FC<VideoPhysicsForceDiagramSceneProps> = ({
  forces = ['Phản lực N = 42.4 N', 'Trọng lực P = 49.0 N', 'Ma sát F_ms = 8.5 N', 'Gia tốc a = 3.20 m/s²'],
  inclineDeg = 30,
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const { reducedMotion } = useRenderCapabilities();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const visibleForces = maxItems !== undefined ? forces.slice(0, Math.max(1, maxItems)) : forces;
  const overflowCount = Math.max(0, forces.length - visibleForces.length);
  return (
    <VideoSceneScaffold
      purpose="physics-force-diagram"
      groupTag={SAMPLE.groupTag}
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={`Sơ đồ Lực Tự do trên Mặt phẳng Nghiêng α = ${inclineDeg}°`}
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="dense"
      {...rest}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isPortrait ? '1fr' : '1.2fr 1fr',
          gap: 18,
          alignItems: 'center',
        }}
      >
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
          <VideoForceVector
            bodyLabel={PAYLOAD.objectLabel ?? 'm = 2kg'}
            vectors={
              PAYLOAD.vectors ?? [
                { label: 'P', angleDeg: -90, magnitude: 100 },
                { label: 'N', angleDeg: 90, magnitude: 86 },
                { label: 'F_ms', angleDeg: 180, magnitude: 35 },
                { label: 'F_k', angleDeg: 0, magnitude: 75 },
              ]
            }
            width={460}
            height={260}
            showResultant
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visibleForces.map((force, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4, 12, reducedMotion);
            return (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  fontFamily: theme.typography.monoFamily,
                  fontVariantNumeric: 'tabular-nums',
                  fontSize: theme.typography.captionSize,
                  fontWeight: 700,
                  color: theme.colors.textPrimary,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                {force}
              </div>
            );
          })}
          {overflowCount > 0 ? (
            <div
              style={{
                fontSize: theme.typography.captionSize,
                color: theme.colors.textMuted,
              }}
            >
              +{overflowCount} lực khác
            </div>
          ) : null}
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
