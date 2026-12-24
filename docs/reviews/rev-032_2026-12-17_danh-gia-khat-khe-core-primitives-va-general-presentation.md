# Đánh giá Khắt khe về Phân loại `Core Primitives`, `General Presentation` & Lỗi Mất Mã nguồn Showcase (`rev-032`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Nhóm `Core Primitives` (`libraryId: 'core'`, 46 mục), `General Presentation` (`libraryId: 'general'`, 40 mục gồm 12 mục gốc + 2 `compute` + 26 templates) và cơ chế tải mã nguồn `SOURCE_MODULES` trong `src/App.tsx`
- **Tiền nhiệm (Trước đó):** [rev-030](rev-030_2026-12-17_danh-gia-phan-loai-remotion-component.md) · [rev-031](rev-031_2026-12-17_tai-danh-gia-phan-nhom-va-dat-ten-remotion-component.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Kế nhiệm (Tiếp theo):** [plan-042](../plans/plan-042_2026-12-17_khac-phuc-mat-ma-nguon-va-tai-phan-loai-core-primitives-general.md)

> **Kết luận thẳng thắn:** Phản ánh của chủ dự án là **chính xác 100%**. Kiểm tra thực tế cho thấy **38 mục trong `Core Primitives` và `General Presentation` đang hỏng tab `Code & Props`** (không tìm thấy mã nguồn), đồng thời cách gom nhóm 2 mục này **không dựa trên một nguyên lý phân loại nhất quán nào** mà chỉ là di sản chắp vá sau đợt tái cấu trúc 6 ngăn (`plan-025`..`plan-030`).

---

## 1. Xác minh Lỗi Nghiêm trọng: 38 Mục Mất Mã nguồn ở Tab `Code & Props`

Kiểm tra đối chiếu toàn bộ `filePath` trong `src/app/showcase/registry.tsx` với tệp thực tế trên đĩa và glob `SOURCE_MODULES` trong `src/App.tsx` (`['../examples/**/*.tsx', './lib/**/*.tsx']`):

| Nhóm lỗi | Số lượng | Nguyên nhân gốc rễ |
| :--- | :---: | :--- |
| **`Core Primitives` trỏ sai đường dẫn cũ** | **25** | `plan-025`/`plan-027`/`plan-030` đã di chuyển file sang `src/lib/primitives/{typography,surfaces,effects}/` và `src/lib/video/stage/`, nhưng `registry.tsx` vẫn giữ đường dẫn cũ `src/lib/core/{typography,surfaces,effects,stage}/...`. |
| **`General Presentation` trỏ sai đường dẫn cũ** | **12** | **100%** (12/12) mục gốc của `general` vẫn trỏ `src/lib/layouts/{frames,overlays,platforms}/...`, trong khi thực tế đã chuyển sang `src/lib/layouts/{shell,split,grid,comparison,focus}/`, `src/lib/primitives/overlays/`, `src/lib/video/navigation/overlays/`, `src/lib/video/stage/view/`. |
| **Glob `SOURCE_MODULES` bỏ sót tệp `.ts`** | **1** | `core-use-motion-progress` có đường dẫn đúng (`src/lib/core/timeline/useMotionProgress.ts`), nhưng `App.tsx` dòng 27 chỉ glob `./lib/**/*.tsx`, bỏ sót đuôi `.ts`. |
| **Tổng số mục hỏng tab `Code & Props`** | **38** | — |

### Danh sách 38 `filePath` bị hỏng đã kiểm chứng

1. **`Core Primitives` (25 đường dẫn chết + 1 `.ts` bị sót glob):**
   - `core-latex` → đang trỏ `src/lib/core/typography/Latex.tsx` *(thực tế: `src/lib/primitives/typography/Latex.tsx`)*
   - `core-kinetic-text` → `src/lib/core/typography/KineticText.tsx` *(thực tế: `src/lib/primitives/typography/KineticText.tsx`)*
   - `core-animated-number` → `src/lib/core/typography/AnimatedNumber.tsx` *(thực tế: `src/lib/primitives/typography/AnimatedNumber.tsx`)*
   - `core-equation-sweep` → `src/lib/core/typography/EquationSweep.tsx` *(thực tế: `src/lib/primitives/typography/EquationSweep.tsx`)*
   - `core-glass-surface`, `core-shimmer-sheen`, `core-tilt-card-3d` → `src/lib/core/surfaces/...` *(thực tế: `src/lib/primitives/surfaces/...`)*
   - `core-spotlight-mask`, `core-highlighter-sweep`, `core-pulse-wave`, `core-leader-callout`, `core-aurora-mesh-backdrop`, `core-dot-grid-backdrop`, `core-particle-field`, `core-film-grain-overlay`, `core-blueprint-grid-backdrop`, `core-contour-wave-backdrop`, `core-constellation-backdrop`, `core-backdrop-stage`, `core-depth-parallax-stack`, `core-atmospheric-vignette`, `core-camera-rig`, `core-motion-blur-trail` (16 mục) → `src/lib/core/effects/...` *(thực tế: `src/lib/primitives/effects/...`)*
   - `core-stage-layout`, `core-safe-area-box` → `src/lib/core/stage/...` *(thực tế: `src/lib/video/stage/shell/VideoStageLayout.tsx`, `src/lib/video/stage/view/VideoSafeAreaBox.tsx`)*
   - `core-use-motion-progress` → `src/lib/core/timeline/useMotionProgress.ts` *(tồn tại trên đĩa, nhưng bị `App.tsx` glob `*.tsx` bỏ qua)*
2. **`General Presentation` (12/12 mục gốc trỏ sai):**
   - `general-slide-frame`, `general-split-frame`, `general-bento-grid-frame`, `general-comparison-frame`, `general-focus-inset-frame` → `src/lib/layouts/frames/...` *(thực tế: `src/lib/layouts/{shell,split,grid,comparison,focus}/...`)*
   - `general-title-card`, `general-callout-box` → `src/lib/layouts/overlays/...` *(thực tế: `src/lib/primitives/overlays/...`)*
   - `general-lower-third`, `general-step-badge` → `src/lib/layouts/overlays/...` *(thực tế: `src/lib/video/navigation/overlays/...`)*
   - `general-youtube-landscape-stage`, `general-vertical-short-stage`, `general-social-feed-stage` → `src/lib/layouts/platforms/...` *(thực tế: `src/lib/video/stage/view/...`)*

> **Bài học CI:** Hiện tại chưa có test nào kiểm tra `fs.existsSync(item.filePath)` và khả năng load từ `SOURCE_MODULES` cho toàn bộ `SHOWCASE_ITEMS`, nên lỗi di chuyển file hàng loạt không bị phát hiện.

---

## 2. Phê bình Tư duy & Nguyên lý Phân loại Hiện tại

### Vì sao người dùng "không hiểu nguyên lý phân loại ở đây là gì"?

Vì **hiện tại KHÔNG có một trục phân loại nhất quán nào** ở `Core Primitives` và `General Presentation`:

1. **Xung đột giữa "Cấu trúc cũ 2 thư mục" và "Kiến trúc mới 6 ngăn (`guide-004`)":**
   - Trước đây mã nguồn chỉ có `src/libs/core/` và `src/libs/general/`. Khi chuyển sang 6 ngăn chuẩn (`core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `video/`), Showcase vẫn giữ nguyên 2 cái tên cũ (`Core Primitives` và `General Presentation`).
   - Hệ quả:
     - **`Core Primitives` (46 mục)** ôm cả **3 ngăn khác nhau** (`core/` + `primitives/` + `video/stage/`), trộn lẫn *hạ tầng lập trình cho dev* (`SeedProvider`, `RenderCapabilitiesProvider`, `useMotionProgress`), *hiệu ứng chuyển động* (`Fade`, `SpringSlide`), *vật liệu & chữ* (`GlassSurface`, `Latex`), *phông nền* (`AuroraMeshBackdrop`), và *sân khấu video* (`VideoStageLayout`).
     - **`General Presentation` (40 mục)** ôm cả **5 nguồn khác nhau** (`layouts/` + `primitives/overlays/` + `video/navigation/overlays/` + `video/stage/view/` + `compute/views/` + `video/templates/`).
2. **Vi phạm nguyên tắc "Một trục phân loại cho một cấp":**
   - Người dùng cuối muốn tìm *"Tôi cần một khung chia đôi màn hình"* hay *"Tôi cần một mẫu cảnh mở đầu bài giảng"* không biết phải vào `Core Primitives` hay `General Presentation` (ví dụ `VideoStageLayout` nằm ở `Core`, còn `VideoYoutubeStage` nằm ở `General`; `GlassSurface` ở `Core`, còn `CalloutBox` ở `General`; `Latex` ở `Core`, còn `TitleCard` ở `General`).

### Nguyên lý phân loại chuẩn xác & dễ hiểu cần áp dụng

Phân tách theo **đúng 4 lớp bản chất sử dụng** (khớp với 6 ngăn `guide-004`):

| Nhóm Showcase mới | Nguồn `src/lib/` | Bản chất / Trả lời câu hỏi gì cho người dùng? |
| :--- | :--- | :--- |
| **1. `Hạ tầng & Motion (Core)`** *(tầng Dev / Author nâng cao)* | `core/` | *"Hệ thống chạy, timeline, context và động học chuyển động (`Fade`, `SpringSlide`, `StrokeDraw`...)?"* |
| **2. `Nguyên liệu Nội dung (Primitives)`** | `primitives/` | *"Chữ LaTeX, bề mặt kính, phông nền, spotlight, callout cơ bản dùng để lắp ghép?"* |
| **3. `Bố cục & Sân khấu (Layouts & Stages)`** | `layouts/` + `video/stage/` + `video/navigation/` + `compute/views/` | *"Khung chia bố cục (`SplitFrame`, `BentoGridFrame`), khung tỷ lệ (`16:9`, `9:16`), HUD điều hướng và trình render `FastSceneView`?"* |
| **4. `Mẫu Cảnh Dựng Sẵn (Video Templates)`** | `video/templates/` (chia 5 nhóm sư phạm) | *"Tôi muốn chọn ngay 1 cảnh hoàn chỉnh theo mục đích giảng dạy?"* |

---

## 3. Giải thích về `Video Scene Templates (26)` & Bất cập của Cách Đặt tên này

### Con số `26` nghĩa là gì?
- Trong kiến trúc `js-interface-packages` (`guide-004` Mục 3.1G), **26** là tổng số **mục đích sư phạm chuẩn hóa** (`CANONICAL_TEMPLATE_PURPOSES`) được đồng bộ đối xứng 1-1 giữa cả 3 Studio (`26 Slide*Template` + `26 Video*Scene` + `26 Book*Section`), chia thành 5 nhóm:
  1. `opening` (**4**): `LessonIntro`, `AgendaRoadmap`, `SectionDivider`, `NarrativeHook`
  2. `theory` (**4**): `ConceptDefinition`, `IntuitionAnalogy`, `KeyTakeawayQuote`, `TheoremProof`
  3. `analysis` (**6**): `SplitComparison`, `PillarGrid`, `VisualSpotlight`, `TimelineEvolution`, `DataStoryChart`, `ProcessFramework`
  4. `practice` (**6**): `StepDerivation`, `CodeWalkthrough`, `WorkedExample`, `SummaryChecklist`, `ClosingQa`, `SystemArchitecture`
  5. `stem` (**6**): `FunctionAnalysis`, `PhysicsForceDiagram`, `PhysicsExperimentLab`, `ChemistryReaction`, `ChemistryMolecular`, `AlgorithmTrace`
  - Tổng: $4 + 4 + 6 + 6 + 6 = 26$.

### Tại sao cách đặt `"Video Scene Templates (26)"` trên Showcase là phản trực giác?
1. **Con số `(26)` mang tính kiểm đếm kỹ thuật nội bộ**, hoàn toàn vô nghĩa với người dùng (họ không biết tại sao lại là 26, và không cần biết số lượng đối xứng với Slide/Book).
2. **Dồn 26 mẫu vào 1 danh sách phẳng duy nhất (`general-video-templates`):** Trong khi mã nguồn đã chia rất khoa học thành 5 thư mục sư phạm (`opening`, `theory`, `analysis`, `practice`, `stem`), Showcase lại gộp hết thành 1 cục 26 item, khiến người dùng khó chọn theo mạch bài giảng.

---

## 4. Đề xuất Khắc phục (`plan-042`)

1. **Sửa ngay 100% lỗi `Code & Props` (P0):**
   - Sửa toàn bộ **37 `filePath` chết** trong `registry.tsx` về đúng đường dẫn thực tế hiện tại.
   - Mở rộng glob `SOURCE_MODULES` trong `src/App.tsx` thành `['../examples/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}']` để đọc được cả tệp `.ts` như `useMotionProgress.ts`.
   - Thêm test tự động trong `tests/app/showcase/` khẳng định **100% `SHOWCASE_ITEMS` tồn tại tệp thật trên đĩa và khớp glob `SOURCE_MODULES`**.
2. **Tái phân loại `Core Primitives` & `General Presentation` theo 4 lớp rõ ràng:**
   - Tách `Core Primitives` thành `Core (Runtime & Motion)` và `Primitives (Typography, Surfaces, Backdrops & Effects)`.
   - Chuyển `VideoStageLayout` và `VideoSafeAreaBox` từ `Core` về `Bố cục & Sân khấu (Layouts & Stages)`.
   - Bỏ con số `(26)` khỏi tên hiển thị và tách 26 `Video*Scene` thành **5 nhóm sư phạm** (`Mở bài & Dẫn nhập`, `Lý thuyết & Định lý`, `Phân tích & Trực quan`, `Thực hành & Mã nguồn`, `Kịch bản STEM`) trong mục riêng **`Mẫu Cảnh Video (Scene Templates)`** (hoặc 5 subgroup rõ ràng).
