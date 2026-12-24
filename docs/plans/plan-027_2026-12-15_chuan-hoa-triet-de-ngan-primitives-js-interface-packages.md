# Kế hoạch `plan-027`: Chuẩn hóa Triệt để Ngăn `primitives/` trên Toàn bộ `js-interface-packages`

- **Ngày lập:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành *(GĐ 1–5)*
- **Phạm vi:** `js-interface-packages` (`mdx-book-studio`, `remotion-studio`, `slidekit-studio`), `fastdocs` *(kiểm tra tích hợp)*, `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) *(Mục `## 4`, `### 4B`)* · [plan-026](plan-026_2026-12-15_chuan-hoa-triet-de-ngan-layouts-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** *(dự kiến chuẩn hóa Ngăn 4–6 hoặc tái đánh giá `rev-016`)*

---

## 1. Mục tiêu & Nguyên tắc Bất biến

Giải quyết triệt để toàn bộ 4 điểm lệch pha (`### 4B`) của Ngăn 3 (`src/lib/primitives/`) trong [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md), dựa trên **3 nguyên tắc bất biến**:

1. **Atomic, Domain-Agnostic Content Primitives (5 nhóm cốt lõi bắt buộc):** Cả 3 Studio phải có đủ **5 thư mục cốt lõi** trong `src/lib/primitives/`: `typography/`, `code/`, `surfaces/`, `overlays/`, `media/`.
2. **Xóa sạch trùng lặp & tệp rời rạc ở gốc `primitives/`:**
   - Xóa 4 tệp trùng lặp ở gốc `slidekit-studio/src/lib/primitives/` (`CodeBlock.tsx`, `DiagramFrame.tsx`, `MathBlock.tsx`, `StepItem.tsx`), giải thể tên gây nhầm `primitives/core/`, gom 4 tệp metadata (`registry.ts`, `tokens.ts`, `types.ts`, `utils.ts`) vào `primitives/shared/`.
   - Dời 3 tệp gốc `VideoTypography.tsx`, `VideoSurfaceCard.tsx`, `VideoCallout.tsx` của `remotion-studio` và 7 tệp phẳng của `mdx-book-studio` vào đúng thư mục con chuẩn.
3. **Phụ thuộc sạch & Không tạo thư mục rỗng:** Cho phép nhóm mở rộng theo đặc thù phương tiện (`effects/`, `animation/`, `diagrams/`, `data/`, `signatures/`, `shared/`), cấm tạo thư mục rỗng và **cấm** `primitives/index.ts` re-export ngược từ `domains/`, `compute/`, `slide/ | video/ | book/`.

### Cây thư mục chuẩn mục tiêu cho `src/lib/primitives/`

```text
src/lib/primitives/
├── index.ts          # Barrel: chỉ export nội bộ primitives/, cấm re-export Ngăn 4–6
├── typography/       # BẮT BUỘC: Chữ, công thức Toán/LaTeX, inline formatting
├── code/             # BẮT BUỘC: Hiển thị mã nguồn, diff, terminal
├── surfaces/         # BẮT BUỘC: Vật liệu bề mặt, khung thẻ, kính mờ, viền kỹ thuật
├── overlays/         # BẮT BUỘC: Callout, chú thích, title card, trích dẫn, chỉ bước
├── media/            # BẮT BUỘC: Ảnh, audio, video player, simulation, device/mask frame
├── effects/          # Tùy chọn (remotion, slidekit): Spotlight, particles, backdrops, camera
├── animation/        # Tùy chọn (slidekit): KineticText, MotionBlock, SvgPathDraw
├── diagrams/         # Tùy chọn (slidekit): SmartArt/Keynote diagrams thuần
├── data/             # Tùy chọn (slidekit): KPI tiles, benchmark bars, data tables
├── signatures/       # Tùy chọn (slidekit): Signature showcase components
└── shared/           # Tùy chọn (slidekit): registry, tokens, types, utils nội bộ primitives/
```

---

## 2. Hiện trạng & Số liệu Tác động (Đo thực tế sau `plan-025` & `plan-026`)

| Dự án | Số file `primitives/` hiện tại | Số callers ngoài `primitives/` | Vi phạm / Điểm thiếu trọng yếu |
| --- | :---: | :---: | --- |
| **`mdx-book-studio`** | 8 file *(phẳng toàn bộ)* | 11 | Chưa chia thư mục con; thiếu `surfaces/` và `overlays/`. |
| **`remotion-studio`** | 36 file *(`typography/`, `surfaces/`, `effects/`, `overlays/`, 3 file `Video*.tsx` ở gốc)* | 288 *(287 `@lib/primitives`)* | 3 tệp `Video*.tsx` nằm rời ở gốc; thiếu `code/` và `media/`. |
| **`slidekit-studio`** | 56 file *(`core/`, `data/`, `diagrams/`, `media/`, `signatures/`, `animation/` + 8 file gốc)* | 92 | 4 tệp trùng lặp ở gốc (`CodeBlock`, `DiagramFrame`, `MathBlock`, `StepItem`); `primitives/core/` trùng tên Ngăn 1; 4 tệp metadata rời ở gốc. |

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1: Chuẩn hóa `mdx-book-studio/src/lib/primitives/` (8 file → 5 nhóm cốt lõi) — ✅ Hoàn thành

