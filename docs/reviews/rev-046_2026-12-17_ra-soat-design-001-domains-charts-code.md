# Đánh giá Sự Tuân thủ `design-001` — GĐ 6: `domains/charts/` & `domains/code/` (49 tệp)

- **Ngày đánh giá:** 2026-12-17
- **Phạm vi:** Toàn bộ **49 tệp `.tsx`** gồm `domains/charts/` (**33 tệp**: `faststats/` 16, `general/` 12, `Video*` 5) và `domains/code/` (**16 tệp**: `contexts/` 1, `standalone/` 12, `Video*` 3)
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (tiêu chí T1–T7) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Tiền nhiệm (Trước đó):** [rev-045](rev-045_2026-12-17_ra-soat-design-001-domains-physics-chemistry.md) *(GĐ 5: `domains/physics/` + `domains/chemistry/` — 57 tệp)*
- **Kế nhiệm (Tiếp theo):** [rev-047](rev-047_2026-12-17_tong-hop-tuan-thu-design-001-toan-thu-vien-remotion.md) *(GĐ 7: Tổng hợp Toàn thư viện — 296/296 tệp)*

---

## 1. Tóm tắt Kết quả & Quét tĩnh Tự động (49 tệp)

| Phân khu | Tổng tệp | ✅ Đạt | 🔧 Refine | 🎨 Redesign | Tỷ lệ Đạt |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `domains/charts/` | 33 | 19 | 14 | 0 | 57.6% |
| `domains/code/` | 16 | 7 | 9 | 0 | 43.8% |
| **Tổng GĐ 6** | **49** | **26** | **23** | **0** | **53.1%** |

### Kết quả Quét tĩnh Tự động
- **0 lỗi `#hex` hardcode và 0 lỗi cắt cứng mảng dữ liệu:** Toàn bộ `.slice(0, ...)` trong phân khu đều là reveal theo frame (`StatGrowthRatePlot.tsx:70`, `StatMonteCarloPlot.tsx:76`, `CodeReveal.tsx:143`, `CodeTerminalConsole.tsx:237`) hoặc tách chuỗi hex/token.
- **3 tệp còn `rgba(...)` hardcode trực tiếp (T1):** `KpiStatCard.tsx:117–121` (4 chuỗi), `TraceTruthTable.tsx:101–123,368–379` (9 chuỗi + `boxShadow` L458), `CodeTerminalConsole.tsx:99,104,330` (3 chuỗi).
- **6 tệp `code/standalone/` trùng helper `colorWithAlpha` cục bộ (T1/T6):** `CodeDiff.tsx:32–41`, `CodeExecutionWatchPanel.tsx:59–62`, `CodeFileTreeExplorer.tsx:50–53`, `CodeLineHighlighter.tsx:45–54`, `CodeNotebookCell.tsx:53–56`, `CodePseudocodeBlock.tsx:115–118` — cần thay bằng `toRgba` dùng chung của `@lib/core`.
- **17 tệp dùng `spring()` thô chưa qua `useMotionProgress()` / `reducedMotion` (T5):** `charts/faststats/` (3), `charts/general/` (7), `code/standalone/` (7).
- **3 bảng/thẻ số liệu `faststats/` thiếu `tabular-nums` (T2):** `StatContingencyTableView.tsx`, `StatJointRVMatrixView.tsx`, `StatSummaryPanel.tsx` *(trong khi 12/12 tệp `charts/general/` đã có `tabular-nums`)*.

---

## 2. Bảng Đánh giá Chi tiết Theo Từng Tệp (49 tệp)

