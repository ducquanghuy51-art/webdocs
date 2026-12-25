# Kế hoạch Chuẩn hóa Component `js-compute` & Kiểm soát Danh mục `COMPUTE_VISUAL_CONTRACT` (`plan-022`)

- **Trạng thái:** ✅ Hoàn thành
- **Ngày tạo:** 2026-12-14
- **Phạm vi:** `js-interface-packages/{scene-renderer, domain-visuals, remotion-studio, slidekit-studio, mdx-book-studio}`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-012](../reviews/rev-012_2026-12-14_danh-gia-toan-dien-component-va-lech-pha-js-compute-trong-js-interface-packages.md) · [plan-021](plan-021_2026-12-14_don-sach-artifact-cuc-bo-va-tach-test-2-goi-loi-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-013](../reviews/rev-013_2026-12-15_tai-danh-gia-component-va-tich-hop-js-compute-sau-plan-022.md)

---

## Mục tiêu

Khắc phục triệt để 6 điểm bất hợp lý (`F1`–`F6`) trong `rev-012` và thiết lập **cơ chế kiểm soát danh mục component tự động (`COMPUTE_VISUAL_CONTRACT`)**:
1. **Tầng Dữ liệu & Adapter:** Dùng chung 100% qua `@webdocs/scene-renderer` và 14 `adapt*ToProps` của `@webdocs/domain-visuals/adapters`.
2. **Tầng Danh mục Năng lực:** Cả 3 Studio đều phủ đủ **12/12 gói `fast*`**, **26/26 đối tượng miền**, **`FastSceneView`**, và **`FastComputeErrorBox`**.
3. **Tầng Vỏ Trình diễn Đặc thù:** Giữ nguyên tự do thiết kế đặc thù cho Slide (`slide/`), Video (`video/`), và Sách (`book/`).

---

## Giai đoạn 1: Chuẩn hóa Hợp đồng Dùng chung (`scene-renderer` + `domain-visuals`) ✅
- [x] **1.1.** Trong `js-interface-packages/scene-renderer/`:
  - Thêm module `src/error-box.tsx` xuất `isAnyFastError`, `formatFastErrorMessage`, `FastComputeErrorBox`, re-export ra `src/index.ts`.
  - Bổ sung unit test vào `tests/scene-renderer.test.ts` (10/10 PASS).
- [x] **1.2.** Trong `js-interface-packages/domain-visuals/`:
  - Khai báo hằng số **`COMPUTE_VISUAL_CONTRACT`** trong `src/schemas/index.ts` (12 gói `fast*`, 26 `DomainVisualComponentName`, `['FastSceneView', 'FastComputeErrorBox']`).
  - Bổ sung test kiểm chứng trong `tests/domain-visuals.test.ts` (9/9 PASS).
- [x] **Kiểm chứng GĐ 1:** Build (`tsc -p tsconfig.build.json`) và test (`tsx --test`) cả 2 gói lõi đạt 100% PASS.

## Giai đoạn 2: Vá lệch pha `remotion-studio` (`F1`, `F2`, `F6`) ✅
- [x] **2.1.** Gỡ rò rỉ ranh giới Ngăn 4 ↔ Ngăn 5: xóa `export * from '../domains/domainVisuals';` khỏi `src/lib/compute/jsCompute.tsx`.
- [x] **2.2.** Chuẩn hóa tên & error boundary trong `src/lib/compute/jsCompute.tsx` và `src/lib/compute/index.ts`:
  - Xuất `FastSceneView` (alias chuẩn cho `SceneIRCanvas` bọc `UnifiedSceneView`).
  - Re-export `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` từ `@webdocs/scene-renderer`.
- [x] **2.3.** Bổ sung `fastgraph` trực tiếp vào `src/lib/compute/jsCompute.tsx` (`buildFastGraphDijkstraScene`, đủ **12/12 gói `fast*`**) và thêm 6 ví dụ cho **6 gói Lý/Hóa** vào `examples/` + `examples/index.ts` + `src/Root.tsx`.
- [x] **Kiểm chứng GĐ 2:** `node scripts/build-libs.mjs`, `tsc --noEmit`, `vitest run` (10/10 tệp, 155/155 test), và `vite build` trong `remotion-studio` đạt 100% PASS.

## Giai đoạn 3: Chuẩn hóa `slidekit-studio` & `mdx-book-studio` (`F1`, `F2`, `F3`, `F5`) ✅
- [x] **3.1.** Trong `slidekit-studio/src/lib/compute/`:
  - Tái sử dụng `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` từ `@webdocs/scene-renderer` trong `src/lib/compute/error-boundary.tsx`.
  - Xuất `FastSceneView` (`FastSceneInteractive as FastSceneView`) và `FastSceneViewProps` thống nhất từ `src/lib/compute/index.ts`.
  - Re-export 15 hàm `adapt*ToProps` của `@webdocs/domain-visuals/adapters` trong `src/lib/compute/index.ts` và bổ sung test kiểm chứng `FastSceneView` & `FastComputeErrorBox` trong `tests/lib/compute/compute-adapters.test.ts`.
  - Đánh dấu `@deprecated` đầu module `src/lib/slide/templates/stem-geometry.ts` (khuyến nghị dùng `Slide*` của `@webdocs/domain-visuals` / `FastSceneView`).
- [x] **3.2.** Trong `mdx-book-studio/`:
  - Tái sử dụng `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` từ `@webdocs/scene-renderer` trong `src/lib/compute/index.ts` và `src/lib/index.ts`.
  - Re-export 15 hàm `adapt*ToProps` của `@webdocs/domain-visuals/adapters` trong `src/compiler/index.ts`.
- [x] **Kiểm chứng GĐ 3:** `slidekit-studio` (`verify-lib.mjs`, `run-tests.mjs` 16 tệp, `vite build`), `mdx-book-studio` (`build-lib.mjs`, `tsc --noEmit`, `vite build`, 4/4 Vitest suite 24/24 test), và `fastdocs` (`tsc --noEmit`, `vitest run` 11/11 tệp 62/62 test) đạt 100% PASS.

## Giai đoạn 4: Tự động hóa Kiểm soát Danh mục (`verify-interface-symmetry.mjs`) & Tổng nghiệm thu ✅
- [x] **4.1.** Nâng cấp `scripts/verify-interface-symmetry.mjs` bổ sung **Mục 5 — Kiểm soát Danh mục `COMPUTE_VISUAL_CONTRACT`**:
  - Kiểm tra cả 3 Studio đều kết nối đủ **12/12 gói `fast*`** (trong `src/lib/compute/` hoặc `src/compiler/`).
  - Kiểm tra cả 3 Studio đều phủ đủ **26/26 đối tượng miền** (`Slide*` / `Domain*` / `DOMAIN_COMPONENTS`).
  - Kiểm tra cả 3 Studio đều xuất **`FastSceneView`** và **`FastComputeErrorBox`** từ `src/lib/compute/`.
  - Cấm `src/lib/compute/` re-export ngược từ `domains`.
- [x] **4.2.** Chạy `node scripts/verify-interface-symmetry.mjs` (đạt 100% đủ 5 mục) và kiểm tra `tsc --noEmit` toàn bộ 5 gói `js-interface-packages` + `fastdocs` (`ALL_TSC_PASS`).
- [x] **4.3.** Cập nhật trạng thái hoàn thành vào `plan-022` và `docs/plans/README.md`.
