# Kế hoạch `plan-030`: Chuẩn hóa Triệt để Ngăn `slide/ | video/ | book/` (Tiền tố `Slide*|Video*|Book*` + Phân nhóm Sâu Đồng bộ + 4 Theme + 26/26 Templates)

- **Ngày tạo:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–6)
- **Phạm vi:** `js-interface-packages` (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs` (`src/app/(reader)/layout.tsx`, `src/components/reader/MdxReaderShell.tsx`), `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) · [plan-029](plan-029_2026-12-15_chuan-hoa-triet-de-ngan-compute-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-016](../reviews/rev-016_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-024-den-030.md)

> Kế hoạch này chuẩn hóa triệt để Ngăn thứ 6 (`slide/ | video/ | book/`) theo **4 nguyên tắc**:
> 1. **Tiền tố nhận diện gói bắt buộc:** **mọi** component/provider/registry trong Ngăn 6 đều mang tiền tố **`Slide*`** (`slidekit-studio`), **`Video*`** (`remotion-studio`), hoặc **`Book*`** (`mdx-book-studio`) — nhìn tên biết ngay thuộc gói nào.
> 2. **Phân nhóm sâu đồng bộ trên cả 3 Studio:** cả `slide/`, `video/`, `book/` đều chia **cùng cây thư mục con chi tiết** để dễ mở rộng từng nhóm độc lập về sau (`stage/{shell,view,flow}`, `navigation/{transitions,overlays,controls,progress,search}`, `compiler/{parser,assets,cli}`, `themes/{editorial,modern,blueprint,chalkboard}`, `templates/{opening,theory,analysis,practice,stem,shared}`).
> 3. **4 Theme chung đồng tên 100%:** `CanonicalThemeId = 'editorial' | 'modern' | 'blueprint' | 'chalkboard'`.
> 4. **Đối xứng 26/26 mục đích sư phạm:** hợp nhất 78 file TSX nhân bản của `slidekit` về **26 `Slide*`** đọc `SlideTheme`, đối xứng với **26 `Video*Scene`** và **26 `Book*Section`**.

---

## 1. Cây Thư mục Phân nhóm Sâu & Bảng Thành phần Tiền tố `Slide*` | `Video*` | `Book*`

Gốc `src/lib/<slide|video|book>/` trên cả 3 Studio chỉ còn duy nhất **`index.ts`** *(cộng `dist/` nếu build workspace)* và **5 tiểu-ngăn phân nhóm chi tiết giống hệt nhau**:

### 1A. `stage/` — Vỏ sân khấu, khung đơn vị & luồng nội dung (`shell/`, `view/`, `flow/`)

| Nhóm con (`stage/`) | Vai trò mở rộng lâu dài | `slidekit-studio` (`Slide*`) | `remotion-studio` (`Video*`) | `mdx-book-studio` (`Book*`) |
| :--- | :--- | :--- | :--- | :--- |
| **`stage/shell/`** | Vỏ bao toàn deck / video / cuốn sách | `SlideDeck` | `VideoSceneShell`, `VideoStageLayout` | `BookCover`, `BookPage`, `BookToc`, `BookChapterList` |
| **`stage/view/`** | Khung 1 đơn vị trình chiếu / cảnh nền tảng / bài học | `SlideStage` | `VideoSafeAreaBox`, `VideoPlatformProfiles`, `VideoYoutubeStage`, `VideoVerticalShortStage`, `VideoSocialFeedStage` | `BookLessonView`, `BookLessonHeader`, `BookLessonNav`, `BookLockedLesson` |
| **`stage/flow/`** | Luồng dựng & sắp xếp các khối nội dung bên trong | `SlideFlowContainer` | `VideoSequenceFlow` | `BookBlockView`, `renderBookBlocks`, `BookStatementList` |

### 1B. `navigation/` — Điều hướng, chuyển cảnh, lớp phủ, tiến độ & tìm kiếm (`transitions/`, `overlays/`, `controls/`, `progress/`, `search/`)

