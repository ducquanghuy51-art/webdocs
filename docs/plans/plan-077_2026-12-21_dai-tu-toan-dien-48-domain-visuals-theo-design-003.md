# Kế hoạch `plan-077`: Đại tu Toàn diện `48/48 Domain Visuals` & 3 Vỏ Studio theo Hiến pháp Thiết kế `design-003`

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–8/8) — Hậu kiểm: [rev-102](../reviews/rev-102_2026-12-21_hau-kiem-dai-tu-48-domain-visuals-plan-077.md) (**Craft Gate 94/100**, **0 P0**, **16/16 CI PASS**)
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `@webdocs/domain-visuals` (`src/math-label.tsx`, `src/styles/dv-katex.css`, `src/geometry-utils.ts`, `src/theme.ts`, `src/svg-frame.tsx`, `src/math/`, `src/physics/`, `src/chemistry/`, `src/charts/`, `src/code/`, `tests/`) · `slidekit-studio` (`slide-shell.tsx`, `CatalogApp.tsx`, `domain-audit-samples.ts`) · `mdx-book-studio` (`domain-figure-view.tsx`, `domain-audit-samples.ts`) · `remotion-studio` (`VideoCoreRendererShell.tsx`) · `scripts/verify-interface-symmetry.mjs` (Mục 30)
- **Tiền nhiệm (Trước đó):** [design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md](../design/design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md) · [rev-099](../reviews/rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md) · [plan-076](plan-076_2026-12-21_tai-cau-truc-triet-de-48-domains-remotion.md)
- **Kế nhiệm (Tiếp theo):** [rev-102](../reviews/rev-102_2026-12-21_hau-kiem-dai-tu-48-domain-visuals-plan-077.md)

---

## 1. Mục tiêu Cốt lõi & Điều khoản Nghiệm thu

Đưa toàn bộ **`48/48` Domain Visuals** (tức **`144/144` wrappers** trên `SlideKit`, `Remotion` và `MDX-Book`) đạt chuẩn xuất bản học thuật theo [design-003](../design/design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md):

1. **100% LaTeX / KaTeX thật mặc định** (`latexMode="svg-foreign-object"` + CSS `.dv-katex` + kích thước `<foreignObject>` động).
2. **0 lỗi hình học & cắt chữ** (`fitBoundsToViewport()` tỷ lệ `1:1`, `trimEndpoint()`, Halo/Knockout bắt buộc).
3. **Đạt chuẩn ký hiệu quốc tế** (ISO 80000-2, IEC 60617 mạch điện, quang học, IUPAC hóa học, ASA thống kê, syntax highlighting cho `code`).
4. **Đạt Craft Gate `>= 90/100` và `0` lỗi P0** trên cả 3 studio × 4 canonical themes, xác nhận bằng **ảnh chụp thực tế `1440×900` soi từng pixel**.

---

## 2. Lộ trình Triển khai 8 Giai đoạn Chi tiết

### Giai đoạn 1 — Xây Lõi Hạ tầng KaTeX, Hình học & Theme (`domain-visuals` Kernel + 3 Vỏ Studio) — ✅ Hoàn thành
- [x] **1.1** **Nâng cấp [math-label.tsx](../../js-interface-packages/domain-visuals/src/math-label.tsx):**
  - Thêm hàm `estimateMathBox(tex, fontSize)` tính động `boxWidth`/`boxHeight` theo độ dài chuỗi hiển thị và hệ số độ cao khi chứa `\frac`, `\dfrac`, `\sqrt`, `\int`, `\sum`, `\lim`, `^{}`, `_{}` (loại bỏ hardcode `96×28`).
  - Hỗ trợ `haloColor` / `paint-order: stroke fill; stroke-linejoin: round;` cho chế độ fallback `<text>` và `overflow: visible` cho `<foreignObject>`.
