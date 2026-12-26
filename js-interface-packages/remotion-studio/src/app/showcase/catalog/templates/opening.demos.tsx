import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  lessonIntroProfile,
  VideoLessonIntroScene,
  agendaRoadmapProfile,
  VideoAgendaRoadmapScene,
  sectionDividerProfile,
  VideoSectionDividerScene,
  narrativeHookProfile,
  VideoNarrativeHookScene,
} from '../../../../lib/video/templates/opening';

export const VideoLessonIntroSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoLessonIntroScene {...lessonIntroProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoAgendaRoadmapSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoAgendaRoadmapScene {...agendaRoadmapProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoSectionDividerSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoSectionDividerScene {...sectionDividerProfile.samples.typical} />
  </AbsoluteFill>
);

export const VideoNarrativeHookSceneDemo: React.FC = () => (
  <AbsoluteFill>
    <VideoNarrativeHookScene {...narrativeHookProfile.samples.typical} />
  </AbsoluteFill>
);
