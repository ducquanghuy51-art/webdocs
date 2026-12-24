# Kế hoạch `plan-026`: Chuẩn hóa Triệt để Ngăn `layouts/` trên Toàn bộ `js-interface-packages`

- **Ngày lập:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành *(GĐ 1–5)*
- **Phạm vi:** `js-interface-packages` (`slidekit-studio`, `mdx-book-studio`, `remotion-studio`), `fastdocs` *(kiểm tra tích hợp)*, `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) *(Mục `## 3`, `### 3B`, `### 3C`)* · [plan-025](plan-025_2026-12-15_chuan-hoa-triet-de-ngan-core-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** *(dự kiến chuẩn hóa Ngăn 3 `primitives/` hoặc tái đánh giá `rev-016`)*

---

## 1. Mục tiêu & Nguyên tắc Bất biến

Giải quyết triệt để toàn bộ 4 điểm lệch pha (`### 3B`) và 12 hạng mục chuẩn hóa (`### 3C`) của Ngăn 2 (`src/lib/layouts/`) trong [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md), dựa trên **3 nguyên tắc bất biến**:

1. **Pure Spatial & Flow Containers:** `src/lib/layouts/` chỉ được phép chứa **5 khung bố cục cốt lõi** (`shell/`, `split/`, `grid/`, `comparison/`, `focus/`) + `flow/` *(đặc thù luồng đọc dọc của sách)* + `math/` *(toán bố cục thuần)* + `index.ts`.
2. **Loại bỏ hoàn toàn Re-export ngược (`0 re-export`):** Xóa sạch 16 `export * from '../slide/templates/*'` và 14 `export { ... } from '../primitives'` khỏi `slidekit-studio/src/lib/layouts/index.ts`. Callers lấy từ barrel gốc `src/lib/index.ts` hoặc trực tiếp từ `primitives/`, `slide/`.
3. **Trả đúng thành phần về đúng ngăn & Khóa phụ thuộc 1 chiều:**
   - Đưa `CalloutBox` (`remotion-studio`) về `src/lib/primitives/overlays/`; đưa `LowerThird`, `TitleCard`, `StepBadge` về `src/lib/video/overlays/` và `platforms/` về `src/lib/video/platforms/`.
   - Đưa `exercise-view.tsx`, `exercise-reveal.tsx`, `solutions-tabs.tsx` (`mdx-book-studio`) về `src/lib/book/exercises/`.
   - **Không tạo thư mục rỗng** cho tính năng mà phương tiện không sử dụng (`slidekit`/`remotion` không tạo `flow/`; `mdx-book` không tạo `math/`).

### Cây thư mục chuẩn mục tiêu cho `src/lib/layouts/`

```text
src/lib/layouts/
├── index.ts          # Barrel: chỉ export nội bộ layouts/, cấm import/re-export từ Ngăn 3–6
├── shell/            # Cả 3 Studio: SlideLayoutShell / SlideFrame / BookSectionShell
├── split/            # Cả 3 Studio: SplitSlideLayout / SplitFrame / SplitBlockLayout
├── grid/             # Cả 3 Studio: GridSlideLayout / BentoGridFrame / GridBlockLayout
├── comparison/       # Cả 3 Studio: ComparisonSlideLayout / ComparisonFrame / ComparisonBlockLayout
├── focus/            # Cả 3 Studio: FocusSlideLayout / FocusInsetFrame / FocusBlockLayout
├── flow/             # mdx-book: block-view, render-blocks, statement-list
└── math/             # remotion (+ slidekit nếu cần): layoutMath
```

---

## 2. Hiện trạng & Số liệu Tác động (Đo thực tế trên Mã nguồn)

