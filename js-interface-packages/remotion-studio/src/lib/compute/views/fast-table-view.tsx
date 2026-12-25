import React from 'react';
import {
  FastTableView as UnifiedFastTableView,
  type FastTableData,
} from '@webdocs/scene-renderer';
import {useVideoTheme} from '@lib/core';
import {videoViewTheme} from '../theme/theme-mapper';

export interface FastTableViewProps {
  data: FastTableData;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Canonical statistical & tabular data view for `remotion-studio`.
 */
export const FastTableView: React.FC<FastTableViewProps> = ({
  data,
  compact = false,
  className,
  style,
}) => {
  const theme = useVideoTheme();

  return (
    <UnifiedFastTableView
      data={data}
      {...videoViewTheme(theme)}
      compact={compact}
      className={className}
      style={style}
    />
  );
};
