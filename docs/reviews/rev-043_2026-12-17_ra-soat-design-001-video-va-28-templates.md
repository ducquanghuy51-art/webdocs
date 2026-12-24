# Đánh giá Sự Tuân thủ `design-001` — GĐ 3: `video/` & 28 Templates (45 tệp)

- **Ngày đánh giá:** 2026-12-17
- **Phạm vi:** Toàn bộ **45 tệp `.tsx`** trong `js-interface-packages/remotion-studio/src/lib/video/` (`themes/`: 1, `stage/`: 7, `navigation/`: 7, `templates/shared/`: 1, `templates/theory/`: 7, `templates/opening/`: 4, `templates/analysis/`: 6, `templates/practice/`: 6, `templates/stem/`: 6)
  - *Ghi chú phạm vi:* `plan-047` ghi tóm tắt `stage/ (6)` và `theory/ (6)` do chưa đếm riêng `VideoSequenceFlow.tsx` (`stage/flow/`) và `TheoryRichText.tsx` (`templates/theory/`); tổng thực tế khớp đúng **45 tệp**.
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (tiêu chí T1–T7) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Tiền nhiệm (Trước đó):** [rev-042](rev-042_2026-12-17_ra-soat-design-001-primitives.md) *(GĐ 2: `primitives/` — 42 tệp)*
- **Kế nhiệm (Tiếp theo):** [rev-044](rev-044_2026-12-17_ra-soat-design-001-domains-math.md) *(GĐ 4: `domains/math/` — 76 tệp)*

---

## 1. Tóm tắt Kết quả & Quét tĩnh Tự động (45 tệp)

| Nhóm thư mục | Tổng tệp | ✅ Đạt | 🔧 Refine | 🎨 Redesign | Tỷ lệ Đạt |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `video/themes/` | 1 | 1 | 0 | 0 | 100% |
| `video/stage/` | 7 | 5 | 2 | 0 | 71.4% |
| `video/navigation/` | 7 | 3 | 4 | 0 | 42.9% |
| `video/templates/shared/` | 1 | 0 | 0 | 1 | 0% |
| `video/templates/theory/` | 7 | 3 | 4 | 0 | 42.9% |
| `video/templates/opening/` | 4 | 0 | 4 | 0 | 0% |
| `video/templates/analysis/` | 6 | 0 | 6 | 0 | 0% |
| `video/templates/practice/` | 6 | 0 | 6 | 0 | 0% |
| `video/templates/stem/` | 6 | 0 | 4 | 2 | 0% |
| **Tổng GĐ 3** | **45** | **12** | **30** | **3** | **26.7%** |

### Kết quả Quét tĩnh Tự động
- **Lỗi hardcode màu `#hex` (T1):** Phát hiện **4 vị trí** ở 2 tệp STEM:
  - `templates/stem/VideoAlgorithmTraceScene.tsx:51`: `'#0F766E'`
  - `templates/stem/VideoPhysicsForceDiagramScene.tsx:50,52,53`: `'#B45309'`, `'#9F1239'`
  - Mọi `rgba` còn lại trong `video/` đều dùng `toRgba(theme.colors.*)`.
- **Lưới CSS ngang cố định thiếu responsive 9:16 (T4):** **22 tệp** dùng `gridTemplateColumns` cố định không kiểm tra `stage.isPortrait` hoặc `auto-fit`. Duy nhất `VideoPropertyAxiomsScene.tsx:64` dùng `repeat(auto-fit, minmax(360px, 1fr))`.
- **Cắt cứng mảng dữ liệu `.slice(0, N)` (T5):** **16 tệp** cắt cứng mảng đầu vào (`slice(0, 3|4|5|8)`), có thể làm mất dữ liệu người dùng truyền vào.
- **Nhãn số trang trí `padStart(2, '0')` (T3):** **5 tệp** (`VideoPillarGridScene.tsx:57`, `VideoProcessFrameworkScene.tsx:52`, `VideoAgendaRoadmapScene.tsx:57`, `VideoLessonIntroScene.tsx:83`, `VideoStepDerivationScene.tsx:60`).
- **Thiếu `useRenderCapabilities()` / `reducedMotion` (T5):** **0 / 45 tệp** trong `video/` gọi trực tiếp `useRenderCapabilities()` (`VideoLowerThird` và `VideoStepBadge` thừa hưởng gián tiếp qua `Fade`/`SpringSlide`, nhưng `VideoSceneScaffold`, `VideoSequenceFlow`, `VideoTransitionTrack` chưa kiểm tra `reducedMotion`).

