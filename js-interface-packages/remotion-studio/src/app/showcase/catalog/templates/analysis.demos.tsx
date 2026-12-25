import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  VideoSplitComparisonScene,
  VideoPillarGridScene,
  VideoVisualSpotlightScene,
  VideoTimelineEvolutionScene,
  VideoDataStoryChartScene,
  VideoProcessFrameworkScene,
} from '../../../../lib/video/templates/analysis';

export const VideoSplitComparisonSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSplitComparisonScene />
  </AbsoluteFill>
);

export const VideoPillarGridSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPillarGridScene />
  </AbsoluteFill>
);

export const VideoVisualSpotlightSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoVisualSpotlightScene />
  </AbsoluteFill>
);

export const VideoTimelineEvolutionSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoTimelineEvolutionScene />
  </AbsoluteFill>
);

export const VideoDataStoryChartSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoDataStoryChartScene />
  </AbsoluteFill>
);

export const VideoProcessFrameworkSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoProcessFrameworkScene />
  </AbsoluteFill>
);
