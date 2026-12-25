# Kế hoạch Chuẩn hóa Triệt để Thành phần Tích hợp `js-compute` (`plan-024`)

- **Trạng thái:** ✅ Hoàn thành
- **Ngày tạo:** 2026-12-15
- **Phạm vi:** `js-interface-packages/{scene-renderer, domain-visuals, slidekit-studio, remotion-studio, mdx-book-studio}`, `fastdocs`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) · [plan-023](plan-023_2026-12-15_hoan-thien-examples-khai-thac-adapters-va-don-no-ky-thuat-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** —

---

## Mục tiêu

Giải quyết triệt để toàn bộ **6 bất cập kiến trúc** đã chỉ ra tại **Mục 1D** của [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md), đưa thành phần tích hợp `js-compute-packages` trên cả 3 Studio về trạng thái **đồng bộ tuyệt đối — không alias, không biến thể dư thừa, không re-export chéo**:

| Thành phần | Hiện trạng (`rev-015`) | Đích chuẩn hóa (`plan-024`) |
| --- | --- | --- |
| **Hiển thị `SceneIR` chuẩn** | Dùng alias (`FastSceneInteractive as FastSceneView`, `SceneIRCanvas` → `FastSceneView`) | Tệp gốc **`fast-scene-view.tsx`** xuất thẳng **`FastSceneView`** trên cả 3 Studio (0 alias) |
| **Biến thể `SceneIR` phụ** | `FastSceneSvg`, `FastSceneCanvas` tách ngang hàng ở `slidekit` | **0 biến thể phụ**; `<FastSceneView renderer="svg \| canvas" interactive={...} />` |
| **Hiển thị bảng `faststats`** | `FastTableView` (`slidekit`), `DataTable`/`DomainTraceTable` (`remotion`), `Table` (`mdx-book`) | **1 component duy nhất `FastTableView`** (`fast-table-view.tsx`) trên cả 3 Studio |
| **26 đối tượng miền** | 3 hệ tên (`Slide*`, `Domain*` + ~130 native, `DomainFigureView`) | **1 hệ tên chuẩn 26 `*View`** đọc theme Context (`mdx-book` giữ `DomainFigureView` dispatcher); tách native `remotion` sang `native/` |
| **`adapt*ToProps`** | Vừa re-export ở 3 Studio vừa tự viết lặp (`computeFast*`/`fromFast*`/`runFast*`) | **1 nguồn chân lý duy nhất** `@webdocs/domain-visuals/adapters` (**0 re-export** ở 3 Studio) |
| **Tệp `compute/` & `examples/`** | `adapters.ts` / `jsCompute.tsx` / `run-figure.ts`; `examples/` lộn xộn | Chuẩn 5 tệp `compute/` + **2 tầng `examples/`** (`fast-compute-showcase/` 12/12 + `<decks \| videos \| books>/`) |

---

## Giai đoạn 1: Chuẩn hóa Hợp đồng & Thành phần Lõi (`@webdocs/scene-renderer` + `@webdocs/domain-visuals`) ✅
- [x] **1.1.** Trong `js-interface-packages/scene-renderer/`:
  - Bổ sung `src/fast-table-view.tsx` (`FastTableView`, `FastTableData`, `FastTableViewProps` tương thích các theme phương tiện).
  - Bổ sung `src/compute-runner.ts` (`ComputeResultEnvelope`, `SafeComputeResult`, `safeRunFastCompute`).
  - Cập nhật `src/index.ts` và bổ sung test vào `tests/scene-renderer.test.ts` (11/11 PASS).
- [x] **1.2.** Trong `js-interface-packages/domain-visuals/`:
  - Bổ sung `FAST_TABLE_SCHEMA` và `validateFastTableData` vào `src/schemas/index.ts`.
  - Bổ sung `adaptStatsTableToProps` vào `src/adapters/index.ts`.
  - Nâng cấp `COMPUTE_VISUAL_CONTRACT` lên `version: '2.0.0'` (`requiredComputeFiles`, `requiredComputeExports`, `forbiddenComputeExports`, `forbidAdapterReexports: true`), cập nhật `tests/domain-visuals.test.ts` (9/9 PASS).
- [x] **Kiểm chứng GĐ 1:** Build (`tsc -p tsconfig.build.json`) và test (`tsx --test`) cho `scene-renderer` (11/11 PASS) và `domain-visuals` (9/9 PASS) đạt 100%.

## Giai đoạn 2: Hợp nhất `FastSceneView` (0 Alias), `FastTableView` & Dọn Re-export `adapt*ToProps` trên 3 Studio ✅
- [x] **2.1.** Chuẩn hóa cấu trúc 5 tệp trong `src/lib/compute/` của cả 3 Studio (`fast-scene-view.tsx`, `fast-table-view.tsx`, `fast-error-box.tsx`, `fast-engines.ts`, `index.ts`):
  - **`slidekit-studio`:** Hợp nhất `FastSceneInteractive`, `FastSceneSvg`, `FastSceneCanvas` thành `fast-scene-view.tsx` (`FastSceneView`, hỗ trợ `renderer="svg" | "canvas"`); chuẩn hóa `fast-table-view.tsx`, `fast-error-box.tsx`, `fast-engines.ts`; cập nhật toàn bộ 19 caller & test; xóa 6 tệp cũ và **xóa 15 re-export `adapt*ToProps`** khỏi `src/lib/compute/index.ts`.
  - **`remotion-studio`:** Tách `jsCompute.tsx` thành 5 tệp chuẩn (`fast-scene-view.tsx` xuất thẳng `FastSceneView` không giữ `SceneIRCanvas`, `fast-table-view.tsx`, `fast-error-box.tsx`, `fast-engines.ts`, `index.ts`); cập nhật 17 caller & test; xóa `jsCompute.tsx` và **bỏ re-export `adapt*ToProps`**.
  - **`mdx-book-studio`:** Bổ sung `fast-table-view.tsx`, `fast-error-box.tsx`, `fast-engines.ts` đủ 5 tệp chuẩn trong `src/lib/compute/`; **xóa 15 re-export `adapt*ToProps`** khỏi `src/compiler/index.ts`.
- [x] **Kiểm chứng GĐ 2:** `LEGACY_HITS=0` (không còn `FastSceneInteractive|FastSceneSvg|FastSceneCanvas|SceneIRCanvas`); `slidekit-studio` (16 tệp, 117/117 test, `vite build`), `remotion-studio` (10 tệp, 155/155 test, `tsc --noEmit`, `vite build`), `mdx-book-studio` (4/4 Vitest suite 25/25 test, `tsc --noEmit`, `vite build`), và `fastdocs` (11/11 tệp, 62/62 test, `tsc --noEmit`) đều đạt 100% PASS.

## Giai đoạn 3: Thống nhất Hệ Tên 26 Đối tượng Miền (`*View`) & Cô lập Native `remotion-studio` ✅
- [x] **3.1.** Thống nhất **1 hệ tên chuẩn 26 `*View`** (`VariationTableView`, `BohrAtomView`, `ForceVectorView`...) tại `src/lib/domains/` trên cả 3 Studio:
  - `slidekit-studio`: chuyển toàn bộ 26 `Slide*` sang 26 `*View` tự đọc `SlideStyle` trong `domains/{math,physics,chemistry,charts,code}/index.tsx` và cập nhật 21 tệp caller/template/test (`0` re-export `adapt*`).
  - `remotion-studio`: chuyển toàn bộ 26 `Domain*` trong `domainVisuals.tsx` sang 26 `*View`, tạo `src/lib/domains/native/index.ts` (`NativeDomains`) tách bạch hoàn toàn phần mở rộng native, và cập nhật caller.
  - `mdx-book-studio`: tạo 5 tệp `src/lib/domains/{math,physics,chemistry,charts,code}/index.tsx` xuất đủ 26 `*View` tự đọc `useBookStyle()` bên cạnh `DomainFigureView` JSON dispatcher.
- [x] **Kiểm chứng GĐ 3:** `slidekit-studio` (16 tệp, 117/117 test, `vite build`), `remotion-studio` (10 tệp, 155/155 test, `tsc --noEmit`, `vite build`), `mdx-book-studio` (4/4 Vitest suite 25/25 test, `tsc --noEmit`, `vite build`), và `fastdocs` (11/11 tệp, 62/62 test, `tsc --noEmit`) đều đạt 100% PASS.

## Giai đoạn 4: Chuẩn hóa Cấu trúc 2 Tầng `examples/` Đối xứng trên 3 Studio ✅
- [x] **4.1.** Thiết lập bộ **`examples/fast-compute-showcase/`** chuẩn hóa giống nhau về **12 bài toán mẫu** (4 Toán → 4 Lý → 4 Hóa) trên cả 3 Studio:
  - `slidekit-studio`: chuyển 11 thư mục deck cũ sang `examples/decks/`, cập nhật `live-deck-registry.ts` & `deck-mdx.test.ts`, và tạo `examples/fast-compute-showcase/` (`.compute.ts`, `.interface.tsx`, `.mdx`).
  - `remotion-studio`: chuyển toàn bộ `.tsx` rời rạc sang `examples/videos/`, cập nhật `showcase/registry.tsx` & `examples/index.ts`, và tạo `examples/fast-compute-showcase/` (`FastComputeShowcase.tsx`, `index.ts`).
  - `mdx-book-studio`: di chuyển `examples/books/fast-compute-showcase` → `examples/fast-compute-showcase`, giữ nguyên các sách mở rộng trong `examples/books/`, cập nhật `compile-baseline.test.ts` & `domain-figure.test.tsx`.
- [x] **4.2.** Đảm bảo 100% mã nguồn trong `examples/fast-compute-showcase/` của cả 3 Studio dùng `<FastSceneView />`, `<FastTableView />`, `<FastComputeErrorBox />`, `safeRunFastCompute`, và `@webdocs/domain-visuals/adapters` (0 API `@deprecated`).
- [x] **Kiểm chứng GĐ 4:** `slidekit-studio` (`verify-lib.mjs`, 16 tệp test kể cả `fast-compute-showcase`, `vite build`), `remotion-studio` (`tsc --noEmit`, 10/10 tệp 155/155 test, `vite build`), và `mdx-book-studio` (`tsc --noEmit`, `vite build`, `compile-baseline` + `domain-figure` + `fast-scene-view` 20/20 test) đạt 100% PASS.

## Giai đoạn 5: Khóa Cứng `COMPUTE_VISUAL_CONTRACT` v2 & Tổng Nghiệm thu ✅
- [x] **5.1.** Nâng cấp `scripts/verify-interface-symmetry.mjs` Mục 5 lên chuẩn v2:
  - Kiểm tra đủ 5 tệp chuẩn trong `src/lib/compute/` (`index.ts`, `fast-scene-view.tsx`, `fast-table-view.tsx`, `fast-error-box.tsx`, `fast-engines.ts`).
  - Kiểm tra đủ `FastSceneView`, `FastTableView`, `FastComputeErrorBox` và **cấm tuyệt đối** xuất hoặc dùng alias cũ (`FastSceneInteractive`, `FastSceneSvg`, `FastSceneCanvas`, `SceneIRCanvas`).
  - **Cấm** `src/lib/compute/` hoặc `src/compiler/` re-export `adapt*ToProps` (`forbidAdapterReexports: true`).
  - Kiểm tra đủ **26/26 `*View`** trong `src/lib/domains/` trên cả 3 Studio.
  - Kiểm tra cấu trúc 2 tầng `examples/fast-compute-showcase/` (đủ 12/12 gói `fast*` & 0 API `@deprecated`) + `examples/<decks | videos | books>/`.
- [x] **5.2.** Chạy tổng kiểm tra: `node scripts/verify-interface-symmetry.mjs` đạt 100% đủ 5 mục (`COMPUTE_VISUAL_CONTRACT` v2) và `tsc --noEmit` trên toàn bộ 6 dự án (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`) đạt `ALL_TSC_PASS`.
- [x] **5.3.** Cập nhật trạng thái hoàn thành vào `plan-024` và `docs/plans/README.md`.
