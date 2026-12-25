'use client';

import { useMemo } from 'react';
import type { FastTableData } from '@webdocs/scene-renderer';
import type { Table as FastTable } from 'faststats/types';
import { DataTableBlock } from '../../domains';
import { convertFastTableToBlockData } from '../runtime/scene-helpers';
import type { CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../core/tokens';

export interface FastTableViewProps {
  /** Bảng của `faststats/serialization`. */
  table?: FastTable;
  /** Bảng của `@webdocs/scene-renderer`; có thì ưu tiên hơn `table`. */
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

/** Vẽ bảng số liệu của gói `fast*` bằng `DataTableBlock`, theo theme của slide. */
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

  const { columns, rows } = useMemo(
    () => convertFastTableToBlockData(data ?? table ?? { headers: [], rows: [] }),
    [data, table],
  );

  return (
    <SlideThemeProvider theme={activeId}>
      <DataTableBlock
        columns={columns}
        rows={rows}
        title={title ?? data?.caption}
        subtitle={subtitle}
        compact={compact}
        stepSync={stepSync}
        highlightRows={highlightRows}
        className={className}
      />
    </SlideThemeProvider>
  );
}
