import React from 'react';
import {
  ProbabilityTreeView as BaseProbabilityTreeView,
  type ProbabilityTreeViewProps as BaseProbabilityTreeViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoProbabilityTreeProps = Omit<
  BaseProbabilityTreeViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoProbabilityTree: React.FC<VideoProbabilityTreeProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({
    startFrame,
    durationFrames,
    progress,
    theme,
  });
  return (
    <BaseProbabilityTreeView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
