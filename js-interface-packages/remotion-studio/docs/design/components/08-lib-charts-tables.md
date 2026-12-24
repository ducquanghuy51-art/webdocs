# 08. Thư viện Bảng biểu & Biểu đồ — `@lib/charts`

Thư viện trực quan hóa dữ liệu gồm **bảng số liệu (tables)** và **biểu đồ (charts)** với **inline style + inline SVG thuần**, ưu tiên rõ ràng ở độ phân giải video (`1920×1080` và `1080×1920`).

## Danh sách file đề xuất trong code

```text
src/libs/charts/
├── DataTable.tsx               # Bảng dữ liệu stagger từng dòng + highlight hàng/cột
├── BarChart.tsx                # Biểu đồ cột dọc/ngang SVG animate bằng spring()
├── LineChart.tsx               # Biểu đồ đường nhiều chuỗi dữ liệu SVG
├── PieDonutChart.tsx           # Biểu đồ tròn/donut tính cung bằng strokeDasharray
├── ComparisonMatrix.tsx        # Bảng so sánh tính năng / phương án (tick/cross SVG)
├── HistogramChart.tsx          # Biểu đồ tần số ghép nhóm + đa giác tần số + Ogive (Toán THPT)
├── BoxPlotChart.tsx            # Biểu đồ hộp & râu Q1, Me, Q3, IQR, ngoại lệ (Toán THPT)
├── ScatterRegressionChart.tsx  # Đồ thị phân tán thực nghiệm + thanh sai số + hồi quy (Lý/Hóa/Toán)
├── TraceTruthTable.tsx         # Bảng truy vết thuật toán theo ô & bảng chân trị logic (Tin học THPT)
├── HeatmapMatrix.tsx           # Ma trận màu 2D (Confusion Matrix, Ma trận kề, Tương quan)
├── ComboChart.tsx              # Biểu đồ kết hợp Cột + Đường 2 trục tung độc lập
├── RadarChart.tsx              # Biểu đồ mạng nhện đa trục so sánh nhiều đối tượng
├── WaterfallChart.tsx          # Biểu đồ thác nước cộng dồn tăng/giảm (Tài chính / Cân bằng)
├── FunnelChart.tsx             # Biểu đồ phễu chuyển đổi theo tầng
└── KpiStatCard.tsx             # Thẻ chỉ số định lượng kèm số đếm animate và Sparkline
```

## Đặc tả Component chính

### 1. `DataTable`
- **Props**:
  - `columns: Array<{key: string; label: string; align?: 'left' | 'center' | 'right'; width?: number | string}>`
  - `rows: Array<Record<string, string | number>>`
  - `highlightRow?: number`, `highlightCol?: string`
  - `rowStaggerFrames?: number` (mặc định `4`)
- **Cơ chế**:
  - Header xuất hiện trước, từng dòng trượt nhẹ + fade vào theo `delayFrames = rowIndex * rowStaggerFrames`.
  - Dùng `fontVariantNumeric: 'tabular-nums'` để cột số không bị rung ngang khi thay đổi giá trị.

### 2. `BarChart`
- **Props**:
  - `data: Array<{label: string; value: number; color?: string}>`
  - `orientation?: 'vertical' | 'horizontal'`
  - `maxValue?: number`, `width`, `height`, `staggerFrames?: number`, `showValues?: boolean`
- **Cơ chế**:
  - Quy đổi giá trị sang kích thước pixel qua `mapDomainToSvg` từ `@lib/core/geometry`.
  - Mỗi cột animate độc lập bằng `spring({frame: Math.max(0, frame - idx * staggerFrames), fps})`.
  - Số hiển thị trên đầu cột nội suy `Math.round(value * progress)` (hoặc định dạng cố định chữ số thập phân).

### 3. `LineChart`
- **Props**:
  - `series: Array<{id: string; label: string; points: Array<{x: number; y: number}>; color: string}>`
  - `xDomain?: [number, number]`, `yDomain?: [number, number]`, `width`, `height`, `drawDuration?: number`
- **Cơ chế**:
  - Dùng chung `computePolylineLength` từ `@lib/core/geometry` để vẽ từng chuỗi bằng `strokeDashoffset`.
  - Các điểm marker `<circle>` bật lên khi đường vẽ đi ngang qua ngưỡng `x` tương ứng.