---

## 2. Bảng Đánh giá Chi tiết Theo Từng Tệp (45 tệp)

### 2.1. `video/themes/` (1 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 1 | `themes/CanonicalVideoThemeProvider.tsx` | 31 | ✅ Đạt | — | Provider chuẩn cho 4 `CanonicalThemeId` (`VideoTheme`). |

### 2.2. `video/stage/` (7 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 2 | `stage/flow/VideoSequenceFlow.tsx` | 64 | 🔧 Refine | `harden` | Thiếu `useRenderCapabilities()` (`reducedMotion`) cho `translateY` stagger (L48). |
| 3 | `stage/shell/VideoSceneShell.tsx` | 42 | ✅ Đạt | — | Bọc `VideoStageLayout`, truyền `StageContext` & `safeInsets`. |
| 4 | `stage/shell/VideoStageLayout.tsx` | 244 | ✅ Đạt | — | Tính `aspectRatio`, `isPortrait`, `safeInsets`, `zLayers` chuẩn. |
| 5 | `stage/view/VideoSafeAreaBox.tsx` | 83 | ✅ Đạt | — | Đọc `StageContext.safeInsets`, hỗ trợ `computeStageSafeInsets`. |
| 6 | `stage/view/VideoSocialFeedStage.tsx` | 13 | ✅ Đạt | — | Wrapper gọn bọc `VideoStageLayout` cho tỷ lệ social feed. |
| 7 | `stage/view/VideoVerticalShortStage.tsx` | 66 | 🔧 Refine | `design-system` · `harden` | `fontSize: 22` ở L43 nên map từ `theme.typography.*`; thêm `maxWidth`/wrap chống tràn trên 9:16. |
| 8 | `stage/view/VideoYoutubeStage.tsx` | 13 | ✅ Đạt | — | Wrapper gọn bọc `VideoStageLayout` cho khung YouTube 16:9. |

### 2.3. `video/navigation/` (7 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 9 | `navigation/controls/VideoTimelineControls.tsx` | 94 | 🔧 Refine | `typeset` · `adapt` | Timecode ở L83–90 thiếu `fontVariantNumeric: 'tabular-nums'`; thiếu `flexWrap` cho khung 9:16. |
| 10 | `navigation/overlays/VideoBeatOverlay.tsx` | 72 | 🔧 Refine | `adapt` · `design-system` | Vị trí cố định `24px` (L15–17) chưa đọc `StageContext.safeInsets`; `fontSize: 15` (L45) hardcode. |
| 11 | `navigation/overlays/VideoLowerThird.tsx` | 127 | ✅ Đạt | — | Đọc `stage.safeInsets` & `zLayers.hud`; thừa hưởng `reducedMotion` qua `Fade`/`SpringSlide`. |
| 12 | `navigation/overlays/VideoStepBadge.tsx` | 106 | ✅ Đạt | — | Dùng `VideoTheme` tokens và `Fade`/`SpringSlide`. |
| 13 | `navigation/progress/VideoProgressTrack.tsx` | 100 | ✅ Đạt | — | Dùng `VideoTheme` tokens, `toRgba`, clamp tiến độ an toàn. |
| 14 | `navigation/search/VideoChapterIndex.tsx` | 100 | 🔧 Refine | `typeset` · `harden` | L92 `f{chapter.startFrame}` thiếu `tabular-nums`; nên `.normalize('NFC')` khi tìm `query` tiếng Việt (L30–33). |
| 15 | `navigation/transitions/VideoTransitionTrack.tsx` | 41 | 🔧 Refine | `harden` | Thiếu `useRenderCapabilities()` (`reducedMotion`) để tắt `translateY`/`scale` (L23–26). |

### 2.4. `video/templates/shared/` (1 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 16 | `templates/shared/VideoSceneScaffold.tsx` | 234 | 🎨 Redesign | `frontend-design` · `layout` · `harden` | Ép 1 kiểu card + `borderTop: 3px` cho mọi template (T3); thiếu `surfaceMode`; thiếu `reducedMotion` (L49–56, L143); comment L26 còn ghi `26` thay vì `28`. |

