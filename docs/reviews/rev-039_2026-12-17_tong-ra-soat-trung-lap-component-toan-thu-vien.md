# Tổng Rà soát & Đánh giá Nghiêm khắc Tình trạng Trùng lặp Component Toàn Thư viện `remotion-studio` (`rev-039`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ **293 tệp `.tsx`** trong `js-interface-packages/remotion-studio/src/lib/` (`core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `video/`) và danh sách Showcase
- **Tiền nhiệm (Trước đó):** [rev-038_2026-12-17_danh-gia-nhom-tieu-de-va-callout-co-ban.md](rev-038_2026-12-17_danh-gia-nhom-tieu-de-va-callout-co-ban.md)
- **Kế nhiệm (Tiếp theo):** *(Chờ chủ dự án duyệt lập `plan-*` hợp nhất / tinh gọn các mục trùng lặp)*

---

## 1. Tóm tắt Kết quả Tổng Rà soát

Qua quét thực tế toàn bộ **293 tệp `.tsx`** trong `src/lib/`, thư viện đang tồn tại **14 điểm trùng lặp / chồng chéo** chia làm 3 mức độ:
- **Mức 1 — Trùng lặp / Dư thừa rõ ràng (9 cụm):** Cần hợp nhất, loại bỏ, hoặc chia sẻ lõi dùng chung.
- **Mức 2 — Trùng lặp kiến trúc có chủ đích nhưng hiển thị lẫn lộn (1 cụm — 26 cặp `Video*` vs Native):** Cần chuẩn hóa quy tắc hiển thị trên Showcase.
- **Mức 3 — Chồng chéo nhẹ về phạm vi (4 cụm):** Cần ghi rõ ranh giới sử dụng trong mô tả/JSDoc để người dùng không chọn nhầm.

---

## 2. Chi tiết 9 Cụm Trùng lặp / Dư thừa (Mức 1 — Cần Xử lý)

