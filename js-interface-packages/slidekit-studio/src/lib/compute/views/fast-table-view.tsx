'use client';

import { useMemo } from 'react';
import {
  FastTableView as UnifiedFastTableView,
  type FastTableData,
  type InterfaceThemeName,
} from '@webdocs/scene-renderer';
import type { Table as FastTable } from 'faststats/types';
import { DataTableBlock } from '../../domains';
import { COMPUTE_STYLE_TO_SURFACE, convertFastTableToBlockData } from '../runtime/scene-helpers';
import type { SlideComputeStyleId } from '../theme/theme-mapper';

export interface FastTableViewProps {
  /** Legacy `faststats/serialization` Table input for slide DataTableBlock rendering. */
  table?: FastTable;
  /** Canonical `@webdocs/scene-renderer` FastTableData input. */
  data?: FastTableData;
  style?: SlideComputeStyleId;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  stepSync?: boolean;
  highlightRows?: number[];
  className?: string;
}


const SLIDE_STYLE_TO_UNIFIED_THEME: Record<SlideComputeStyleId, InterfaceThemeName> = {
  'academic-editorial': 'slidekit-editorial',
  'obsidian-kinetic': 'slidekit-kinetic',
  'blueprint-studio': 'slidekit-blueprint',
};

/**
 * Unified `FastTableView` for `slidekit-studio`, supporting both canonical `FastTableData`
 * and `faststats/serialization` `Table` inputs.
 */
export function FastTableView({
  table,
  data,
  style = 'academic-editorial',
  title,
  subtitle,
  compact = false,
  stepSync = false,
  highlightRows,
  className = '',
}: FastTableViewProps) {
  if (data) {
    return (
      <UnifiedFastTableView
        data={data}
        theme={SLIDE_STYLE_TO_UNIFIED_THEME[style] ?? 'slidekit-editorial'}
        compact={compact}
        className={className}
      />
    );
  }

  const { columns, rows } = useMemo(
    () => (table ? convertFastTableToBlockData(table) : { columns: [], rows: [] }),
    [table],
  );
  const surface = COMPUTE_STYLE_TO_SURFACE[style] ?? 'editorial';

  return (
    <DataTableBlock
      columns={columns}
      rows={rows}
      title={title}
      subtitle={subtitle}
      compact={compact}
      stepSync={stepSync}
      highlightRows={highlightRows}
      surface={surface}
      className={className}
    />
  );
}