- [x] **1.1. Phân bổ 7 tệp hiện có vào thư mục chuẩn:**
  - `render-inline.tsx` → `src/lib/primitives/typography/render-inline.tsx` (+ `index.ts`).
  - `code-view.tsx` → `src/lib/primitives/code/code-view.tsx` (+ `index.ts`).
  - `book-image.tsx`, `audio-view.tsx`, `video-view.tsx`, `video-player.tsx`, `simulation-view.tsx` → `src/lib/primitives/media/` (+ `index.ts`).
- [x] **1.2. Bổ sung 2 nhóm cốt lõi còn thiếu:**
  - `src/lib/primitives/surfaces/BookSurfaceCard.tsx` (+ `index.ts`) — thẻ bề mặt đọc sách thích ứng theme.
  - `src/lib/primitives/overlays/BookCallout.tsx` (+ `index.ts`) — hộp chú thích/nhấn mạnh ngữ nghĩa cho sách.
- [x] **1.3. Cập nhật `primitives/index.ts`, `src/lib/index.ts`, 11 callers & tests:**
  - Xóa 7 tệp cũ ở gốc `primitives/`; cập nhật callers trong `book/flow/`, `book/`, `tests/`.
- **Nghiệm thu GĐ 1:**
  - `cd d:\webdocs\js-interface-packages\mdx-book-studio; npx.cmd tsc --noEmit; npm.cmd run build; npm.cmd run build:lib` (và các test liên quan) đạt 100%; `fastdocs` `tsc --noEmit` đạt 0 lỗi.

---

### Giai đoạn 2: Chuẩn hóa `remotion-studio/src/lib/primitives/` (36 file → 5 nhóm cốt lõi + `effects/`) — ✅ Hoàn thành

- [x] **2.1. Dời 3 tệp rời ở gốc vào thư mục chuẩn:**
  - `VideoTypography.tsx` → `src/lib/primitives/typography/VideoTypography.tsx` (export qua `typography/index.ts`).
  - `VideoSurfaceCard.tsx` → `src/lib/primitives/surfaces/VideoSurfaceCard.tsx` (export qua `surfaces/index.ts`).
  - `VideoCallout.tsx` → `src/lib/primitives/overlays/VideoCallout.tsx` (export qua `overlays/index.ts`).
- [x] **2.2. Bổ sung 2 nhóm cốt lõi còn thiếu:**
  - `src/lib/primitives/code/CodeSnippet.tsx` (+ `index.ts`) — khối mã nguồn nguyên tử dùng chung cho video.
  - `src/lib/primitives/media/MediaFrame.tsx` (+ `index.ts`) — khung media/ảnh nguyên tử dùng chung cho video.
- [x] **2.3. Chuẩn hóa `primitives/index.ts` dùng named exports tường minh (0 `export *`):**
  - Cập nhật `primitives/index.ts` (giữ nguyên 100% API cho 287 callers `@lib/primitives` và `scripts/build-libs.mjs`).
- **Nghiệm thu GĐ 2:**
  - `cd d:\webdocs\js-interface-packages\remotion-studio; npm.cmd run build:libs; npm.cmd run lint; npm.cmd test; npm.cmd run build` đạt 100%.

---

### Giai đoạn 3: Chuẩn hóa `slidekit-studio/src/lib/primitives/` (56 file → xóa trùng lặp & giải thể `primitives/core/`) — ✅ Hoàn thành

- [x] **3.1. Xóa 4 tệp trùng lặp ở gốc `src/lib/primitives/`:**
  - Xóa `CodeBlock.tsx`, `DiagramFrame.tsx`, `MathBlock.tsx`, `StepItem.tsx` ở gốc `primitives/` (cập nhật 6 callers đang trỏ `./primitives/MathBlock` & `./primitives/DiagramFrame` sang vị trí chuẩn).
- [x] **3.2. Giải thể `primitives/core/` và phân bổ về 5 nhóm cốt lõi + `effects/`:**
  - `typography/`: `MathBlock.tsx`, `EquationDerivation.tsx` (+ `index.ts`).
  - `code/`: `CodeBlock.tsx`, `DiffCodeBlock.tsx`, `TerminalBlock.tsx` (+ `index.ts`).
  - `surfaces/`: `DiagramFrame.tsx`, `LiquidGlassPanel.tsx`, `BlueprintSpecSheet.tsx`, `EditorialTheoremCard.tsx` (+ `index.ts`).
  - `overlays/`: `CalloutBox.tsx`, `QuotePullBlock.tsx`, `FootnoteReferenceBar.tsx`, `StepItem.tsx`, `SumiInkAnnotation.tsx` (+ `index.ts`).
  - `effects/`: `FocusSpotlightLens.tsx` (+ `index.ts`).
  - `media/`: giữ `MediaMaskFrame.tsx`, `DeviceMockupFrame.tsx`, `BeforeAfterCompare.tsx`.
  - `signatures/`: giữ `ArchitectureNodeCanvas.tsx`, `BentoShowcaseGrid.tsx`, `LiveFormulaInspector.tsx`, `MarginaliaLayout.tsx`.
  - `shared/`: gom `registry.ts`, `tokens.ts`, `types.ts`, `utils.ts` (+ `index.ts`).
  - Giữ `animation/`, `diagrams/`, `data/` gọn sạch; xóa thư mục `primitives/core/`.
