export interface NiceScaleTicks {
  min: number;
  max: number;
  step: number;
  ticks: number[];
}

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  r2: number;
}

export interface BarChartSeries {
  id: string;
  label: string;
  values: number[];
  /** Optional color override; defaults to `tokens.seriesPalette[index]`. */
  color?: string;
}

export interface LineChartSeries {
  id: string;
  label: string;
  values: number[];
  /** Optional color override; defaults to `tokens.seriesPalette[index]`. */
  color?: string;
  /** Optional dashed stroke style for reference/baseline series. */
  dashed?: boolean;
}

export interface DonutSegment {
  id: string;
  label: string;
  value: number;
  /** Optional short descriptor (e.g., `"42.5 ms"` or `"1.8 GB"`). */
  detail?: string;
  color?: string;
}

export interface ScatterPoint {
  id: string;
  label?: string;
  x: number;
  y: number;
  /** Optional bubble radius weight (mapped smoothly within [4, 14]px). */
  size?: number;
  /** Optional group name for multi-series color coding. */
  group?: string;
  /** Marks point for direct label callout and emphasis. */
  highlight?: boolean;
}

export interface DataTableColumn {
  key: string;
  label: string;
  align?: 'left' | 'right' | 'center';
  /** Enables monospace `tabular-nums` alignment for numeric metrics. */
  numeric?: boolean;
  /** Optional inline micro-bar rendered behind numeric values when set to positive max value. */
  inlineBarMax?: number;
  /** Optional unit suffix appended to numeric values (e.g. `"%"`, `"ms"`). */
  unit?: string;
  /** Optional width hint (CSS value such as `"28%"` or `"110px"`). */
  width?: string;
}

export interface DataTableRow {
  id: string;
  cells: Record<string, string | number>;
  /** Marks row as visually emphasized (e.g., proposed method or summary). */
  emphasis?: boolean;
}

export interface KpiMetricItem {
  id: string;
  label: string;
  /** Numeric or pre-formatted value (e.g. `94.6`, `"12.4 ms"`, `"99.98%"`). */
  value: number | string;
  /** Optional unit shown beside value if `value` is numeric. */
  unit?: string;
  /** Explicit delta label (e.g. `"+18.4%"`, `"-42 ms"`). */
  delta?: string;
  /** Semantic direction paired with explicit triangle glyph (never hue-only). */
  trend?: 'up' | 'down' | 'neutral';
  /** Optional context caption (e.g. `"so với baseline v1"`). */
  caption?: string;
  /** Optional sparkline numeric samples for inline mini trend curve. */
  sparkline?: number[];
  /** Emphasizes this tile with accent numeral tint. */
  highlight?: boolean;
}

export interface BenchmarkBarItem {
  id: string;
  label: string;
  value: number;
  /** Optional subtitle or hardware/parameter note (e.g. `"7B · FP16"`). */
  meta?: string;
  /** Optional formatted value override; defaults to `formatMetricValue`. */
  displayValue?: string;
  /** Emphasizes this method as the primary/leading result. */
  highlight?: boolean;
  /** Optional bar color override. */
  color?: string;
}