- [x] **1.2** **Tạo `domain-visuals/src/styles/dv-katex.css` & Đấu nối vào 3 Vỏ Studio:**
  - Reset `.dv-katex` (`color: inherit; line-height: 1.1; white-space: nowrap; overflow: visible;` + visually-hidden guard cho `.katex-mathml`).
  - Export `./styles/dv-katex.css` trong `domain-visuals/package.json` và thêm `scripts/copy-styles.mjs` vào `build`.
  - Import `katex/dist/katex.min.css` + `@webdocs/domain-visuals/styles/dv-katex.css` tại 3 Vite entry (`slidekit-studio/src/main.tsx`, `mdx-book-studio/src/main.tsx`, `remotion-studio/src/main.tsx` — tránh crash `.css` trong `node --test`) và **truyền mặc định `latexMode="svg-foreign-object"`** tại cả 3 vỏ:
    - `slidekit-studio/src/lib/domains/shared/slide-shell.tsx` (`SlideCoreRendererShell`)
    - `mdx-book-studio/src/lib/domains/dispatcher/domain-figure-view.tsx` (`BookCoreRendererShell`)
    - `remotion-studio/src/lib/domains/shared/VideoCoreRendererShell.tsx` (`VideoCoreRendererShell`)
- [x] **1.3** **Tạo `domain-visuals/src/geometry-utils.ts`:**
  - `fitBoundsToViewport(points, viewport, paddingRatio, flipY)`: tự co giãn world-to-viewport với padding khóa trong `[0.12, 0.40]`, bảo toàn tỷ lệ `1:1` đẳng hướng.
  - `trimEndpoint(from, to, trimStart, trimEnd)`: rút ngắn cạnh/tia vector để đầu mũi tên chạm khít viền nút/hộp.
  - `computeLabelPillWidth(text, fontSize, paddingX)`: hộp nhãn động tối thiểu `28px`.
  - `formatScientificText(raw)`: chuẩn hóa dấu trừ `−` (`U+2212`), toán tử Unicode (`≥`, `≤`, `≠`, `±`, `→`, `↔`, `∞`) và `.normalize('NFC')`.
- [x] **1.4** **Đồng bộ [theme.ts](../../js-interface-packages/domain-visuals/src/theme.ts)** khớp cứng 4 Canonical Themes trong `design-003` (`editorial`: `#f7f2e6` / **`#8a2a1f`**, `modern`: `#09090b` / `#38bdf8`, `blueprint`: `#0a1628` / `#38bdf8`, `chalkboard`: `#14261c` / `#facc15`) kèm `computeHexContrastRatio()` chuẩn WCAG 2.1.
- [x] **1.5** **Cập nhật điều hướng `Ctrl+K` Domain** tại `slidekit-studio/src/app/CatalogApp.tsx` (set `wbSelectedId` + `wbViewMode('stage')` khi chọn từ search).
- **Tiêu chí xong GĐ 1:** `@webdocs/domain-visuals` build (`dist/styles/dv-katex.css` tồn tại) + **45/45** tests PASS (gồm `geometry-and-math-label.test.ts`); `tsc --noEmit` cả 3 studio = **0 lỗi**; `slidekit-studio` **127/127** tests PASS.