### 2.1. `domains/charts/faststats/` (16 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 1 | `charts/faststats/StatBoxPlot.tsx` | 693 | 🔧 Refine | `harden` | Dùng 2 `spring()` thô; chuyển sang `useMotionProgress()`. |
| 2 | `charts/faststats/StatConfidenceIntervalPlot.tsx` | 197 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 3 | `charts/faststats/StatContingencyTableView.tsx` | 227 | 🔧 Refine | `typeset` | Bảng tần số thiếu `fontVariantNumeric: 'tabular-nums'`. |
| 4 | `charts/faststats/StatContinuousDistExplorer.tsx` | 225 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 5 | `charts/faststats/StatDiscretePMFChart.tsx` | 211 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 6 | `charts/faststats/StatEmpiricalConvergencePlot.tsx` | 157 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 7 | `charts/faststats/StatGrowthRatePlot.tsx` | 196 | ✅ Đạt | — | `slice(0, visibleCount)` ở L70 là reveal theo frame. |
| 8 | `charts/faststats/StatHistogram.tsx` | 585 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 9 | `charts/faststats/StatHypothesisTestStage.tsx` | 234 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 10 | `charts/faststats/StatJointRVMatrixView.tsx` | 275 | 🔧 Refine | `typeset` | Ma trận xác suất thiếu `fontVariantNumeric: 'tabular-nums'`. |
| 11 | `charts/faststats/StatMarkovChainView.tsx` | 162 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 12 | `charts/faststats/StatMonteCarloPlot.tsx` | 196 | ✅ Đạt | — | `slice(0, visibleCount)` ở L76 là reveal theo frame. |
| 13 | `charts/faststats/StatOutlierFencePlot.tsx` | 201 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 14 | `charts/faststats/StatScatterRegression.tsx` | 667 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 15 | `charts/faststats/StatSummaryPanel.tsx` | 168 | 🔧 Refine | `typeset` | Thẻ số liệu thống kê thiếu `fontVariantNumeric: 'tabular-nums'`. |
| 16 | `charts/faststats/StatSymbolicStepsCard.tsx` | 201 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |

### 2.2. `domains/charts/general/` (12 tệp) & `charts/Video*` (5 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 17 | `charts/general/BarChart.tsx` | 261 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 18 | `charts/general/ComboChart.tsx` | 573 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 19 | `charts/general/ComparisonMatrix.tsx` | 197 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `tabular-nums`. |
| 20 | `charts/general/DataTable.tsx` | 145 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `tabular-nums`. |
| 21 | `charts/general/FunnelChart.tsx` | 241 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 22 | `charts/general/HeatmapMatrix.tsx` | 425 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 23 | `charts/general/KpiStatCard.tsx` | 326 | 🔧 Refine | `colorize` · `harden` | 4 chuỗi `rgba(...)` hardcode ở L117–121; dùng `spring()` thô. |
| 24 | `charts/general/LineChart.tsx` | 242 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `tabular-nums`. |
| 25 | `charts/general/PieDonutChart.tsx` | 185 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `tabular-nums`. |
| 26 | `charts/general/RadarChart.tsx` | 348 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 27 | `charts/general/TraceTruthTable.tsx` | 521 | 🔧 Refine | `colorize` · `design-system` | 9 chuỗi `rgba(...)` hardcode ở L101–123, L368–379 và `boxShadow` ở L458. |
| 28 | `charts/general/WaterfallChart.tsx` | 386 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 29 | `charts/VideoBarChart.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `BarChart`. |
| 30 | `charts/VideoBoxPlot.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `StatBoxPlot`. |
| 31 | `charts/VideoHistogram.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `StatHistogram`. |
| 32 | `charts/VideoLineChart.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `LineChart`. |
| 33 | `charts/VideoScatterRegression.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `StatScatterRegression`. |

### 2.3. `domains/code/` (16 tệp: `contexts/` 1 + `standalone/` 12 + `Video*` 3)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 34 | `code/contexts/CodeContext.tsx` | 26 | ✅ Đạt | — | Context dùng chung cho các khối mã. |
| 35 | `code/standalone/CodeAnnotation.tsx` | 221 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 36 | `code/standalone/CodeDiff.tsx` | 492 | 🔧 Refine | `distill` · `design-system` | Trùng helper `colorWithAlpha` cục bộ (L32–41); thay bằng `toRgba` từ `@lib/core`. |
| 37 | `code/standalone/CodeExecutionWatchPanel.tsx` | 520 | 🔧 Refine | `distill` · `harden` | Trùng `colorWithAlpha` (L59–62) + `rgba` fallback (L133, L138) + `spring()` thô. |
| 38 | `code/standalone/CodeFileTreeExplorer.tsx` | 498 | 🔧 Refine | `distill` · `harden` | Trùng `colorWithAlpha` (L50–53) + `spring()` thô. |
| 39 | `code/standalone/CodeHttpApiPlayground.tsx` | 452 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `tabular-nums`. |
| 40 | `code/standalone/CodeLineHighlighter.tsx` | 406 | 🔧 Refine | `distill` · `harden` | Trùng `colorWithAlpha` (L45–54) + 2 `spring()` thô. |
| 41 | `code/standalone/CodeNotebookCell.tsx` | 492 | 🔧 Refine | `distill` · `design-system` | Trùng `colorWithAlpha` (L53–56); thay bằng `toRgba` từ `@lib/core`. |
| 42 | `code/standalone/CodePseudocodeBlock.tsx` | 496 | 🔧 Refine | `distill` · `harden` | Trùng `colorWithAlpha` (L115–118) + 2 `spring()` thô. |
| 43 | `code/standalone/CodeReveal.tsx` | 240 | ✅ Đạt | — | `slice(0, remainingChars)` ở L143 là reveal ký tự theo frame. |
| 44 | `code/standalone/CodeStepPlayer.tsx` | 296 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 45 | `code/standalone/CodeTerminalConsole.tsx` | 380 | 🔧 Refine | `colorize` · `harden` | 3 chuỗi `rgba(...)` hardcode ở L99, L104, L330 + `spring()` thô. |
| 46 | `code/standalone/CodeWindow.tsx` | 329 | 🔧 Refine | `harden` | Dùng `spring()` thô; chuyển sang `useMotionProgress()`. |
| 47 | `code/VideoCodeDiff.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `CodeDiff`. |
| 48 | `code/VideoCodeWindow.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `CodeWindow`. |
| 49 | `code/VideoTraceTable.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `TraceTruthTable`. |

