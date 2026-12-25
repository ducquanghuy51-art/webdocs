import {lazy} from 'react';
import type {StudioApp} from '../studio/useStudioApp';

const VideoTransitionsLab = lazy(() =>
  import('../lab/VideoTransitionsLab').then((m) => ({default: m.VideoTransitionsLab})),
);
const VideoAnimationsLab = lazy(() =>
  import('../lab/VideoAnimationsLab').then((m) => ({default: m.VideoAnimationsLab})),
);
const PlayerTimelineLab = lazy(() =>
  import('../lab/PlayerTimelineLab').then((m) => ({default: m.PlayerTimelineLab})),
);

export default function LabScreen({app}: {app: StudioApp}) {
  const {labId, previewAspect, setPreviewAspect, renderMode, setRenderMode, staticFrame, setStaticFrame} = app;

  if (labId === 'transitions') return <VideoTransitionsLab />;
  if (labId === 'animations') return <VideoAnimationsLab />;
  return (
    <PlayerTimelineLab
      previewAspect={previewAspect}
      onPreviewAspectChange={setPreviewAspect}
      renderMode={renderMode}
      onToggleRenderMode={() =>
        setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
      }
      staticFrame={staticFrame}
      onStaticFrameChange={setStaticFrame}
    />
  );
}
