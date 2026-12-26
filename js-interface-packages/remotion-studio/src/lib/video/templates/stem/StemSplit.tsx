import React from 'react';
import {FocusInsetFrame} from '../../../layouts/focus/FocusInsetFrame';
import {isWide, ROWS_START, type StemPartsProps} from './stemParts';

/** Khung ngang: hình lớn bên trái, chữ bên phải. Khung hẹp: hình trên, chữ dưới. */
export type StemSplitProps = StemPartsProps & {
  figure: React.ReactNode;
  aside: React.ReactNode;
  ratio?: number;
};

export const StemSplit: React.FC<StemSplitProps> = ({scene, figure, aside, ratio = 0.38}) => {
  if (!figure || !aside) return <>{figure || aside}</>;
  if (!isWide(scene)) {
    return (
      <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: scene.space(32)}}>
        {figure}
        {aside}
      </div>
    );
  }
  const {delayFrames, durationFrames} = scene.timing(ROWS_START, 12);
  return (
    <FocusInsetFrame
      focus={figure}
      aside={aside}
      ratio={ratio}
      gap={32}
      delayFrames={delayFrames - 8}
      durationFrames={durationFrames}
    />
  );
};