| Dự án | Số file `layouts/` hiện tại | Số callers ngoài `layouts/` | Vi phạm / Điểm thiếu trọng yếu |
| --- | :---: | :---: | --- |
| **`slidekit-studio`** | 4 file *(phẳng)* | 1 (`src/lib/index.ts`) | `index.ts` re-export ngược **16** `../slide/templates/*` & **14** `../primitives`; thiếu `ComparisonSlideLayout` & `FocusSlideLayout`. |
| **`mdx-book-studio`** | 7 file *(phẳng)* | 3 (+ 0 ở `fastdocs`) | `exercise-view`, `exercise-reveal`, `solutions-tabs` nằm nhầm ở `layouts/`; `statement-list.tsx` import ngược `../book/lesson-header.tsx`; thiếu cả **5/5** khung bố cục thuần (`Shell`, `Split`, `Grid`, `Comparison`, `Focus`). |
| **`remotion-studio`** | 18 file *(`frames/`, `overlays/`, `platforms/`, `layoutMath.ts`, `package.json`, `index.ts`)* | 121 (`@lib/general`) + 1 (`./layouts/index`) | `overlays/` & `platforms/` nằm nhầm trong `layouts/`; `layoutMath.ts` import `StageOrientation`/`StageSafeInsets` từ `@lib/video`; `SlideFrame.tsx` & `TitleCard.tsx` import `BackdropStage` từ `@lib/primitives`. |

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1: Chuẩn hóa `slidekit-studio/src/lib/layouts/` & Xóa bỏ Re-export Ngược — ✅ Hoàn thành

- [x] **1.1. Sắp xếp 3 khung hiện có vào thư mục chuẩn:**
  - `SlideLayoutShell.tsx` → `src/lib/layouts/shell/SlideLayoutShell.tsx` (+ `index.ts`).
  - `SplitSlideLayout.tsx` → `src/lib/layouts/split/SplitSlideLayout.tsx` (+ `index.ts`).
  - `GridSlideLayout.tsx` → `src/lib/layouts/grid/GridSlideLayout.tsx` (+ `index.ts`).
- [x] **1.2. Bổ sung 2 khung bố cục thuần còn thiếu:**
  - Tạo `src/lib/layouts/comparison/ComparisonSlideLayout.tsx` (+ `index.ts`) — bố cục đối chiếu 2–3 cột thuần (header, cột semantic, divider/connector tùy chọn, không phụ thuộc `slide/templates/` hay `primitives/`).
  - Tạo `src/lib/layouts/focus/FocusSlideLayout.tsx` (+ `index.ts`) — bố cục tâm điểm chính + vùng biên *marginalia* hoặc *inset* thuần.
- [x] **1.3. Xóa sạch 16 + 14 re-export ngược khỏi `src/lib/layouts/index.ts`:**
  - Xóa toàn bộ `export * from '../slide/templates/*'` và `export { ... } from '../primitives'`.
  - `layouts/index.ts` chỉ export từ `./shell`, `./split`, `./grid`, `./comparison`, `./focus`.
  - Bổ sung export `ComparisonSlideLayout` & `FocusSlideLayout` vào `src/lib/index.ts` (giữ nguyên toàn bộ public API của `src/lib/index.ts`).
- **Nghiệm thu GĐ 1:**
  - `cd d:\webdocs\js-interface-packages\slidekit-studio; npm.cmd run lint; npm.cmd run test; npm.cmd run verify:lib; npm.cmd run build` đạt 100%.

---

### Giai đoạn 2: Chuẩn hóa `mdx-book-studio/src/lib/layouts/` & Bổ sung 5 Khung Bố cục Thuần — ✅ Hoàn thành

- [x] **2.1. Chuyển khối nghiệp vụ sách về Ngăn 6 (`src/lib/book/exercises/`):**
  - Di chuyển `exercise-view.tsx`, `exercise-reveal.tsx`, `solutions-tabs.tsx` → `src/lib/book/exercises/` (+ `index.ts`).
  - Cập nhật `src/lib/book/index.ts` và các callers trong `mdx-book-studio` (`render-blocks.tsx`, `tests/`, v.v.).
- [x] **2.2. Cắt import ngược & chuyển cụm render AST sách sang `src/lib/book/flow/`:**
  - Tách hàm thuần `romanNumeral` từ `src/lib/book/lesson-header.tsx` sang `src/lib/core/text/roman-numeral.ts`, cập nhật `lesson-header.tsx` & `statement-list.tsx` để cắt import ngược.
  - Di chuyển `block-view.tsx`, `render-blocks.tsx`, `statement-list.tsx` → `src/lib/book/flow/` (+ `index.ts`) để `layouts/` đạt 0 import ngược lên `primitives/`, `domains/`, `compute/`, `book/`.
