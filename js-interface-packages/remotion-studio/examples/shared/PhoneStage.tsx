import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {VideoStageLayout} from '@lib/video';

/** Phóng to toàn khung để chữ còn đọc được khi xem video ngang trên điện thoại. */
export const PHONE_SCALE = 1.5;

export const PhoneStage: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {width, height} = useVideoConfig();
  const logicalWidth = Math.round(width / PHONE_SCALE);
  const logicalHeight = Math.round(height / PHONE_SCALE);
  return (
    <AbsoluteFill>
      <div
        data-phone-stage="true"
        style={{
          position: 'relative',
          width: logicalWidth,
          height: logicalHeight,
          transform: `scale(${PHONE_SCALE})`,
          transformOrigin: '0 0',
        }}
      >
        <Sequence width={logicalWidth} height={logicalHeight}>
          <VideoStageLayout>{children}</VideoStageLayout>
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};