| Nhóm con (`navigation/`) | Vai trò mở rộng lâu dài | `slidekit-studio` (`Slide*`) | `remotion-studio` (`Video*`) | `mdx-book-studio` (`Book*`) |
| :--- | :--- | :--- | :--- | :--- |
| **`navigation/transitions/`** | Hiệu ứng chuyển slide / chuyển cảnh / lật trang | `SlideMorphProvider`, `SlideMorphElement`, `SlideSplitPanelTransition`, `SlideTransitionStageRenderer` | `VideoTransitionTrack` | `BookPageTurner`, `bookPaging`, `bookResumeIndex`, `bookLessonSections` |
| **`navigation/overlays/`** | Lớp phủ chuyển cảnh / beat / phụ đề / popup xem nhanh | `SlideIrisApertureOverlay`, `SlideGlassPrismOverlay`, `SlideEditorialSlitOverlay` | `VideoBeatOverlay`, `VideoLowerThird`, `VideoStepBadge` | `BookPreviewProvider`, `BookPreviewBody`, `placeBookPreviewPopup` |
| **`navigation/controls/`** | Thanh công cụ, tùy chọn người đọc/người xem/trình chiếu | `SlidePresenterControls` | `VideoTimelineControls` | `BookReaderToolbar`, `BookReaderOptions` |
| **`navigation/progress/`** | Tiến độ bước / mốc thời gian / hoàn thành bài học | `SlideStepProgress` | `VideoProgressTrack` | `BookLessonDone`, `BookStartReading`, `BookDoneMark`, `BookDoneCount` |
| **`navigation/search/`** | Tìm kiếm, lọc chỉ mục & điều hướng nhanh | `SlideOverviewSearch` | `VideoChapterIndex` | `BookSearchForm`, `BookSearchResults`, `bookSearchResultHref` |

### 1C. `compiler/` — Biên dịch nguồn đầu vào (`parser/`, `assets/`, `cli/`)

| Nhóm con (`compiler/`) | Vai trò mở rộng lâu dài | `slidekit-studio` (`Slide*`) | `remotion-studio` (`Video*`) | `mdx-book-studio` (`Book*`) |
| :--- | :--- | :--- | :--- | :--- |
| **`compiler/parser/`** | Phân tích MDX / kịch bản JSON-YAML / đánh số | `compileSlideMdxDeck`, `parseSlideMdxFrontmatter`, `splitSlideMdxSlides` | `compileVideoScript`, `parseVideoSceneTimeline` | `parseBookLesson`, `compileBook`, `readBookLibrary`, `numberBook` |
| **`compiler/assets/`** | Ánh xạ thẻ, ảnh, audio, mô phỏng, code, toán | `slideMdxComponents`, `useSlideMDXComponents` | `resolveVideoScriptAssets` | `readBookImage`, `readBookAudio`, `readBookSimulation`, `bundleBookSimulation`, `highlightBookCode`, `renderBookMath`, `bookVietnameseText`, `bookStatementList` |
| **`compiler/cli/`** | Báo lỗi `tệp:dòng:cột`, kiểm tra & lệnh CLI | `SlideCompilerError` | `VideoCompilerError` | `BookCompileError`, `mdxError`, `cli`, `new-command`, `scaffold` |

### 1D. `themes/` — Bộ 4 Theme chung đồng tên 100% (`editorial/`, `modern/`, `blueprint/`, `chalkboard/`)

- Định nghĩa chuẩn ở lõi (`@webdocs/scene-renderer` & `@webdocs/domain-visuals/theme`):
  ```ts
  export type CanonicalThemeId = 'editorial' | 'modern' | 'blueprint' | 'chalkboard';
  ```
- Cả 3 Studio có đúng 5 thành phần trong `themes/`: `index.ts` (xuất `CANONICAL_THEME_IDS`, `<Medium>ThemeProvider`, `use<Medium>Theme`, `resolve<Medium>Theme`), `editorial/`, `modern/`, `blueprint/`, `chalkboard/`.

### 1E. `templates/` — 26/26 Mục đích Sư phạm chia 5 Nhóm + `shared/` + `registry.ts`

