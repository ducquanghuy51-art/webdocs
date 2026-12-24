# Kế hoạch `plan-025`: Chuẩn hóa Triệt để Ngăn `core/` trên Toàn bộ `js-interface-packages`

- **Ngày lập:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành *(GĐ 1–5)*
- **Phạm vi:** `js-interface-packages` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs` *(kiểm tra tích hợp)*, `scripts/verify-interface-symmetry.mjs`, `docs/guide/`
- **Tiền nhiệm (Trước đó):** [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) *(Mục `## 2`, `### 2B`, `### 2C`)* · [plan-024](plan-024_2026-12-15_chuan-hoa-triet-de-thanh-phan-tich-hop-js-compute-trong-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** *(dự kiến `rev-016` tái đánh giá sau chuẩn hóa `core/`)*

---

## 1. Mục tiêu & Nguyên tắc Bất biến

Xử lý triệt để toàn bộ 4 điểm lệch pha (`### 2B`) và 19 hạng mục chuẩn hóa thư mục (`### 2C`) của Ngăn 1 (`src/lib/core/`) trong [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md), dựa trên **3 nguyên tắc bất biến**:

1. **Zero-Visual-Chrome Core:** `src/lib/core/` chỉ chứa *Context/Runtime, Design Tokens, Pure Utils, State, Text, Types* và *Pure Logic* của `animation/`, `motion/`, `timeline/`, `transitions/`, `preferences/`, `progress/`, `links/`. Toàn bộ UI hiển thị (`typography/`, `surfaces/`, `effects/`, phần UI của `animation/`) phải chuyển ra `src/lib/primitives/`; toàn bộ vỏ khung phương tiện (`stage/`, `deck/`, `paging/`, phần UI của `transitions/`, badge UI của `progress/`) phải chuyển ra Ngăn 6 (`slide/ | video/ | book/`).
2. **Tách rõ, không gộp lẫn & không nhân bản `kernel/`:**
   - Giải thể hoàn toàn `remotion-studio/src/lib/core/kernel/` thành `core/tokens/` và `core/utils/` (tuyệt đối **không** đưa tên `kernel/` sang `slidekit-studio` và `mdx-book-studio`).
   - Mọi khái niệm thuộc `core/` đều nằm trong thư mục riêng chuẩn hóa (trong bộ **13 thư mục chuẩn** + `index.ts`), không để file rời rạc ở gốc `core/` và **không tạo thư mục rỗng** cho tính năng mà phương tiện không sử dụng.
3. **Phụ thuộc 1 chiều tuyệt đối:** Mọi tệp trong `src/lib/core/` **cấm** import hoặc re-export ngược từ `layouts/`, `primitives/`, `domains/`, `compute/`, hoặc `slide/ | video/ | book/`.

### Cây thư mục chuẩn mục tiêu cho `src/lib/core/`

```text
src/lib/core/
├── index.ts          # Barrel: chỉ export nội bộ core/, cấm import ngược Ngăn 2–6
├── runtime/          # Cả 3 Studio: Provider, Context môi trường, Capabilities, Fonts
├── tokens/           # Cả 3 Studio: Design tokens, theme presets (tách từ kernel/)
├── utils/            # Cả 3 Studio: Pure geometry, colorUtils, useSvgId (tách từ kernel/)
├── state/            # Cả 3 Studio: Trạng thái phiên động (StepContext, session state)
├── text/             # Cả 3 Studio: Pure plain-text, text tokenization/measurement
├── types/            # Cả 3 Studio: Hợp đồng kiểu TypeScript lõi của core/
├── animation/        # slidekit, remotion: Pure animation resolver, paths, presets
├── motion/           # slidekit, remotion: Physics, spring, easing kinematics
├── timeline/         # slidekit, remotion: Trục thời gian, stagger, frame/beat sync
├── transitions/      # slidekit, remotion: Pure transition resolver & easing presets
├── preferences/      # mdx-book (+ slidekit nếu cần): User preferences & persistent store
├── progress/         # mdx-book (+ slidekit nếu cần): Pure progress state & store
└── links/            # mdx-book (+ slidekit nếu cần): Anchor, cross-ref target helpers
```

