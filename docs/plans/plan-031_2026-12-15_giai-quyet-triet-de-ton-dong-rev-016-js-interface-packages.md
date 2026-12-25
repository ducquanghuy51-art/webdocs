# Kế hoạch `plan-031`: Giải quyết Triệt để Tồn đọng `rev-016` trên Toàn bộ `js-interface-packages` & `fastdocs`

- **Ngày tạo:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–6)
- **Phạm vi:** `js-interface-packages` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs`, `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-016](../reviews/rev-016_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-024-den-030.md) · [plan-030](plan-030_2026-12-15_chuan-hoa-triet-de-ngan-slide-video-book-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-017](../reviews/rev-017_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-031.md)

> Kế hoạch này xử lý triệt để toàn bộ các tồn đọng P1 & P2 được chỉ ra trong [rev-016](../reviews/rev-016_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-024-den-030.md) để đưa hệ thống 3 Studio đạt **chuẩn đồng bộ tuyệt đối**: 0 `export *`, 0 `@deprecated`, 100% tiền tố `Slide*|Video*|Book*`, đối xứng `core/tokens/` + `core/runtime/`, nâng cấp chiều sâu 26 `Video*Scene` & 26 `Book*Section`, sửa `fastdocs/package-lock.json` và khóa Mục 12 vào CI.

---

## 1. Danh mục Tồn đọng Thực tế Đã Kiểm đếm

| Hạng mục | Phạm vi & Số lượng thực tế | Mức độ |
| :--- | :--- | :---: |
| **`export *` trong `index.ts`** | **49 tệp** trên `src/lib/**`: `slidekit-studio` (**41**), `remotion-studio` (**3** — không tính `export * as <Ns>` ở `src/lib/index.ts`), `mdx-book-studio` (**5**) | **P1** |
| **Prop/Symbol `@deprecated`** | **17 tệp** trong `remotion-studio/src/lib/`: **16** tệp `domains/` (`charts/` 7, `chemistry/` 2, `code/` 1, `math/` 4, `physics/` 2) + **1** tệp `primitives/overlays/TitleCard.tsx` | **P1** |
| **Đối xứng `slidekit-studio`** | Thiếu `core/tokens/` & `core/runtime/`; còn **14** symbol gốc trong `slide/navigation/` (`SignatureOverlays.tsx`, `MorphElement.tsx`, `SplitPanelTransition.tsx`, `TransitionStageRenderer.tsx`) chưa mang tiền tố `Slide*`; `chalkboard` trong `Slide*Template` cần bảng biến CSS riêng thay vì mượn style cũ | **P2** |
| **Chiều sâu 26/26 Templates** | `26 Video*Scene` (remotion) và `26 Book*Section` (mdx-book) hiện mới là khung scaffold tĩnh, cần nâng cấp hiệu ứng chuyển động frame-driven (Video) và semantic HTML5 + CSS variable tokens tương thích `paged.css` (Book) | **P2** |
| **Đồng bộ gói `fastdocs`** | `fastdocs/package-lock.json` lỗi lockfile (`invalid or damaged lockfile`) khi chạy `npm install` với `vendor/mdx-books-0.34.1.tgz` | **P2** |

---

## 2. Điểm cần Chủ dự án Xác nhận Trước khi Triển khai

1. **Gỡ bỏ 17 prop `@deprecated` trong `remotion-studio` (Giai đoạn 2):** di trú toàn bộ caller (`examples/`, `src/app/`, `tests/`) sang tên prop chuẩn (`durationFrames`, `staggerFrames`, `cyclePeriodSec`, `maxTimeSec`, `outFrames`) và xóa hẳn alias cũ kèm `@deprecated`.
2. **Tái tạo/sửa `fastdocs/package-lock.json` (Giai đoạn 5):** chạy cập nhật lockfile tại `fastdocs` để `npm.cmd install` cài `vendor/mdx-books-0.34.1.tgz` sạch, không cần giải nén tarball thủ công.

---

## 3. Lộ trình Triển khai (6 Giai đoạn)

### Giai đoạn 1 — Xóa sạch `export *` trên cả 3 Studio (49 tệp `index.ts`)
- [x] Thay toàn bộ `export *` bằng **named exports tường minh** (`export { ... } from '...'; export type { ... } from '...';`) tại:
  - `slidekit-studio`: **42** tệp (`compute/index.ts`, `core/index.ts`, `core/state/index.ts`, `core/types/index.ts`, `domains/index.ts`, `index.ts`, `primitives/index.ts`, `primitives/shared/index.ts`, `slide/index.ts`, `slide/navigation/index.ts`, `slide/navigation/overlays/index.ts`, và 31 tệp `slide/templates/**/index.ts`).
  - `remotion-studio`: **1** tệp `primitives/index.ts` (giữ `export * as <Ns>` tại `src/lib/index.ts`, `domains/index.ts`, `domains/native/index.ts`).
  - `mdx-book-studio`: **5** tệp (`core/index.ts`, `core/links/index.ts`, `core/preferences/index.ts`, `domains/index.ts`, `index.ts`).
- [x] Kiểm chứng: `tsc --noEmit` + tests + `verify:lib`/`build:lib` trên cả 3 Studio đạt 100%, 0 lỗi missing export, **0** `export *` trần.

