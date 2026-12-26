import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  conceptDefinitionProfile,
  VideoConceptDefinitionScene,
  VideoIntuitionAnalogyScene,
  intuitionAnalogyProfile,
  VideoKeyTakeawayQuoteScene,
  keyTakeawayQuoteProfile,
  VideoTheoremProofScene,
  theoremProofProfile,
  VideoTheoremCorollaryScene,
  theoremCorollaryProfile,
  VideoPropertyAxiomsScene,
  propertyAxiomsProfile,
} from '../../../../lib/video/templates/theory';

export const VideoConceptDefinitionSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoConceptDefinitionScene {...conceptDefinitionProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoIntuitionAnalogySceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoIntuitionAnalogyScene {...intuitionAnalogyProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoKeyTakeawayQuoteSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoKeyTakeawayQuoteScene {...keyTakeawayQuoteProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoTheoremProofSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoTheoremProofScene {...theoremProofProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoTheoremCorollarySceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoTheoremCorollaryScene {...theoremCorollaryProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoPropertyAxiomsSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPropertyAxiomsScene {...propertyAxiomsProfile.samples.typical} />
  </AbsoluteFill>
);