---

## 2. Hiện trạng & Số liệu Tác động (Đo thực tế trên Mã nguồn)

| Dự án | Số file nguồn `core/` hiện tại | Cấu trúc hiện tại | Số lượng import cần kiểm soát | Điểm lệch pha trọng yếu |
| --- | :---: | --- | :---: | --- |
| **`mdx-book-studio`** | 13 file | Phẳng toàn bộ ở gốc `core/` | 39 deep imports (+ 1 ở `fastdocs`) | `core/index.ts` đang re-export ngược 6 module từ `../book/*`; `page-turner`/`paging`/`sections`/`resume` nằm trong `core/`; `BookStyleProvider` nằm ở `book/themes/`. |
| **`slidekit-studio`** | 36 file | 4 file gốc + `animations/` (18 file) + `transitions/` (13 file) | ~209 deep imports | `SlideDeck` & `SlideStage` nằm trong `core/`; `animations/` nhốt cả `MotionBlock`, `physics`, `timeline`, `textUtils` và UI (`KineticText`, `AnimationOverlays`, `SvgPathDraw`); `transitions/` trộn pure logic với UI stage. |
| **`remotion-studio`** | 66 file nguồn *(+ `package.json`, `katex.css`, `dist/`)* | 8 thư mục con (`kernel/`, `runtime/`, `stage/`, `timeline/`, `motion/`, `typography/`, `surfaces/`, `effects/`) | ~216 imports *(đa số qua barrel `../core`)* | `kernel/` gom lẫn `tokens` + `utils`; 29 file UI (`typography/`, `surfaces/`, `effects/`) nằm trong `core/`; `stage/` nằm trong `core/`; `package.json` (`@lib/core` workspace) & `scripts/build-libs.mjs` phụ thuộc cấu trúc cũ. |

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1: Chuẩn hóa `mdx-book-studio/src/lib/core/` (13 file) & Cắt 6 Import Ngược — ✅ Hoàn thành

- [x] **1.1. Cắt đứt import ngược trong `src/lib/core/index.ts`:**
  - Xóa 6 dòng export ngược từ `../book/*` (`book-page`, `book-toc`, `lesson-nav`, `locked-lesson`, `BookTheme`, `BookStyleProvider` từ `book/themes/*`).
  - Bảo đảm mọi export của `src/lib/index.ts` (public entry `./reader` & `./lib`) vẫn đầy đủ để không làm gãy `fastdocs`.
- [x] **1.2. Chuẩn hóa thư mục `core/` trong `mdx-book-studio`:**
  - `core/runtime/`: chuyển `BookStyleProvider`, `useBookStyle` (và context runtime thuần) từ `book/themes/` về `core/runtime/`.
  - `core/tokens/` & `core/utils/`: trích token màu/font thuần (nếu có) và tiện ích thuần.
  - `core/state/`: chuyển `progress-state.ts` (hoặc phần state phiên thuần).
  - `core/preferences/`: gom `preferences.ts`, `preferences-store.ts`.
  - `core/progress/`: giữ `progress-state.ts` / `progress-store.ts` thuần; đẩy các UI component (`DoneCount`, `DoneMark`, `LessonDone`, `StartReading`) sang `src/lib/book/progress/`.
  - `core/links/`: gom `links.ts`, `use-ref-target.ts`.
  - `core/text/`: gom `plain-text.ts`.
  - `core/types/`: trích xuất & gom các interface/type lõi dùng chung trong `core/`.
- [x] **1.3. Chuyển vỏ khung sách ra Ngăn 6 (`src/lib/book/paging/`):**
  - Di chuyển `page-turner.tsx`, `paging.ts`, `sections.ts`, `resume.ts` sang `src/lib/book/paging/` (cập nhật `src/lib/book/index.ts` & `src/lib/index.ts`).