### 2.5. `video/templates/theory/` (7 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 17 | `templates/theory/TheoryRichText.tsx` | 109 | ✅ Đạt | — | Dùng `.normalize('NFC')` (L41) + KaTeX `Latex`; `slice` chỉ tách chuỗi token toán học. |
| 18 | `templates/theory/VideoConceptDefinitionScene.tsx` | 140 | 🔧 Refine | `adapt` | L71 (`repeat(${colCount}, minmax(0, 1fr))`) và L130 (`1.15fr 0.85fr`) chưa xếp dọc trên 9:16. |
| 19 | `templates/theory/VideoIntuitionAnalogyScene.tsx` | 121 | 🔧 Refine | `adapt` | L37 (`1fr 1fr`), L68 (`repeat(${mapCols}, ...)`), L111 (`1.2fr 0.8fr`) chưa responsive trên 9:16. |
| 20 | `templates/theory/VideoKeyTakeawayQuoteScene.tsx` | 88 | ✅ Đạt | — | Bố cục 1 cột tập trung, dùng `TheoryRichText` + `VideoTheme` tokens. |
| 21 | `templates/theory/VideoPropertyAxiomsScene.tsx` | 129 | ✅ Đạt | — | Dùng `repeat(auto-fit, minmax(360px, 1fr))` (L64) + `TheoryRichText` + `toRgba`. |
| 22 | `templates/theory/VideoTheoremCorollaryScene.tsx` | 142 | 🔧 Refine | `adapt` | L77 (`repeat(${Math.min(3, ...)}, ...)`) và L132 (`1.15fr 0.85fr`) chưa co dọc khi 9:16. |
| 23 | `templates/theory/VideoTheoremProofScene.tsx` | 162 | 🔧 Refine | `adapt` | L152 (`1.15fr 0.85fr`) chia 2 cột cố định, hẹp trên khung 9:16. |

### 2.6. `video/templates/opening/` (4 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 24 | `templates/opening/VideoAgendaRoadmapScene.tsx` | 75 | 🔧 Refine | `adapt` · `distill` | L34 lưới cố định thiếu responsive 9:16; L57 dùng nhãn `01/02/03` (`padStart(2, '0')`). |
| 25 | `templates/opening/VideoLessonIntroScene.tsx` | 94 | 🔧 Refine | `adapt` · `distill` · `harden` | L42 (`1.1fr 1.2fr`) thiếu 9:16; L65 `.slice(0, 4)` cắt cứng; L83 dùng `padStart(2, '0')`. |
| 26 | `templates/opening/VideoNarrativeHookScene.tsx` | 74 | 🔧 Refine | `adapt` | L37 (`1.5fr 1fr`) cố định 2 cột ngang, chưa xếp dọc khi `isPortrait`. |
| 27 | `templates/opening/VideoSectionDividerScene.tsx` | 56 | 🔧 Refine | `adapt` | L30 (`220px 1fr`) cố định 2 cột ngang, hẹp nội dung trên 9:16. |

### 2.7. `video/templates/analysis/` (6 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 28 | `templates/analysis/VideoDataStoryChartScene.tsx` | 96 | 🔧 Refine | `adapt` · `typeset` · `harden` | L42 (`1.35fr 1fr`) thiếu 9:16; L53 `.slice(0, 5)` cắt cứng; số liệu thanh nên có `tabular-nums`. |
| 29 | `templates/analysis/VideoPillarGridScene.tsx` | 78 | 🔧 Refine | `adapt` · `distill` · `harden` | L36 lưới cố định thiếu 9:16; L37 `.slice(0, 4)` cắt cứng; L57 `padStart(2, '0')`. |
| 30 | `templates/analysis/VideoProcessFrameworkScene.tsx` | 64 | 🔧 Refine | `adapt` · `distill` · `harden` | L32 lưới cố định thiếu 9:16; L33 `.slice(0, 4)` cắt cứng; L52 `GIAI ĐOẠN 01` (`padStart(2, '0')`). |
| 31 | `templates/analysis/VideoSplitComparisonScene.tsx` | 97 | 🔧 Refine | `adapt` · `harden` | L44 (`1fr 1fr`) & L76 (`1fr 1.2fr 1.2fr`) thiếu 9:16; L69 `.slice(0, 4)` cắt cứng. |
| 32 | `templates/analysis/VideoTimelineEvolutionScene.tsx` | 92 | 🔧 Refine | `adapt` · `harden` | L43 lưới cố định thiếu 9:16; L44 `.slice(0, 4)` cắt cứng. |
| 33 | `templates/analysis/VideoVisualSpotlightScene.tsx` | 108 | 🔧 Refine | `adapt` · `harden` | L40 lưới cố định thiếu 9:16; L82 `.slice(0, 3)` cắt cứng. |