### 4. `PieDonutChart`
- **Props**: `slices: Array<{label: string; value: number; color: string}>`, `radius: number`, `innerRadius?: number`, `durationFrames?: number`.
- **Cơ chế**:
  - Tính tổng và góc tích lũy deterministic.
  - Với donut chart: dùng các `<circle>` đồng tâm có `strokeWidth = radius - innerRadius`, kiểm soát độ dài cung bằng `strokeDasharray` và góc xoay `transform="rotate(...)"` — gọn hơn và ít sai số hơn tính path `A`.

### 5. `ComparisonMatrix`
- **Props**: `headers: string[]`, `items: Array<{feature: string; values: Array<boolean | string>}>`.
- **Cơ chế**: Render icon dấu tick/cross bằng `<svg>` inline đơn giản, stagger từng dòng.

### 6. `HistogramChart` (P1 — Toán THPT GDPT 2018)
- **Props**: `bins?: HistogramBinInput[]`, `values?: number[]`, `metric?: 'auto' | 'count' | 'frequency' | 'density'`, `showPolygon?: boolean`, `showOgive?: boolean`, `intervalNotation?: boolean`, `highlightBins?: number[]`, `title`, `xLabel`, `yLabel`.
- **Cơ chế**:
  - Tính mật độ tần số, tần suất, và tần số tích lũy qua `computeHistogramBins` từ `@lib/core`.
  - Các cột nằm sát nhau đúng biên khoảng $[a_i; a_{i+1})$ không tạo khe hở; chế độ `'auto'` tự chuyển sang mật độ khi độ rộng nhóm không đều.
  - Tùy chọn vẽ đa giác tần số nối trung điểm đỉnh cột và đường tần số tích lũy (Ogive) kèm trục `%` bên phải.

### 7. `BoxPlotChart` (P1 — Toán THPT GDPT 2018)
- **Props**: `groups: BoxPlotGroup[]`, `orientation?: 'vertical' | 'horizontal'`, `showOutliers?: boolean`, `showMean?: boolean`, `showAnnotations?: boolean`, `showIqrBracket?: boolean`, `referenceLine?: BoxPlotReferenceLine`.
- **Cơ chế**:
  - Tự tính $\min, Q_1, M_e, Q_3, \max, \Delta_Q$ và ngoại lệ ($< Q_1 - 1.5\Delta_Q$ hoặc $> Q_3 + 1.5\Delta_Q$) qua `computeQuartiles` từ `@lib/core`, hoặc nhận `stats` trực tiếp.
  - Hiển thị nhãn $Q_1, M_e, Q_3, \Delta_Q$ bằng `<SvgLatex>`.

### 8. `ScatterRegressionChart` (P1 — Vật lý / Hóa học / Toán THPT)
- **Props**: `points?: ScatterPoint[]`, `series?: ScatterSeries[]`, `regression?: 'none' | 'linear' | 'quadratic' | 'exponential'`, `showEquation?: boolean`, `showR2?: boolean`, `showResiduals?: boolean`, `showConfidenceBand?: boolean`, `xLabelLatex`, `yLabelLatex`.
- **Cơ chế**:
  - Vẽ điểm đo kèm thanh sai số chữ thập (`xErr`, `yErr`) animate theo `spring()`.
  - Tính đường hồi quy bình phương tối thiểu qua `computeLinearRegression` / `computeQuadraticRegression` từ `@lib/core`, kèm dải RMSE và hộp phương trình + $R^2$ bằng `<SvgLatex>`.

### 9. `TraceTruthTable` (P1 — Tin học THPT & HSG)
- **Props**: `mode?: 'trace' | 'truth'`, `columnGroups?: TraceColumnGroup[]`, `columns: TraceTableColumn[]`, `rows: TraceTableRow[]`, `activeStep?: number`, `framesPerStep?: number`, `progressiveReveal?: boolean`.
- **Cơ chế**:
  - Chế độ `'trace'` tiến bước theo frame hoặc `activeStep`, hỗ trợ tô màu từng ô (`read`, `write`, `compare`, `match`, `muted`) và thanh giải thích đồng bộ bên dưới.
  - Chế độ `'truth'` tách nhóm cột đầu vào / đầu ra (`columnGroups`) với đường phân ranh rõ ràng.

