import React from 'react';
import { slidingInclineData } from '@webdocs/domain-visuals/physics';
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

/** Dòng liệt kê lấy từ chính bộ số của hình, ví dụ "Phản lực N = 42,4 N". */
const forceLines = ({ vectors = [] }: ReturnType<typeof slidingInclineData>) =>
  vectors.map(
    ({ label, symbolLatex = '', valueLabel, unit }) =>
      `${label.replace(/^Lực ma sát.*/, 'Ma sát')} ${symbolLatex.replace('F_{\\text{ms}}', 'F_ms')} = ${valueLabel} ${unit}`,
  );

export const VideoPhysicsForceDiagramScene: React.FC<VideoPhysicsForceDiagramSceneProps> = ({
  forces: customForces,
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
  const diagram = slidingInclineData(inclineDeg);
  const forces = customForces ?? forceLines(diagram);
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
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
            display: 'flex',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <VideoForceVector
            {...diagram}
            width={460}
            height={260}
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
                  borderRadius: theme.radius.sm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  fontFamily: theme.fonts.mono,
                  fontVariantNumeric: 'tabular-nums',
                  fontSize: theme.textSizes.caption,
                  fontWeight: 600,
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
                fontSize: theme.textSizes.caption,
                color: theme.colors.textSecondary,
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
