# Tổng hợp Tuân thủ `design-001` Toàn Thư viện `remotion-studio` (296/296 tệp)

- **Ngày tổng hợp:** 2026-12-17
- **Phạm vi:** Toàn bộ **296 / 296 tệp `.tsx`** trong `js-interface-packages/remotion-studio/src/lib/` (tổng hợp kết quả từ `rev-041` → `rev-046`)
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Tiền nhiệm (Trước đó):** [rev-041](rev-041_2026-12-17_ra-soat-design-001-core-layouts-compute.md) · [rev-042](rev-042_2026-12-17_ra-soat-design-001-primitives.md) · [rev-043](rev-043_2026-12-17_ra-soat-design-001-video-va-28-templates.md) · [rev-044](rev-044_2026-12-17_ra-soat-design-001-domains-math.md) · [rev-045](rev-045_2026-12-17_ra-soat-design-001-domains-physics-chemistry.md) · [rev-046](rev-046_2026-12-17_ra-soat-design-001-domains-charts-code.md)
- **Kế nhiệm (Tiếp theo):** [plan-048](../plans/plan-048_2026-12-17_tai-thiet-ke-va-tinh-chinh-88-component-tuan-thu-design-001.md) *(Kế hoạch tái thiết kế & tinh chỉnh 88 component theo ưu tiên `P0 / P1 / P2`)*

---

## 1. Bảng Tổng hợp Tỷ lệ Tuân thủ Toàn thư viện (296/296 tệp)

| Giai đoạn | Phân khu | Báo cáo | Tổng tệp | ✅ Đạt | 🔧 Refine | 🎨 Redesign | Tỷ lệ Đạt |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **GĐ 1** | `core/` (20) + `layouts/` (5) + `compute/` (2) | [rev-041](rev-041_2026-12-17_ra-soat-design-001-core-layouts-compute.md) | 27 | 23 | 4 | 0 | 85.2% |
| **GĐ 2** | `primitives/` (`typography/`, `overlays/`, `surfaces/`, `effects/`, `code/`, `media/`) | [rev-042](rev-042_2026-12-17_ra-soat-design-001-primitives.md) | 42 | 36 | 6 | 0 | 85.7% |
| **GĐ 3** | `video/` (`themes/`, `stage/`, `navigation/`, `templates/` & 28 Templates) | [rev-043](rev-043_2026-12-17_ra-soat-design-001-video-va-28-templates.md) | 45 | 12 | 30 | 3 | 26.7% |
| **GĐ 4** | `domains/math/` (`contexts/`, `shared/`, `fastcalc/`, `fastgeo/`, `fastgraph/`, `space3d/`, `standalone/`, `Video*`) | [rev-044](rev-044_2026-12-17_ra-soat-design-001-domains-math.md) | 76 | 68 | 8 | 0 | 89.5% |
| **GĐ 5** | `domains/physics/` (33) + `domains/chemistry/` (24) | [rev-045](rev-045_2026-12-17_ra-soat-design-001-domains-physics-chemistry.md) | 57 | 43 | 14 | 0 | 75.4% |
| **GĐ 6** | `domains/charts/` (33) + `domains/code/` (16) | [rev-046](rev-046_2026-12-17_ra-soat-design-001-domains-charts-code.md) | 49 | 26 | 23 | 0 | 53.1% |
| **Tổng** | **Toàn thư viện `remotion-studio/src/lib/`** | **`rev-041`..`rev-046`** | **296** | **208** | **85** | **3** | **70.3%** |

> **Tổng cộng có 88 tệp duy nhất cần hành động** (**85 🔧 Refine** + **3 🎨 Redesign**, chiếm **29.7%** toàn thư viện).

---

## 2. Phân tích Điểm mạnh & Điểm nghẽn Hệ thống theo T1–T7

### 2.1. Điểm mạnh
- **Nền tảng cốt lõi vững (`core/`, `primitives/`, `domains/math/` đạt 85.2%–89.5%):** Kiến trúc `VideoTheme` (4 `CanonicalThemeId`), `StageContext.safeInsets`, `RenderCapabilitiesContext` và các engine trực quan toán học (`fastcalc`, `fastgeo`, `fastgraph`, `space3d`) đã được chuẩn hóa tốt.
- **Kỷ luật màu `VideoTheme` cao ở tầng nền:** 0 màu hiển thị hardcode tại `core/`, `layouts/`, `compute/`, `primitives/` và toàn bộ `domains/math/` (76/76 tệp).