| # | Các thành phần trùng lặp | Vị trí thực tế | Phân tích nguyên nhân & Bằng chứng mã nguồn | Khuyến nghị xử lý |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **`VideoThemeProvider`** (trùng tên hoàn toàn) | `core/runtime/ThemeContext.tsx`<br>`video/themes/VideoThemeProvider.tsx` (31L) | Cả 2 file cùng export symbol `VideoThemeProvider`. Bản ở `video/themes/` chỉ map 4 `CanonicalThemeId` sang `CoreVideoThemeProvider`. | Đổi bản ở `video/themes/` thành `CanonicalVideoThemeProvider` (hoặc gộp 4 canonical theme IDs thẳng vào `ThemeContext.tsx` và xóa wrapper trùng). |
| **2** | **`VideoSurfaceCard`** vs **`GlassSurface`** | `primitives/surfaces/VideoSurfaceCard.tsx` (52L)<br>`primitives/surfaces/GlassSurface.tsx` (186L) | `VideoSurfaceCard` **hardcode màu sáng** (`#ffffff`, `#cbd5e1`, `rgba(255,255,255,0.78)`) không đọc `useVideoTheme()` (sẽ bị chói/sai nền khi dùng `dark-tech` hoặc `chalkboard`). `GlassSurface` đã làm tốt hơn toàn diện. | Nâng cấp `GlassSurface` hỗ trợ `variant: 'glass' \| 'solid' \| 'outline'` hoặc sửa `VideoSurfaceCard` dùng `useVideoTheme()` rồi hợp nhất 2 component thành 1. |
| **3** | **`CalloutBox`** vs **`VideoCallout`** | `primitives/overlays/CalloutBox.tsx` (117L)<br>`primitives/overlays/VideoCallout.tsx` (88L) | Cả 2 nằm chung thư mục `primitives/overlays/`, cùng dùng chung `resolveCalloutToneStyle` và `CalloutToneIcon`, cùng render hộp chú thích có title/label + body. `VideoCallout` chỉ là bản không có `ClipWipe`. | Hợp nhất `VideoCallout` vào `CalloutBox` (thêm prop `animate?: boolean` trên `CalloutBox`) hoặc loại bỏ `VideoCallout` khỏi `overlays/` nếu giữ 1 bản chuẩn. |
| **4** | **`VideoSceneShell`** vs **`VideoStageLayout`** | `video/stage/shell/VideoSceneShell.tsx` (47L)<br>`video/stage/shell/VideoStageLayout.tsx` (245L) | Cả 2 đều là container full-frame có padding safe-area. `VideoSceneShell` chỉ là `<div>` flex đơn giản không cấp `StageContext`, trong khi `VideoStageLayout` là chuẩn đầy đủ (cấp `StageContext`, `STAGE_Z_LAYERS`, multi-aspect). | Hợp nhất `header`/`footer` slot vào `VideoStageLayout` hoặc đánh dấu rõ `VideoSceneShell` là lightweight shell (không có `StageContext`). |
| **5** | **`CodeSnippet`** vs **`CodeWindow` + `CodeLineHighlighter`** | `primitives/code/CodeSnippet.tsx` (92L)<br>`domains/code/standalone/CodeWindow.tsx` (330L) | `CodeSnippet` render khối code có `title`, `showLineNumbers`, `highlightLines` nhưng không có syntax highlighting; `CodeWindow` + `CodeLineHighlighter` làm đầy đủ hơn nhiều. | Thu hẹp `CodeSnippet` chỉ dùng làm inline atomic code block đơn giản (không title/lineNumbers nặng) hoặc chuyển các scene sang `CodeWindow`. |
| **6** | **`CalcAlgebraicTransformBoard`** vs **`AlgStepDerivation`** vs **`StatSymbolicStepsCard`** | `domains/math/fastcalc/CalcAlgebraicTransformBoard.tsx` (150L)<br>`domains/math/standalone/AlgStepDerivation.tsx` (227L)<br>`domains/charts/faststats/StatSymbolicStepsCard.tsx` (201L) | **Cả 3 đều lặp lại đúng 1 mẫu UI:** tiêu đề + danh sách từng bước biểu thức LaTeX xuất hiện theo `staggerFrames` + nhãn giải thích bên cạnh. | Tách 1 component trình bày bước chung hoặc giữ `AlgStepDerivation` làm chuẩn cho Toán và tách `StatSymbolicStepsCard` chỉ làm adapter chuyển `formatSymbolicSteps` sang cùng giao diện. |
| **7** | **`CalcDistributionCurve`** vs **`StatContinuousDistExplorer`** | `domains/math/fastcalc/CalcDistributionCurve.tsx` (163L)<br>`domains/charts/faststats/StatContinuousDistExplorer.tsx` (225L) | Cả 2 đều vẽ đường cong mật độ xác suất liên tục + tô vùng `shadeRange: [a, b]`. (`CalcDistributionCurve` là layer trong `CalcCoordinatePlane`, còn `StatContinuousDistExplorer` là SVG độc lập gắn `faststats`). | Giữ kiến trúc layer vs widget, nhưng đổi tên/mô tả rõ trên Showcase: `CalcDistributionCurve` là **Layer PDF trong `CalcCoordinatePlane`**, còn `StatContinuousDistExplorer` là **Widget độc lập `FastStats`**. |
| **8** | **`CalcVector`** vs **`GeoVector`** | `domains/math/fastcalc/layers/CalcVector.tsx` (103L)<br>`domains/math/fastgeo/layers/GeoVector.tsx` (141L) | Đều vẽ mũi tên vector 2D + nhãn LaTeX trên mặt phẳng 2D (chỉ khác đọc `CoordinateContext` vs `GeometryContext`). | Tách 1 renderer SVG mũi tên vector dùng chung trong `domains/math/`, 2 layer chỉ giữ phần chuyển đổi hệ tọa độ từ Context. |
| **9** | **`GeoSegment`** vs **`GeoSegmentMark`** | `domains/math/fastgeo/layers/GeoSegment.tsx` (148L)<br>`domains/math/fastgeo/layers/GeoSegmentMark.tsx` (157L) | `GeoSegment` đã có prop vẽ vạch bằng nhau (`\|`, `\|\|`, `\|\|\|`), trùng chức năng đánh dấu bằng nhau của `GeoSegmentMark`. | Bỏ logic vẽ ticks trùng lặp trong `GeoSegment` (hoặc để `GeoSegment` gọi `GeoSegmentMark`), phân định rõ `GeoSegment` vẽ đoạn thẳng, `GeoSegmentMark` vẽ ký hiệu hình học. |

