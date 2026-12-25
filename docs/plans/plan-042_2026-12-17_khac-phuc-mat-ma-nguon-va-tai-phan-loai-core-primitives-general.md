# Kế hoạch Khắc phục Mất Mã nguồn & Tái phân loại Triệt để `Core`, `Primitives`, `Layouts & Stages`, `Video Templates` (`plan-042`)

- **Ngày:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4)
- **Phạm vi:** `js-interface-packages/remotion-studio` (`src/App.tsx`, `src/app/showcase/`, `tests/app/showcase/`)
- **Tiền nhiệm (Trước đó):** [rev-032](../reviews/rev-032_2026-12-17_danh-gia-khat-khe-core-primitives-va-general-presentation.md) · [plan-041](plan-041_2026-12-17_chuan-hoa-triet-de-phan-nhom-lenh-fast-va-tach-bach-charts-faststats.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*

---

## 1. Mục tiêu Cốt lõi (từ `rev-032`)

1. **Sửa triệt để 100% (38/38) mục hỏng tab `Code & Props`:** Sửa 37 `filePath` chết trong `registry.tsx`, mở rộng glob `SOURCE_MODULES` trong `src/App.tsx` sang `*.{ts,tsx}`, và khóa bằng test `fs.existsSync` cho toàn bộ 339 mục.
2. **Thiết lập nguyên lý phân loại 4 lớp minh bạch, khớp 1-1 với 6 ngăn `guide-004`:** Chấm dứt tình trạng "túi thập cẩm" ở `Core Primitives` và `General Presentation`.
3. **Bỏ con số kỹ thuật `(26)` khỏi `Video Scene Templates`:** Tách 26 mẫu thành **5 nhóm sư phạm** khớp với `src/lib/video/templates/{opening,theory,analysis,practice,stem}/`.

---

## 2. Lộ trình Triển khai 4 Giai đoạn

### ✅ Giai đoạn 1: Khắc phục Khẩn cấp 100% Lỗi Mất Mã nguồn (`Code & Props`)

- [x] **Bước 1.1 — Sửa 37 `filePath` chết trong `src/app/showcase/registry.tsx`:**
  - **25 mục `Core`:** cập nhật từ `src/lib/core/{typography,surfaces,effects,stage}/...` về `src/lib/primitives/{typography,surfaces,effects}/...` và `src/lib/video/stage/{shell,view}/...`.
  - **12 mục `General`:** cập nhật từ `src/lib/layouts/{frames,overlays,platforms}/...` về `src/lib/layouts/{shell,split,grid,comparison,focus}/...`, `src/lib/primitives/overlays/...`, `src/lib/video/navigation/overlays/...`, `src/lib/video/stage/view/...`.
- [x] **Bước 1.2 — Mở rộng glob `SOURCE_MODULES` trong `src/App.tsx`:** Đổi sang `['../examples/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}']` để tải cả tệp `.ts` (`useMotionProgress.ts`).
- [x] **Bước 1.3 — Khóa bằng test tự động trong `tests/app/showcase/classification.test.ts`:** Kiểm tra `fs.existsSync` và đuôi `.ts`/`.tsx` cho **339/339 mục** (`tsc` 0 lỗi, `vitest` 12/12 PASS).

---

### ✅ Giai đoạn 2: Tái phân loại 4 Lớp cho `Core`, `Primitives`, `Layouts & Stages`, `Video Templates`

Tách 2 nhóm cũ (`core`, `general`) thành **4 thư viện Showcase rạch ròi** theo đúng bản chất sử dụng:

| `libraryId` mới | Nhãn hiển thị | Nguồn `src/lib/` | Các nhóm con (`subgroupId`) |
| :--- | :--- | :--- | :--- |
| **`core`** | **Core (Runtime & Motion)** | `core/` | `core-runtime` (Dev Runtime & Context), `core-transitions` (Chuyển động Bộc lộ & Nhấn), `core-orchestration-svg` (Điều phối Chuỗi, Morph & SVG) |
| **`primitives`** | **Primitives (Nội dung & Hiệu ứng)** | `primitives/` | `primitives-typography` (Văn bản & Công thức LaTeX), `primitives-surfaces` (Vật liệu Bề mặt & Thẻ 3D), `primitives-overlays` (Tiêu đề & Callout Cơ bản), `primitives-attention` (Spotlight, Sweep & Chú ý), `primitives-camera-temporal` (Camera 2.5D & Thời gian), `primitives-backdrops` (Phông nền & Khí quyển) |
| **`general`** | **Layouts & Stages** | `layouts/` + `video/stage/` + `video/navigation/` + `compute/views/` | `general-layouts` (Khung Bố cục Đa vùng: `SlideFrame`, `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`), `general-platforms` (Sân khấu & Tỷ lệ Màn hình: `VideoStageLayout`, `VideoSafeAreaBox`, `VideoYoutubeStage`, `VideoVerticalShortStage`, `VideoSocialFeedStage`), `general-annotations` (HUD & Nhãn Điều hướng: `VideoLowerThird`, `VideoStepBadge`), `general-compute` (Hiển thị Dữ liệu `js-compute`: `FastSceneView`, `FastTableView`) |
| **`templates`** | **Video Templates** | `video/templates/` | `templates-opening` (Mở bài & Dẫn nhập · 4 mẫu), `templates-theory` (Lý thuyết & Định lý · 4 mẫu), `templates-analysis` (Phân tích & Trực quan · 6 mẫu), `templates-practice` (Thực hành & Mã nguồn · 6 mẫu), `templates-stem` (Kịch bản STEM · 6 mẫu) |

---

### ✅ Giai đoạn 3: Đồng bộ `FilterRibbon`, `catalogFilters`, `classification` & `tests/`

- [x] **Bước 3.1 — Cập nhật `ShowcaseLibraryId` & `LIBRARY_GROUPS` (`subgroups.ts`, `registry.tsx`):** Thêm `'primitives'` và `'templates'`, cập nhật `COMPONENT_LIBRARY_LABELS` và `groupComponentsByLibrary` trong `catalogFilters.ts`.
- [x] **Bước 3.2 — Cập nhật `classification.ts`:** Đồng bộ logic suy diễn `audience`, `role`, `sourceSlot`, `compatibilityTier` cho `'primitives'` và `'templates'`.
- [x] **Bước 3.3 — Cập nhật `tests/app/showcase/{subgroups,catalogFilters,classification}.test.ts`:** Khẳng định 0 nhóm chứa `(26)` hay `"Tương thích"` và 339/339 `filePath` tồn tại trên đĩa.

---

### ✅ Giai đoạn 4: Nghiệm thu Toàn hệ thống

- [x] `npx.cmd tsc --noEmit` → **0 lỗi**.
- [x] `npm.cmd run build` → **PASS** (`vite build`, 3227 modules).
- [x] `npx.cmd vitest run tests/app/showcase/` → **12/12 PASS** (3 file test).
- [x] `node scripts/verify-interface-symmetry.mjs` → **13/13 PASS**.

---

## 3. Checklist Nghiệm thu Tổng thể

- [x] **GĐ 1:** 339/339 `SHOWCASE_ITEMS` có `filePath` tồn tại trên đĩa và load được ở tab `Code & Props` (kể cả `.ts`).
- [x] **GĐ 2:** Tách rạch ròi 4 lớp `Core`, `Primitives`, `Layouts & Stages`, `Video Templates` (5 nhóm sư phạm, bỏ `(26)`).
- [x] **GĐ 3:** Đồng bộ `FilterRibbon`, `catalogFilters`, `classification` và toàn bộ `tests/app/showcase/`.
- [x] **GĐ 4:** `tsc` 0 lỗi, `build:libs` & `vite build` PASS, `vitest` PASS, `verify-interface-symmetry.mjs` 13/13 PASS.
