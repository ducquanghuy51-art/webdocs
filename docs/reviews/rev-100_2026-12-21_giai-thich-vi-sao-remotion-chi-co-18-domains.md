# Báo cáo Giải thích `rev-100`: Vì sao `Remotion Studio` Chỉ Hiển thị `18` Domains (Trong khi `SlideKit` & `MDX-Book` Có `48`)?

- **Ngày báo cáo:** 2026-12-21
- **Phạm vi:** `remotion-studio` (`src/lib/domains/`, `src/app/showcase/registry.tsx`, `src/App.tsx`) đối chiếu với `slidekit-studio`, `mdx-book-studio` và `@webdocs/domain-visuals` (`catalog.ts`)
- **Tiền nhiệm (Trước đó):** [rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md](rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-076_2026-12-21_tai-cau-truc-triet-de-48-domains-remotion.md](../plans/plan-076_2026-12-21_tai-cau-truc-triet-de-48-domains-remotion.md)

---

## 1. Câu trả lời Ngắn gọn

**`Remotion Studio` THỰC TẾ ĐÃ XÂY ĐỦ `48/48` file `Video*.tsx` trên ổ đĩa** và đã export đủ `48/48` tại `src/lib/domains/index.ts`!

Lý do trên giao diện web chỉ hiện **`18`** (còn thiếu **`30`**) **không phải vì chưa viết component**, mà vì **lỗi lệch kiến trúc nguồn dữ liệu trong `App.tsx`**:

- **`SlideKit`** (`CatalogApp.tsx:264,536,814`) và **`MDX-Book`** (`BookStudioApp.tsx:102-107,389,1201`) **duyệt trực tiếp** `DOMAIN_CATALOG_METADATA` (48 mục). Hễ thêm domain vào `domain-visuals/src/catalog.ts` là UI tự động lên đủ `48/48`.
- **`Remotion`** (`App.tsx:520-522,732-742`) lại **KHÔNG đọc trực tiếp từ `DOMAIN_CATALOG_METADATA`**, mà **lọc ngược từ mảng thủ công `SHOWCASE_ITEMS`** trong `src/app/showcase/registry.tsx` (file đơn dài ~20.873 dòng). Mảng này mới đăng ký thủ công **18/48** mục!

---

## 2. Bảng Đối chiếu Chính xác Theo Từng Môn học

| Nhóm | `DOMAIN_CATALOG_METADATA` | File `Video*.tsx` có sẵn | Đã khai báo trong `SHOWCASE_ITEMS` | **Thiếu trên UI** |
| :--- | ---: | ---: | ---: | ---: |
| **`math`** | 12 | 12 | 5 | **7** |
| **`charts`** | 13 | 13 | 6 | **7** |
| **`physics`** | 10 | 10 | 4 | **6** |
| **`chemistry`** | 10 | 10 | 3 | **7** |
| **`code`** | 3 | 3 | **0** | **3** |
| **Tổng cộng** | **48** | **48** | **18** | **30** |

> **Lưu ý kiến trúc quan trọng:** Cả `48/48` file `Video*.tsx` đều là thin wrapper bọc `<BaseView>` từ `@webdocs/domain-visuals/<subject>` cùng `useResolvedVideoDomainContext` (chưa đi qua `VideoCoreRendererShell` như `Slide*`/`Book*`). Vì vậy, khi sửa LaTeX/thẩm mỹ ở `@webdocs/domain-visuals` (theo `rev-099`), cả **48/48** component của **cả 3 studio** sẽ cùng được nâng cấp đồng loạt!

---

## 3. Danh sách Đầy đủ `18` Mục Đang Hiện & `30` Mục Bị Bỏ Sót

### 18 mục ĐÃ CÓ trong `SHOWCASE_ITEMS` (`registry.tsx:5-22, 20208-20590`)
- **`math` (5):** `VideoVariationTable`, `VideoUnitCircle`, `VideoRiemannSum`, `VideoStepDerivationBoard`, `VideoVectorField2D`
- **`charts` (6):** `VideoBoxPlot`, `VideoConfidenceIntervalPlot`, `VideoHypothesisTestStage`, `VideoDiscretePMFChart`, `VideoSummaryStatsPanel`, `VideoContingencyTable`
- **`physics` (4):** `VideoEnergyLevel`, `VideoWaveInterference`, `VideoSpringOscillator`, `VideoCollisionTrack`
- **`chemistry` (3):** `VideoBohrAtom`, `VideoPhaseDiagramPT`, `VideoReactionKineticsPlot`
- **`code` (0):** *(chưa có mục nào)*

