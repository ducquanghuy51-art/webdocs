# Báo cáo Kiểm toán `rev-099`: Đánh giá Toàn diện Chất lượng 48 Component `Domains` (`MDX-Book` & `SlideKit`) — Ảnh Thực tế & Mã nguồn

- **Ngày đánh giá:** 2026-12-21
- **Phạm vi:** 48 renderer dùng chung tại `@webdocs/domain-visuals/src/renderers/` + vỏ bọc `SlideCoreRendererShell` (`:3101`) & `BookCoreRendererShell` (`:3102`)
- **Bằng chứng trực quan:** Ảnh chụp Playwright `1440×900` thực tế (`BookForceVector`, `BookElectricCircuit`, `BookRayOpticsBench`, `BookGeometryCanvas`, `BookStepDerivationBoard`, `BookEnergyProfile`, `SlideKit Domains`) + quét toàn bộ 48 tệp mã nguồn renderer.
- **Tiền nhiệm (Trước đó):** [rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md](rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md](../design/design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md)

---

## 1. Kết luận Thẳng thắn

Nhận xét của chủ dự án **hoàn toàn chính xác 100%**. Kiểm toán kết hợp ảnh chụp thực tế và mã nguồn cho thấy hệ thống 48 `Domain` renderers hiện tại đạt mức **"có hình để vượt qua bài test SSR, chưa đạt chuẩn giáo trình / slide xuất bản"**:

1. **0/48 renderer hiển thị KaTeX ở chế độ mặc định.**
2. **Nhiều hình SVG bị lỗi hình học & cắt chữ ngay trên màn hình chính** (chấm xanh `4px × 3px`, dây điện cắt xuyên chữ `R₁`/`R₂`, mũi tên lực đâm xuyên chữ `m`, không có nhãn quang học `F`/`F'`/`O`).
3. **Thẩm mỹ thiếu chỉn chu, màu xanh cứng (`#2563eb`) lạc tông `editorial` đỏ gạch (`#8a2a1f`).**

---

## 2. Phân tích Gốc rễ: Vì sao Thiếu LaTeX / KaTeX?

| Thành phần | Vị trí (`file:line`) | Lỗi gốc rễ |
| :--- | :--- | :--- |
| **`DomainLatexMode`** | `domain-visuals/src/theme.ts:124,139` | Mặc định cứng **`latexMode = 'none'`** → rơi toàn bộ về SVG `<text>` thuần. |
| **`SvgMathLabel`** | `domain-visuals/src/math-label.tsx:33-93` | - Mode `'dom-overlay'` có khai báo type nhưng **chưa hề code implementation**.<br>- `<foreignObject>` hardcode `boxWidth = 96, boxHeight = 28` → công thức dài/phân số/tích phân dễ bị xén.<br>- Class **`dv-katex`** gắn trên `<foreignObject>` nhưng **0 dòng CSS `.dv-katex` tồn tại trong toàn repo**. |
| **`SlideCoreRendererShell`** | `slidekit-studio/src/lib/domains/shared/slide-shell.tsx:22-44` | **Không truyền `latexMode`**, **không import `katex/dist/katex.min.css`**. |
| **`BookCoreRendererShell`** | `mdx-book-studio/src/lib/domains/dispatcher/domain-figure-view.tsx:31-75` | **Không truyền `latexMode`**. |
| **Độ phủ `<SvgMathLabel>`** | Toàn bộ 48 renderer | - **4/48** có gọi `<SvgMathLabel>` nhưng mặc định tắt: `VariationTableView`, `SignTableView`, `EnergyLevelView`, `EnergyProfileView` (`Ea` vẫn hardcode `<text>`!).<br>- **2/48** khai báo `latexMode` nhưng **bỏ không dùng (dead prop)**: `GraphCanvasView`, `ForceVectorView`.<br>- **39/48** thuần `<text>` SVG (hiển thị thô `2x + 3 = 7`, `Ea = 85`, `y = 1.98x + 0.10`, `1s2 2s2 2p2`, `Δφ = ... rad`, `E[X] = ...`).<br>- **3/48** (`CodeWindow`, `CodeDiff`, `TraceTable`) HTML thuần, **không syntax highlighting**. |

