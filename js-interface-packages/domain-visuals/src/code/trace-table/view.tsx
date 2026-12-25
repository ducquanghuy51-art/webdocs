import type { CSSProperties } from 'react';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { CodeFrame } from '../shared/frame.js';
import { fitMonoBlock, monoColumns } from '../shared/layout.js';
import { traceTableProfile } from './catalog.js';
import type { TraceTableData } from './types.js';

/** Giá trị dài hơn mức này được phép ngắt giữa chừng; ngắn hơn thì giữ liền để số không bị chẻ. */
const UNBROKEN_CHARS = 14;
const STEP_HEADING = 'Bước';

/**
 * Pure React/HTML booktabs algorithm execution trace table highlighting active row & changed cells.
 */
function DrawTraceTable({
  columns,
  steps,
  theme: t,
  progress,
  width,
  title,
  className,
  description,
}: TraceTableData & DomainVisualDrawProps) {
  const visibleCount = Math.max(1, Math.round(steps.length * progress));
  const visibleSteps = steps.slice(0, visibleCount);
  const padX = t.spacing[12];
  const widest = (texts: readonly string[]) => Math.max(...texts.map(monoColumns));
  const tableColumns =
    widest([STEP_HEADING, ...steps.map((row) => String(row.step))]) +
    columns.reduce((sum, column) => sum + widest([column, ...steps.map((row) => String(row.values[column]))]), 0);
  const fit = fitMonoBlock(
    t,
    t.textSizes.code,
    tableColumns,
    () => (columns.length + 1) * 2 * padX + t.stroke.emphasis,
    width,
  );
  const rule = `${t.stroke.primary}px solid ${t.colors.axis}`;
  const cell = (text: string): CSSProperties => ({
    padding: `${t.spacing[8]}px ${padX}px`,
    textAlign: 'left',
    verticalAlign: 'top',
    whiteSpace: 'pre-wrap',
    overflowWrap: monoColumns(text) > UNBROKEN_CHARS ? 'anywhere' : 'normal',
  });

  return (
    <CodeFrame kind="trace-table" theme={t} width={fit.width} description={description} title={title} className={className}>
      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            margin: 0,
            borderCollapse: 'collapse',
            fontFamily: t.fonts.mono,
            fontSize: fit.size,
            lineHeight: t.lineHeights.code,
            color: t.colors.textPrimary,
            borderBottom: rule,
          }}
        >
          <thead data-part="columns" style={{ display: 'table-header-group' }}>
            <tr style={{ background: t.colors.surfaceElevated, borderBottom: rule }}>
              <th scope="col" style={{ ...cell(STEP_HEADING), fontFamily: t.fonts.body, fontWeight: 600, color: t.colors.textSecondary }}>
                {STEP_HEADING}
              </th>
              {columns.map((column) => (
                <th key={column} scope="col" style={{ ...cell(column), fontWeight: 600 }}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleSteps.map((row, idx) => {
              const isActive = idx === visibleSteps.length - 1;
              const previous = visibleSteps[idx - 1];
              return (
                <tr
                  key={idx}
                  data-part={isActive ? 'active-row' : 'row'}
                  data-active-step={isActive ? 'true' : undefined}
                  style={{
                    breakInside: 'avoid',
                    borderBottom: isActive ? 'none' : `${t.stroke.grid}px solid ${t.colors.borderSubtle}`,
                    background: isActive ? t.colors.accentSoft : 'transparent',
                  }}
                >
                  <th
                    scope="row"
                    style={{
                      ...cell(String(row.step)),
                      fontWeight: 600,
                      color: isActive ? t.colors.accent : t.colors.textSecondary,
                      boxShadow: isActive ? `inset ${t.stroke.emphasis}px 0 0 ${t.colors.accent}` : undefined,
                    }}
                  >
                    {row.step}
                  </th>
                  {columns.map((column) => {
                    const value = String(row.values[column]);
                    const changed = previous !== undefined && value !== String(previous.values[column]);
                    return (
                      <td
                        key={column}
                        data-value=""
                        data-changed={changed ? 'true' : undefined}
                        style={{
                          ...cell(value),
                          // Gạch chân ô để còn phân biệt được khi in xám.
                          boxShadow: changed ? `inset 0 -${t.stroke.primary}px 0 ${t.colors.highlight}` : undefined,
                          background: changed ? t.colors.highlightSoft : undefined,
                          fontWeight: changed ? 600 : 400,
                        }}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </CodeFrame>
  );
}

export const TraceTableView = defineDomainVisualView(traceTableProfile, DrawTraceTable);
