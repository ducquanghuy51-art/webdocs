import React from 'react';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { useSafeFrame, useSafeVideoConfig, useVideoTheme } from '@lib/core';
import { VideoTraceTable } from '../../../domains/index';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveSceneProgress,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoAlgorithmTraceSceneProps extends VideoSceneTemplateBaseProps {
  algorithm?: string;
  complexity?: string;
  values?: ReadonlyArray<number>;
  maxItems?: number;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES['algorithm-trace'];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  columns?: readonly string[];
  steps?: readonly { step: number | string; values: Readonly<Record<string, string | number>> }[];
};

export const VideoAlgorithmTraceScene: React.FC<VideoAlgorithmTraceSceneProps> = ({
  algorithm = SAMPLE.defaultTitle,
  complexity = 'Time O(log n) · Space O(1)',
  delayFrames = 0,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const { durationInFrames } = useSafeVideoConfig();
  const progress = resolveSceneProgress(frame, durationInFrames);
  const stepIdx = progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2;
  return (
    <VideoSceneScaffold
      purpose="algorithm-trace"
      groupTag={SAMPLE.groupTag}
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={algorithm}
      delayFrames={delayFrames}
      archetype="timeline-rail"
      chromeVariant="standard"
      density="dense"
      {...rest}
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
        <VideoTraceTable
          columns={PAYLOAD.columns ?? ['step', 'lo', 'mid', 'hi', 'arr[mid]']}
          steps={
            PAYLOAD.steps ?? [
              { step: 1, values: { step: 1, lo: 0, mid: 3, hi: 7, 'arr[mid]': 12 } },
              { step: 2, values: { step: 2, lo: 4, mid: 5, hi: 7, 'arr[mid]': 24 } },
              { step: 3, values: { step: 3, lo: 5, mid: 5, hi: 5, 'arr[mid]': 24 } },
            ]
          }
          width={680}
        />
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 8,
          padding: '10px 14px',
          borderRadius: theme.layout.radiusSm,
          backgroundColor: theme.colors.surfaceElevated,
          border: `1px solid ${theme.colors.border}`,
          fontFamily: theme.typography.monoFamily,
          fontVariantNumeric: 'tabular-nums',
          fontSize: theme.typography.captionSize,
          color: theme.colors.accent,
        }}
      >
        <span>Bước {stepIdx + 1}/3 · Bất biến đoạn [lo, hi]</span>
        <span>{complexity}</span>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