### 10. `HeatmapMatrix` (P2 — Khoa học dữ liệu / Tin học AI / Ma trận kề)
- **Props**: `values: Array<Array<number | null>>`, `rowLabels`, `colLabels`, `colorScale?: 'sequential' | 'diverging' | 'confusion' | {lowColor, midColor?, highColor}`, `showColorbar?: boolean`, `highlightCells`.
- **Cơ chế**:
  - Hỗ trợ tự động thang màu tuần tự (`sequential`), phân kỳ âm-dương (`diverging`), và ma trận nhầm lẫn (`confusion`: đường chéo chính màu `success`, sai phân lớp màu `danger`).
  - Dùng `useId()` cho gradient colorbar và tự động đảo màu chữ đen/trắng theo độ sáng nền từng ô.

### 11. `ComboChart` (P2 — Kinh doanh / Địa lý / Phân tích đa biến)
- **Props**: `categories: string[]`, `barSeries?: ComboBarSeries[]`, `lineSeries?: ComboLineSeries[]`, `leftAxis?: ComboAxisConfig`, `rightAxis?: ComboAxisConfig`, `showBarValues`, `showLineValues`.
- **Cơ chế**:
  - Kết hợp nhóm cột và đường (gấp khúc hoặc spline mượt / nét đứt) trên hai trục tung trái/phải chia vạch độc lập qua `niceTickValues`.

### 12. `RadarChart` (P2 — Đánh giá đa tiêu chí)
- **Props**: `axes: RadarAxis[]`, `series: RadarSeries[]`, `gridShape?: 'polygon' | 'circle'`, `levels?: number`, `maxValue?: number`.
- **Cơ chế**:
  - Dựng mạng lưới đồng tâm qua `generatePolygonVertices` từ `@lib/core`, bung đa giác dữ liệu từ tâm bằng `spring()`.

### 13. `WaterfallChart` (P3 — Tài chính / Cân bằng năng lượng)
- **Props**: `items: WaterfallItem[]`, `unit`, `prefix`, `decimalPlaces`, `showConnectors`, `title`, `yLabel`.
- **Cơ chế**:
  - Tự động tính cộng dồn vị trí bắt đầu/kết thúc từng cột (`start`, `delta`, `total`), vẽ đường nối ngang giữa các bậc và phân màu tăng/giảm.

### 14. `FunnelChart` (P3 — Infographics / Chuyển đổi theo tầng)
- **Props**: `stages: FunnelStage[]`, `shape?: 'trapezoid' | 'bar-centered'`, `showPercentages`, `showStepConversion`.
- **Cơ chế**:
  - Vẽ phễu hình thang nối tiếp thu nhỏ dần theo tỉ lệ, tự tính `% tổng` và `% so với tầng trước`.

### 15. `KpiStatCard` (P3 — Dashboard Tổng hợp)
- **Props**: `label`, `value`, `prefix`, `suffix`, `delta`, `deltaInvertColor`, `sparkline?: number[]`, `badge`, `targetLabel`.
- **Cơ chế**:
  - Số đếm animate mượt với `tabular-nums`, huy hiệu mũi tên biến động `%` và đường xu hướng Sparkline SVG tích hợp.

## Checklist debug riêng cho `@lib/charts`
- **Biểu đồ cột bị tràn đỉnh**: Kiểm tra `maxValue` có chừa khoảng trống (`paddingTop`) cho nhãn số trên đầu cột chưa.
- **Giá trị bảng bị nhảy cột**: Đảm bảo mọi ô số đều dùng `fontVariantNumeric: 'tabular-nums'`.
- **Pie/Donut lệch điểm bắt đầu**: Xoay gốc SVG `-90deg` quanh tâm `(cx, cy)` để phần đầu tiên bắt đầu đúng hướng 12 giờ.
- **Histogram chồng nhãn biên**: Khi khoảng nhóm hẹp hoặc có nhiều nhóm, cân nhắc bật `intervalNotation` hoặc tăng `width`.

