# Kế hoạch `plan-028`: Chuẩn hóa Triệt để Ngăn `domains/` trên Toàn bộ `js-interface-packages`

- **Ngày tạo:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành (đủ GĐ 1–5)
- **Phạm vi:** `js-interface-packages` (`@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs` (kiểm chứng tích hợp), `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_cau-truc-va-cu-phap-chuan-thu-vien-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) · [plan-027](plan-027_2026-12-15_chuan-hoa-triet-de-ngan-primitives-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** *(cập nhật sau khi hoàn thành GĐ 5)*

> Kế hoạch này xử lý triệt để các điểm lệch pha đã chỉ ra tại Mục `## 5`, `### 5C` và `### 5D` của `rev-015`: thống nhất quy ước đặt tên theo tiền tố phương tiện (**`Slide*` | `Video*` | `Book*`**, thay thế hoàn toàn `Domain*` và bare `*View` ở tầng Studio) và đồng bộ 100% cấu trúc thư mục `src/lib/domains/` trên cả 3 Studio.

---

## 1. Mục tiêu & Nguyên tắc Bất biến

### 1.1. Quy ước đặt tên thống nhất theo tầng

- **Lõi dùng chung (`@webdocs/domain-visuals`):** giữ tên chuẩn `<Name>View` (26 component, ví dụ `VariationTableView`, `ForceVectorView`, `BohrAtomView`, `BoxPlotView`, `CodeWindowView`).
- **`slidekit-studio`:** **`Slide<Name>`** (26 component React, ví dụ `SlideVariationTable`).
- **`remotion-studio`:** **`Video<Name>`** (26 component React dùng `useMotionProgress` + theme bridge, ví dụ `VideoVariationTable` — **xóa hoàn toàn tệp nguyên khối `domainVisuals.tsx` và tiền tố `Domain*` / bare `*View` ở tầng Studio**).
- **`mdx-book-studio`:** **`Book<Name>`** (26 component React độc lập tương đương `Slide*` và `Video*`, ví dụ `BookVariationTable`). Riêng `DomainFigureView` chỉ giữ vai trò bộ điều phối JSON cho compiler MDX đọc thẻ `<DomainFigure>`, đặt gọn trong `src/lib/domains/dispatcher/domain-figure-view.tsx` và vẫn export qua `src/lib/index.ts` để `fastdocs` (`mdx-books/reader`) không đứt gãy.

### 1.2. Cấu trúc thư mục chuẩn `src/lib/domains/` trên cả 3 Studio

Gốc `src/lib/domains/` trên cả 3 Studio chỉ còn duy nhất `index.ts` *(cộng `dist/` nếu build workspace)* và các thư mục con chuẩn:

```text
src/lib/domains/
├── index.ts          # Barrel duy nhất ở gốc: xuất khẩu 5 namespace môn học (+ dispatcher/native nếu có)
├── math/             # BẮT BUỘC (6): *VariationTable, *SignTable, *NumberLine, *CoordinatePlane, *GeometryCanvas, *GraphCanvas
├── physics/          # BẮT BUỘC (5): *ForceVector, *ElectricCircuit, *EnergyLevel, *RayOpticsBench, *ThermoCycleDiagram
├── chemistry/        # BẮT BUỘC (7): *BohrAtom, *OrbitalBox, *EnergyProfile, *PeriodicTableHighlight, *MoleculeDiagram, *TitrationBench, *ElectrochemicalCell
├── charts/           # BẮT BUỘC (5): *BoxPlot, *Histogram, *ScatterRegression, *BarChart, *LineChart
├── code/             # BẮT BUỘC (3): *CodeWindow, *CodeDiff, *TraceTable
├── shared/           # Tùy chọn (slidekit): theme.ts
├── dispatcher/       # Tùy chọn (mdx-book): domain-figure-view.tsx (bộ điều phối JSON cho MDX)
└── native/           # Tùy chọn (remotion): các component animation frame-by-frame đặc thù video
```

### 1.3. Nguyên tắc kỹ thuật bắt buộc

1. **Khóa `Wave 3 Consistency Lock` của `remotion-studio`:** tuyệt đối không dùng `export *` trong `src/lib/domains/index.ts` hay `src/lib/domains/{math,physics,chemistry,charts,code}/index.ts`; mọi xuất khẩu đều dùng named export tường minh.
2. **Bảo toàn alias `@lib/{math,physics,chemistry,charts,code}` trong `remotion-studio`:** giữ nguyên khả năng import từ `@lib/*` (trong `tsconfig.json`, `vite.config.ts`, `scripts/build-libs.mjs`) để 224 caller native hiện hữu không bị gãy khi tổ chức lại `native/` và bổ sung 26 `Video*`.
3. **Không phá vỡ tích hợp `fastdocs`:** `fastdocs` không import trực tiếp `domains/`; chỉ dùng `DomainFigureView` qua `mdx-books/reader` (`src/lib/index.ts`). Phải giữ export `DomainFigureView` từ `src/lib/index.ts` của `mdx-book-studio` và chạy `npx.cmd tsc --noEmit` ở `fastdocs` để xác nhận.

---

## 2. Bảng Ánh xạ 26 Component Miền & Hiện trạng Ảnh hưởng

### 2.1. Bảng ánh xạ đối xứng 26 Component Miền (`<Name>View` → `Slide*` | `Video*` | `Book*`)

| Thư mục (`src/lib/domains/`) | `@webdocs/domain-visuals` | `slidekit-studio` (`Slide*`) | `remotion-studio` (`Video*`) | `mdx-book-studio` (`Book*`) |
| :--- | :--- | :--- | :--- | :--- |
| `math/` (6) | `VariationTableView` | `SlideVariationTable` | `VideoVariationTable` | `BookVariationTable` |
| `math/` | `SignTableView` | `SlideSignTable` | `VideoSignTable` | `BookSignTable` |
| `math/` | `NumberLineView` | `SlideNumberLine` | `VideoNumberLine` | `BookNumberLine` |
| `math/` | `CoordinatePlaneView` | `SlideCoordinatePlane` | `VideoCoordinatePlane` | `BookCoordinatePlane` |
| `math/` | `GeometryCanvasView` | `SlideGeometryCanvas` | `VideoGeometryCanvas` | `BookGeometryCanvas` |
| `math/` | `GraphCanvasView` | `SlideGraphCanvas` | `VideoGraphCanvas` | `BookGraphCanvas` |
| `physics/` (5) | `ForceVectorView` | `SlideForceVector` | `VideoForceVector` | `BookForceVector` |
| `physics/` | `ElectricCircuitView` | `SlideElectricCircuit` | `VideoElectricCircuit` | `BookElectricCircuit` |
| `physics/` | `EnergyLevelView` | `SlideEnergyLevel` | `VideoEnergyLevel` | `BookEnergyLevel` |
| `physics/` | `RayOpticsBenchView` | `SlideRayOpticsBench` | `VideoRayOpticsBench` | `BookRayOpticsBench` |
| `physics/` | `ThermoCycleDiagramView` | `SlideThermoCycleDiagram` | `VideoThermoCycleDiagram` | `BookThermoCycleDiagram` |
| `chemistry/` (7) | `BohrAtomView` | `SlideBohrAtom` | `VideoBohrAtom` | `BookBohrAtom` |
| `chemistry/` | `OrbitalBoxView` | `SlideOrbitalBox` | `VideoOrbitalBox` | `BookOrbitalBox` |
| `chemistry/` | `EnergyProfileView` | `SlideEnergyProfile` | `VideoEnergyProfile` | `BookEnergyProfile` |
| `chemistry/` | `PeriodicTableHighlightView` | `SlidePeriodicTableHighlight` | `VideoPeriodicTableHighlight` | `BookPeriodicTableHighlight` |
| `chemistry/` | `MoleculeDiagramView` | `SlideMoleculeDiagram` | `VideoMoleculeDiagram` | `BookMoleculeDiagram` |
| `chemistry/` | `TitrationBenchView` | `SlideTitrationBench` | `VideoTitrationBench` | `BookTitrationBench` |
| `chemistry/` | `ElectrochemicalCellView` | `SlideElectrochemicalCell` | `VideoElectrochemicalCell` | `BookElectrochemicalCell` |
| `charts/` (5) | `BoxPlotView` | `SlideBoxPlot` | `VideoBoxPlot` | `BookBoxPlot` |
| `charts/` | `HistogramView` | `SlideHistogram` | `VideoHistogram` | `BookHistogram` |
| `charts/` | `ScatterRegressionView` | `SlideScatterRegression` | `VideoScatterRegression` | `BookScatterRegression` |
| `charts/` | `BarChartView` | `SlideBarChart` | `VideoBarChart` | `BookBarChart` |
| `charts/` | `LineChartView` | `SlideLineChart` | `VideoLineChart` | `BookLineChart` |
| `code/` (3) | `CodeWindowView` | `SlideCodeWindow` | `VideoCodeWindow` | `BookCodeWindow` |
| `code/` | `CodeDiffView` | `SlideCodeDiff` | `VideoCodeDiff` | `BookCodeDiff` |
| `code/` | `TraceTableView` | `SlideTraceTable` | `VideoTraceTable` | `BookTraceTable` |

### 2.2. Hiện trạng & Phạm vi ảnh hưởng đo được trước khi triển khai

| Dự án | Hiện trạng `src/lib/domains/` | Caller ngoài `domains/` |
| :--- | :--- | :--- |
| **`slidekit-studio`** | `index.ts`, `theme.ts`, 5 thư mục môn học đang xuất 26 bare `*View` | **22 caller** (`6x chemistry`, `6x physics`, `3x code`, `3x math`, `2x ./domains`, `1x ../../domains`, `1x tests`) |
| **`remotion-studio`** | `index.ts`, `domainVisuals.tsx` (nguyên khối 26 `*View`), `native/`, 5 thư mục môn học (156 file native build thành `@lib/*`) | **227 caller** (`140x @lib/math`, `29x @lib/physics`, `22x @lib/charts`, `19x @lib/chemistry`, `14x @lib/code`, `2x domainVisuals`, `1x ./domains/index`) |
| **`mdx-book-studio`** | `index.ts`, `domain-figure-view.tsx`, 5 thư mục môn học đang xuất 26 bare `*View` | **3 caller** nội bộ (+ `fastdocs` gọi `DomainFigureView` qua `mdx-books/reader`) |
| **`fastdocs`** | — | **0 import trực tiếp** `domains/` (dùng `DomainFigureView` qua `mdx-books/reader`) |

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1 — Chuẩn hóa `slidekit-studio/src/lib/domains/` (`Slide*` + `shared/theme.ts`)

- [x] Di chuyển `js-interface-packages/slidekit-studio/src/lib/domains/theme.ts` → `src/lib/domains/shared/theme.ts` (xóa tệp gốc `theme.ts`).
- [x] Đổi tên toàn bộ 26 wrapper `*View` → `Slide<Name>` (kèm type `Slide<Name>Props`) trong `src/lib/domains/{math,physics,chemistry,charts,code}/index.tsx` và trỏ import theme sang `../shared/theme`.
- [x] Cập nhật `src/lib/domains/index.ts`, `src/lib/index.ts` và `src/lib/slide/mdx/mdx-components.tsx` xuất 26 `Slide*` (không còn bare `*View` ở tầng Studio).
- [x] Cập nhật toàn bộ 22 caller (`examples/`, `src/app/`, `tests/`) sang dùng `Slide*` và cập nhật bộ test tương ứng.
- [x] Kiểm chứng đạt trong `js-interface-packages/slidekit-studio`:
  - `npm.cmd run lint`
  - `npm.cmd test`
  - `npm.cmd run verify:lib`
  - `npm.cmd run build`

### Giai đoạn 2 — Chuẩn hóa `mdx-book-studio/src/lib/domains/` (`Book*` + `dispatcher/domain-figure-view.tsx`)

- [x] Di chuyển `js-interface-packages/mdx-book-studio/src/lib/domains/domain-figure-view.tsx` → `src/lib/domains/dispatcher/domain-figure-view.tsx` (xóa tệp gốc `domain-figure-view.tsx`).
- [x] Đổi tên toàn bộ 26 wrapper `*View` → `Book<Name>` (kèm type `Book<Name>Props`) trong `src/lib/domains/{math,physics,chemistry,charts,code}/index.tsx`.
- [x] Cập nhật `src/lib/domains/index.ts` và `src/lib/index.ts` (export đủ 26 `Book*` và giữ export `DomainFigureView` từ `./domains/dispatcher/domain-figure-view` để `fastdocs` không đứt gãy).
- [x] Cập nhật 3 caller nội bộ và các test của `mdx-book-studio`.
- [x] Kiểm chứng đạt trong `js-interface-packages/mdx-book-studio` và `fastdocs`:
  - `mdx-book-studio`: `npx.cmd tsc --noEmit`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd run build:lib`
  - `fastdocs`: `npx.cmd tsc --noEmit`

### Giai đoạn 3 — Chuẩn hóa `remotion-studio/src/lib/domains/` (Giải thể `domainVisuals.tsx`, phân tán 26 `Video*`, cô lập `native/`)

- [x] Giải thể tệp nguyên khối `js-interface-packages/remotion-studio/src/lib/domains/domainVisuals.tsx`; tạo 26 `Video<Name>` (dùng `useSafeFrame` + `useVideoTheme` + theme bridge, kèm `Video<Name>Props`) đặt trực tiếp vào `src/lib/domains/{math,physics,chemistry,charts,code}/` (`Video<Name>.tsx` + `videoShared.ts` và re-export tường minh trong `index.ts` của từng môn, **không dùng `export *`**).
- [x] Tổ chức gọn các component native frame-by-frame trong `domains/native/` (giữ nguyên re-export qua `@lib/{math,physics,chemistry,charts,code}` trong `tsconfig.json`, `vite.config.ts`, `scripts/build-libs.mjs` để 224 caller native không bị gãy).
- [x] Xóa `src/lib/domains/domainVisuals.tsx`; cập nhật `src/lib/domains/index.ts` và `src/lib/index.ts` xuất đủ 26 `Video*` bằng named export tường minh.
- [x] Cập nhật toàn bộ caller của `domainVisuals` / `./domains/index` và cập nhật `tests/lib/domains/domainVisuals.test.tsx` (chuyển sang kiểm tra 26 `Video*`).
- [x] Kiểm chứng đạt trong `js-interface-packages/remotion-studio`:
  - `npm.cmd run build:libs`
  - `npm.cmd run lint`
  - `npm.cmd test`
  - `npm.cmd run build`

### Giai đoạn 4 — Kiểm toán Đối xứng Chéo 3 Studio & Xóa sạch Dư âm Legacy

- [x] Kiểm tra chéo xác nhận cả 3 Studio đều có đúng 5/5 thư mục môn học (`math`, `physics`, `chemistry`, `charts`, `code`), mỗi thư mục xuất đủ số lượng chuẩn (`6`, `5`, `7`, `5`, `3` = 26 component `Slide*` | `Video*` | `Book*`).
- [x] Xác nhận gốc `src/lib/domains/` trên cả 3 Studio chỉ còn `index.ts` (+ `dist/` nếu build) và các thư mục con chuẩn (`shared/`, `dispatcher/`, `native/` không chứa tệp lạc `theme.ts`, `domainVisuals.tsx`, `domain-figure-view.tsx`).
- [x] Xác nhận 0 tiền tố `Domain*` lạc (ngoài `DomainFigureView` trong `mdx-book/domains/dispatcher/`) và 0 bare `*View` còn xuất khẩu ở tầng Studio.
- [x] Rà soát `examples/`, `src/app/showcase/`, `tests/` trên cả 3 Studio đảm bảo không còn import đường dẫn/ký hiệu cũ.

### Giai đoạn 5 — Khóa Kiến trúc vào `verify-interface-symmetry.mjs`, Cập nhật `guide-004` & Nghiệm thu Toàn hệ thống

- [x] Cập nhật `scripts/verify-interface-symmetry.mjs`:
  - Điều chỉnh Mục 5 (`COMPUTE_VISUAL_CONTRACT`) để kiểm tra đúng 26 `Slide*` / `Video*` / `Book*` tại tầng Studio (thay vì bare `*View`) và giữ `<Name>View` tại `@webdocs/domain-visuals`.
  - Bổ sung **Mục 9 — Khóa cấu trúc & đặt tên ngăn `domains/`**: kiểm tra đủ 5/5 thư mục môn học (`math`, `physics`, `chemistry`, `charts`, `code`), gốc `domains/` chỉ có `index.ts` + thư mục con hợp lệ, đủ 26/26 `Slide*` | `Video*` | `Book*`, cấm `domainVisuals.tsx` và `Domain*` lạc.
- [x] Bổ sung mục `### 3.1E` về chuẩn cấu trúc & đặt tên ngăn `domains/` vào `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-chuan-thu-vien-interface.md` (`guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`).
- [x] Chạy nghiệm thu toàn hệ thống:
  - `node scripts/verify-interface-symmetry.mjs` (đạt 9/9 mục, exit `0`).
  - `npx.cmd tsc --noEmit` trên cả 6 dự án (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`) đều pass 0 lỗi.
- [x] Đánh dấu hoàn thành các GĐ trong `plan-028`, cập nhật `docs/plans/README.md` và `Kế nhiệm` ở `rev-015` / `plan-028`.

---

## 4. Rủi ro & Cách Phòng tránh

| Rủi ro | Cách phòng tránh |
| :--- | :--- |
| **Gãy `Wave 3 Consistency Lock` của `remotion-studio`** | Tuyệt đối không dùng `export *` trong `src/lib/domains/index.ts` và `domains/{math,physics,chemistry,charts,code}/index.ts`; dùng named export tường minh. |
| **Đứt gãy 224 caller `@lib/{math,physics,chemistry,charts,code}` trong `remotion-studio`** | Giữ nguyên điểm vào `@lib/{math,physics,chemistry,charts,code}` trong `tsconfig.json`, `vite.config.ts`, `scripts/build-libs.mjs`; chỉ bổ sung 26 `Video*` vào 5 môn học và sắp xếp gọn phần native. |
| **Đứt gãy `fastdocs` khi dời `domain-figure-view.tsx`** | Giữ nguyên export `DomainFigureView` từ `mdx-book-studio/src/lib/index.ts` trỏ sang `./domains/dispatcher/domain-figure-view`; chạy `npx.cmd tsc --noEmit` ở `fastdocs` ngay sau GĐ 2. |
| **Codemod regex ăn nhầm template string (như `showcase/registry.tsx`)** | Khi sửa import hàng loạt, chỉ khớp `import\s*\{[^}]+\}\s*from\s*'...'`, tuyệt đối không dùng `[\s\S]*?`. |
| **Lỗi ExecutionPolicy trên Windows PowerShell 5.1** | Luôn dùng `npm.cmd` và `npx.cmd` thay cho `npm` / `npx`. |