### Giai đoạn 2 — Dọn sạch 17 `@deprecated` trong `remotion-studio`
- [x] Di trú toàn bộ caller dùng prop cũ sang prop chuẩn (`durationFrames`, `staggerFrames`, `cyclePeriodSec`, `maxTimeSec`, `outFrames`) trong `src/app/`, `examples/`, `tests/` (96 tệp).
- [x] Gỡ bỏ 18 prop `@deprecated` trong `domains/charts/` (7), `domains/chemistry/` (2), `domains/code/` (1), `domains/math/` (4), `domains/physics/` (2) và `primitives/overlays/TitleCard.tsx` (1) — còn **0** `@deprecated`.
- [x] Kiểm chứng: `npm.cmd run build:libs`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build` tại `remotion-studio`.

### Giai đoạn 3 — Hoàn thiện Đối xứng `slidekit-studio` (`core/tokens`, `core/runtime`, `Slide*` & `chalkboard`)
- [x] Tổ chức `src/lib/core/tokens/` (gom token màu/typography/surface dùng chung) và `src/lib/core/runtime/` (runtime deck/hook helpers) cho `slidekit-studio`, xuất qua `src/lib/core/index.ts`.
- [x] Đổi tên **14** symbol gốc trong `src/lib/slide/navigation/` (`SignatureOverlays.tsx`, `MorphElement.tsx`, `SplitPanelTransition.tsx`, `TransitionStageRenderer.tsx`) sang tiền tố `Slide*` và cập nhật toàn bộ caller nội bộ.
- [x] Bổ sung CSS token native cho theme `chalkboard` trong 26 `Slide*Template` (`useSlideTheme()`), xóa phụ thuộc ánh xạ tạm sang style cũ.
- [x] Kiểm chứng: `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run verify:lib`, `npm.cmd run build` tại `slidekit-studio`.

### Giai đoạn 4 — Nâng cấp Chiều sâu 26 `Video*Scene` & 26 `Book*Section`
- [x] Nâng cấp **26 `Video*Scene`** (`remotion-studio/src/lib/video/templates/`) với chuyển động frame-driven (`useSafeFrame()`, `useMotionProgress()`, `resolveStaggeredReveal()`, `resolveSceneProgress()` + progress bar từ `@lib/core`) trên các scene đa mục.
- [x] Nâng cấp **26 `Book*Section`** (`mdx-book-studio/src/lib/book/templates/`) với HTML5 ngữ nghĩa (`<section>`, `<dl>/<dt>/<dd>`, `<figure>/<figcaption>`, `<pre><code>`), `data-block="book-section"` / `data-part="section-*"`, và biến CSS (`var(--surface, ...)`, `var(--text, ...)`, `var(--accent, ...)`, `var(--line, ...)`) tương thích cả 4 theme + `paged.css` (`break-inside: avoid`).
- [x] Bổ sung test motion & CSS variable/semantic cho `videoCatalog.test.tsx` và `book-catalog.test.tsx`; kiểm chứng `tsc --noEmit`, `test`, `build` trên cả 2 Studio.

### Giai đoạn 5 — Sửa `fastdocs/package-lock.json` & Quy trình Đồng bộ `mdx-books`
- [x] Bổ sung `overrides` (`@webdocs/domain-visuals`, `@webdocs/scene-renderer`) vào `fastdocs/package.json` và tái tạo `fastdocs/package-lock.json` để `npm.cmd install --prefer-offline` cài `file:vendor/mdx-books-0.34.1.tgz` sạch không lỗi lockfile.
- [x] Bổ sung script [sync-mdx-books.mjs](../../fastdocs/scripts/sync-mdx-books.mjs) (`npm.cmd run sync:mdx-books`) tự động build `mdx-book-studio`, pack vào `fastdocs/vendor/` và cài đặt lại vào `fastdocs`.
- [x] Kiểm chứng: `npm.cmd run sync:mdx-books`, `npm.cmd install --prefer-offline --no-audit --no-fund` (lần 2 idempotent) và `npx.cmd tsc --noEmit` tại `fastdocs` đạt exit `0`.

### Giai đoạn 6 — Khóa Mục 12 vào `verify-interface-symmetry.mjs`, Cập nhật `guide-004` & Nghiệm thu Toàn hệ thống
- [x] Bổ sung **Mục 12** vào `scripts/verify-interface-symmetry.mjs`: khóa **0 `export *`** (trừ `export * as <Ns>` ở gốc/phân nhóm), **0 `@deprecated`** và đủ `core/{tokens,runtime}` trên toàn bộ `src/lib/**` của cả 3 Studio.
- [x] Cập nhật `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md` phản ánh `core/tokens` + `core/runtime` cho cả 3 Studio và quy tắc Mục 12.
- [x] Nghiệm thu: `node scripts/verify-interface-symmetry.mjs` (**12/12 PASS**, exit `0`) + `npx.cmd tsc --noEmit` trên cả **6 dự án** (`ALL_6_TSC_PASS`).
- [x] Đánh dấu hoàn thành `plan-031` và đồng bộ `docs/plans/README.md`.
