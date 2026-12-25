# Kế hoạch Tái thiết kế & Tinh chỉnh 88 Component Tuân thủ `design-001` (`plan-048`)

- **Ngày:** 2026-12-17
- **Phạm vi:** **88 tệp `.tsx` duy nhất** (`3 🎨 Redesign` + `85 🔧 Refine`) trong `js-interface-packages/remotion-studio/src/lib/`, nhằm nâng tỷ lệ tuân thủ `design-001` từ **70.3% (208/296)** lên **100% (296/296)**.
- **Tài liệu chuẩn đối chiếu:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [remotion-studio/AGENTS.md](../../js-interface-packages/remotion-studio/AGENTS.md)
- **Tiền nhiệm (Trước đó):** [rev-047](../reviews/rev-047_2026-12-17_tong-hop-tuan-thu-design-001-toan-thu-vien-remotion.md) · [plan-047](plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Kế nhiệm (Tiếp theo):** [rev-048](../reviews/rev-048_2026-12-17_hau-kiem-tuan-thu-design-001-sau-plan-048.md) *(Báo cáo hậu kiểm sau khi hoàn tất 5 giai đoạn của `plan-048`)*
- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–5 — **296/296 tệp** đạt chuẩn `design-001` · [rev-048](../reviews/rev-048_2026-12-17_hau-kiem-tuan-thu-design-001-sau-plan-048.md))

---

## 1. Lộ trình 5 Giai đoạn theo Ưu tiên `P0 → P1 → P2`

| Giai đoạn | Ưu tiên | Phạm vi & Mục tiêu chính | Số tệp chạm | Trạng thái |
| :---: | :---: | :--- | :---: | :---: |
| **GĐ 1** | **P0-A** | **Redesign `video/`:** `VideoSceneScaffold.tsx` (+ `video-template-helpers.ts`), `VideoAlgorithmTraceScene.tsx`, `VideoPhysicsForceDiagramScene.tsx`. | **3** (+1 helper) | [x] ✅ Hoàn tất |
| **GĐ 2** | **P0-B** | **Chuẩn hóa Token T1:** Thay màu `#hex`/`rgba` hardcode UI/vật liệu (9 tệp `domains/`), thay 3 `boxShadow` thủ công và 1 `borderRadius` hardcode (`fast-scene-view.tsx`). | **13** | [x] ✅ Hoàn tất |
| **GĐ 3** | **P1-A** | **Chuẩn hóa 24 Template `video/`:** Responsive 9:16, bỏ cắt cứng `.slice(0, N)`, nâng cấp `TheoryRichText` (KaTeX) & bỏ nhãn `01/02` trang trí. | **24** | [x] ✅ Hoàn tất |
| **GĐ 4** | **P1-B** | **Khép kín `reducedMotion` & `quality="fast"`:** Chuyển 29 tệp `spring()` thô sang `useMotionProgress()` + bổ sung `useRenderCapabilities()` cho 9 tệp `core/`/`primitives/`/`video/`. | **38** | [x] ✅ Hoàn tất |
| **GĐ 5** | **P2** | **Khử trùng lặp, `tabular-nums`, NFC & Kiểm định Toàn thư viện:** Xóa `colorWithAlpha` trùng (6 tệp `code/`), bổ sung `tabular-nums` (9 tệp), polish 3 tệp (`VideoBeatOverlay`, `VideoVerticalShortStage`, `StatVennDiagram`) & chạy toàn bộ cổng kiểm định. | **18** *(một số tệp giao thoa)* | [x] ✅ Hoàn tất ([rev-048](../reviews/rev-048_2026-12-17_hau-kiem-tuan-thu-design-001-sau-plan-048.md)) |

---

## 2. Chi tiết Kỹ thuật Từng Giai đoạn