---

## 3. Cụm Trùng lặp Kiến trúc có Chủ đích nhưng Hiển thị Lẫn lộn (Mức 2)

- **26 cặp `Video*` (Canonical Đa Studio) vs `Native Remotion`:**
  - Theo `guide-004`, 26 tệp `Video*.tsx` (mỗi tệp 21 dòng bọc `@webdocs/domain-visuals`) là lớp cầu nối bắt buộc cho 3 studio (`SlideKit`, `Remotion`, `MDX Book`).
  - **Vấn đề thực tế:** Hiện trên Showcase chỉ có **4/26 `Video*`** được đưa lên (`VideoVariationTable`, `VideoEnergyLevel`, `VideoBohrAtom`, `VideoBoxPlot`) đứng lẫn ngay cạnh bản Native (`CalcVariationTable`, `QuantumEnergyLevelDiagram`, `GenChemBohrAtom`, `StatBoxPlot`), còn 22 `Video*` khác thì ẩn — khiến người dùng thấy vừa thiếu đồng bộ vừa bị trùng 4 cặp trên UI.
  - **Khuyến nghị:** Hoặc gắn bộ lọc/badge rõ `Đa Studio` vs `Native` và đưa đủ hoặc ẩn các bản `Video*` trùng vào cùng tab/biến thể của mục Native tương ứng trên Showcase.

---

## 4. Các Cụm Chồng chéo Nhẹ về Phạm vi (Mức 3 — Cần Rõ Ranh giới)

| # | Cặp component | Khác biệt thực tế & Ranh giới cần giữ |
| :---: | :--- | :--- |
| **11** | `WavePhasorDiagram` vs `EmRlcPhasor` | `WavePhasorDiagram` dùng cho dao động cơ/sóng tổng quát; `EmRlcPhasor` chuyên mạch điện xoay chiều RLC ($U_R, U_L, U_C$, cộng hưởng). |
| **12** | `CalcNumberLine` vs `CalcIntervalSetVisualizer` | `CalcNumberLine` vẽ 1 trục số đơn; `CalcIntervalSetVisualizer` xếp chồng nhiều trục để minh họa phép toán $\cup, \cap, \setminus$. |
| **13** | `StatBoxPlot` vs `StatOutlierFencePlot` | `StatBoxPlot` là biểu đồ hộp đầy đủ; `StatOutlierFencePlot` phóng đại riêng rào Tukey $1.5 \times \text{IQR}$ để giảng giải bước tìm ngoại lai. |
| **14** | `SectionHeader` vs `SlideFrame` header vs `VideoStepBadge` | `SectionHeader` là khối tiêu đề tự do đặt trên nội dung; `SlideFrame` khóa cứng vào khung slide; `VideoStepBadge` là huy hiệu bước nhỏ ở góc HUD. |

---

## 5. Đề xuất Kế hoạch Xử lý Tiếp theo

Nếu chủ dự án đồng ý, có thể lập `plan-045` thực hiện ngay **3 nhóm việc sạch sẽ cho Mức 1**:
1. **Dọn trùng tên & bản hardcode:** Xử lý `VideoThemeProvider` trùng tên, hợp nhất `VideoSurfaceCard` vào `GlassSurface`, hợp nhất `VideoCallout` vào `CalloutBox`, làm rõ/hợp nhất `VideoSceneShell` vs `VideoStageLayout`.
2. **Chia sẻ lõi dùng chung ở `domains/`:** Rút shared renderer cho cặp `CalcVector`/`GeoVector`, tách `GeoSegment` ↔ `GeoSegmentMark`, và thống nhất lõi trình diễn từng bước cho `CalcAlgebraicTransformBoard` / `AlgStepDerivation` / `StatSymbolicStepsCard`.
3. **Đồng bộ Showcase:** Xử lý hiển thị nhất quán cho 26 bản `Video*` vs Native để không còn cảm giác trùng lặp trên UI.