### 30 mục ĐÃ CÓ FILE `.tsx` NHƯNG THIẾU TRONG UI (`registry.tsx`)
1. **`math` (7 thiếu):** `VideoSignTable`, `VideoNumberLine`, `VideoCoordinatePlane`, `VideoGeometryCanvas`, `VideoGraphCanvas`, `VideoProbabilityTree`, `VideoVennProbability`.
2. **`charts` (7 thiếu):** `VideoHistogram`, `VideoScatterRegression`, `VideoBarChart`, `VideoLineChart`, `VideoHeatmapMatrix`, `VideoRadarChart`, `VideoPieDonutChart`.
3. **`physics` (6 thiếu):** `VideoForceVector`, `VideoElectricCircuit`, `VideoRayOpticsBench`, `VideoThermoCycleDiagram`, `VideoPhasorDiagram`, `VideoNuclearDecayCurve`.
4. **`chemistry` (7 thiếu):** `VideoOrbitalBox`, `VideoEnergyProfile`, `VideoPeriodicTableHighlight`, `VideoMoleculeDiagram`, `VideoTitrationBench`, `VideoElectrochemicalCell`, `VideoHessCycleDiagram`.
5. **`code` (3 thiếu):** `VideoCodeWindow`, `VideoCodeDiff`, `VideoTraceTable`.

---

## 4. Vì sao Có Tình Trạng Lệch Này? (Lịch sử Kỹ thuật)

1. Trước khi hợp nhất `@webdocs/domain-visuals`, `remotion-studio` đã có sẵn các component **Remotion-native** (ví dụ `CalcCoordinatePlane`, `StatHistogram`, `MechForceVector`, `CodeWindow`, ...) nằm trong `SHOWCASE_ITEMS`.
2. Khi bổ sung `48` canonical `Video*.tsx` theo từng đợt Wave:
   - Đợt đầu chỉ thêm thủ công **4** mục (`VideoVariationTable`, `VideoEnergyLevel`, `VideoBohrAtom`, `VideoBoxPlot`) vào `registry.tsx`.
   - Đợt Wave 3 thêm thủ công **14** mục (`5 charts + 4 math + 3 physics + 2 chemistry` → tổng **18**).
   - Toàn bộ các mục còn trùng tên gần với bản native + toàn bộ **8 mục Wave 4** (`ProbabilityTree`, `VennProbability`, `PhasorDiagram`, `NuclearDecayCurve`, `HessCycleDiagram`, `HeatmapMatrix`, `RadarChart`, `PieDonutChart`) **chưa bao giờ được thêm vào `SHOWCASE_ITEMS`**.
3. Sau `plan-075`, Sidebar của `Remotion` đã chuyển sang đếm động trung thực (`18`), nhưng **Overview** (`App.tsx:665,704`) vẫn đọc `DOMAIN_CATALOG_METADATA.length` (`48`).

---

## 5. Cách Khắc phục Triệt để & Gọn Nhất (Không Phải Viết Tay 30 Object)

- **Cách A (Khuyến nghị — 100% tự động đồng bộ như `SlideKit` & `MDX-Book`):**
  Trong `remotion-studio/src/app/showcase/registry.tsx` (hoặc `App.tsx`), **tự động sinh entry Showcase** cho mọi phần tử trong `DOMAIN_CATALOG_METADATA` chưa có mặt trong `SHOWCASE_ITEMS`, tra component trực tiếp từ `src/lib/domains/index.ts` (`Domains['Video' + item.baseName]`), lấy sẵn `defaultProps`, `props`, `titleVi`, `descriptionVi` từ `catalog.ts`.
  → Lập tức hiện đủ **`48/48` (`math: 12, charts: 13, physics: 10, chemistry: 10, code: 3`)**, xóa vĩnh viễn nợ đồng bộ về sau!
- Đồng thời sửa chú thích cũ `"26 Video*"` ở `remotion-studio/src/lib/domains/index.ts:1` thành `"48 Video*"`.