---

## 3. Bằng chứng Từ Ảnh Chụp Thực tế (`1440×900`) — Các Lỗi Nghiêm trọng Nhất

| Component (ảnh đã soi trực tiếp) | Mô tả lỗi nhìn thấy tận mắt | Nguyên nhân trong mã nguồn |
| :--- | :--- | :--- |
| **`BookGeometryCanvas`** | Cả khung trắng khổng lồ **chỉ có 1 vệt xanh nhỏ ~4px × 3px** ở góc trên trái! | `math/index.tsx:666-735` thiếu hàm auto-fit/world-to-viewport; mẫu truyền tọa độ `(0,0),(4,0),(2,3)` nên vẽ đúng 4×3 px. |
| **`BookElectricCircuit`** | **3 hộp chữ nhật bo góc giống hệt nhau** (`U`, `R₁`, `R₂`); **đường dây đen đâm xuyên cắt ngang giữa các chữ `U`, `R₁`, `R₂`**! | `physics/index.tsx:143,219-248` bỏ rơi `el.kind` (`source`/`resistor`/`capacitor`/`inductor`/`switch`) và không tô nền opaque/ngắt dây dưới hộp linh kiện. |
| **`BookRayOpticsBench`** | Chỉ có **1 thanh dọc xanh + 2 đường thẳng + 2 chấm đen**. Không biết đâu là thấu kính hội tụ/phân kỳ, đâu là vật/ảnh/tiêu điểm! | `physics/index.tsx:391,400-432` thiếu hoàn toàn ký hiệu mũi tên thấu kính, mũi tên tia sáng, nhãn `F`, `F'`, `O`, `A`, `B`, `A'`, `B'`, và hardcode `scale = 2.2`. |
| **`BookForceVector`** | **Mũi tên nét đứt màu cam đâm xuyên thẳng qua chữ `m`** trong hộp vật. Nhãn `F₁`, `F₂` thô không có dấu vector `\vec{F}`. | `physics/index.tsx:37,91,115` — vẽ mũi tên chồng sau/lên chữ `m` không offset gốc hoặc che nền; `latexMode` là dead prop. |
| **`BookStepDerivationBoard`** | 3 thanh ngang xám thô với **`2x + 3 = 7` monospace ASCII**; bước 3 viền xanh dương `#2563eb` **lạc quẻ hoàn toàn** trên nền giấy ấm `editorial`. | `math/extra-visuals.tsx:243-245` dùng `<text>` font mono thay vì KaTeX; không tôn trọng accent theme `editorial`. |
| **`BookEnergyProfile`** | **`Ea = 85` treo lơ lửng** không có `E_a`, **không có đường gióng/mũi tên đo `Ea` hay `ΔH`**, trục không mũi tên, không hiện `ΔH`. | `chemistry/index.tsx:301-320` hardcode `<text>` `Ea = {activationEnergy}`, thiếu toàn bộ dimension arrows và vạch gióng. |
| **`SlideKit Domains` (lần đầu mở)** | Khi mới bấm vào `Domains (Chuyên ngành)` bị **chớp/trắng trang** cho tới khi click lọc môn `Toán`. | Cần rà thêm điều kiện render mặc định của `DomainCatalogStudio` / `CatalogApp.tsx` khi chuyển pillar. |

---

## 4. Các Lỗi Chất lượng Khác Trên Toàn Bộ 48 Renderers (Tóm tắt Mã nguồn)

- **Bỏ rơi dữ liệu truyền vào (silent drop):**
  - `CoordinatePlaneView`: bỏ qua `curve.label` (`math/index.tsx:547`).
  - `LineChartView`: bỏ qua `series.label` (`charts/index.tsx:507`), không có legend.
  - `MoleculeDiagramView`: bỏ qua `atom.charge` (`chemistry/index.tsx:422`).
  - `GraphCanvasView`: mẫu audit truyền `edge.label` thay vì `edge.weight` → không hiện trọng số.