### 2.2. 5 Điểm nghẽn Hệ thống Lớn nhất
1. **Đồng phục "SaaS-card kit" & thiếu responsive 9:16 ở `video/` (`rev-043`):** Kéo tỷ lệ đạt của `video/` xuống **26.7%** — `VideoSceneScaffold` ép khung card + `borderTop: 3px` đồng loạt và **22 tệp** dùng lưới `gridTemplateColumns` ngang cố định.
2. **Độ phủ `reducedMotion` chưa khép kín (T5):** **29 tệp** trong `domains/` dùng `spring()` thô chưa qua `useMotionProgress()` (`math/`: 4, `physics/`: 4, `chemistry/`: 4, `charts/`: 10, `code/`: 7) và **10 tệp** ở `core/`/`primitives/`/`video/` chưa đọc `useRenderCapabilities()`.
3. **Màu hardcode UI/vật liệu & `boxShadow` thủ công (T1):** **11 tệp** còn `#hex`/`rgba` hardcode (`video/stem/`: 2, `physics/`: 1, `chemistry/`: 5, `charts/`: 2, `code/`: 1), **3 tệp** dùng `boxShadow` thủ công (`FloatingNotice`, `SpeechBubble`, `GeoTheoremBadge` — ngoài ra `TraceTruthTable` cũng có `boxShadow`), và **1 tệp** hardcode `borderRadius` (`fast-scene-view`).
4. **Cắt cứng mảng dữ liệu `.slice(0, N)` (T5):** **16 template** trong `video/templates/` cắt cứng mảng đầu vào (`slice(0, 3|4|5|8)`), dễ làm mất dữ liệu khi nội dung vượt ngưỡng.
5. **Trùng lặp helper & thiếu `tabular-nums` (T2/T6):** **6 tệp `code/standalone/`** lặp lại helper `colorWithAlpha` cục bộ thay vì dùng `toRgba` từ `@lib/core`, và **9 tệp** bảng/số liệu (`KaraokeCaption`/timecode/bảng toán/bảng thống kê `faststats/`) cần đồng bộ `tabular-nums` hoặc `useRenderCapabilities()`.

---

## 3. Xếp hạng Ưu tiên Triển khai `P0 / P1 / P2` (Đầu vào cho `plan-048`)

### 🔴 P0 — Tác động cao nhất (Redesign & Lỗi Token T1)
- **3 tệp `🎨 Redesign` (`video/`):**
  - `video/templates/shared/VideoSceneScaffold.tsx` (`frontend-design` · `layout` · `harden`)
  - `video/templates/stem/VideoAlgorithmTraceScene.tsx` (`colorize` · `adapt` · `harden`)
  - `video/templates/stem/VideoPhysicsForceDiagramScene.tsx` (`colorize` · `adapt` · `harden`)
- **9 tệp màu hardcode UI/vật liệu (`domains/`):**
  - `WaveYoungSlitPattern.tsx`, `AppChemElectrochemicalCell.tsx`, `InorgChemCrystalLattice3D.tsx`, `ChemBeakerVessel.tsx`, `ChemLabApparatus.tsx`, `ChemSpectrumAnalyzer.tsx`, `KpiStatCard.tsx`, `TraceTruthTable.tsx` (kèm `boxShadow`), `CodeTerminalConsole.tsx`.
- **3 tệp `boxShadow` thủ công & 1 `borderRadius` hardcode:**
  - `FloatingNotice.tsx`, `SpeechBubble.tsx`, `GeoTheoremBadge.tsx`, `fast-scene-view.tsx`.

### 🟠 P1 — Responsive 9:16, Phòng thủ dữ liệu & `reducedMotion` (T4 / T5)
- **20 template `video/`** bổ sung responsive 9:16 (`stage.isPortrait` / `auto-fit`).
- **14 template `video/`** bỏ cắt cứng `.slice(0, N)` (cộng 2 tệp P0 STEM ở trên = 16 tệp).
- **29 tệp `domains/`** chuyển `spring()` thô sang `useMotionProgress()`.
- **10 tệp `core/` / `primitives/` / `video/`** bổ sung `useRenderCapabilities()` (`ClipWipe`, `StrokeDraw`, `SplitFrame`, `fast-scene-view`, `HighlighterSweep`, `KaraokeCaption`, `RotatingText`, `TimecodeCounter`, `VideoSequenceFlow`, `VideoTransitionTrack`).

### 🟡 P2 — Tinh chỉnh Typography, Khử trùng lặp & Polish (T2 / T3 / T6)
- **6 tệp `code/standalone/`** xóa helper `colorWithAlpha` trùng, dùng `toRgba` từ `@lib/core` (`CodeDiff`, `CodeExecutionWatchPanel`, `CodeFileTreeExplorer`, `CodeLineHighlighter`, `CodeNotebookCell`, `CodePseudocodeBlock`).
- **9 tệp số liệu/bảng** bổ sung `fontVariantNumeric: 'tabular-nums'` (`VideoTimelineControls`, `VideoChapterIndex`, `VideoDataStoryChartScene`, `VideoPhysicsExperimentLabScene`, `CalcSignTable`, `CalcVariationTable`, `StatContingencyTableView`, `StatJointRVMatrixView`, `StatSummaryPanel`).
- **5 template** bỏ nhãn `padStart(2, '0')` trang trí (`VideoAgendaRoadmapScene`, `VideoLessonIntroScene`, `VideoPillarGridScene`, `VideoProcessFrameworkScene`, `VideoStepDerivationScene`).
- **4 template** nâng cấp `TheoryRichText` (KaTeX) (`VideoStepDerivationScene`, `VideoWorkedExampleScene`, `VideoChemistryReactionScene`, `VideoFunctionAnalysisScene`) + tinh chỉnh `VideoBeatOverlay`, `VideoVerticalShortStage`, `VideoChapterIndex` (`.normalize('NFC')`), `StatVennDiagram` (guard `sets.length`).
