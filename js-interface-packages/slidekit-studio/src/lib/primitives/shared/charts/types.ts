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

export interface BarChartBlockProps {
  /** Category labels along the primary axis. */
  categories: string[];
  /** One or more numeric data series matching `categories.length`. */
  series: BarChartSeries[];
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle or unit context. */
  subtitle?: string;
  /** Optional unit suffix for axis & direct value labels (e.g., `"%"`, `"ms"`). */
  unit?: string;
  /** Chart orientation (`'vertical'` columns or `'horizontal'` bars). Defaults to `'vertical'`. */
  orientation?: 'vertical' | 'horizontal';
  /** Multi-series layout mode (`'grouped'` or `'stacked'`). Defaults to `'grouped'`. */
  variant?: 'grouped' | 'stacked';
  /** Renders direct tabular value labels on bars. Defaults to `true`. */
  showValues?: boolean;
  /** Optional 0-based category index to emphasize statically. */
  highlightCategoryIndex?: number;
  /** Optional dashed reference baseline line. */
  baseline?: { value: number; label?: string };
  /** Connects series/category focus progression to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

export interface LineAreaChartProps {
  /** Ordered X-axis labels (e.g., epochs, quarters, input sizes). */
  labels: string[];
  /** One or more numeric series matching `labels.length`. */
  series: LineChartSeries[];
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle. */
  subtitle?: string;
  /** Optional unit suffix (e.g., `"%"`, `"ms"`, `"loss"`). */
  unit?: string;
  /** Curve interpolation mode: Fritsch–Carlson monotone spline (`'smooth'`) or `'linear'`. Defaults to `'smooth'`. */
  curve?: 'smooth' | 'linear';
  /** Renders subtle vertical gradient fill under the primary series. Defaults to `true`. */
  showArea?: boolean;
  /** Shows circular data point markers. Defaults to `true`. */
  showPoints?: boolean;
  /** Optional horizontal benchmark threshold line. */
  benchmark?: { value: number; label: string };
  /** Progressively draws / focuses series via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces complete instant render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

export interface DonutGaugeRingProps {
  /** Segments to visualize (in `'gauge'` mode, the first segment drives the primary arc fill). */
  segments: DonutSegment[];
  /** Display mode: full 360° `'donut'` breakdown or 220° Apple Watch-style `'gauge'`. Defaults to `'donut'`. */
  mode?: 'donut' | 'gauge';
  /** Maximum value for `'gauge'` mode. Defaults to `100`. */
  maxValue?: number;
  /** Optional card title. */
  title?: string;
  /** Optional subtitle. */
  subtitle?: string;
  /** Hero value rendered inside the ring center (defaults to total sum in donut or primary % in gauge). */
  centerValue?: string | number;
  /** Quiet label beneath the center hero value. */
  centerLabel?: string;
  /** Optional unit suffix for segment breakdown values. */
  unit?: string;
  /** Focuses individual segments in sequence via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Renders full opacity without transition delay in print/PDF export. */
  printMode?: boolean;
  className?: string;
}

export interface ScatterPlotMatrixProps {
  /** 2D coordinate points with optional bubble size, group, and highlight callout label. */
  points: ScatterPoint[];
  /** Optional X-axis title. */
  xLabel?: string;
  /** Optional Y-axis title. */
  yLabel?: string;
  /** Optional X-axis unit suffix. */
  xUnit?: string;
  /** Optional Y-axis unit suffix. */
  yUnit?: string;
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle. */
  subtitle?: string;
  /** Draws Ordinary Least Squares linear regression trendline with R² annotation. Defaults to `true`. */
  showRegression?: boolean;
  /** Optional quadrant divider coordinates. */
  quadrantLines?: { x: number; y: number };
  /** Progressively highlights groups or highlighted points via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces complete static output for print/PDF export. */
  printMode?: boolean;
  /**
   * Hệ toạ độ của hình, mặc định 520×228. Nơi đặt đồ thị vào cột hẹp truyền đúng bề rộng cột
   * để chữ trục giữ nguyên cỡ, không co theo hình.
   */
  viewSize?: { width: number; height: number };
  className?: string;
}

export interface DataTableBlockProps {
  /** Column schema definitions with optional numeric alignment and inline micro-bars. */
  columns: DataTableColumn[];
  /** Table rows keyed by `column.key`. */
  rows: DataTableRow[];
  /** Optional editorial table title. */
  title?: string;
  /** Optional subtitle or dataset note. */
  subtitle?: string;
  /** Optional 0-based row indices to highlight statically. */
  highlightRows?: number[];
  /** Connects row spotlight progression to `StepContext` (`Step 1` -> row 0, etc.). Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Compact row height variant for dense slides. Defaults to `false`. */
  compact?: boolean;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Reveals all rows at full opacity for print/PDF export. */
  printMode?: boolean;
  className?: string;
}

export interface KpiMetricTileProps {
  /** One to four KPI metric items arranged in a clean single-elevation horizontal strip. */
  items: KpiMetricItem[];
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Renders numerals immediately without odometer roll for print/PDF export. */
  printMode?: boolean;
  className?: string;
}

export interface ProgressBenchmarkBarProps {
  /** Ranked comparison items (e.g., models, latency benchmarks, accuracy scores). */
  items: BenchmarkBarItem[];
  /** Optional card title. */
  title?: string;
  /** Optional subtitle or evaluation metric note. */
  subtitle?: string;
  /** Maximum scale domain; defaults to `max(items, baseline) * 1.08`. */
  maxValue?: number;
  /** Optional unit suffix appended to numeric values (e.g., `"%"`, `"tok/s"`, `"ms"`). */
  unit?: string;
  /** Optional vertical dashed baseline reference line. */
  baseline?: { value: number; label: string };
  /** Syncs focus row progression with `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static bar widths for print/PDF export. */
  printMode?: boolean;
  className?: string;
}
