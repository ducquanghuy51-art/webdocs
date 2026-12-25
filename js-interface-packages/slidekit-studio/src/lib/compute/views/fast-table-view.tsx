'use client';

import { useMemo } from 'react';
import {
  FastTableView as UnifiedFastTableView,
  type FastTableData,
} from '@webdocs/scene-renderer';
import type { Table as FastTable } from 'faststats/types';
import { DataTableBlock } from '../../domains';
import { convertFastTableToBlockData } from '../runtime/scene-helpers';
import { CANONICAL_THEMES } from '@webdocs/scene-renderer';
import type { CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../core/tokens';

export interface FastTableViewProps {
  /** Legacy `faststats/serialization` Table input for slide DataTableBlock rendering. */
  table?: FastTable;
  /** Canonical `@webdocs/scene-renderer` FastTableData input. */
  data?: FastTableData;
  /** Mặc định theo theme của slide. */
  theme?: CanonicalThemeId;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  stepSync?: boolean;
  highlightRows?: number[];
  className?: string;
}


/**
 * Unified `FastTableView` for `slidekit-studio`, supporting both canonical `FastTableData`
 * and `faststats/serialization` `Table` inputs.
 */
export function FastTableView({
  table,
  data,
  theme,
  title,
  subtitle,
  compact = false,
  stepSync = false,
  highlightRows,
  className = '',
}: FastTableViewProps) {
  const activeId = useSlideTheme(theme).id;

  if (data) {
    return (
      <UnifiedFastTableView
        data={data}
        theme={CANONICAL_THEMES[activeId].mediumAliases.slide}
        compact={compact}
        className={className}
      />
    );
  }

  const { columns, rows } = useMemo(
    () => (table ? convertFastTableToBlockData(table) : { columns: [], rows: [] }),
    [table],
  );

  return (
    <SlideThemeProvider theme={activeId}>
      <DataTableBlock
        columns={columns}
        rows={rows}
        title={title}
        subtitle={subtitle}
        compact={compact}
        stepSync={stepSync}
        highlightRows={highlightRows}
        className={className}
      />
    </SlideThemeProvider>
  );
}
