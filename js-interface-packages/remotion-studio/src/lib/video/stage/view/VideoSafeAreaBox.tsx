import React from 'react';
import {
  computeStageSafeInsets,
  type StageSafeAreaPreset,
  useStageContext,
} from '../shell/VideoStageLayout';

export interface VideoSafeAreaBoxProps {
  children: React.ReactNode;
  safeArea?: StageSafeAreaPreset;
  extraPadding?: number;
  align?: 'stretch' | 'center' | 'start' | 'end';
  justify?: 'center' | 'start' | 'end' | 'space-between';
  style?: React.CSSProperties;
}

const mapFlexAlign = (
  val: NonNullable<VideoSafeAreaBoxProps['align']>,
): React.CSSProperties['alignItems'] => {
  if (val === 'start') return 'flex-start';
  if (val === 'end') return 'flex-end';
  return val;
};

const mapFlexJustify = (
  val: NonNullable<VideoSafeAreaBoxProps['justify']>,
): React.CSSProperties['justifyContent'] => {
  if (val === 'start') return 'flex-start';
  if (val === 'end') return 'flex-end';
  return val;
};

export const VideoSafeAreaBox: React.FC<VideoSafeAreaBoxProps> = ({
  children,
  safeArea,
  extraPadding = 0,
  align = 'stretch',
  justify = 'center',
  style,
}) => {
  const stage = useStageContext();
  const insets =
    safeArea !== undefined
      ? computeStageSafeInsets(stage.width, stage.height, safeArea)
      : stage.safeInsets;

  return (
    <div
      data-safe-area-box={safeArea ?? stage.safeArea}
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: insets.top + extraPadding,
        paddingRight: insets.right + extraPadding,
        paddingBottom: insets.bottom + extraPadding,
        paddingLeft: insets.left + extraPadding,
        position: 'relative',
        zIndex: stage.zLayers.content,
        ...style,
      }}
    >
      <div
        data-safe-area-content=""
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: mapFlexAlign(align),
          justifyContent: mapFlexJustify(justify),
        }}
      >
        {children}
      </div>
    </div>
  );
};