- [x] **1.4. Cập nhật callers & kiểm tra tích hợp `fastdocs`:**
  - Cập nhật toàn bộ ~39 deep imports trong `mdx-book-studio`.
  - Kiểm tra 1 import liên quan `core` tại `fastdocs/src/`; nếu cần chỉnh sửa phía `fastdocs`, **hỏi chủ dự án trước khi sửa** theo `AGENTS.md`.
- **Nghiệm thu GĐ 1:**
  - `cd d:\webdocs\js-interface-packages\mdx-book-studio; npm run check; npm run build:lib` đạt 100%.
  - `cd d:\webdocs\fastdocs; npx tsc --noEmit` đạt 0 lỗi.

---

### Giai đoạn 2: Chuẩn hóa `slidekit-studio/src/lib/core/` (36 file, ~209 Deep Imports) — ✅ Hoàn thành

- [x] **2.1. Chuyển vỏ khung trình chiếu sang Ngăn 6 (`src/lib/slide/`):**
  - `SlideStage.tsx` → `src/lib/slide/stage/SlideStage.tsx` (+ `index.ts`).
  - `SlideDeck.tsx` → `src/lib/slide/deck/SlideDeck.tsx` (+ `index.ts`); rút phần runtime/provider tổng (nếu có) về `src/lib/core/runtime/`.
- [x] **2.2. Tách chuẩn State, Types & Tokens trong `core/`:**
  - `StepContext.tsx` → `src/lib/core/state/StepContext.tsx` (+ `index.ts`).
  - `types.ts` → `src/lib/core/types/index.ts`.
  - Trích các design tokens/preset thuần (nếu có) → `src/lib/core/tokens/`.
- [x] **2.3. Giải phẫu `core/animations/` (18 file) thành 4 phần rạch ròi:**
  - `MotionBlock.tsx`, `physics.ts` → `src/lib/core/motion/`.
  - `timeline.ts` → `src/lib/core/timeline/`.
  - `textUtils.ts` → `src/lib/core/text/`.
  - Pure logic (`resolver.ts`, `paths.ts`, `types.ts`, `presets/*`) → `src/lib/core/animation/` *(đổi sang số ít đồng nhất với `motion/`, `timeline/`)*.
  - UI hiển thị (`KineticText.tsx`, `AnimationOverlays.tsx`, `SvgPathDraw.tsx`, `MotionPathTrack.tsx`, `AnimationSequence.tsx` nếu gắn DOM/UI) → `src/lib/primitives/animation/` *(hoặc phân bổ về `primitives/typography/`, `primitives/effects/`)*.
- [x] **2.4. Giải phẫu `core/transitions/` (13 file):**
  - Giữ pure logic (`easing.ts`, `resolver.ts`, `types.ts`, `presets/*`) tại `src/lib/core/transitions/`.
  - Chuyển UI render chuyển cảnh (`MorphElement.tsx`, `SignatureOverlays.tsx`, `SplitPanelTransition.tsx`, `TransitionStageRenderer.tsx`) sang `src/lib/slide/transitions/`.
- [x] **2.5. Cập nhật barrel & ~209 caller imports:**
  - Chạy script codemod/kiểm tra tự động cập nhật toàn bộ ~209 deep imports trong `slidekit-studio` (app, examples, tests, domains, layouts, primitives) và đồng bộ `core/index.ts`, `primitives/index.ts`, `slide/index.ts`, `src/lib/index.ts`.
- **Nghiệm thu GĐ 2:**
  - `cd d:\webdocs\js-interface-packages\slidekit-studio; npx tsc --noEmit; npm run build` đạt 0 lỗi.

---

### Giai đoạn 3: Giải thể `kernel/` & Chuẩn hóa `remotion-studio/src/lib/core/` (66 file nguồn + `@lib/core`) — ✅ Hoàn thành