### Giai đoạn 2 — Giải cứu Khẩn 6 Component Tệ Nhất Từ Ảnh Thực tế `rev-099` (Top-6 Rescue) — ✅ Hoàn thành
- [x] **2.1** **`GeometryCanvasView`** (`src/math/index.tsx`): áp `fitBoundsToViewport()` tỷ lệ `1:1` (padding `16%`), `trimEndpoint()` đầu đoạn thẳng, đẩy nhãn đỉnh ra ngoài trọng tâm kèm KaTeX + halo (**xóa vĩnh viễn lỗi `4px × 3px`**).
- [x] **2.2** **`ElectricCircuitView`** (`src/physics/index.tsx`): vẽ đủ **5 ký hiệu chuẩn IEC 60617** (`source`, `resistor`, `capacitor`, `inductor`, `switch`), mask che dây sạch (`56×40`), mũi tên chiều dòng điện thật, nhãn KaTeX lệch ngoài kèm halo (**xóa vĩnh viễn lỗi dây cắt xuyên chữ `U`/`R₁`/`R₂`**).
- [x] **2.3** **`RayOpticsBenchView`** (`src/physics/index.tsx`): auto-scale theo `f`/`d`/`d'`, mũi tên thấu kính hội tụ/phân kỳ, vật `AB` & ảnh `A'B'` là mũi tên đứng, mũi tên chiều truyền giữa tia sáng, nhãn `O, F, F', A, B, A', B'` đầy đủ có halo + readout `f · d · d'`.
- [x] **2.4** **`ForceVectorView`** (`src/physics/index.tsx`): đấu nối `latexMode`, mũi tên xuất phát từ biên hộp `m` (không đâm xuyên chữ `m`), hình bình hành nét đứt cho hợp lực `\vec{R}`, nhãn KaTeX `\vec{R}, F_1, F_2, m`.
- [x] **2.5** **`StepDerivationBoardView`** (`src/math/extra-visuals.tsx`): 100% `<SvgMathLabel>` KaTeX cho `step.expression`, thanh nối dọc + vạch nhấn trái `3.5px`, ăn đúng `primary` `#8a2a1f` của `editorial` (**xóa vĩnh viễn `#2563eb` trên nền `editorial`**).
- [x] **2.6** **`EnergyProfileView`** (`src/chemistry/index.tsx`): mũi tên đầu trục, đường gióng ngang nét đứt, chấm đỉnh `\ddagger`, **mũi tên đo 2 chiều cho `E_a` và mũi tên đo `\Delta H`** bằng KaTeX.
- **Tiêu chí xong GĐ 2:** `domain-visuals` build + **51/51** tests PASS; `tsc --noEmit` 3 studio = **0 lỗi**; **đã chụp và soi trực tiếp 6/6 ảnh `1440×900`** (và sửa triệt để 2 lỗi double-escape JSX `\\vec{R}` & `\\ddagger` rồi chụp lại xác nhận sạch).

### Giai đoạn 3 — Đại tu Toàn bộ 12 Component Toán học (`src/math/index.tsx`, `src/math/extra-visuals.tsx`) — ✅ Hoàn thành
- [x] **3.1** Hoàn thiện 10 component còn lại (cộng 2 mục ở GĐ 2 = **12/12 `math`**):
  - `VariationTableView` (dấu `−∞`/`−` chuẩn Unicode, vạch đôi `||` thẳng đứng, KaTeX + halo, cập nhật `variation-table-layout.test.ts`).
  - `SignTableView` (cột nhân tử `labelColW` tự co giãn + `edgePadX`, vạch đôi `||`, KaTeX, dấu `−` chuẩn).
  - `NumberLineView` (chấm đặc/rỗng có nền opaque che trục, ticks chuẩn `−`, KaTeX khoảng nghiệm & điểm).
  - `CoordinatePlaneView` (lưới mảnh + ticks + mũi tên trục `x, y, O` + **render `curve.label`** Direct Labeling bằng KaTeX + halo).
  - `GraphCanvasView` (bật `latexMode`, `trimEndpoint()`, pill trọng số động, đã sửa `edge.label` → `edge.weight` trong `domain-audit-samples.ts` của `slidekit` & `mdx-book`).
  - `UnitCircleView` (dải readout đáy `bottomBarH = 44` **xóa lỗi cắt đáy `tan θ`/`cot θ`**, kẹp `tanY`, mũi tên trục + mốc `\frac{\pi}{2}, \pi, \frac{3\pi}{2}` KaTeX).
  - `RiemannSumView` (lưới ngang mờ + ticks `minY/maxY/a/b` + mũi tên trục + kết quả KaTeX `S_n, \int_a^b f(x)\,dx`).
  - `VectorField2DView` (khung nền + trục `x=0, y=0` + mốc biên + nhãn KaTeX `\vec{F}(x, y)`).
  - `ProbabilityTreeView` (`trimEndpoint()` cạnh chạm biên nút + hộp xác suất động `computeLabelPillWidth` + KaTeX).
  - `VennProbabilityView` (hộp giao động `computeLabelPillWidth` bỏ hardcode `76px` + KaTeX `\Omega, A \cap B`).
