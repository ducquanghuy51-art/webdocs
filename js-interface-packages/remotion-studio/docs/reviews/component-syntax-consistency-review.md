# Rà soát Tính đồng nhất về Cú pháp & Chuẩn Code của Hệ thống Component (`src/libs/*`)

**Ngày rà soát:** 2026-12-03  
**Phạm vi kiểm toán:** Toàn bộ **134 tệp `.tsx`** thuộc 7 thư viện trong `src/libs/` (`core`: 18, `general`: 5, `math`: 38, `physics`: 28, `chemistry`: 17, `charts`: 15, `code`: 13) cùng các tệp barrel `index.ts` và ngữ cảnh Context.  
**Mục tiêu:** Đối chiếu thực tế mã nguồn với quy chuẩn tại `AGENTS.md` (Mục 3 & Mục 4), phát hiện các điểm lệch về cú pháp, đặt tên props, theming, xử lý SVG/timeline và đề xuất lộ trình chuẩn hóa không gãy tương thích ngược (non-breaking).

---

## 1. Tóm tắt Đánh giá (Executive Summary & Scorecard)

Nhìn tổng thể, nền tảng kiến trúc của `src/libs/*` có tính kỷ luật cao ở các tiêu chí cốt lõi: **100% component dùng `React.FC<<Name>Props>`**, **100% barrel `index.ts` dùng named export tường minh (0 `export *`)**, **0 xung đột import chéo giữa các thư viện domain**, **0 gọi trực tiếp `useCurrentFrame`/`useVideoConfig`**, và **0 ID SVG tĩnh (static id)**. Tuy nhiên, do hệ thống được mở rộng nhanh qua nhiều đợt (từ 37 lên >125 UI components + 7 contexts), đã xuất hiện **8 nhóm bất đồng nhất rõ rệt** ở lớp API props, theming màu phụ và quy ước kỹ thuật nội bộ.

| Tiêu chí rà soát | Tỷ lệ tuân thủ thực tế | Đánh giá | Vấn đề nổi bật |
| :--- | :--- | :--- | :--- |
| **Khai báo `React.FC<NameProps>` & Barrel `index.ts`** | **100% (127/127 UI + 7/7 barrels)** | Rất tốt | Tên file khớp component; `index.ts` không dùng `export *`. |
| **Kế thừa `MotionTimingProps` / `BaseEffectProps`** | **6% (8/134 tệp)** | Thấp | Chỉ 8 tệp trong `core/effects/` kế thừa `BaseEffectProps`; ~90+ component lặp lại thủ công `delayFrames?`, `durationFrames?`. |
| **Đồng nhất tên Props Thời gian (`...Frames` / `...Sec`)** | **~76%** | Trung bình | 5 component dùng `*Duration` thiếu `Frames`; 9 kiểu tên khác nhau cho stagger/step; 3 kiểu hậu tố giây (`Seconds` / `Sec` / không hậu tố). |
| **Hỗ trợ `style?: React.CSSProperties` mở rộng** | **~24% (32/134 tệp)** | Thấp | Nhóm `general`, `code` (phần lớn), `core/motion` hỗ trợ tốt; nhưng hầu hết `math`, `physics`, `chemistry`, `charts` thiếu `style?`. |
| **Sanitize `useId()` cho SVG `<defs>`** | **26% (9/35 tệp dùng `useId`)** | Trung bình | 9 tệp `core/effects` đã `.replace(/:/g, '')`; **26 tệp** còn lại dùng `useId()` thô (chứa ký tự `:`). |
| **Responsive `<svg>` (`maxWidth: '100%'`) & `ariaLabel`** | **~89%** | Khá tốt | 4 component nội dung SVG (`TermGrouping`, `ReactionEquation`, `ComparisonMatrix`, `CodeAnnotation`) thiếu `maxWidth: '100%'`; một số SVG thiếu `aria-hidden` / `ariaLabel`. |
| **Theming thuần qua `useVideoTheme()`** | **~82%** | Khá | Còn rải rác hex UI hardcoded ở `HeatmapMatrix`, `FunnelChart`, `YoungSlitPattern`, `HttpApiPlayground` và màu tím `#a78bfa` ở 11 tệp. |
| **An toàn `interpolate()` & Tái sử dụng `useMotionProgress`** | **~88% an toàn / 10% dùng hook chung** | Trung bình khá | `CobwebPlot.tsx` có `interpolate` cần siết guard thống nhất; hầu hết component tự viết lặp logic `localFrame = frame - delayFrames`. |

