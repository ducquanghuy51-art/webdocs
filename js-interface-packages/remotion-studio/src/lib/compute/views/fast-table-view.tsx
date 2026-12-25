import React from 'react';
import {
  FastTableView as UnifiedFastTableView,
  type FastTableData,
} from '@webdocs/scene-renderer';
import {useVideoTheme} from '@lib/core';
import {resolveVideoUnifiedTheme} from '../theme/theme-mapper';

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
  const unifiedTheme = resolveVideoUnifiedTheme(theme.mode);

  return (
    <UnifiedFastTableView
      data={data}
      theme={unifiedTheme}
      compact={compact}
      className={className}
      style={style}
    />
  );
};