- [x] **3.2** Chuẩn hóa **12/12** dùng `<SvgFrame>` (`design-001-v2`, `tabular-nums`, NFC, `latexMode` + `haloColor`).
- **Tiêu chí xong GĐ 3:** Build + **55/55** unit tests PASS (0 fail, gồm 4 nhóm test GĐ 3 mới), `tsc --noEmit` cả 3 studio = **0 lỗi**.

### Giai đoạn 4 — Đại tu Toàn bộ 10 Component Vật lý (`src/physics/index.tsx`, `src/physics/extra-visuals.tsx`) — ✅ Hoàn thành
- [x] **4.1** Hoàn thiện 7 component còn lại (cộng 3 mục ở GĐ 2 = **10/10 `physics`**):
  - `EnergyLevelView` (KaTeX `n, E_n`, căn cột `eV` `tabular-nums`, phân màu photon phát xạ `accent` / hấp thụ `secondary`, cắt ngắn mũi tên khỏi vạch mức).
  - `ThermoCycleDiagramView` (lưới mảnh + ticks `P–V`, mũi tên trục `P, V`, **mũi tên chiều chu trình** giữa các trạng thái, tô mờ vùng công `W` + nhãn KaTeX).
  - `WaveInterferenceView` (KaTeX `\Delta\varphi`, làm nổi sóng tổng hợp `accent` `strokeWidth=3.2`).
  - `SpringOscillatorView` (tường gạch chéo + lò xo zigzag + đường gióng `x = 0` + đồ thị `x(t)` đồng bộ có mũi tên trục & chấm vị trí hiện tại).
  - `CollisionTrackView` (tách 2 hàng Trước/Sau, `\vec{v}` xuất phát từ **biên hộp vật** không đâm chữ, KaTeX `\Sigma p, \Sigma K`).
  - `PhasorDiagramView` (**tính cung góc `\varphi` thật theo `angleDeg`**, bỏ path hardcode, nhãn KaTeX tại đúng góc phân giác).
  - `NuclearDecayCurveView` (mũi tên trục `N, t`, đường gióng `T_{1/2}, 2T_{1/2}, N_0` + công thức KaTeX `N(t) = N_0 e^{-\lambda t}`).
- [x] **4.2** Chuẩn hóa **10/10** dùng `<SvgFrame>` (`design-001-v2`, `tabular-nums`, NFC, `latexMode` + `haloColor`).
- **Tiêu chí xong GĐ 4:** Build + **56/56** unit tests PASS (0 fail, gồm test GĐ 4 mới).

### Giai đoạn 5 — Đại tu Toàn bộ 10 Component Hóa học (`src/chemistry/index.tsx`, `src/chemistry/extra-visuals.tsx`) — ✅ Hoàn thành
- [x] **5.1** Hoàn thiện 9 component còn lại (cộng `EnergyProfileView` ở GĐ 2 = **10/10 `chemistry`**):
  - `BohrAtomView` (tỷ lệ `1:1`, **cấu hình e superscript KaTeX** qua `formatElectronConfigLatex()`).
  - `OrbitalBoxView` (mũi tên spin SVG nửa đầu chuẩn IUPAC, nhãn phân lớp KaTeX).
  - `PeriodicTableHighlightView` (hiện ký hiệu mờ toàn bộ 18 cột `H..Og`, số hiệu nguyên tử ô highlight + ghi chú `f-block`).
  - `MoleculeDiagramView` (`trimEndpoint()` liên kết chạm viền, **render `atom.charge` superscript thật** bằng KaTeX).
  - `TitrationBenchView` (mũi tên trục, ticks `pH 0/7/14`, vạch trung tính `pH=7`, đường gióng điểm tương đương `EP`).
  - `ElectrochemicalCellView` (mực dung dịch bán trong suốt, cầu muối chữ U rỗng, vôn kế tròn, mũi tên chiều `e^-` KaTeX).
  - `PhaseDiagramPTView` (tô 3 vùng Rắn/Lỏng/Khí dịu mắt `fillOpacity=0.09`, đường gióng `TP`/`CP` + KaTeX `\mathrm{H_2O}`).
  - `ReactionKineticsPlotView` (mũi tên trục + ticks + đường gióng `t_{1/2}` + KaTeX bậc/hằng số tốc độ).
  - `HessCycleDiagramView` (hộp động `computeLabelPillWidth` + `trimEndpoint()` theo biên hộp mọi góc + pill KaTeX).