### 2.8. `video/templates/practice/` (6 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 34 | `templates/practice/VideoClosingQaScene.tsx` | 91 | 🔧 Refine | `adapt` · `harden` | L40 (`1fr 1.2fr`) thiếu 9:16; L60 `.slice(0, 3)` cắt cứng. |
| 35 | `templates/practice/VideoCodeWalkthroughScene.tsx` | 114 | 🔧 Refine | `adapt` · `harden` | L53 (`1.25fr 1fr`) thiếu 9:16; L86 `.slice(0, 3)` cắt cứng. |
| 36 | `templates/practice/VideoStepDerivationScene.tsx` | 86 | 🔧 Refine | `distill` · `typeset` | L60 dùng `padStart(2, '0')`; công thức bước nên hỗ trợ `TheoryRichText` (KaTeX) thay vì text thuần. |
| 37 | `templates/practice/VideoSummaryChecklistScene.tsx` | 80 | 🔧 Refine | `harden` | L40 `.slice(0, 4)` cắt cứng danh sách kiểm tra. |
| 38 | `templates/practice/VideoSystemArchitectureScene.tsx` | 73 | 🔧 Refine | `harden` | L35 `.slice(0, 4)` cắt cứng số tầng kiến trúc. |
| 39 | `templates/practice/VideoWorkedExampleScene.tsx` | 103 | 🔧 Refine | `adapt` · `typeset` · `harden` | L53 (`1fr 1.4fr`) thiếu 9:16; L71 `.slice(0, 3)` cắt cứng; đề/lời giải nên hỗ trợ `TheoryRichText` (KaTeX). |

### 2.9. `video/templates/stem/` (6 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 40 | `templates/stem/VideoAlgorithmTraceScene.tsx` | 87 | 🎨 Redesign | `colorize` · `adapt` · `harden` | L51 hardcode `#0F766E`; L38 cố định 8 cột vỡ trên 9:16; L39 `.slice(0, 8)` cắt cứng; L81 thiếu guard biên `values[activeIdx]`. |
| 41 | `templates/stem/VideoChemistryMolecularScene.tsx` | 105 | 🔧 Refine | `adapt` · `harden` | L40 (`1.2fr 1fr`) thiếu 9:16; L78 `.slice(0, 3)` cắt cứng. |
| 42 | `templates/stem/VideoChemistryReactionScene.tsx` | 80 | 🔧 Refine | `adapt` · `typeset` | L46 (`1.25fr 1fr`) thiếu 9:16; phương trình hóa học nên hỗ trợ `TheoryRichText` (KaTeX). |
| 43 | `templates/stem/VideoFunctionAnalysisScene.tsx` | 90 | 🔧 Refine | `adapt` · `typeset` · `harden` | L36 (`1.3fr 1fr`) thiếu 9:16; L68 `.slice(0, 3)` cắt cứng; biểu thức toán nên hỗ trợ `TheoryRichText` (KaTeX). |
| 44 | `templates/stem/VideoPhysicsExperimentLabScene.tsx` | 92 | 🔧 Refine | `adapt` · `typeset` | L40 (`1.25fr 1fr`) thiếu 9:16; bảng/số đo nên dùng `tabular-nums`. |
| 45 | `templates/stem/VideoPhysicsForceDiagramScene.tsx` | 85 | 🎨 Redesign | `colorize` · `adapt` · `harden` | L50, L52, L53 hardcode `#B45309`, `#9F1239`; L36 (`1.2fr 1fr`) thiếu 9:16; L58 `.slice(0, 4)` cắt cứng. |

---

## 3. Danh sách Khuyến nghị Hành động

### 3.1. `🎨 Redesign` (3 mục — Ưu tiên P0)

