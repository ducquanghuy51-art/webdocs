import React, {type CSSProperties, type ReactNode} from 'react';
import {VideoStageLayout} from './VideoStageLayout';

export interface VideoSceneShellProps {
  safePadding?: number;
  gap?: number;
  background?: string;
  header?: ReactNode;
  footer?: ReactNode;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Full-frame video scene shell backed by VideoStageLayout (provides StageContext & safeInsets).
 */
export const VideoSceneShell: React.FC<VideoSceneShellProps> = ({
  safePadding = 40,
  gap = 24,
  background,
  header,
  footer,
  style,
  children,
}) => (
  <VideoStageLayout
    padding={safePadding}
    style={{...(background ? {background} : {}), ...style}}
  >
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap,
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {header ? <header style={{flexShrink: 0}}>{header}</header> : null}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
      {footer ? <footer style={{flexShrink: 0}}>{footer}</footer> : null}
    </div>
  </VideoStageLayout>
);
