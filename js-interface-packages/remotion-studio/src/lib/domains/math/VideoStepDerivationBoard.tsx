import React from 'react';
import {
  StepDerivationBoardView as BaseStepDerivationBoardView,
  type StepDerivationBoardViewProps as BaseStepDerivationBoardViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoStepDerivationBoardProps = Omit<BaseStepDerivationBoardViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoStepDerivationBoard: React.FC<VideoStepDerivationBoardProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseStepDerivationBoardView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
