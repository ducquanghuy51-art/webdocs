import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  VideoFunctionAnalysisScene,
  VideoPhysicsForceDiagramScene,
  VideoPhysicsExperimentLabScene,
  VideoChemistryReactionScene,
  VideoChemistryMolecularScene,
  VideoAlgorithmTraceScene,
} from '../../../../lib/video/templates/stem';

export const VideoFunctionAnalysisSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoFunctionAnalysisScene />
  </AbsoluteFill>
);

export const VideoPhysicsForceDiagramSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPhysicsForceDiagramScene />
  </AbsoluteFill>
);

export const VideoPhysicsExperimentLabSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPhysicsExperimentLabScene />
  </AbsoluteFill>
);

export const VideoChemistryReactionSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoChemistryReactionScene />
  </AbsoluteFill>
);

export const VideoChemistryMolecularSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoChemistryMolecularScene />
  </AbsoluteFill>
);

export const VideoAlgorithmTraceSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoAlgorithmTraceScene />
  </AbsoluteFill>
);