- [x] **2.3. Bổ sung 5 khung bố cục thuần cho sách:**
  - `src/lib/layouts/shell/BookSectionShell.tsx` (+ `index.ts`).
  - `src/lib/layouts/split/SplitBlockLayout.tsx` (+ `index.ts`).
  - `src/lib/layouts/grid/GridBlockLayout.tsx` (+ `index.ts`).
  - `src/lib/layouts/comparison/ComparisonBlockLayout.tsx` (+ `index.ts`).
  - `src/lib/layouts/focus/FocusBlockLayout.tsx` (+ `index.ts`).
- [x] **2.4. Cập nhật `layouts/index.ts`, `src/lib/index.ts` & callers:**
  - Cập nhật 3 callers trong `mdx-book-studio` (`lesson-view.tsx`, `preview-content.tsx`, `fast-scene-view.test.tsx`) và 2 test path (`exercises.test.ts`, `support-blocks.test.ts`); giữ nguyên API cho `fastdocs`.
- **Nghiệm thu GĐ 2:**
  - `cd d:\webdocs\js-interface-packages\mdx-book-studio; npm.cmd run check; npm.cmd run build:lib` đạt 100%.
  - `cd d:\webdocs\fastdocs; npx.cmd tsc --noEmit` đạt 0 lỗi.

---

### Giai đoạn 3: Chuẩn hóa `remotion-studio/src/lib/layouts/` (`@lib/general` & 121 Callers) — ✅ Hoàn thành

- [x] **3.1. Tách `frames/` (5 file) về 5 thư mục chuẩn:**
  - `frames/SlideFrame.tsx` → `src/lib/layouts/shell/SlideFrame.tsx` (+ `index.ts`).
  - `frames/SplitFrame.tsx` → `src/lib/layouts/split/SplitFrame.tsx` (+ `index.ts`).
  - `frames/BentoGridFrame.tsx` → `src/lib/layouts/grid/BentoGridFrame.tsx` (+ `index.ts`).
  - `frames/ComparisonFrame.tsx` → `src/lib/layouts/comparison/ComparisonFrame.tsx` (+ `index.ts`).
  - `frames/FocusInsetFrame.tsx` → `src/lib/layouts/focus/FocusInsetFrame.tsx` (+ `index.ts`).
  - Xóa thư mục `frames/`.
- [x] **3.2. Chuẩn hóa `layoutMath.ts` → `src/lib/layouts/math/`:**
  - Di chuyển `layoutMath.ts` → `src/lib/layouts/math/layoutMath.ts` (+ `index.ts`).
  - Trích các hàm scale thuần (`computeLayoutScale`, `computeOpticalCenterOffsetPx`, `computeTitleMeasurePx`, `deriveLayoutOrientation`, `clampLayoutValue`) vào `src/lib/core/utils/layoutScale.ts` để `TitleCard` ở `primitives/` không phụ thuộc ngược vào `@lib/general`, đồng thời re-export lại ở `layouts/math/layoutMath.ts` để giữ nguyên 100% API `@lib/general`.
- [x] **3.3. Trả `overlays/` & `platforms/` về đúng ngăn:**
  - `overlays/{CalloutBox,TitleCard}.tsx` → `src/lib/primitives/overlays/` (+ `index.ts`).
  - `overlays/{LowerThird,StepBadge}.tsx` → `src/lib/video/overlays/` (+ `index.ts`).
  - `platforms/{YoutubeLandscapeStage,VerticalShortStage,SocialFeedStage}.tsx` → `src/lib/video/platforms/` (+ `index.ts`).
  - Xóa hẳn `src/lib/layouts/overlays/` và `src/lib/layouts/platforms/`.
- [x] **3.4. Cập nhật `layouts/index.ts`, `primitives/index.ts`, `video/index.ts`, `scripts/build-libs.mjs` & 121 callers `@lib/general`:**
  - `layouts/index.ts` dùng **named exports tường minh** (tuân thủ `Wave 3 Consistency Lock`, 0 `export *`).
  - Chạy script codemod an toàn tách imports `@lib/general` sang `@lib/general`, `@lib/primitives`, `@lib/video` trên 105 tệp gọi.
