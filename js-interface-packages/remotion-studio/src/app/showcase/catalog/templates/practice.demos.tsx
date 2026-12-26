import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  VideoStepDerivationScene,
  VideoCodeWalkthroughScene,
  VideoWorkedExampleScene,
  VideoSummaryChecklistScene,
  VideoClosingQaScene,
  VideoSystemArchitectureScene,
  stepDerivationProfile,
  codeWalkthroughProfile,
  workedExampleProfile,
  summaryChecklistProfile,
  closingQaProfile,
  systemArchitectureProfile,
} from '../../../../lib/video/templates/practice';

export const VideoStepDerivationSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoStepDerivationScene {...stepDerivationProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoCodeWalkthroughSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoCodeWalkthroughScene {...codeWalkthroughProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoWorkedExampleSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoWorkedExampleScene {...workedExampleProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoSummaryChecklistSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSummaryChecklistScene {...summaryChecklistProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoClosingQaSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoClosingQaScene {...closingQaProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoSystemArchitectureSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSystemArchitectureScene {...systemArchitectureProfile.samples.typical} />
  </AbsoluteFill>
);
