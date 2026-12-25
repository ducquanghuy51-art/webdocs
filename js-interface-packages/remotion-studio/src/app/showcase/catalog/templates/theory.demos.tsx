import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  conceptDefinitionProfile,
  VideoConceptDefinitionScene,
  VideoIntuitionAnalogyScene,
  VideoKeyTakeawayQuoteScene,
  VideoTheoremProofScene,
  VideoTheoremCorollaryScene,
  VideoPropertyAxiomsScene,
} from '../../../../lib/video/templates/theory';

export const VideoConceptDefinitionSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoConceptDefinitionScene {...conceptDefinitionProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoIntuitionAnalogySceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoIntuitionAnalogyScene />
  </AbsoluteFill>
);

export const VideoKeyTakeawayQuoteSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoKeyTakeawayQuoteScene />
  </AbsoluteFill>
);

export const VideoTheoremProofSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoTheoremProofScene />
  </AbsoluteFill>
);

export const VideoTheoremCorollarySceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoTheoremCorollaryScene />
  </AbsoluteFill>
);

export const VideoPropertyAxiomsSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPropertyAxiomsScene />
  </AbsoluteFill>
);