### Giai đoạn 1 (P0-A): Redesign 3 Thành phần `video/` (`rev-043`)
- [x] `video/templates/shared/VideoSceneScaffold.tsx` + `video-template-helpers.ts`:
  - Bổ sung prop tùy chọn `surfaceMode?: 'read' | 'experience' | 'operate' | 'persuade'` (mặc định giữ tương thích ngược; hỗ trợ chế độ `editorial`/`frameless` không ép khung card + `borderTop: 3px` đồng loạt).
  - Đọc `useRenderCapabilities()` để truyền `reducedMotion` vào `resolveSceneEntranceOpacity` / `resolveStaggeredReveal`.
  - Cập nhật docstring `26` → `28` canonical templates.
- [x] `video/templates/stem/VideoAlgorithmTraceScene.tsx`:
  - Thay `#0F766E` (dòng 51) bằng `theme.colors.success`.
  - Chuyển lưới `repeat(8, minmax(0, 1fr))` sang responsive (`stage.isPortrait` / `auto-fit`), bỏ `.slice(0, 8)`, thêm guard biên cho `values[activeIdx]`.
- [x] `video/templates/stem/VideoPhysicsForceDiagramScene.tsx`:
  - Thay `#B45309` (dòng 50) bằng `theme.colors.warning` và `#9F1239` (dòng 52–53) bằng `theme.colors.danger`.
  - Hỗ trợ xếp dọc trên 9:16 (`stage.isPortrait`), bỏ cắt cứng `.slice(0, 4)`.
- **Tiêu chí chấp nhận GĐ 1:** 0 mã màu `#hex` hardcode trong `video/`, 3/3 tệp đạt `T1–T7`, `tsc` & `vitest` PASS.

### Giai đoạn 2 (P0-B): Chuẩn hóa Token T1 cho 13 Tệp (`rev-041`, `rev-042`, `rev-045`, `rev-046`)
- [x] **9 tệp màu hardcode UI/vật liệu (`domains/`):**
  - `physics/standalone/WaveYoungSlitPattern.tsx`: chuyển nền buồng tối `#050811` (L249) sang token `VideoTheme` *(giữ nguyên ánh xạ RGB bước sóng)*.
  - `chemistry/fastappliedchemistry/AppChemElectrochemicalCell.tsx`: thay `#0ea5e9` (L218, L300) và fallback `#94a3b8`/`#d97706` bằng `VideoTheme` tokens.
  - `chemistry/fastinorganicchemistry/InorgChemCrystalLattice3D.tsx`: dẫn xuất 4 stop gradient (L438–445) từ `VideoTheme`.
  - `chemistry/standalone/ChemBeakerVessel.tsx`: đổi `endColor = '#ec4899'` (L52) sang `theme.colors.accent` / `seriesPalette[3]`.
  - `chemistry/standalone/ChemLabApparatus.tsx`: bỏ `#f59e0b`, `#0284c7` (L165–166) để fallback `theme.colors.warning` / `theme.colors.accent`.
  - `chemistry/standalone/ChemSpectrumAnalyzer.tsx`: chuyển `#060913`, `#050811` (L464, L472) sang token `VideoTheme` *(giữ nguyên dải quang phổ khả kiến)*.
  - `charts/general/KpiStatCard.tsx`: thay 4 chuỗi `rgba(...)` (L117–121) bằng `toRgba(theme.colors.*)`.
  - `charts/general/TraceTruthTable.tsx`: thay 9 chuỗi `rgba(...)` (L101–123, L368–379) bằng `toRgba(theme.colors.*)`.
  - `code/standalone/CodeTerminalConsole.tsx`: bỏ 3 chuỗi fallback `rgba(...)` thừa (L99, L104, L330) ở `toRgba(...)`.