---

## 3. Danh sách Khuyến nghị Hành động (`🔧 Refine` — 23 mục)

### Nhóm A — Thay `rgba(...)` hardcode bằng `toRgba(theme.colors.*)` (3 tệp — `colorize` · `design-system`)
1. `charts/general/KpiStatCard.tsx` (dòng 117–121)
2. `charts/general/TraceTruthTable.tsx` (dòng 101–123, 368–379 và `boxShadow` dòng 458)
3. `code/standalone/CodeTerminalConsole.tsx` (dòng 99, 104, 330)

### Nhóm B — Xóa helper trùng `colorWithAlpha` cục bộ, dùng `toRgba` từ `@lib/core` (6 tệp — `distill`)
4. `code/standalone/CodeDiff.tsx` (dòng 32–41)
5. `code/standalone/CodeExecutionWatchPanel.tsx` (dòng 59–62, 133, 138)
6. `code/standalone/CodeFileTreeExplorer.tsx` (dòng 50–53)
7. `code/standalone/CodeLineHighlighter.tsx` (dòng 45–54)
8. `code/standalone/CodeNotebookCell.tsx` (dòng 53–56)
9. `code/standalone/CodePseudocodeBlock.tsx` (dòng 115–118)

### Nhóm C — Chuyển 17 tệp dùng `spring()` thô sang `useMotionProgress()` (`harden`)
- **`charts/faststats/` (3):** `StatBoxPlot.tsx`, `StatHistogram.tsx`, `StatScatterRegression.tsx`.
- **`charts/general/` (7):** `BarChart.tsx`, `ComboChart.tsx`, `FunnelChart.tsx`, `HeatmapMatrix.tsx`, `KpiStatCard.tsx`, `RadarChart.tsx`, `WaterfallChart.tsx`.
- **`code/standalone/` (7):** `CodeExecutionWatchPanel.tsx`, `CodeFileTreeExplorer.tsx`, `CodeLineHighlighter.tsx`, `CodePseudocodeBlock.tsx`, `CodeStepPlayer.tsx`, `CodeTerminalConsole.tsx`, `CodeWindow.tsx`.

### Nhóm D — Bổ sung `tabular-nums` cho 3 bảng thống kê `faststats/` (`typeset`)
10. `charts/faststats/StatContingencyTableView.tsx`
11. `charts/faststats/StatJointRVMatrixView.tsx`
12. `charts/faststats/StatSummaryPanel.tsx`
