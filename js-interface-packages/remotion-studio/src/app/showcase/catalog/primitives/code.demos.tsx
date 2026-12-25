import React from 'react';
import {VideoCodeBlock} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const VideoCodeBlockDemo: React.FC = () => (
  <VideoStageLayout padding={120}>
    <VideoCodeBlock
      title="tong.py"
      caption="Dòng 3 và 4 là vòng lặp cộng dồn."
      language="python"
      highlightLines="3-4"
      staggerFrames={4}
      code={'def tong(a):\n    s = 0\n    for x in a:\n        s += x\n    return s'}
      style={{width: '100%'}}
    />
  </VideoStageLayout>
);