- [x] **3 tệp `boxShadow` thủ công & 1 `borderRadius` hardcode:**
  - `primitives/overlays/FloatingNotice.tsx` (L98 → `theme.effects.elevationShadows.lg` + `useRenderCapabilities()` cho `quality="fast"` & `reducedMotion`).
  - `primitives/overlays/SpeechBubble.tsx` (L94 → `theme.effects.elevationShadows.md`).
  - `domains/math/fastgeo/GeoTheoremBadge.tsx` (L69 → `theme.effects.elevationShadows.sm`, tắt khi `quality="fast"`).
  - `compute/views/fast-scene-view.tsx` (L46 `borderRadius: 12` → `theme.layout.radiusMd`, hỗ trợ `reducedMotion`).
- **Tiêu chí chấp nhận GĐ 2:** Quét tĩnh toàn thư viện đạt 0 lỗi màu UI hardcode, 0 `boxShadow` thủ công ngoài `theme.effects.*`.

### Giai đoạn 3 (P1-A): Chuẩn hóa 24 Template `video/` (`rev-043`)
- [x] **Responsive 9:16 (`stage.isPortrait` / `auto-fit`):** `theory/` (4 tệp: `VideoConceptDefinitionScene`, `VideoIntuitionAnalogyScene`, `VideoTheoremCorollaryScene`, `VideoTheoremProofScene`), `opening/` (4 tệp), `analysis/` (6 tệp), `practice/` (`VideoClosingQaScene`, `VideoCodeWalkthroughScene`, `VideoWorkedExampleScene`), `stem/` (4 tệp còn lại: `VideoChemistryMolecularScene`, `VideoChemistryReactionScene`, `VideoFunctionAnalysisScene`, `VideoPhysicsExperimentLabScene`).
- [x] **Bỏ cắt cứng `.slice(0, N)` ở 14 template:** hiển thị đầy đủ hoặc hỗ trợ `maxItems` rõ ràng kèm chỉ báo overflow (`VideoLessonIntroScene`, 6 tệp `analysis/`, 5 tệp `practice/` có slice, `VideoChemistryMolecularScene`, `VideoFunctionAnalysisScene`).
- [x] **Bỏ nhãn `padStart(2, '0')` trang trí (5 template + `0{idx+1}`):** `VideoAgendaRoadmapScene`, `VideoLessonIntroScene`, `VideoPillarGridScene`, `VideoProcessFrameworkScene`, `VideoStepDerivationScene`, `VideoClosingQaScene`, `VideoWorkedExampleScene`.
- [x] **Nâng cấp KaTeX (`TheoryRichText`):** `VideoStepDerivationScene`, `VideoWorkedExampleScene`, `VideoChemistryReactionScene`, `VideoFunctionAnalysisScene`.
- **Tiêu chí chấp nhận GĐ 3:** Toàn bộ 28/28 canonical templates hiển thị sạch trên cả 16:9 và 9:16, không mất dữ liệu do `.slice(0, N)`.

### Giai đoạn 4 (P1-B): Khép kín `reducedMotion` & `quality="fast"` (`rev-041`..`rev-046`)
- [x] **29 tệp `domains/` bọc `spring()` bằng `useRenderCapabilities().reducedMotion`:**
  - `math/` (4): `CalcPointMarker`, `CalcVector`, `GeoPoint`, `AlgStepDerivation`.
  - `physics/` (4): `EmFieldLines2D`, `MechForceVector`, `MechInclinedPlaneRig`, `MechVectorSumDiagram`.
  - `chemistry/` (4): `GenChemBohrAtom`, `GenChemPeriodicTable`, `OrgChemMoleculeDiagram`, `ChemReactionEquation`.
  - `charts/` (10): `StatBoxPlot`, `StatHistogram`, `StatScatterRegression`, `BarChart`, `ComboChart`, `FunnelChart`, `HeatmapMatrix`, `KpiStatCard`, `RadarChart`, `WaterfallChart`.
  - `code/` (7): `CodeExecutionWatchPanel`, `CodeFileTreeExplorer`, `CodeLineHighlighter`, `CodePseudocodeBlock`, `CodeStepPlayer`, `CodeTerminalConsole`, `CodeWindow`.