- [x] **3.3. Cập nhật `primitives/index.ts`, `src/lib/index.ts` & 92 callers:**
  - Bảo toàn 100% public API tại `primitives/index.ts` & `src/lib/index.ts`; cập nhật các deep imports (`registry`, `types`, `MathBlock`, `DiagramFrame`) trong `src/`, `examples/`, `tests/`.
- **Nghiệm thu GĐ 3:**
  - `cd d:\webdocs\js-interface-packages\slidekit-studio; npm.cmd run lint; npm.cmd run test; npm.cmd run verify:lib; npm.cmd run build` đạt 100%.

---

### Giai đoạn 4: Đồng bộ Chéo 5 Nhóm Primitive Cốt lõi & Kiểm toán 3 Studio — ✅ Hoàn thành

- [x] **4.1. Kiểm toán đối xứng `src/lib/primitives/` trên 3 Studio:**
  - Xác nhận cả 3 Studio đều có đủ **5/5 thư mục cốt lõi**: `typography/`, `code/`, `surfaces/`, `overlays/`, `media/`.
  - Xác nhận 0 tệp rời rạc ở gốc `primitives/` (chỉ `index.ts`, cộng `dist/` nếu build workspace), 0 thư mục rỗng, 0 tệp trùng lặp, 0 `primitives/core/`, 0 re-export ngược từ Ngăn 4–6.

---

### Giai đoạn 5: Khóa Kiến trúc Ngăn `primitives/` trong `scripts/verify-interface-symmetry.mjs` (Mục 8), Cập nhật `docs/guide/` & Nghiệm thu Toàn hệ thống — ✅ Hoàn thành

- [x] **5.1. Bổ sung Mục 8 (`Kiem tra Kien truc Ngan primitives/ & 5 Nhom Primitive Cot loi`) vào `scripts/verify-interface-symmetry.mjs`:**
  1. Bắt buộc đủ **5 thư mục cốt lõi** `{typography, code, surfaces, overlays, media}` trên cả 3 Studio.
  2. Allowlist thư mục con `{typography, code, surfaces, overlays, media, effects, animation, diagrams, data, signatures, shared, dist}`.
  3. Cấm tệp rời rạc ở gốc `primitives/` (chỉ cho phép `index.ts`), cấm thư mục rỗng, cấm `primitives/core/`.
  4. Cấm `primitives/index.ts` re-export ngược từ `domains/`, `compute/`, `slide/ | video/ | book/`.
- [x] **5.2. Cập nhật `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`:**
  - Bổ sung tiểu mục `### 3.1D. Chuẩn cấu trúc nội bộ Ngăn 3 (src/lib/primitives/)`.
- [x] **5.3. Nghiệm thu toàn hệ thống & hoàn tất tài liệu:**
  - `node d:\webdocs\scripts\verify-interface-symmetry.mjs` → **PASS 8/8 mục** (exit `0`).
  - `npx.cmd tsc --noEmit` đạt 0 lỗi trên cả **6 dự án** (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`).
  - Đánh dấu `✅` toàn bộ GĐ 1–5 trong `plan-027` và đồng bộ bảng tại [docs/plans/README.md](README.md).

---

## 4. Rủi ro & Biện pháp Kiểm soát

| Rủi ro | Mức độ | Biện pháp kiểm soát |
| --- | :---: | --- |
| **Gãy deep imports nội bộ giữa `primitives/{signatures,diagrams,data}` với `tokens`/`types`/`utils` ở `slidekit-studio`** | Trung bình | Cập nhật đồng loạt `./tokens`, `./types`, `./utils` → `../shared/tokens`, `../shared/types`, `../shared/utils` bằng script Node và kiểm chứng bằng `tsc --noEmit` + `run-tests.mjs`. |
| **Gãy `Wave 3 Consistency Lock` ở `remotion-studio` nếu `primitives/` dùng `export *`** | Thấp | Chuyển `primitives/index.ts` và các `index.ts` con mới (`code/`, `media/`) sang named exports tường minh ngay trong GĐ 2. |
| **Test đọc file theo đường dẫn cũ (`src/lib/primitives/core/*` hoặc `src/lib/primitives/video-player`)** | Thấp | Quét trước toàn bộ `tests/` ở cả 3 Studio để cập nhật đường dẫn nguồn khớp với thư mục mới. |