| Nhóm con (`templates/`) | Số mục đích | `slidekit-studio` (`Slide*Template`) | `remotion-studio` (`Video*Scene`) | `mdx-book-studio` (`Book*Section`) |
| :--- | :---: | :--- | :--- | :--- |
| **`templates/opening/`** | **4** | `SlideLessonIntroTemplate`, `SlideAgendaRoadmapTemplate`, `SlideSectionDividerTemplate`, `SlideNarrativeHookTemplate` | `VideoLessonIntroScene`, `VideoAgendaRoadmapScene`, `VideoSectionDividerScene`, `VideoNarrativeHookScene` | `BookLessonIntroSection`, `BookAgendaRoadmapSection`, `BookSectionDividerSection`, `BookNarrativeHookSection` |
| **`templates/theory/`** | **4** | `SlideConceptDefinitionTemplate`, `SlideIntuitionAnalogyTemplate`, `SlideKeyTakeawayQuoteTemplate`, `SlideTheoremProofTemplate` | `VideoConceptDefinitionScene`, `VideoIntuitionAnalogyScene`, `VideoKeyTakeawayQuoteScene`, `VideoTheoremProofScene` | `BookConceptDefinitionSection`, `BookIntuitionAnalogySection`, `BookKeyTakeawayQuoteSection`, `BookTheoremProofSection` |
| **`templates/analysis/`** | **6** | `SlideSplitComparisonTemplate`, `SlidePillarGridTemplate`, `SlideVisualSpotlightTemplate`, `SlideTimelineEvolutionTemplate`, `SlideDataStoryChartTemplate`, `SlideProcessFrameworkTemplate` | `VideoSplitComparisonScene`, `VideoPillarGridScene`, `VideoVisualSpotlightScene`, `VideoTimelineEvolutionScene`, `VideoDataStoryChartScene`, `VideoProcessFrameworkScene` | `BookSplitComparisonSection`, `BookPillarGridSection`, `BookVisualSpotlightSection`, `BookTimelineEvolutionSection`, `BookDataStoryChartSection`, `BookProcessFrameworkSection` |
| **`templates/practice/`** | **6** | `SlideStepDerivationTemplate`, `SlideCodeWalkthroughTemplate`, `SlideWorkedExampleTemplate`, `SlideSummaryChecklistTemplate`, `SlideClosingQaTemplate`, `SlideSystemArchitectureTemplate` | `VideoStepDerivationScene`, `VideoCodeWalkthroughScene`, `VideoWorkedExampleScene`, `VideoSummaryChecklistScene`, `VideoClosingQaScene`, `VideoSystemArchitectureScene` | `BookStepDerivationSection`, `BookCodeWalkthroughSection`, `BookWorkedExampleSection`, `BookSummaryChecklistSection`, `BookClosingQaSection`, `BookSystemArchitectureSection` |
| **`templates/stem/`** | **6** | `SlideFunctionAnalysisTemplate`, `SlidePhysicsForceDiagramTemplate`, `SlidePhysicsExperimentLabTemplate`, `SlideChemistryReactionTemplate`, `SlideChemistryMolecularTemplate`, `SlideAlgorithmTraceTemplate` | `VideoFunctionAnalysisScene`, `VideoPhysicsForceDiagramScene`, `VideoPhysicsExperimentLabScene`, `VideoChemistryReactionScene`, `VideoChemistryMolecularScene`, `VideoAlgorithmTraceScene` | `BookFunctionAnalysisSection`, `BookPhysicsForceDiagramSection`, `BookPhysicsExperimentLabSection`, `BookChemistryReactionSection`, `BookChemistryMolecularSection`, `BookAlgorithmTraceSection` |
| **`templates/shared/`** | — | `stem-geometry.ts` (gỡ `@deprecated`), `snippet-helpers.ts` | `video-template-helpers.ts` | `BookExerciseView`, `BookExerciseReveal`, `BookSolutionsTabs` |
| **`templates/registry.ts`** | **26/26** | `SLIDE_TEMPLATE_REGISTRY` | `VIDEO_TEMPLATE_REGISTRY` | `BOOK_TEMPLATE_REGISTRY` |

---

## 2. Điểm cần Chủ dự án Xác nhận Trước khi Triển khai

1. **Cập nhật `slidekit-studio/AGENTS.md`:** chuyển Mục 1 từ mô hình tách cứng 3 file TSX (`26 × 3 = 78`) sang mô hình **26 `Slide<Purpose>Template` đọc 4 `CanonicalThemeId`** để xóa nhân bản và đồng bộ 100% với `remotion` & `mdx-book`.
2. **Cập nhật 2 tệp tích hợp ở `fastdocs`:**
   - `fastdocs/src/app/(reader)/layout.tsx`: cập nhật import CSS `mdx-books/themes/{editorial,modern,blueprint,chalkboard}.css`.
   - `fastdocs/src/components/reader/MdxReaderShell.tsx`: cập nhật tên `BookTheme` / `Book*` nếu có đổi tên từ `LessonView` → `BookLessonView` / `classic` → `editorial`.

---

## 3. Lộ trình Triển khai (6 Giai đoạn)

### Giai đoạn 1 — Chuẩn hóa Lõi (`@webdocs/scene-renderer` & `@webdocs/domain-visuals`)
- [x] Định nghĩa `CanonicalThemeId = 'editorial' | 'modern' | 'blueprint' | 'chalkboard'` & `CANONICAL_THEMES` trong `@webdocs/scene-renderer`.
- [x] Đồng bộ 4 `CanonicalThemeId` trong `@webdocs/domain-visuals/theme` và định nghĩa `CANONICAL_TEMPLATE_PURPOSES` (26 mục đích chia 5 nhóm) trong `@webdocs/domain-visuals/schemas`.
- [x] Kiểm chứng `npm.cmd run build` và `npm.cmd test` trên cả 2 gói lõi.

