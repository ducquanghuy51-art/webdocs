# Kế hoạch `plan-018`: Chuẩn hóa Cấu trúc Thư mục 6 Ngăn Đồng nhất (`js-interface-packages`)

**Ngày lập:** 2026-12-14  
**Trạng thái:** ✅ Hoàn thành (GĐ 1–4)  
**Phạm vi:** `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`, `scripts/`  
**Tiền nhiệm (Trước đó):** [rev-007](../reviews/rev-007_2026-12-14_khung-phan-loai-va-doi-chieu-kien-truc-js-interface-packages.md) · [plan-017](plan-017_2026-12-14_nang-cap-tinh-khoa-hoc-va-dong-bo-sau-js-interface-packages.md)  
**Kế nhiệm (Tiếp theo):** —

---

## 1. Mục tiêu & Nguyên tắc Thiết kế

Chuẩn hóa cả 3 thư viện đầu ra (`slidekit-studio/src/slide-kit/`, `remotion-studio/src/`, `mdx-book-studio/src/reader/`) theo **cùng một khung xương 6 ngăn (Canonical 6-Slot Skeleton)** như đề xuất tại [rev-007](../reviews/rev-007_2026-12-14_khung-phan-loai-va-doi-chieu-kien-truc-js-interface-packages.md) Mục 3.1:

```text
<studio-library-root>/
├── core/        # [Loại A] Runtime, Stage, Theme, Context, Hooks, Types
├── layouts/     # [Loại B] Khung bố cục thuần (không gắn môn học)
├── primitives/  # [Loại C] Nguyên tử nội dung phổ thông (KaTeX, Code, Table, Callout)
├── domains/     # [Loại D2] math/, physics/, chemistry/, charts/, code/
├── compute/     # [Loại E] Cầu nối @webdocs/scene-renderer & 12 gói js-compute-packages
└── medium/      # [Đặc thù đầu ra] slides/ | examples/ | themes/ & reader shells
```

- **Nguyên tắc "Zero-Breaking-Change":** Mọi đường dẫn cũ (`engine/`, `libs/*`, `adapters/`, `reader/*.tsx`) đều được giữ nguyên hoặc re-export đầy đủ để 100% test, composition và ứng dụng đang chạy không bị gãy.

---

## 2. Lộ trình Triển khai Chi tiết (4 Giai đoạn)