- [x] **3.1. Giải thể hoàn toàn `src/lib/core/kernel/`:**
  - `kernel/tokens.ts` → `src/lib/core/tokens/tokens.ts` (+ `index.ts`).
  - `kernel/geometry.ts`, `kernel/colorUtils.ts`, `kernel/useSvgId.ts` → `src/lib/core/utils/` (+ `index.ts`).
  - Xóa hẳn thư mục `src/lib/core/kernel/`.
- [x] **3.2. Chuyển 29 file UI từ `core/` sang `src/lib/primitives/`:**
  - `core/typography/` (5 file) → `src/lib/primitives/typography/` *(tách hàm xử lý chuỗi thuần sang `core/text/` nếu có)*.
  - `core/surfaces/` (4 file) → `src/lib/primitives/surfaces/`.
  - `core/effects/` (20 file) → `src/lib/primitives/effects/`.
- [x] **3.3. Chuyển `stage/` & tách phần UI chuyển cảnh sang Ngăn 6 (`src/lib/video/`):**
  - `core/stage/` (4 file: `StageLayout`, `SafeAreaBox`, `platformProfiles`, `index.ts`) → `src/lib/video/stage/`.
  - Rà soát `core/motion/transitions/*`: giữ pure kinematics/presets ở `core/motion/`, đưa phần UI wrapper gắn khung video (nếu cần) về `src/lib/video/transitions/`.
- [x] **3.4. Chuẩn hóa `runtime/`, `state/`, `types/`, `timeline/`:**
  - Tách phần state động (nếu có) từ `core/runtime/` sang `core/state/`.
  - Tập hợp các type dùng chung về `core/types/`.
  - Giữ `core/motion/` và `core/timeline/` tại `core/` với barrel sạch.
- [x] **3.5. Cập nhật `@lib/core` workspace, `scripts/build-libs.mjs` & Callers:**
  - Cập nhật `src/lib/core/package.json` (`exports`: thay `./kernel`, `./typography`, `./surfaces`, `./effects`, `./stage` bằng `./tokens`, `./utils`, `./state`, `./text`, `./types`, `./runtime`, `./motion`, `./timeline`).
  - Cập nhật `scripts/build-libs.mjs` (`LIB_DIRS`, `EXTERNAL_DEPS`) và `tsconfig.json` / `vitest.config.ts` (nếu có alias).
  - Cập nhật `primitives/index.ts`, `video/index.ts`, `src/lib/index.ts` và ~216 import trong `remotion-studio`.
  - Chạy `npm run clean` để xóa `dist/` cũ rồi `npm run build:libs`.
- **Nghiệm thu GĐ 3:**
  - `cd d:\webdocs\js-interface-packages\remotion-studio; npm run clean; npm run build:libs; npm run lint; npm test; npm run build` đạt 100%.

---

### Giai đoạn 4: Đồng bộ Chéo `primitives/` & Ngăn 6 (`slide/ | video/ | book/`) trên 3 Studio — ✅ Hoàn thành

- [x] **4.1. Kiểm tra đối xứng `src/lib/core/` trên 3 Studio:**
  - Xác nhận 0 file rời rạc ở gốc `src/lib/core/` *(chỉ cho phép `index.ts`; riêng `remotion-studio` được phép thêm `package.json`, `katex.css` và thư mục build `dist/` nếu còn dùng workspace `@lib/core`)*.
  - Xác nhận 0 tên thư mục/tệp cũ còn sót: `kernel/`, `animations/`, `core/typography`, `core/surfaces`, `core/effects`, `core/stage`, `core/SlideDeck.tsx`, `core/SlideStage.tsx`, `core/StepContext.tsx`, `core/page-turner.tsx`, `core/paging.ts`, `core/plain-text.ts`, `core/preferences.ts`.