### Giai đoạn 2 — Chuẩn hóa `slidekit-studio/src/lib/slide/` (5 tiểu-ngăn phân nhóm sâu, tiền tố `Slide*`, 4 Theme, 26 `Slide*Template`)
- [x] Tổ chức đầy đủ `stage/{shell,view,flow}`, `navigation/{transitions,overlays,controls,progress,search}`, `compiler/{parser,assets,cli}`, `themes/{editorial,modern,blueprint,chalkboard}`, `templates/{opening,theory,analysis,practice,stem,shared}` + `templates/registry.ts`.
- [x] Bổ sung tiền tố `Slide*` cho các thành phần điều hướng/compiler/stage mới; tạo đủ **26 `Slide*Template`** đọc `useSlideTheme()` (4 `CanonicalThemeId`) bao bọc 78 template hiện hữu để không phá vỡ Catalog; gỡ `@deprecated` `stem-geometry.ts`.
- [x] Cập nhật `slidekit-studio/AGENTS.md`, `slide/index.ts`, `src/lib/index.ts`, `src/app/`, `examples/`, `tests/`.
- [x] Kiểm chứng: `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run verify:lib`, `npm.cmd run build`.

### Giai đoạn 3 — Chuẩn hóa `remotion-studio/src/lib/video/` (5 tiểu-ngăn phân nhóm sâu, tiền tố `Video*`, 4 Theme, 26/26 `Video*Scene`)
- [x] Tổ chức đầy đủ `stage/{shell,view,flow}`, `navigation/{transitions,overlays,controls,progress,search}`, `compiler/{parser,assets,cli}`, `themes/{editorial,modern,blueprint,chalkboard}`, `templates/{opening,theory,analysis,practice,stem,shared}` + `templates/registry.ts`.
- [x] Đổi tên toàn bộ component sang tiền tố `Video*` (như `VideoSafeAreaBox`, `VideoLowerThird`, `VideoStepBadge`, `VideoYoutubeStage`, ...); xây đủ **26/26 `Video*Scene`** đọc `useVideoTheme()`.
- [x] Tuân thủ `Wave 3 Consistency Lock` (`<FileName>Props` + `React.FC<<FileName>Props>`, `video/index.ts` dùng named export tường minh, 0 `export *`).
- [x] Kiểm chứng: `npm.cmd run build:libs`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`.

### Giai đoạn 4 — Chuẩn hóa `mdx-book-studio/src/lib/book/` (5 tiểu-ngăn phân nhóm sâu, tiền tố `Book*`, 4 Theme, 26/26 `Book*Section`) & `fastdocs`
- [x] Tổ chức đầy đủ `stage/{shell,view,flow}`, `navigation/{transitions,overlays,controls,progress,search}`, `compiler/{parser,assets,cli}`, `themes/{editorial,modern,blueprint,chalkboard}`, `templates/{opening,theory,analysis,practice,stem,shared}` + `templates/registry.ts`.
- [x] Đổi tên toàn bộ component sang tiền tố `Book*` (`BookLessonView`, `BookReaderToolbar`, `BookPageTurner`, `BookExerciseView`, ...); xây đủ **26/26 `Book*Section`** đọc `useBookTheme()`.
- [x] Cập nhật `package.json`, `scripts/build-lib.mjs`, `vitest.config.ts`, `tests/architecture.test.ts` và 2 tệp tích hợp ở `fastdocs`.
- [x] Kiểm chứng: `mdx-book-studio` (`npx.cmd tsc --noEmit`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd run build:lib`) và `fastdocs` (`npx.cmd tsc --noEmit`).

### Giai đoạn 5 — Kiểm toán Đối xứng Chéo 3 Studio
- [x] Chạy script kiểm toán xác nhận cả 3 Studio có gốc Ngăn 6 chỉ còn `index.ts`, đủ 5 tiểu-ngăn phân nhóm sâu giống hệt nhau, 100% component mang tiền tố `Slide*` | `Video*` | `Book*`, đủ 4/4 theme, đủ 26/26 template, 0 `@deprecated`, 0 re-export ngoài Ngăn 6.

### Giai đoạn 6 — Khóa Kiến trúc vào `verify-interface-symmetry.mjs` (Mục 11), Cập nhật `guide-004` & Nghiệm thu Toàn hệ thống
- [x] Bổ sung **Mục 11** vào `scripts/verify-interface-symmetry.mjs` (khóa cây phân nhóm sâu Ngăn 6, tiền tố `Slide*|Video*|Book*`, 4 theme, 26/26 templates).
- [x] Bổ sung `### 3.1G` vào `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`.
- [x] Nghiệm thu: `node scripts/verify-interface-symmetry.mjs` (**11/11 PASS**, exit `0`) + `npx.cmd tsc --noEmit` trên cả **6 dự án** (`ALL_6_TSC_PASS`).
- [x] Đánh dấu hoàn thành `plan-030` và đồng bộ `docs/plans/README.md`.