- [x] **5.2** Chuẩn hóa **10/10** dùng `<SvgFrame>` (`design-001-v2`, `tabular-nums`, NFC, `latexMode` + `haloColor`).
- **Tiêu chí xong GĐ 5:** Build + **57/57** unit tests PASS (0 fail, gồm test GĐ 5 mới).

### Giai đoạn 6 — Đại tu Toàn bộ 13 Component Thống kê & Biểu đồ (`src/charts/index.tsx`, `src/charts/stats-visuals.tsx`) — ✅ Hoàn thành
- [x] **6.1** Hoàn thiện **13/13 `charts`**:
  - `BoxPlotView` (lưới mảnh + ticks số `tabular-nums` cho cả dọc/ngang).
  - `HistogramView` (cột kề khít gap `1px`, lưới ngang + ticks tần số `0, maxC/2, maxC`).
  - `ScatterRegressionView` (lưới mảnh + ticks X/Y, KaTeX `\hat{y} = ax + b`, `R^2` né điểm theo dấu `slope`, fallback text sạch `y = ...` / `R² = ...`).
  - `BarChartView` (gốc trục `0`, lưới ngang mảnh + ticks, Direct Labeling `tabular-nums`).
  - `LineChartView` (**render `series.label`**: Direct Labeling khi `< 3` chuỗi, legend gọn khi `>= 3` chuỗi).
  - `ConfidenceIntervalPlotView` (forest plot ngang, cột số liệu phải riêng `rightColW=136` chống tràn, nhãn KaTeX `H_0`).
  - `HypothesisTestStageView` (tô miền bác bỏ `\alpha`, KaTeX `H_0, H_1, z`, kết luận chuẩn dấu `−`).
  - `DiscretePMFChartView` (lưới ngang + ticks xác suất, KaTeX `E[X] = ...`).
  - `SummaryStatsPanelView` (lưới tối giản Tufte, nhãn LaTeX qua KaTeX, số `tabular-nums`).
  - `ContingencyTableView` (đường kẻ ngang chuẩn **booktabs**, giữ nguyên `highlightCell` `strokeWidth=2.4`).
  - `HeatmapMatrixView` (**auto-contrast chữ sáng/tối theo độ sáng từng ô** + **colorbar gradient** kèm `lo`/`hi`).
  - `RadarChartView` (**tự căn `textAnchor` theo góc phần tư** chống cắt 2 biên + legend khi `>= 2` chuỗi).
  - `PieDonutChartView` (**bỏ hardcode `x = width * 0.66`**, legend động tự chia 2 cột hoặc xếp đáy khi hẹp).
- [x] **6.2** Chuẩn hóa **13/13** dùng `<SvgFrame>` (`design-001-v2`, `tabular-nums`, NFC).
- **Tiêu chí xong GĐ 6:** Build + **58/58** unit tests PASS (0 fail, gồm test GĐ 6 mới); `tsc --noEmit` 3 studio = **0 lỗi**.

