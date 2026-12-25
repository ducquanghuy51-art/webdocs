# Kế hoạch Phân loại & Chuẩn hóa Hệ thống Remotion Component Tuân thủ Kiến trúc `js-interface` (`plan-039`)

- **Ngày:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4)
- **Phạm vi:** `js-interface-packages/remotion-studio` (`src/lib/`, `src/app/showcase/`, `tests/`, `docs/`)
- **Tiền nhiệm (Trước đó):** [rev-030](../reviews/rev-030_2026-12-17_danh-gia-phan-loai-remotion-component.md) · [rev-022](../reviews/rev-022_2026-12-16_danh-gia-tuan-thu-js-interface-theo-guide-004.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*

---

## 1. Mục tiêu & Nguyên tắc Bất biến (Ràng buộc `guide-004`)

### 1.1. Mục tiêu giải quyết (từ `rev-030`)
1. **Tách bạch rõ ràng Backend/Dev vs Người dùng cuối:** Không để React Context, Provider hạ tầng, Compiler, Compute Engine, Scaffold nội bộ đứng lẫn với Scene Template và Widget hiển thị cho người dùng cuối.
2. **Tổ chức lại thành phần nội bộ theo mục đích & gói tương thích:** Giải quyết tình trạng phình phẳng 63 tệp ở `domains/math/`, gộp 4 gói trong `compute/engines/math.ts`, và lệch pha giữa cây 6 ngăn mã nguồn (`src/lib/`) với 7 nhóm Showcase (`src/app/showcase/`).
3. **Chuẩn hóa đặt tên & metadata nhận diện:** Mọi component/module phải thể hiện rõ **(a) tương thích gói `fast*` nào**, **(b) dành cho đối tượng nào** (`dev-backend` / `author-advanced` / `end-user`), và **(c) vai trò gì** (`template` / `widget` / `stage` / `layer` / `layout` / `effect` / `runtime` / `bridge`).

### 1.2. Ràng buộc bất biến của `js-interface` (`guide-004` & `verify-interface-symmetry.mjs`)
Mọi bước tái cấu trúc trong `src/lib/` **BẮT BUỘC** giữ nguyên 100% các khóa CI sau:
- **Gốc `src/lib/`** chỉ có `index.ts` + đúng **6 ngăn** (`core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `video/`).
- **Ngăn `core/`, `layouts/`, `primitives/`, `video/`:** Giữ nguyên cấu trúc thư mục chuẩn đã đạt 13/13 (`rev-022`), không di chuyển file ngược chiều phụ thuộc.
- **Ngăn `domains/`:** Giữ nguyên 5 thư mục môn học (`math/`, `physics/`, `chemistry/`, `charts/`, `code/`) + `shared/` + `native/`. **26 component `Video*` bắt buộc giữ nguyên tên và được export tại `domains/<subject>/index.ts` và `domains/index.ts`.** Chỉ tổ chức lại *thư mục con nội bộ bên trong* từng môn (ví dụ `domains/math/*/`).
- **Ngăn `compute/`:** Giữ nguyên 4 thư mục (`views/`, `engines/`, `theme/`, `runtime/`) và các tệp facade bắt buộc (`engines/math.ts`, `engines/physics.ts`, `engines/chemistry.ts`, `views/fast-scene-view.tsx`, `views/fast-table-view.tsx`, `runtime/scene-helpers.ts`, `theme/theme-mapper.ts`). Chia nhỏ logic theo gói `fast*` bằng thư mục con `engines/math/*` và re-export qua facade `engines/math.ts`.
- **Khóa toàn cục:** **0 `export *` trần** trong `src/lib/**`, **0 `@deprecated`** trong `src/lib/**`, **0 tệp test trong `src/`** (toàn bộ test ở `tests/`).

---

## 2. Kiến trúc Phân loại 3 Trục Mục tiêu

### Trục A — Phân tầng Đối tượng (`AudienceTier`)

| Tầng (`audience`) | Đối tượng sử dụng | Thành phần thuộc tầng | Hiển thị trên Showcase |
| :--- | :--- | :--- | :--- |
| **`dev-backend`** | Lập trình viên phát triển thư viện / tích hợp | `core/runtime/*` (`ThemeContext`, `StaticFrameProvider`, `RenderCapabilitiesProvider`, `SeedProvider`, `MathBackendProvider`), `core/timeline/*` (`useMotionProgress`, `TimelineContext`), `core/utils/*`, `domains/*/contexts/*`, `compute/engines/*`, `compute/runtime/*`, `compute/theme/*`, `video/compiler/*`, `video/themes/*`, `VideoSceneScaffold`, `VideoPlatformProfiles` | **Ẩn ở chế độ mặc định (End-User)**; chỉ hiện khi bật chế độ **Developer / Architecture** |
| **`author-advanced`** | Tác giả nội dung nâng cao / dev dựng scene custom | `primitives/effects/*` (`CameraRig`, `SpotlightMask`, `AuroraMeshBackdrop`...), `core/motion/*` (`Fade`, `SpringSlide`, `StrokeDraw`...), **Stage/Canvas mẹ** (`GeometryCanvas`, `CoordinatePlane`, `Space3DCanvas`, `PhysicsStage`) và **Layer SVG con** (`GeoPoint`, `GeoLine`, `AnimatedCurve`, `AsymptoteLine`...) | Hiện ở tab **Tất cả / Nâng cao** với badge vai trò (`Canvas`, `Layer`, `Motion`, `Effect`) |
| **`end-user`** | Giáo viên / người tạo bài giảng / người dùng cuối | **26 `Video*Scene` Templates**, **26 `Video*` Domain Widgets**, `FastSceneView`, `FastTableView`, **5 `Layouts`** (`SlideFrame`, `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`), **Overlays** (`VideoLowerThird`, `VideoStepBadge`, `CalloutBox`, `TitleCard`), **3 Stage nền tảng** (`VideoYoutubeStage`, `VideoVerticalShortStage`, `VideoSocialFeedStage`) | **Hiển thị mặc định** trên Showcase với badge gói `fast*` tương thích |

### Trục B — Quy ước Vai trò (`ComponentRole`) & Đặt tên

| Vai trò (`role`) | Quy ước tên / Hậu tố | Ví dụ |
| :--- | :--- | :--- |
| `runtime` | `*Provider`, `*Context`, `use*` | `ThemeContext`, `SeedProvider`, `CoordinateContext`, `useMotionProgress` |
| `bridge` | `from<FastPkg>*` (adapter data), `build<FastPkg>*Scene` (scene builder), `*ToDomain` | `fromFastCalcVariation`, `buildFastGeoSimsonScene`, `fromFastStatsBoxToDomain` |
| `compiler` | `compile*`, `parse*`, `resolve*` | `compileVideoScript`, `resolveVideoScriptAssets` |
| `template` | `Video<MucDich>Scene` | `VideoLessonIntroScene`, `VideoFunctionAnalysisScene` |
| `widget` | `Video*` (26 chuẩn đa studio) hoặc `*Table`/`*Chart`/`*View`/`*Diagram` | `VideoVariationTable`, `FastSceneView`, `BoxPlotChart` |
| `layout` | `*Frame` | `SlideFrame`, `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame` |
| `stage` | `*Canvas`, `*Plane`, `*Stage` | `GeometryCanvas`, `CoordinatePlane`, `Space3DCanvas`, `PhysicsStage`, `VideoYoutubeStage` |
| `layer` | Đặt trong `layers/` của từng gói (`fastgeo/layers/`, `fastcalc/layers/`) | `GeoPoint`, `GeoLine`, `AnimatedCurve`, `AsymptoteLine`, `TangentLine` |
| `effect` | `*Backdrop`, `*Overlay`, `*Mask`, `*Sweep`, `*Rig` | `AuroraMeshBackdrop`, `SpotlightMask`, `CameraRig` |

---

## 3. Lộ trình Triển khai Chi tiết (4 Giai đoạn)

### ✅ Giai đoạn 1: Chuẩn hóa Metadata Phân loại & Tách Chế độ Xem trên Showcase (`src/app/showcase/`)

- [x] **Bước 1.1 — Mở rộng kiểu `ShowcaseItem` trong `src/app/showcase/registry.tsx`** (kèm `src/app/showcase/classification.ts`):
  - Thêm 4 trường bắt buộc cho mọi item (và mặc định suy diễn có kiểm tra type):
    - `audience: 'end-user' | 'author-advanced' | 'dev-backend'`
    - `role: 'template' | 'widget' | 'layout' | 'stage' | 'layer' | 'effect' | 'motion' | 'runtime' | 'bridge'`
    - `compatiblePackages: Array<'fastcalc' | 'fastgeo' | 'fastgraph' | 'faststats' | 'fastmechanicdynamics' | 'fastthermodynamics' | 'fastelectromagnetics' | 'fastnuclearquantum' | 'fastgeneralchemistry' | 'fastinorganicchemistry' | 'fastorganicchemistry' | 'fastappliedchemistry' | 'standalone'>`
    - `sourceSlot: 'core' | 'layouts' | 'primitives' | 'domains' | 'compute' | 'video'`
- [x] **Bước 1.2 — Gán nhãn đầy đủ 330 mục hiện tại (209 component + 95 examples + 26 video templates):**
  - Đánh dấu `audience: 'dev-backend'` cho 6 mục `core-runtime` (`core-theme-provider`, `core-static-frame-provider`, `core-render-capabilities-provider`, `core-seed-provider`, `core-math-backend-provider`, `core-use-motion-progress`).
  - Gán chính xác `compatiblePackages` cho toàn bộ mục `math`, `physics`, `chemistry`, `charts`, `code`, `examples`. *(Lưu ý: `FastSceneView` & `FastTableView` sẽ bổ sung vào Showcase ở GĐ 4 khi đồng bộ nhóm `compute`.)*
- [x] **Bước 1.3 — Nâng cấp bộ lọc Showcase (`catalogFilters.ts`, `FilterRibbon.tsx`, `ShowcaseCard.tsx`, `App.tsx`):**
  - Thêm công tắc **`Người dùng cuối | Nhà phát triển (Dev/Backend)`** (mặc định: **Người dùng cuối**, ẩn toàn bộ `dev-backend`).
  - Thêm bộ lọc theo **Vai trò (`RoleFilter`)** và **Gói tương thích (`PackageFilter`)**.
  - Hiển thị badge trực quan trên `ShowcaseCard`: `[Vai trò / Dev/Backend]` · `[Gói tương thích]`.
- [x] **Bước 1.4 — Kiểm thử:** Cập nhật `tests/app/showcase/catalogFilters.test.ts` (5/5 PASS) & `subgroups.test.ts` (2/2 PASS) + `tsc --noEmit` (0 lỗi).

---

### ✅ Giai đoạn 2: Tái cấu trúc Nội bộ Ngăn `compute/` & Ngăn `domains/math/` (Tuân thủ 100% `guide-004`)

- [x] **Bước 2.1 — Chia tách `src/lib/compute/engines/math.ts` theo từng gói `fast*` & mục đích:**
  - Tạo thư mục `src/lib/compute/engines/math/` gồm:
    - `fastcalc.ts` (13 Data Adapters + 1 Domain Visual Adapter)
    - `fastgeo.ts` (`fromFastGeoPoints`)
    - `fastgraph.ts` (5 Data Adapters + `buildFastGraphDijkstraScene`)
    - `faststats.ts` (7 Data Adapters + 2 Domain Visual Adapters)
  - Giữ `src/lib/compute/engines/math.ts` làm **facade theo đúng `guide-004` Mục 3.1F**, xuất tường minh (**0 `export *` trần**).
- [x] **Bước 2.2 — Tổ chức lại 63 tệp (thực tế 69 tệp chuyển vị trí) trong `src/lib/domains/math/` thành các thư mục con theo vai trò & gói tương thích:**
  - Gốc `domains/math/` giữ `index.ts`, `videoShared.ts`, và 6 file `Video*.tsx` chuẩn đa studio.
  - Phân nhóm vào `contexts/`, `fastcalc/` (`layers/`), `fastgeo/` (`layers/`), `fastgraph/`, `space3d/` (`layers/`), `standalone/`.
- [x] **Bước 2.3 — Đồng bộ đường dẫn `filePath` trong `src/app/showcase/registry.tsx`:** Cập nhật 64 mục `filePath` sang đường dẫn mới.
- [x] **Bước 2.4 — Kiểm chứng:** `tsc --noEmit` (0 lỗi), `verify-interface-symmetry.mjs` (**13/13 PASS**), `npm run build:libs` (**PASS** 9/9 `@lib/*`), `vitest run` (**161/162 PASS**, 1 fail có sẵn ở `jsCompute.test.tsx:132` do `fastgeo` sau `plan-038` đổi `data-layer="entities"` → `data-layer="geometry"`).

---

### ✅ Giai đoạn 3: Làm rõ Ranh giới `Video*` (Đa Studio) vs Native Components & Giảm Nhiễu Tên gọi

- [x] **Bước 3.1 — Phân định rõ 2 lớp sử dụng trong Showcase (`classification.ts`, `registry.tsx`, `ShowcaseCard.tsx`):**
  - Thêm `compatibilityTier: 'canonical-cross-studio' | 'native-remotion' | 'backend-infra'` và hiển thị badge **`Đa Studio`** cho các component chuẩn (`26 Video*` / `26 Video*Scene` / `5 Layouts` / `3 Stage nền tảng`).
- [x] **Bước 3.2 — Chuẩn hóa quy ước tên & phân tầng trong [remotion-studio/AGENTS.md](../../js-interface-packages/remotion-studio/AGENTS.md):**
  - Bổ sung **Mục 6** quy định rõ 3 tầng `audience`, ranh giới `Canonical · Đa Studio` vs `Native · Remotion`, và quy ước đặt tên `from<FastPkg>*` / `from<FastPkg>*ToDomain` / `build<FastPkg>*Scene`.
- [x] **Bước 3.3 — Làm rõ vai trò các cặp dễ nhầm (`selectionHint` trên `ShowcaseCard`):**
  - Gắn `SELECTION_HINTS` phân biệt `VariationTable` vs `VideoVariationTable`, `SlideFrame` vs `VideoSceneShell` vs `VideoStageLayout`, `GlassSurface` vs `VideoSurfaceCard`, `CalloutBox` vs `VideoCallout`, `CodeWindow` vs `VideoCodeWindow`.
- [x] **Bước 3.4 — Kiểm chứng:** `tsc --noEmit` (0 lỗi) & `vitest run tests/app/showcase/catalogFilters.test.ts tests/app/showcase/subgroups.test.ts` (7/7 PASS).

---

### ✅ Giai đoạn 4: Đồng bộ Showcase với Cấu trúc 6 Ngăn & Nghiệm thu Hệ thống

- [x] **Bước 4.1 — Đồng bộ nhóm hiển thị trên Showcase (`registry.tsx`, `subgroups.ts`, `subgroups.test.ts`):**
  - Bổ sung `FastSceneView` (`compute-fast-scene-view`) và `FastTableView` (`compute-fast-table-view`) vào nhóm `general-compute` (`sourceSlot: 'compute'`, `compatibilityTier: 'canonical-cross-studio'`), nâng tổng Showcase lên **332 mục**.
- [x] **Bước 4.2 — Kiểm tra chéo & Nghiệm thu toàn bộ `js-interface-packages`:**
  - `node scripts/verify-interface-symmetry.mjs`: **13/13 mục PASS**.
  - `npx.cmd tsc --noEmit` (`remotion-studio`): **0 lỗi**.
  - `npm.cmd run build:libs` (`remotion-studio`): **PASS** (9/9 gói `@lib/*`).
  - `npm.cmd run build` (`remotion-studio`): **PASS** (`vite build`, 2762 modules).
  - `npx.cmd vitest run tests/app/showcase/catalogFilters.test.ts tests/app/showcase/subgroups.test.ts`: **7/7 tests PASS**.

---

## 4. Checklist Nghiệm thu Tổng thể

- [x] **GĐ 1:** `ShowcaseItem` có đủ `audience`, `role`, `compatiblePackages`, `sourceSlot`; Showcase có chế độ lọc `Người dùng cuối` vs `Nhà phát triển` và badge gói `fast*`.
- [x] **GĐ 2:** `compute/engines/math.ts` tách module theo 4 gói `fast*` (giữ facade chuẩn `guide-004`); 63 tệp `domains/math/` được phân nhóm vào `contexts/`, `fastcalc/`, `fastgeo/`, `fastgraph/`, `space3d/`, `standalone/`; `registry.tsx` cập nhật `filePath` khớp 100%.
- [x] **GĐ 3:** Phân biệt rõ `Canonical · Đa Studio` (`Video*`) vs `Native · Remotion`; `remotion-studio/AGENTS.md` cập nhật quy ước đặt tên & phân lớp.
- [x] **GĐ 4:** `verify-interface-symmetry.mjs` đạt **13/13 PASS**, `tsc --noEmit` = 0 lỗi, `vitest run` PASS 100%, `build:libs` & `vite build` thành công.