---

## 2. Phân tích Chi tiết 8 Nhóm Bất đồng nhất

### 2.1. Khai báo Component & Kế thừa Props Interface
- **Điểm đạt chuẩn cao:** Toàn bộ 127 component UI (ngoại trừ 7 tệp Context Provider thuần `ThemeContext`, `TimelineContext`, `CoordinateContext`, `GeometryContext`, `Space3DContext`, `PhysicsContext`, `CodeContext`) đều khai báo chuẩn xác dạng `export const <Name>: React.FC<<Name>Props> = ...` và export interface `<Name>Props`.
- **Điểm chưa đồng nhất:**
  - `src/libs/core/tokens.ts` đã định nghĩa `MotionTimingProps` (`delayFrames?`, `durationFrames?`) nhưng **chưa có component domain nào** kế thừa `extends MotionTimingProps`; mọi file đều khai báo lại rời rạc.
  - Ngược lại, 8 component mới thuộc `core/effects/` (`SpotlightMask`, `HighlighterSweep`, `AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `FilmGrainOverlay`, `TiltCard3D`, `MotionBlurTrail`) đã kế thừa đồng nhất `extends BaseEffectProps`, riêng `PulseWave` hiện chưa kế thừa `BaseEffectProps` (thiếu `quality?` và `seed?`, dù đã có đủ `delayFrames`, `durationFrames`, `intensity`, `staticBehavior`, `disabled`).

### 2.2. Bất đồng nhất Tên Props Thời gian & Nhịp độ (Timing Prop Drift)
Đây là điểm lệch dễ gây nhầm lẫn nhất cho người dùng khi ghép nhiều thư viện trong cùng một video:

1. **Hậu tố `Frames` bị thiếu trên `duration` (5 tệp):**
   - `src/libs/chemistry/EnergyProfile.tsx`: `drawDuration`
   - `src/libs/charts/LineChart.tsx`: `drawDuration`
   - `src/libs/charts/ComboChart.tsx`: `lineDrawDuration`
   - `src/libs/charts/HistogramChart.tsx`: `overlayDuration`
   - `src/libs/charts/ScatterRegressionChart.tsx`: `regressionDuration`
   - *Đối chiếu chuẩn:* Trong khi `math/*`, `core/ClipWipe`, `core/ScalePop`, `charts/PieDonutChart` dùng `durationFrames`, nhóm biểu đồ đường/hồi quy lại bỏ chữ `Frames`.

2. **Đa dạng tên cho hiệu ứng xuất hiện / ẩn đi ở `core` & `general`:**
   - `Fade.tsx`: `inFrames`, `outFrames`, `totalFrames`, `delayFrames`
   - `LowerThird.tsx`: `delayFrames`, `outFrames`, `totalFrames`
   - `TitleCard.tsx`: `fadeInFrames`, `fadeOutEndFrames`, `totalFrames`, `delayFrames`
   - `CalloutBox.tsx`: `delayFrames`, `wipeDurationFrames`
   - `KpiStatCard.tsx`: `delayFrames`, `countDurationFrames`

3. **9 biến thể tên cho cùng khái niệm độ trễ giữa các phần tử (`stagger` / `step`):**
   - `staggerFrames`: `StaggerGroup`, `CombinatorialGrid`, `NumberLine`, `TermGrouping`, `VectorSumDiagram`, `MoleculeDiagram`, `BarChart`, `BoxPlotChart`, `ComboChart`, `FunnelChart`, `HeatmapMatrix`, `HistogramChart`, `RadarChart`, `WaterfallChart`, `CodeDiff`, `FileTreeExplorer` (16 tệp — **nên chọn làm tên chuẩn chính**).
   - `rowStaggerFrames`: `SignTable`, `ComparisonMatrix`, `DataTable`, `TraceTruthTable`.
   - `stepStaggerFrames`: `ModularCircle`, `StepDerivation`.
   - `levelStaggerFrames`: `ProbabilityTree`.
   - `pointStaggerFrames`: `ScatterRegressionChart`.
   - `lineIntervalFrames`: `TerminalConsole`.
   - `framesPerStep`: `CobwebPlot`, `TraceTruthTable`, `CodeReveal`, `NotebookCodeCell`.
   - `revealPerStepFrames`: `PseudocodeBlock`.
   - `stepFrames`: `VariationTable`, `MotionBlurTrail`.

4. **Đơn vị thời gian vật lý thực (`Seconds` vs `Sec` vs không hậu tố):**
   - `physics/KeplerOrbit.tsx`: `orbitalPeriodSec`
   - `chemistry/EquilibriumShiftLab.tsx`: `disturbanceTimeSec`, `maxTimeSec`
   - `physics/ThermoCycleDiagram.tsx` & `chemistry/PhaseDiagramPT.tsx`: `cyclePeriodSeconds`
   - `physics/TrajectoryMotion.tsx`: `maxTime` (không có hậu tố `Sec`).

### 2.3. Thiếu `style?: React.CSSProperties`, Responsive SVG & Accessibility (`aria`)
1. **Thiếu `style?: React.CSSProperties` (~95 tệp domain):**
   - Hầu hết component thuộc `math/`, `physics/`, `chemistry/` và `charts/` (11/15 biểu đồ: `BarChart`, `BoxPlotChart`, `ComboChart`, `FunnelChart`, `HeatmapMatrix`, `HistogramChart`, `LineChart`, `PieDonutChart`, `RadarChart`, `ScatterRegressionChart`, `WaterfallChart`) **chưa nhận prop `style`**. Caller muốn thêm `borderRadius`, `boxShadow`, `margin`, hoặc `alignSelf` buộc phải bọc thêm `<div>`.
   - Lưu ý: Với các SVG layer con (`AnimatedCurve`, `ShadedArea`, `ForceVector`...) đặt bên trong `<CoordinatePlane>` hoặc `<PhysicsStage>`, việc không có `style` là chấp nhận được hoặc có thể cho phép tùy chọn; nhưng với **mọi component gốc render thẻ `<svg>` hoặc `<div>` độc lập**, cần bổ sung `style?: React.CSSProperties`.

2. **Thẻ `<svg>` thiếu `maxWidth: '100%'` (4 tệp nội dung cần rà soát):**
   - `core/effects/*` (`SpotlightMask`, `HighlighterSweep`, `PulseWave`, `DotGridBackdrop`, `ParticleField`, `FilmGrainOverlay`) và `core/Latex.tsx` dùng SVG overlay `100%` hoặc inline glyph nên không cần `maxWidth: '100%'`.
   - Tuy nhiên 4 component domain có `<svg>` cố định kích thước cần kiểm tra và đồng bộ `maxWidth: '100%', height: 'auto'`:
     - `src/libs/math/TermGrouping.tsx`
     - `src/libs/chemistry/ReactionEquation.tsx`
     - `src/libs/charts/ComparisonMatrix.tsx` (icon check/cross inline)
     - `src/libs/code/CodeAnnotation.tsx` (arrow connector)

3. **Accessibility (`ariaLabel` / `aria-hidden`):**
   - Nhóm `charts/`, `math/` (canvas), `physics/` (stage), `chemistry/` hầu hết đều có `ariaLabel` mặc định mô tả tốt.
   - Nhóm SVG trang trí nhỏ (`math/TermGrouping.tsx`, `code/CodeAnnotation.tsx`, `chemistry/ReactionEquation.tsx` mũi tên) nên gắn `aria-hidden="true"` thống nhất như nhóm `core/effects/*`.

### 2.4. Chuẩn hóa `useId()` cho SVG `<defs>` (26 tệp chưa sanitize)
- Khi dùng `React.useId()` trực tiếp làm `id` cho `<clipPath>`, `<mask>`, `<filter>`, `<linearGradient>`, React 18/19 sinh chuỗi chứa dấu hai chấm (ví dụ `:r0:`, `«r0»`). Mặc dù thuộc tính XML `url(#...)` trong SVG thường chấp nhận, một số công cụ xuất SVG hoặc CSS selector (`#id`) yêu cầu escape dấu `:`.
- **Thực trạng:**
  - **9 tệp đã sanitize** (`.replace(/:/g, '')`): `SpotlightMask`, `DotGridBackdrop`, `FilmGrainOverlay` (và các hàm tạo ID sạch tương tự).
  - **26 tệp chưa sanitize:** `core/Latex.tsx`, `math/CoordinatePlane.tsx`, `math/GeometryCanvas.tsx`, `math/HalfPlaneRegion.tsx`, `math/NumberLine.tsx`, `math/ShadedArea.tsx`, `math/SignTable.tsx`, `math/SolidOfRevolution.tsx`, `math/VariationTable.tsx`, `math/VennDiagram.tsx`, `physics/FieldLines2D.tsx`, `physics/GasPistonChamber.tsx`, `physics/InclinedPlaneRig.tsx`, `physics/KeplerOrbit.tsx`, `physics/PhysicsStage.tsx`, `physics/PulleySystem.tsx`, `physics/WaveInterference2D.tsx`, `chemistry/BeakerVessel.tsx`, `chemistry/CrystalLattice3D.tsx`, `chemistry/ElectrochemicalCell.tsx`, `chemistry/LabApparatus.tsx`, `chemistry/PhaseDiagramPT.tsx`, `chemistry/ReactionKineticsView.tsx`, `chemistry/SpectrumAnalyzer.tsx`, `chemistry/TitrationBench.tsx`, `charts/HeatmapMatrix.tsx`, `charts/KpiStatCard.tsx`.
- **Khuyến nghị:** Tạo hook `useSvgId(prefix: string)` trong `@lib/core` (`useId().replace(/[^a-zA-Z0-9_-]/g, '')`) để thay thế đồng bộ ở cả 26 tệp.

### 2.5. Phân loại Màu sắc Hardcoded Hex (25 tệp Domain)
Qua kiểm tra chi tiết từng tệp domain có mã màu `#...`, cần tách làm **2 nhóm khác nhau hoàn toàn**:

1. **Nhóm màu Ngữ nghĩa Khoa học (Hợp lệ, nên giữ làm hằng số có đặt tên rõ):**
   - `physics/EnergyLevelDiagram.tsx`: `#ef4444` ($H_\alpha$ đỏ), `#06b6d4` ($H_\beta$ lam), `#a78bfa` (Lyman UV) — mô phỏng vạch quang phổ thực tế.
   - `chemistry/SpectrumAnalyzer.tsx`: dải màu cầu vồng bước sóng khả kiến (`#6d28d9` $\rightarrow$ `#f97316`).
   - `chemistry/TitrationBench.tsx` & `chemistry/BeakerVessel.tsx`: `#ec4899` (phenolphthalein hồng), quỳ tím/xanh/đỏ.
   - `chemistry/CrystalLattice3D.tsx` & `ElectrochemicalCell.tsx`: màu phân biệt ion $Na^+/Cl^-$, điện cực Cu/Zn.

2. **Nhóm màu UI & Bảng màu phụ cần đưa về `useVideoTheme()` (Cần chuẩn hóa):**
   - `charts/HeatmapMatrix.tsx`: hardcode 6 mã `#1e293b`, `#f1f5f9`, `#0f172a`, `#e2e8f0`, `#f8fafc` cho thang màu `sequential`/`diverging` và nhãn tương phản thay vì đọc `theme.colors.surface`, `theme.colors.background`, `theme.colors.textPrimary`.
   - `charts/FunnelChart.tsx`: hardcode `#0f172a` cho chữ trên phễu và `#60a5fa`, `#818cf8`, `#a78bfa`.
   - `physics/YoungSlitPattern.tsx`: hardcode nền tối `#050811` của khe thí nghiệm (chấp nhận được cho buồng tối quang học, nhưng nên lấy từ token hoặc cho phép prop `screenBgColor`).
   - `code/HttpApiPlayground.tsx`: tự định nghĩa bảng màu JSON 12 mã hex tách biệt trong file thay vì chia sẻ qua `src/libs/code/tokenizers.ts` hoặc `theme.colors`.
   - **Điểm chung ở 11 tệp (`physics/*` & `charts/*`):** mã màu tím phụ `#a78bfa` (và `#f472b6`, `#818cf8`, `#60a5fa`) lặp lại ở `InclinedPlaneRig`, `PhasorDiagram`, `PulleySystem`, `RayOpticsBench`, `RigidBodyPivot`, `RlcPhasor`, `VectorSumDiagram`, `BoxPlotChart`, `ComboChart`, `RadarChart`, `ScatterRegressionChart`, `TraceTruthTable`. Nguyên nhân là `VideoTheme.colors` hiện mới có `accent`, `success`, `warning`, `danger` — **thiếu `accentSecondary` hoặc `seriesPalette: string[]`**.

### 2.6. Chuẩn hóa Logic Timeline, `interpolate()` & Tái sử dụng Helper
1. **Trùng lặp tính tiến độ animation:** Hơn 60 tệp tự viết lại:
   ```ts
   const localFrame = frame - delayFrames;
   const progress = durationFrames > 0 ? interpolate(localFrame, [0, durationFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : ...;
   ```
   Sau khi đã có `useMotionProgress()` (giai đoạn P0), các component mới và cũ có thể thu gọn đoạn boilerplate này xuống 1 dòng gọi hook, tự động thừa hưởng `staticBehavior` khi nhúng Web tĩnh.
2. **Guard giá trị âm/bằng 0 trong `interpolate()`:** Trong `math/CobwebPlot.tsx` dòng 71 (`interpolate(localFrame, [0, 14], ...)` và dòng 93 `halfStepFrames = Math.max(4, framesPerStep / 2)` — thực tế đã clamp qua `Math.max(4, ...)`, nhưng cần chuyển về helper `useMotionProgress` để đồng bộ với các component khác).
3. **Trùng lặp helper xử lý màu:** Hàm chuyển Hex sang RGBA (`toRgba` trong `AuroraMeshBackdrop.tsx`, `parseHexRgb` trong `HeatmapMatrix.tsx`, `colorWithAlpha` trong `HttpApiPlayground.tsx`) đang bị nhân bản 3 lần ở 3 thư viện. Cần đưa xuống `src/libs/core/` (`colorUtils.ts` hoặc `geometry.ts`).

### 2.7. Chính sách Context Provider (`throws=true` vs `throws=false`)
- **Throw Error khi thiếu Provider (5 contexts):** `CoordinateContext`, `GeometryContext`, `Space3DContext`, `PhysicsContext` đều ném lỗi nếu gọi hook ngoài canvas cha. Điều này hợp lý cho layer SVG cần `toSvgX/toSvgY`, nhưng khiến IDE preview lẻ layer khó test.
- **Fallback an toàn (3 contexts):** `ThemeContext`, `TimelineContext`, `CodeContext` trả về giá trị mặc định an toàn.
- **Đề xuất:** Giữ `useXxx()` (strict) nhưng chuẩn hóa thông báo lỗi cùng định dạng `"<HookName> must be used within <ProviderName>"` và cân nhắc bổ sung `useOptionalXxx()` nếu cần layer tự đứng độc lập.

---

## 3. Lộ trình Chuẩn hóa Đề xuất (3 Đợt — Không gãy API hiện tại)

### Đợt 1 — Chuẩn hóa Lõi & Màu UI (An toàn 100%, ưu tiên cao) — **ĐÃ HOÀN TẤT**
1. [x] Thêm `useSvgId(prefix)` và `parseHexRgb` / `toRgba` / `lerpRgbColor` / `isBrightColor` vào `@lib/core` (`index.ts`), thay thế bản sao ở `AuroraMeshBackdrop`, `HeatmapMatrix`, `HttpApiPlayground`.
2. [x] Bổ sung `seriesPalette: string[]` (gồm `#38bdf8`, `#a78bfa`, `#34d399`, `#fbbf24`, `#f472b6` cho Dark và tông đậm tương ứng cho Light) vào `VideoTheme.colors` để loại bỏ mã hex `#a78bfa`/`#c084fc`/`#60a5fa`/`#818cf8`/`#f472b6` hardcoded ở các tệp `physics`, `chemistry`, `charts`.
3. [x] Chuyển các màu UI hardcoded trong `HeatmapMatrix.tsx`, `FunnelChart.tsx`, `HttpApiPlayground.tsx` về đọc từ `useVideoTheme()`.
4. [x] Cho `PulseWave` & `SvgPulseWave` kế thừa `BaseEffectProps` thống nhất với 8 effect còn lại trong `core/effects/`.

### Đợt 2 — Đồng nhất Props API qua Alias Tương thích ngược — **ĐÃ HOÀN TẤT**
5. [x] Bổ sung prop chuẩn `durationFrames?: number` vào 5 component (`EnergyProfile`, `LineChart`, `ComboChart`, `HistogramChart`, `ScatterRegressionChart`) theo pattern `const resolvedDuration = durationFrames ?? drawDuration`, giữ prop cũ kèm JSDoc `@deprecated Use durationFrames instead`.
6. [x] Bổ sung `staggerFrames?: number` làm alias chuẩn trên `SignTable`, `ComparisonMatrix`, `DataTable`, `TraceTruthTable`, `ModularCircle`, `StepDerivation`, `ProbabilityTree`, `ScatterRegressionChart`, `TerminalConsole`.
7. [x] Bổ sung `style?: React.CSSProperties` cho các component gốc ở `charts/`, `math/`, `physics/`, `chemistry/` và `maxWidth: '100%', height: 'auto'` + `aria-hidden="true"` cho 4 SVG helper (`TermGrouping`, `ReactionEquation`, `ComparisonMatrix`, `CodeAnnotation`).
8. [x] Chuyển toàn bộ tệp dùng `useId()` thô sang `useSvgId(prefix)` để loại bỏ ký tự `:` trong SVG DOM IDs.

### Đợt 3 — Khóa chuẩn bằng Kiểm thử Hợp đồng (`contracts.test.tsx`) — **ĐÃ HOÀN TẤT**
9. [x] Mở rộng `src/libs/__tests__/contracts.test.tsx` để kiểm tra tự động mọi tệp mới trong `src/libs/*`:
   - Bắt buộc khai báo `export interface <FileName>Props` và `export const <FileName>: React.FC<...>` (trừ `*Context.tsx`).
   - Cấm `export *` trong mọi file `index.ts`.
   - Kiểm tra mọi `<mask>`, `<clipPath>`, `<filter>`, `<pattern>`, `<linearGradient>` đều dùng ID đã sanitize (không chứa `:` và không dùng ID tĩnh).
   - Cấm dùng màu UI nền/chữ cơ bản (`#0f172a`, `#1e293b`, `#f8fafc`, `#ffffff`) hardcoded ngoài `tokens.ts` và `ThemeContext`.