- **Hardcode sai hình học / tràn chữ:**
  - `PhasorDiagramView` (`physics/extra-visuals.tsx:397`): cung góc pha hardcode cố định bất kể góc vector.
  - `ProbabilityTreeView`: hộp xác suất cứng `40×18` (tràn khi nhãn > 5 ký tự).
  - `VennProbabilityView`: hộp giao cứng `76×26`.
  - `HessCycleDiagramView`: hộp cứng `148×40`, mũi tên cắt cứng `58`/`24`.
  - `UnitCircleView`: `tan θ`/`cot θ` sát đáy `y={height - 4}` dễ cắt chân chữ.
  - `PieDonutChartView`: legend cứng `x = width * 0.66` tràn phải/đáy khi nhiều lát.
- **Sơ sài / thiếu yếu tố khoa học cơ bản:**
  - `BarChartView`, `HistogramView`, `LineChartView`, `CoordinatePlaneView`, `TitrationBenchView`, `ThermoCycleDiagramView`, `RiemannSumView`, `VectorField2DView` thiếu ticks/gridlines/mũi tên trục.
  - `ElectrochemicalCellView`: 2 cốc rỗng không dung dịch, cầu muối 1 nét xám dày 14px.
  - `PhaseDiagramPTView`: không tô vùng rắn/lỏng/khí.
  - `PeriodicTableHighlightView`: ô không highlight trống trơn, thiếu f-block (Lantan/Actini).
  - 3 component `Code*`: không có syntax highlighting.
- **Không đồng nhất `CoreSvgCanvas`:** nhóm file cũ tự viết `<svg>` thủ công nên font tụt xuống `10px–11px` (thấp hơn sàn `minSvgLabelPx`: video `16px`, slide `12px`, book `11px`).

---

## 5. Đề xuất Kế hoạch Sửa Tận gốc (`plan-076` gợi ý)

| Ưu tiên | Hạng mục | Tác động |
| :--- | :--- | :--- |
| **P0** | Bật `latexMode="svg-foreign-object"` mặc định từ `SlideCoreRendererShell` & `BookCoreRendererShell` (kèm CSS `.dv-katex` + đảm bảo `katex.min.css` luôn load + sửa kích thước động cho `<foreignObject>`). | Giải quyết tận gốc thiếu công thức LaTeX toàn hệ thống. |
| **P0** | Sửa 6 lỗi hình học/cắt chữ hiển nhiên từ ảnh thực tế: **`GeometryCanvas`** (auto-fit tọa độ), **`ElectricCircuit`** (vẽ ký hiệu thật + ngắt dây), **`RayOpticsBench`** (thấu kính/mũi tên/nhãn `F, F', O, AB, A'B'`), **`ForceVector`** (không đâm xuyên chữ `m` + `\vec{F}`), **`EnergyProfile`** (đường gióng `E_a`, `ΔH`), **`StepDerivationBoard`** (KaTeX + ăn đúng accent theme). | Nâng ngay 6 hình tệ nhất lên chuẩn sách/slide học thuật. |
| **P1** | Thay `<text>` thô bằng `<SvgMathLabel>` cho các component còn lại có công thức (12+ component Math/Phys/Chem/Stats); sửa các prop bị rớt (`curve.label`, `series.label`, `atom.charge`, `edge.weight`); thêm syntax highlight cho 3 component `Code*`. | Đạt chuẩn học thuật đồng đều trên 48/48. |
| **P1** | Chuẩn hóa toàn bộ 45 SVG sang `CoreSvgCanvas` / `SvgFrame` (tôn trọng `minSvgLabelPx`, `tabular-nums`, grid/ticks/arrowheads) và bổ sung kiểm tra hình ảnh tự động cho cả `Domains`. | Chấm dứt hoàn toàn cảm giác "wireframe làm cho có". |
