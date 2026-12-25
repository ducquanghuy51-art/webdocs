import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  VideoLessonIntroScene,
  VideoAgendaRoadmapScene,
  VideoSectionDividerScene,
  VideoNarrativeHookScene,
} from '../../../../lib/video/templates/opening';

export const VideoLessonIntroSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoLessonIntroScene />
  </AbsoluteFill>
);

export const VideoAgendaRoadmapSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoAgendaRoadmapScene />
  </AbsoluteFill>
);

export const VideoSectionDividerSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSectionDividerScene />
  </AbsoluteFill>
);

export const VideoNarrativeHookSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoNarrativeHookScene />
  </AbsoluteFill>
);