1. **`templates/shared/VideoSceneScaffold.tsx`** (`frontend-design` · `layout` · `harden`):
   - Bổ sung prop `surfaceMode?: 'read' | 'experience' | 'operate' | 'persuade'` để tách khỏi kiểu khung card + `borderTop: 3px` đồng loạt cho mọi scene (T3).
   - Đọc `useRenderCapabilities()` và truyền `reducedMotion` vào `resolveSceneEntranceOpacity` / `resolveStaggeredReveal` (L49–56, L143).
   - Cập nhật docstring L26 (`26` → `28` canonical templates).
2. **`templates/stem/VideoAlgorithmTraceScene.tsx`** (`colorize` · `adapt` · `harden`):
   - Thay `#0F766E` (L51) bằng `theme.colors.success`.
   - Đổi lưới `repeat(8, minmax(0, 1fr))` (L38) sang `auto-fit` / responsive cho 9:16, bỏ `.slice(0, 8)` (L39), thêm guard cho `values[activeIdx]` khi mảng rỗng hoặc ngắn hơn 6 phần tử (L81).
3. **`templates/stem/VideoPhysicsForceDiagramScene.tsx`** (`colorize` · `adapt` · `harden`):
   - Thay `#B45309` (L50) bằng `theme.colors.warning` và `#9F1239` (L52, L53) bằng `theme.colors.danger`.
   - Hỗ trợ xếp dọc khi `stage.isPortrait` (L36) và bỏ cắt cứng `.slice(0, 4)` (L58).

### 3.2. `🔧 Refine` (30 mục — Gom theo 4 nhóm kỹ thuật)

1. **Stage & Navigation (6 tệp):**
   - `VideoVerticalShortStage.tsx`: thay `fontSize: 22` bằng `theme.typography.*`, bọc tràn text banner.
   - `VideoSequenceFlow.tsx` & `VideoTransitionTrack.tsx`: đọc `useRenderCapabilities()` để tắt dịch chuyển/co giãn khi `reducedMotion`.
   - `VideoTimelineControls.tsx` & `VideoChapterIndex.tsx`: thêm `tabular-nums` cho timecode/frame; `.normalize('NFC')` cho tìm kiếm chương ở `VideoChapterIndex`.
   - `VideoBeatOverlay.tsx`: đọc `StageContext.safeInsets` thay cho `24px` cứng và dùng `theme.typography.*` thay `15px`.
2. **Responsive 9:16 cho 20 template còn lại:**
   - Đọc `useStageContext().isPortrait` (hoặc `repeat(auto-fit, minmax(...))`) tại `theory/` (4 tệp: `VideoConceptDefinitionScene`, `VideoIntuitionAnalogyScene`, `VideoTheoremCorollaryScene`, `VideoTheoremProofScene`), `opening/` (4 tệp), `analysis/` (6 tệp), `practice/` (3 tệp: `VideoClosingQaScene`, `VideoCodeWalkthroughScene`, `VideoWorkedExampleScene`), `stem/` (4 tệp: `VideoChemistryMolecularScene`, `VideoChemistryReactionScene`, `VideoFunctionAnalysisScene`, `VideoPhysicsExperimentLabScene`).
3. **Loại bỏ cắt cứng `.slice(0, N)` ở 14 template còn lại:**
   - Cho phép hiển thị đầy đủ hoặc cấu hình `maxItems` rõ ràng kèm thông báo overflow ở: `VideoLessonIntroScene`, `VideoDataStoryChartScene`, `VideoPillarGridScene`, `VideoProcessFrameworkScene`, `VideoSplitComparisonScene`, `VideoTimelineEvolutionScene`, `VideoVisualSpotlightScene`, `VideoClosingQaScene`, `VideoCodeWalkthroughScene`, `VideoSummaryChecklistScene`, `VideoSystemArchitectureScene`, `VideoWorkedExampleScene`, `VideoChemistryMolecularScene`, `VideoFunctionAnalysisScene`.
4. **Typography, KaTeX & chống nhãn `01/02` trang trí:**
   - Bỏ nhãn `padStart(2, '0')` trang trí ở `VideoAgendaRoadmapScene`, `VideoLessonIntroScene`, `VideoPillarGridScene`, `VideoProcessFrameworkScene`, `VideoStepDerivationScene`.
   - Nâng cấp `TheoryRichText` (KaTeX) cho `VideoStepDerivationScene`, `VideoWorkedExampleScene`, `VideoChemistryReactionScene`, `VideoFunctionAnalysisScene`; bổ sung `tabular-nums` cho `VideoDataStoryChartScene`, `VideoPhysicsExperimentLabScene`.