### Giai đoạn 7 — Đại tu Toàn bộ 3 Component Lập trình & Thuật toán (`src/code/index.tsx`) — ✅ Hoàn thành
- [x] **7.1** Viết & export tokenizer syntax highlighting thuần TypeScript (`tokenizeCodeLine()`, 0 dependency ngoài, an toàn SSR/Video/Book) khớp bảng màu 4 canonical themes cho **`CodeWindowView`** (header badge ngôn ngữ, cột số dòng căn phải `tabular-nums`, rail highlight trái) và **`CodeDiffView`** (bộ đếm `+N / −M`, tiền tố `+`/`−` grayscale-safe + rail trái).
- [x] **7.2** Nâng cấp **`TraceTableView`** theo style **booktabs**, tô sáng hàng đang chạy (`data-active-step="true"`) & ô vừa thay đổi giá trị (`data-changed="true"`, `t.accent`, `tabular-nums`).
- **Tiêu chí xong GĐ 7:** Build + **59/59** unit tests PASS (0 fail, gồm test GĐ 7 mới); `tsc --noEmit` 3 studio = **0 lỗi**. Hoàn tất **48/48 Domain Visuals**!

### Giai đoạn 8 — Khóa CI Mục 30, Kiểm định `16/16` & Đại Nghiệm thu Pixel `1440×900` (3 Studio × 4 Themes) — ✅ Hoàn thành
- [x] **8.1** Thêm test contract `all-48-contract.test.ts` trong `domain-visuals/tests/` kiểm chứng đủ **48/48 × 4 theme = 192 bản render SSR** sạch với `latexMode="svg-foreign-object"` (0 `NaN`, 0 `undefined`, 0 double-escape `vecR`/`vecF`/`ddagger`/`\hat{y}`). Kết quả: **60/60 tests PASS**.
- [x] **8.2** Thêm **Mục 30** vào [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs):
  - Khóa 3 vỏ (`SlideCoreRendererShell`, `BookCoreRendererShell`, `VideoCoreRendererShell`) mặc định `latexMode = 'svg-foreign-object'` & 3 Vite entry import `@webdocs/domain-visuals/styles/dv-katex.css`.
  - Khóa `geometry-utils.ts` + `dist/styles/dv-katex.css` tồn tại & `fitBoundsToViewport` được gọi trong `src/math/index.tsx`.
  - Cấm hardcode màu xanh `#2563eb` / `#1d4ed8` trong `domain-visuals/src/`.
- [x] **8.3** Chạy **`npm.cmd run verify:ecosystem:browser`** tại `d:\webdocs` — **16/16 cổng PASS** (cập nhật 1 assertion `−13.6` tại `remotion-studio/tests/lib/domains/domainVisuals.test.tsx`).
- [x] **8.4** **Visual Pixel Gate:** Chụp và soi trực tiếp **11/11 ảnh thực tế `1440×900`** đại diện đủ 5 môn trên **cả 3 studio (`:3100`, `:3101`, `:3102`)** × **4 theme (`editorial`, `modern`, `blueprint`, `chalkboard`)**, đạt **Craft Gate 94/100 (0 P0, 0 P1)**.
- [x] **8.5** Lưu báo cáo hậu kiểm [rev-102](../reviews/rev-102_2026-12-21_hau-kiem-dai-tu-48-domain-visuals-plan-077.md), khép `plan-077` và đồng bộ [docs/plans/README.md](README.md).

---

## 3. Rủi ro & Kiểm soát

- **Kích thước gói `<foreignObject>` KaTeX trên Safari/Chromium & PDF:** luôn kiểm thử ảnh thực tế ở cả chế độ web lẫn khung A4 (`794px`) / `SlideKit` (`1280×720`) / `Remotion` (`1920×1080`).
- **Hiệu năng `renderToStaticMarkup` khi bật KaTeX mặc định:** theo dõi thời gian chạy test của `domain-visuals`, `slidekit` và `mdx-book` geometry harness.
- **Git:** không commit, không push.