### Giai đoạn 1 — Chuẩn hóa 6 Ngăn cho `slidekit-studio` (`src/slide-kit/`) ✅
- [x] **Bước 1.1 — Hoàn thiện 2 ngăn còn thiếu (`core/` & `medium/`):**
  - Tạo `src/slide-kit/core/index.ts` re-export `engine/` (`SlideStage`, `SlideDeck`, `StepContext`, `transitions`, `animations`).
  - Tạo `src/slide-kit/medium/index.ts` re-export `slides/` (78 template) và `mdx/` (`slideMdxComponents`, `compileMdxDeck`).
  - Kiểm tra đủ 6 ngăn: `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `medium/`.
- [x] **Bước 1.2 — Xuất 6 namespace chuẩn từ `src/slide-kit/index.ts`:**
  - Bổ sung `SlideCore`, `SlideLayouts`, `SlidePrimitives`, `SlideDomains`, `SlideCompute`, `SlideMedium` song song toàn bộ export cũ.
- [x] **Bước 1.3 — Kiểm chứng `slidekit-studio`:**
  - Chạy `npm.cmd run lint`, toàn bộ test `src/slide-kit/**/*.test.ts`, và `npm.cmd run build`.

---

### Giai đoạn 2 — Chuẩn hóa 6 Ngăn cho `remotion-studio` (`src/`) ✅
- [x] **Bước 2.1 — Tạo đủ 6 ngăn chuẩn tại `remotion-studio/src/`:**
  - `src/core/index.ts`: re-export runtime/stage/theme từ `libs/core/` (`useSafeFrame`, `useVideoTheme`, `StageLayout`, `StaticFrameProvider`).
  - `src/layouts/index.ts`: re-export khung bố cục thuần từ `libs/general/` (`SplitFrame`, `TitleCard`, `ComparisonFrame`, `FocusInsetFrame`, platforms).
  - `src/primitives/index.ts`: re-export nguyên tử chung từ `libs/core/` (`Latex`, `KineticText`, `Fade`, backdrops).
  - `src/domains/{math,physics,chemistry,charts,code,index}.ts`: gom `Domain*` từ `adapters/domainVisuals.tsx` song song các component miền `@lib/*`.
  - `src/compute/index.ts`: re-export `SceneIRCanvas` và các compute builder/adapter từ `adapters/jsCompute.tsx`.
  - `src/medium/index.ts`: re-export `examples/` (compositions Video) và `Root.tsx` metadata.
- [x] **Bước 2.2 — Bảo toàn quy tắc `remotion-studio/AGENTS.md`:**
  - Giữ nguyên `src/libs/*` và `src/adapters/*` để 100% `contracts.test.tsx` và Showcase `:3003` tiếp tục xanh.
- [x] **Bước 2.3 — Kiểm chứng `remotion-studio`:**
  - Chạy `npm.cmd run lint`, `npm.cmd test` (154+ tests), `npm.cmd run build`.

---

### Giai đoạn 3 — Chuẩn hóa 6 Ngăn bên trong `mdx-book-studio` (`src/reader/`) & Đồng bộ `fastdocs` ✅
- [x] **Bước 3.1 — Tạo 6 ngăn bên trong `src/reader/` (giữ nguyên DAG 4 phần cấp `src/`):**
  - `src/reader/core/index.ts`: `BookPage`, `BookToc`, `PageTurner`, `LockedLesson`, `ProgressProvider`, `BookTheme`, `useBookStyle`.
  - `src/reader/layouts/index.ts`: `BlockView`, `ExerciseView`, `SolutionsTabs`, `StatementList`.
  - `src/reader/primitives/index.ts`: `CodeView`, `renderInline`, `BookImage`, `AudioView`, `VideoView`, `SimulationView`.
  - `src/reader/domains/{math,physics,chemistry,charts,code}.ts` & mở rộng `src/reader/domains/index.ts` (giữ `DomainFigureView` + export phân nhóm 5 miền từ `@webdocs/domain-visuals`).
  - `src/reader/compute/index.ts`: re-export `FastSceneView` từ `../fast-scene-view.tsx`.
  - `src/reader/medium/index.ts`: `LessonView`, `PreviewProvider`, `ReaderToolbar`, `ReaderOptions`, `SearchForm`, `SearchResults`.
- [x] **Bước 3.2 — Kiểm chứng `mdx-book-studio`:**
  - Chạy `npm.cmd run typecheck` và `vitest run` (bao gồm `architecture.test.ts`, `domain-figure.test.tsx`, `fast-scene-view.test.tsx`, `reader-progress-exports.test.ts`).
- [x] **Bước 3.3 — Đồng bộ & Kiểm chứng `fastdocs`:**
  - Chạy `node scripts/sync-mdx-books.mjs --force` sang `fastdocs`, sau đó chạy `typecheck`, `vitest run`, `next build` tại `fastdocs/`.

---

### Giai đoạn 4 — Kiểm định Đối xứng Tự động & Nghiệm thu Toàn hệ thống ✅
- [x] **Bước 4.1 — Tạo script kiểm định đối xứng `scripts/verify-interface-symmetry.mjs`:**
  - Kiểm tra tự động sự tồn tại của đủ 6 ngăn (`core`, `layouts`, `primitives`, `domains/{math,physics,chemistry,charts,code}`, `compute`, `medium`) trên cả 3 studio và in bảng đối chiếu trạng thái.
- [x] **Bước 4.2 — Nghiệm thu toàn hệ thống:**
  - Chạy `node scripts/verify-interface-symmetry.mjs`, kiểm tra cả 6 gói (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`), cập nhật `plan-018` ✅ và [docs/plans/README.md](README.md).