- **Nghiệm thu GĐ 3:**
  - `cd d:\webdocs\js-interface-packages\remotion-studio; npm.cmd run build:libs; npm.cmd run lint; npm.cmd test; npm.cmd run build` đạt 100%.

---

### Giai đoạn 4: Đồng bộ Chéo 5 Khung Bố cục Cốt lõi & Kiểm toán 3 Studio — ✅ Hoàn thành

- [x] **4.1. Kiểm tra đối xứng `src/lib/layouts/` trên 3 Studio:**
  - Xác nhận cả 3 Studio đều có đủ **5/5 thư mục cốt lõi**: `shell/`, `split/`, `grid/`, `comparison/`, `focus/`.
  - Xác nhận 0 file rời rạc ở gốc `layouts/` (chỉ `index.ts`, cộng `package.json` & `dist/` ở `remotion-studio`), 0 thư mục rỗng, 0 re-export ngược (`frames/`, `overlays/`, `platforms/`, `exercise-*`).

---

### Giai đoạn 5: Khóa Kiến trúc Ngăn `layouts/` trong `scripts/verify-interface-symmetry.mjs` (Mục 7), Cập nhật `docs/guide/` & Nghiệm thu Toàn hệ thống — ✅ Hoàn thành

- [x] **5.1. Bổ sung Mục 7 (`Kiem tra Kien truc Ngan layouts/ & 5 Khung Bo cuc Cot loi`) vào `scripts/verify-interface-symmetry.mjs`:**
  1. Bắt buộc đủ **5 thư mục cốt lõi** `{shell, split, grid, comparison, focus}` trên cả 3 Studio.
  2. Allowlist thư mục con `{shell, split, grid, comparison, focus, flow, math, dist}`.
  3. Cấm file rời rạc ở gốc `layouts/` (chỉ `index.ts`, cộng `package.json` ở `remotion-studio`) và cấm thư mục rỗng.
  4. Cấm re-export ngược từ `layouts/index.ts` sang `primitives/`, `domains/`, `compute/`, `slide/ | video/ | book/` và cấm mọi tệp trong `layouts/` import từ Ngăn 6 (`slide/ | video/ | book/`).
- [x] **5.2. Cập nhật `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`:**
  - Bổ sung tiểu mục `### 3.1C. Chuẩn cấu trúc nội bộ Ngăn 2 (src/lib/layouts/)`.
- [x] **5.3. Nghiệm thu toàn hệ thống & hoàn tất tài liệu:**
  - `node d:\webdocs\scripts\verify-interface-symmetry.mjs` → **PASS 7/7 mục** (exit `0`).
  - `npx.cmd tsc --noEmit` đạt 0 lỗi trên cả **6 dự án** (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`).
  - Đánh dấu `✅` toàn bộ GĐ 1–5 trong `plan-026` và đồng bộ bảng tại [docs/plans/README.md](README.md).

---

## 4. Rủi ro & Biện pháp Kiểm soát

| Rủi ro | Mức độ | Biện pháp kiểm soát |
| --- | :---: | --- |
| **Codemod `@lib/general` làm hỏng chuỗi/comment trong `remotion-studio/src/app/showcase/registry.tsx`** | Cao | Rút kinh nghiệm từ `plan-025` GĐ 3: dùng regex `import(\s+type)?\s*\{([^}]+)\}\s*from\s*(['"])@lib\/general\3\s*;?` (không dùng `[\s\S]*?`) và chỉ chạy ở đầu dòng import thực tế (hoặc state-machine bỏ qua chuỗi/comment). |
| **`SlideFrame` / `TitleCard` trong `remotion-studio` phụ thuộc `BackdropStage`** | Trung bình | Tách `TitleCard` sang `video/overlays/` (được phép dùng `@lib/primitives`); tại `SlideFrame.tsx` truyền backdrop qua prop/slot hoặc render mặc định nhẹ không cần import `@lib/primitives`. |
| **Gãy caller ngoài khi xóa 16 + 14 re-export ở `slidekit-studio/src/lib/layouts/index.ts`** | Thấp | Kết quả đo cho thấy hiện chỉ có **1** caller (`src/lib/index.ts`) import `./layouts`; `src/lib/index.ts` đã export trực tiếp từ `./slide/templates/*` và `./primitives`. |
