import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  VideoFunctionAnalysisScene,
  VideoPhysicsForceDiagramScene,
  VideoPhysicsExperimentLabScene,
  VideoChemistryReactionScene,
  VideoChemistryMolecularScene,
  VideoAlgorithmTraceScene,
  functionAnalysisProfile,
  physicsForceDiagramProfile,
  physicsExperimentLabProfile,
  chemistryReactionProfile,
  chemistryMolecularProfile,
  algorithmTraceProfile,
} from '../../../../lib/video/templates/stem';

export const VideoFunctionAnalysisSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoFunctionAnalysisScene {...functionAnalysisProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoPhysicsForceDiagramSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPhysicsForceDiagramScene {...physicsForceDiagramProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoPhysicsExperimentLabSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoPhysicsExperimentLabScene {...physicsExperimentLabProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoChemistryReactionSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoChemistryReactionScene {...chemistryReactionProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoChemistryMolecularSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoChemistryMolecularScene {...chemistryMolecularProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoAlgorithmTraceSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoAlgorithmTraceScene {...algorithmTraceProfile.samples.typical} />
  </AbsoluteFill>
);
