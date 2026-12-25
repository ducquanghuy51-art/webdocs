import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  VideoStepDerivationScene,
  VideoCodeWalkthroughScene,
  VideoWorkedExampleScene,
  VideoSummaryChecklistScene,
  VideoClosingQaScene,
  VideoSystemArchitectureScene,
} from '../../../../lib/video/templates/practice';

export const VideoStepDerivationSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoStepDerivationScene />
  </AbsoluteFill>
);

export const VideoCodeWalkthroughSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoCodeWalkthroughScene />
  </AbsoluteFill>
);

export const VideoWorkedExampleSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoWorkedExampleScene />
  </AbsoluteFill>
);

export const VideoSummaryChecklistSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSummaryChecklistScene />
  </AbsoluteFill>
);

export const VideoClosingQaSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoClosingQaScene />
  </AbsoluteFill>
);

export const VideoSystemArchitectureSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSystemArchitectureScene />
  </AbsoluteFill>
);