- [x] **9 tệp `core/` / `primitives/` / `video/` bổ sung `useRenderCapabilities()`:**
  - `core/`: `ClipWipe.tsx`, `StrokeDraw.tsx`.
  - `layouts/`: `SplitFrame.tsx`.
  - `primitives/`: `HighlighterSweep.tsx`, `KaraokeCaption.tsx` (tắt `scale(1.06)` khi `reducedMotion` & tắt `textShadow` khi `quality="fast"`), `RotatingText.tsx` (tắt `rotateX(75deg)` ở `preset="flip"`), `TimecodeCounter.tsx`.
  - `video/`: `VideoSequenceFlow.tsx`, `VideoTransitionTrack.tsx`.
- **Tiêu chí chấp nhận GĐ 4:** 100% component chuyển động tôn trọng `reducedMotion === true` và chế độ `quality="fast"`.

### Giai đoạn 5 (P2): Khử Trùng lặp, `tabular-nums`, NFC & Kiểm định Toàn thư viện
- [x] **Xóa helper `colorWithAlpha` cục bộ ở 6 tệp `code/standalone/` (dùng `toRgba` từ `@lib/core`):** `CodeDiff`, `CodeExecutionWatchPanel`, `CodeFileTreeExplorer`, `CodeLineHighlighter`, `CodeNotebookCell`, `CodePseudocodeBlock`.
- [x] **Bổ sung `fontVariantNumeric: 'tabular-nums'` cho 9 tệp:** `VideoTimelineControls`, `VideoChapterIndex` (+ `.normalize('NFC')` cho tìm kiếm), `VideoDataStoryChartScene`, `VideoPhysicsExperimentLabScene`, `CalcSignTable`, `CalcVariationTable`, `StatContingencyTableView`, `StatJointRVMatrixView`, `StatSummaryPanel`.
- [x] **Polish 3 tệp còn lại:** `VideoBeatOverlay` (đọc `StageContext.safeInsets` & `theme.typography`), `VideoVerticalShortStage` (dùng `theme.typography` & wrap banner), `StatVennDiagram` (guard `sets.length === 0` hoặc `> 3`).
- [x] **Cổng Kiểm định Cuối & Hậu kiểm:**
  - `npx.cmd tsc --noEmit` PASS, `npm.cmd run build` (`vite build`) PASS, `npx.cmd vitest run` 13/14 files (172/173 tests) PASS (1 lỗi có sẵn không liên quan ở `jsCompute.test.tsx:132`).
  - Quét tĩnh lại toàn bộ **296/296 tệp** (`VIDEO_HEX=0`, `PADSTART=0`, `HARD_SLICE=0`, `UNSAFE_SPRING=0`, `DUP_COLOR_WITH_ALPHA=0`) và xuất báo cáo hậu kiểm [rev-048](../reviews/rev-048_2026-12-17_hau-kiem-tuan-thu-design-001-sau-plan-048.md).

---

## 3. Ràng buộc & Nguyên tắc Thực hiện
- **Tương thích ngược:** Giữ nguyên toàn bộ public props/exports hiện có của các component; mọi prop mới (`surfaceMode`, `maxItems`, v.v.) đều phải là optional với giá trị mặc định an toàn.
- **Màu khoa học hợp lệ:** Không đổi màu vạch quang phổ Balmer/Lyman (`QuantumEnergyLevelDiagram`), dải đổi màu chất chỉ thị pH (`ChemTitrationBench`), và dải quang phổ khả kiến 380–700nm (`WaveYoungSlitPattern`, `ChemSpectrumAnalyzer`).
- **Phạm vi dự án:** Chỉ chỉnh sửa trong `js-interface-packages/remotion-studio/`; nếu phát sinh nhu cầu chỉnh `slidekit-studio`, `mdx-book-studio` hoặc `domain-visuals` phải hỏi chủ dự án trước.
