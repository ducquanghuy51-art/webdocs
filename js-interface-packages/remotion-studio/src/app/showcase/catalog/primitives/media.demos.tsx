import React from 'react';
import {useVideoTheme} from '@lib/core';
import {VideoBeforeAfterCompare, VideoMediaFrame} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const VideoMediaFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={96}>
      <VideoMediaFrame
        title="Con lắc đơn"
        caption="Góc lệch nhỏ thì dao động gần điều hòa."
        source="Hình vẽ minh họa"
        aspectRatio="21 / 9"
        style={{width: '100%'}}
      >
        <svg viewBox="0 0 420 180" width="100%" height="100%" role="img" aria-label="Con lắc đơn">
          <line x1={150} y1={20} x2={270} y2={20} stroke={theme.colors.axis} strokeWidth={4} />
          <line x1={210} y1={20} x2={262} y2={140} stroke={theme.colors.textPrimary} strokeWidth={3} />
          <line x1={210} y1={20} x2={210} y2={150} stroke={theme.colors.grid} strokeDasharray="6 6" strokeWidth={2} />
          <circle cx={262} cy={140} r={16} fill={theme.colors.accent} />
        </svg>
      </VideoMediaFrame>
    </VideoStageLayout>
  );
};

export const VideoBeforeAfterCompareDemo: React.FC = () => (
  <VideoStageLayout padding={120}>
    <VideoBeforeAfterCompare
      title="Phân tích thành nhân tử"
      before="$x^2 - 5x + 6 = 0$"
      after="$(x - 2)(x - 3) = 0$"
      caption="Tích bằng 0 khi một thừa số bằng 0."
      style={{width: '100%'}}
    />
  </VideoStageLayout>
);
