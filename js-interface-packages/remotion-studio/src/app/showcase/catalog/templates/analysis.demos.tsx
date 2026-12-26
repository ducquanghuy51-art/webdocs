import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  VideoSplitComparisonScene,
  splitComparisonProfile,
  VideoPillarGridScene,
  pillarGridProfile,
  VideoVisualSpotlightScene,
  visualSpotlightProfile,
  VideoTimelineEvolutionScene,
  timelineEvolutionProfile,
  VideoDataStoryChartScene,
  dataStoryChartProfile,
  VideoProcessFrameworkScene,
  processFrameworkProfile,
} from '../../../../lib/video/templates/analysis';

export const VideoSplitComparisonSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSplitComparisonScene {...splitComparisonProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoPillarGridSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPillarGridScene {...pillarGridProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoVisualSpotlightSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoVisualSpotlightScene {...visualSpotlightProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoTimelineEvolutionSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoTimelineEvolutionScene {...timelineEvolutionProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoDataStoryChartSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoDataStoryChartScene {...dataStoryChartProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoProcessFrameworkSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoProcessFrameworkScene {...processFrameworkProfile.samples.typical} />
  </AbsoluteFill>
);