- [x] **4.2. Kiểm tra đối xứng `src/lib/primitives/{typography,surfaces,effects}/` & Ngăn 6:**
  - Đảm bảo `primitives/` nhận đủ các thành phần UI chuyển từ `core/` mà không tạo trùng lặp tên component.
  - Đảm bảo `slide/`, `video/`, `book/` xuất khẩu sạch qua `src/lib/index.ts` của từng Studio.

---

### Giai đoạn 5: Khóa Kiến trúc Tự động trong `scripts/verify-interface-symmetry.mjs`, Cập nhật `docs/guide/` & Nghiệm thu Toàn hệ thống — ✅ Hoàn thành

- [x] **5.1. Nâng cấp `scripts/verify-interface-symmetry.mjs` (bổ sung Mục 6: `core/` Strict Architecture & One-Way Dependency Guard):**
  1. **Allowlist 13 thư mục chuẩn:** mọi thư mục con trực tiếp trong `src/lib/core/` bắt buộc thuộc tập `{runtime, tokens, utils, state, text, types, animation, motion, timeline, transitions, preferences, progress, links}` *(cộng `dist` nếu là build artifact của `@lib/core`)*.
  2. **Cấm file rời rạc ở gốc `core/`:** chỉ cho phép `index.ts` *(và `package.json`, `katex.css` tại `remotion-studio`)*.
  3. **Cấm thư mục rỗng:** mọi thư mục con trong `src/lib/core/` phải có ít nhất 1 file `.ts`/`.tsx`.
  4. **Static One-Way Import Guard:** quét toàn bộ import/export trong `src/lib/core/**`, **fail ngay** nếu phát hiện import từ `../layouts`, `../primitives`, `../domains`, `../compute`, `../slide`, `../video`, `../book` hoặc `src/app`.
- [x] **5.2. Cập nhật tài liệu chuẩn hóa `docs/guide/`:**
  - Bổ sung cấu trúc chuẩn của `src/lib/core/` và quy tắc 1 chiều vào tài liệu hướng dẫn cấu trúc `js-interface-packages` trong `docs/guide/`.
- [x] **5.3. Cập nhật tiến độ tài liệu:**
  - Đánh dấu `✅` toàn bộ GĐ 1–5 trong `plan-025` và cập nhật bảng tại [docs/plans/README.md](README.md).
- **Nghiệm thu Toàn hệ thống (GĐ 5):**
  - `node d:\webdocs\scripts\verify-interface-symmetry.mjs` → exit `0`.
  - `npx tsc --noEmit` đạt 0 lỗi trên cả **6 dự án**: `scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`.
  - `npm test` & `npm run build` đạt trên 3 Studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`).

---

## 4. Rủi ro & Biện pháp Kiểm soát

| Rủi ro | Mức độ | Biện pháp kiểm soát |
| --- | :---: | --- |
| **`remotion-studio` build `@lib/core` bị gãy** do `scripts/build-libs.mjs` & `src/lib/core/package.json` export đường dẫn cũ | Cao | Cập nhật đồng bộ `package.json` + `scripts/build-libs.mjs`, chạy `npm run clean && npm run build:libs` ngay trong GĐ 3 trước khi chạy `lint`/`test`. |
| **Sót trong ~209 deep imports ở `slidekit-studio`** | Trung bình | Dùng script Node quét/codemod tự động theo bảng map `from -> to` và kiểm chứng lại bằng `tsc --noEmit` + `vite build`. |
| **Gãy tích hợp `fastdocs` khi `mdx-book-studio/src/lib/core/index.ts` bỏ 6 export ngược** | Trung bình | Giữ nguyên toàn bộ public API trên `mdx-book-studio/src/lib/index.ts` (`./reader`, `./lib`); chỉ sửa `fastdocs` khi đã hỏi và được chủ dự án đồng ý. |
| **Tồn tại vòng lặp import mới giữa `core/`, `primitives/` và Ngăn 6** | Thấp | Khóa bằng Static One-Way Import Guard trong `scripts/verify-interface-symmetry.mjs` ở GĐ 5. |
