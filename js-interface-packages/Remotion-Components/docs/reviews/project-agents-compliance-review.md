# Đánh giá Hiện trạng Dự án theo Quy tắc `AGENTS.md`

**Ngày đánh giá:** 2026-12-03  
**Cơ sở đối chiếu:** `AGENTS.md` (bao gồm quy tắc mới bổ sung tại Mục 2 về Sidebar mặc định đóng và phân tách mục lớn thành các mục con theo chức năng, nhiệm vụ).  
**Phạm vi kiểm toán thực tế:** Toàn bộ **134 tệp `.tsx`** và cấu hình trong `src/libs/` (7 thư viện: `core`, `general`, `math`, `physics`, `chemistry`, `charts`, `code`), `src/examples/`, `src/showcase/registry.tsx` (**132 Showcase items**), `src/App.tsx`, `src/Root.tsx`, `docs/design/` và bộ kiểm thử `src/libs/__tests__/contracts.test.tsx` (**65 tests pass**).

---

## 1. Bảng điểm Tổng hợp theo từng Mục của `AGENTS.md`

| Mục trong `AGENTS.md` | Nội dung quy tắc | Mức độ tuân thủ | Trạng thái | Ghi chú chính |
| :--- | :--- | :---: | :---: | :--- |
| **Mục 1** | Tổ chức thư mục `src/libs/*` & `src/examples/*` | **100%** | Đạt | 7 thư viện tách biệt kèm `index.ts` + `package.json`; 2 ví dụ hoàn chỉnh nằm trọn trong `src/examples/`. |
| **Mục 1** | Phụ thuộc DAG giữa các thư viện & ví dụ | **100%** | Đạt | 0 import chéo giữa domain libs; ví dụ chỉ dùng `@lib/*`, `react`, `remotion`. |
| **Mục 2** | Sidebar cuộn độc lập (`h-screen sticky top-0`) | **100%** | Đạt | `src/App.tsx` cấu hình đúng sidebar sticky cuộn độc lập trên desktop. |
| **Mục 2** | **Sidebar mặc định đóng các mục** | **0%** | **Chưa đạt** | `src/App.tsx` đang khởi tạo tất cả `openGroups` là `true` (mở toàn bộ 132 mục ngay khi tải trang). |
| **Mục 2** | **Tách mục lớn thành mục con theo chức năng, nhiệm vụ** | **0%** | **Chưa đạt** | `LIBRARY_GROUPS` & `ShowcaseItem` chỉ có 1 cấp phẳng; `Math` (35), `Physics` (27), `Core` (19) đang liệt kê phẳng. |
| **Mục 2** | Continuous Update & Showcase Coverage + `Root.tsx` | **100%** | Đạt | 127/127 UI components + 3 core utilities/providers + 2/2 examples (132 mục) đều có demo & docs. |
| **Mục 3** | Inline style & Inline SVG thuần (`0` Tailwind/CSS trong libs) | **100%** | Đạt | 0 `className=`; `@lib/core/katex.css` tách riêng; chỉ dùng Tailwind cho vỏ Showcase. |
| **Mục 3** | Theming động qua `useVideoTheme()`, không hardcode UI hex | **98%** | Đạt | 0 mã hex nền/chữ UI cứng (`#0f172a`, `#1e293b`, `#f8fafc`, `#ffffff`) ngoài `tokens.ts`; chỉ giữ màu khoa học chuyên ngành. |
| **Mục 3** | Hiển thị Toán/Lý/Hóa qua `<Latex />` / `<SvgLatex />` | **99%** | Đạt | 1 chuỗi Unicode phụ còn sót (`CO₂`) tại `PhaseDiagramPT.tsx:81`. |
| **Mục 3** | Safe timeline (`useSafeFrame`/`useSafeVideoConfig`) & Deterministic | **100%** | Đạt | 0 `useCurrentFrame`/`useVideoConfig` ngoài `TimelineContext.tsx`; 0 `Math.random()` / `Date.now()`. |
| **Mục 4** | Export chuẩn `<Name>Props`, `React.FC`, cấm `export *`, `useSvgId()` | **100%** | Đạt | Đã hoàn tất Đợt 1–3 và khóa tự động bằng 65 contract tests trong `contracts.test.tsx`. |
| **Mục 4** | Kế thừa `MotionTimingProps` & Chuẩn hóa hậu tố `Sec` / `style?` phụ | **78%** | Đạt khá | 9/9 effects kế thừa `BaseEffectProps`; còn `0` domain component kế thừa `MotionTimingProps`, 3 file `code/` thiếu `style?` và 3 prop giây chưa đổi sang `...Sec`. |
| **Mục 5** | Đồng bộ specs `docs/design/components/*` & Build/Test/Lint | **100%** | Đạt | 100% component có tài liệu thiết kế; `build:libs`, `tsc --noEmit`, `vite build` và 65/65 tests đều xanh. |

---

## 2. Phân tích Chi tiết Theo từng Nhóm Quy tắc

### 2.1. Tổ chức Thư mục & Phụ thuộc (Mục 1 — Đạt 100%)
- **`src/libs/`**: Đầy đủ 7 thư viện con (`core`: 29 tệp / 16 UI + 2 Context; `general`: 7 tệp / 5 UI; `math`: 40 tệp / 35 UI + 3 Context; `physics`: 30 tệp / 27 UI + 1 Context; `chemistry`: 19 tệp / 17 UI; `charts`: 17 tệp / 15 UI; `code`: 16 tệp / 12 UI + 1 Context) — tổng **127 UI components** và **7 Context files**. Mọi thư viện đều có `package.json` và `index.ts` dùng named export tường minh.
- **`src/examples/`**: Chứa đủ `DefiniteIntegral.tsx`, `ProbabilityStatisticsPresentation.tsx` và `index.ts`. Cả 2 file chỉ import từ `react`, `remotion` và `@lib/*`, không phụ thuộc thư viện UI/đồ họa ngoài.
- **Kiểm tra DAG**: 0 vi phạm import chéo giữa các thư viện domain; toàn bộ logic hình học/toán/màu sắc dùng chung đã nằm tập trung ở `@lib/core`.

### 2.2. Web App Showcase & Quy tắc Điều hướng Sidebar UX (Mục 2 — Cần nâng cấp Sidebar)
- **Điểm mạnh (Continuous Update Rule — Đạt 100%)**:
  - `src/showcase/registry.tsx` đã đăng ký đầy đủ **132 mục** (`core`: 19, `general`: 5, `math`: 35, `physics`: 27, `chemistry`: 17, `charts`: 15, `code`: 12, `examples`: 2). Không có component UI nào bị bỏ sót.
  - `src/Root.tsx` đã đăng ký cả `ProbabilityStatisticsPresentation` (`1920×1080`, 30fps) và `DefiniteIntegral` (`180 frames`, `1920×1080`, 30fps).
  - Giao diện hỗ trợ cả `@remotion/player` lẫn chế độ **Static React Preview** kèm thanh trượt frame tĩnh, chuyển đổi Dark/Light theme, bảng props/slides và nút copy code mẫu.
- **Hai điểm chưa tuân thủ quy tắc Sidebar mới trong `AGENTS.md`**:
  1. **Mặc định các mục sidebar trái đang MỞ thay vì ĐÓNG**:
     - Tại `src/App.tsx` (dòng 14–16):
       ```ts
       const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
         Object.fromEntries(LIBRARY_GROUPS.map((group) => [group.id, true]))
       );
       ```
       và dòng 145 (`openGroups[group.id] ?? true`). Khi người dùng mở ứng dụng, toàn bộ 8 mục lớn mở bung cùng lúc hiển thị danh sách 132 mục trải dài. Theo quy tắc mới, `openGroups` (và trạng thái mở của các mục con) phải khởi tạo là `false`, chỉ tự động mở các mục khớp từ khóa khi có tìm kiếm (`normalizedQuery.length > 0`).
  2. **Chưa tách mục lớn thành các mục con theo chức năng, nhiệm vụ**:
     - Hiện `ShowcaseItem` (`src/showcase/registry.tsx`, dòng 169–193) chỉ có `libraryId` cấp 1 và `src/App.tsx` (dòng 167–188) render danh sách phẳng `group.items`. Điều này khiến các thư viện lớn (`Math & Coordinates` 35 mục, `Physics Simulation` 27 mục, `Core Primitives` 19 mục, `Chemistry` 17 mục, `Charts & Tables` 15 mục, `Code Walkthrough` 12 mục) khó tra cứu nhanh theo đúng nhiệm vụ.
     - Đề xuất sơ đồ phân tách mục con theo chức năng cho 8 nhóm lớn:
       - **Examples (2)**: *Bài giảng & Thuyết trình* (`ProbabilityStatisticsPresentation`), *Minh họa Khái niệm Ngắn* (`DefiniteIntegral`).
       - **Core Primitives (19)**: *Nền tảng & Ngữ cảnh* (`VideoThemeProvider`, `StaticFrameProvider`, `StageLayout`, `Latex`, `useMotionProgress`), *Chuyển động Cơ bản* (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup`), *Hiệu ứng Nhấn & Chiều sâu* (`SpotlightMask`, `HighlighterSweep`, `PulseWave`, `TiltCard3D`, `MotionBlurTrail`), *Phông nền Sinh động* (`AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `FilmGrainOverlay`).
       - **General Presentation (5)**: *Khung Bố cục* (`TitleCard`, `SplitFrame`), *Chú thích & Nhấn mạnh* (`CalloutBox`, `LowerThird`, `StepBadge`).
       - **Math & Coordinates (35)**: *Hệ tọa độ & Giải tích* (`CoordinatePlane`, `AnimatedCurve`, `AsymptoteLine`, `ShadedArea`, `RiemannSum`, `TangentLine`, `PointMarker`, `HalfPlaneRegion`, `CobwebPlot`), *Hình học Phẳng 2D* (`GeometryCanvas`, `GeoPoint`, `GeoSegment`, `GeoLine`, `GeoCircle`, `GeoPolygon`, `GeoAngle`, `VectorArrow`), *Hình học Không gian 3D* (`Space3DCanvas`, `OxyzAxes`, `Polyhedron3D`, `SpaceSegment`, `SpacePlaneSlice`, `DihedralAngleMarker`, `SolidOfRevolution`), *Đại số, Lượng giác & Bảng xét dấu* (`FormulaReveal`, `StepDerivation`, `TermGrouping`, `UnitCircle`, `NumberLine`, `VariationTable`, `SignTable`, `ModularCircle`), *Xác suất & Tổ hợp* (`VennDiagram`, `CombinatorialGrid`, `ProbabilityTree`).
       - **Physics Simulation (27)**: *Sân khấu & Vector Lực* (`PhysicsStage`, `ForceVector`, `VectorSumDiagram`), *Cơ học & Chuyển động* (`TrajectoryMotion`, `InclinedPlaneRig`, `PulleySystem`, `CollisionTrack`, `CircularMotionRig`, `RigidBodyPivot`, `KeplerOrbit`), *Dao động & Sóng* (`SpringOscillator`, `PendulumRig`, `WaveVisualizer`, `StandingWave`, `WaveInterference2D`, `YoungSlitPattern`, `PhasorDiagram`), *Điện, Từ & Quang học* (`ElectricCircuit`, `FieldLines2D`, `ElectromagneticInduction`, `RlcPhasor`, `RayOpticsBench`), *Nhiệt học & Vật lý Hiện đại* (`GasPistonChamber`, `ThermoCycleDiagram`, `EnergyBarGauge`, `EnergyLevelDiagram`, `NuclearDecayView`).
       - **Chemistry (17)**: *Nguyên tử, Liên kết & Cấu trúc* (`BohrAtom`, `OrbitalDiagram`, `PeriodicTableHighlight`, `MoleculeDiagram`, `OrganicStructureBuilder`, `CrystalLattice3D`), *Phản ứng & Nhiệt – Động hóa học* (`ReactionEquation`, `EnergyProfile`, `HessCycleDiagram`, `ReactionKineticsView`, `EquilibriumShiftLab`), *Thí nghiệm, Điện hóa & Quang phổ* (`BeakerVessel`, `LabApparatus`, `TitrationBench`, `ElectrochemicalCell`, `PhaseDiagramPT`, `SpectrumAnalyzer`).
       - **Charts & Tables (15)**: *So sánh & Phân phối* (`BarChart`, `ComboChart`, `HistogramChart`, `BoxPlotChart`, `WaterfallChart`), *Xu hướng & Tương quan* (`LineChart`, `ScatterRegressionChart`, `RadarChart`), *Tỷ trọng & Ma trận* (`PieDonutChart`, `FunnelChart`, `HeatmapMatrix`), *KPI & Dữ liệu Dạng bảng* (`KpiStatCard`, `DataTable`, `ComparisonMatrix`, `TraceTruthTable`).
       - **Code Walkthrough (12)**: *Khung Mã & Điều phối* (`CodeWindow`, `CodeStepPlayer`, `NotebookCodeCell`), *Trình diễn & Giải thích Mã* (`CodeReveal`, `LineHighlighter`, `CodeDiff`, `CodeAnnotation`, `PseudocodeBlock`), *Hệ thống, Trạng thái & API* (`FileTreeExplorer`, `ExecutionWatchPanel`, `TerminalConsole`, `HttpApiPlayground`).

### 2.3. Quy chuẩn Kỹ thuật & Thống nhất Cú pháp (Mục 3 & Mục 4 — Đạt ~94%)
- **Các điểm đã đạt chuẩn tuyệt đối (đã khóa bằng `contracts.test.tsx`)**:
  - **Đợt 1–3 hoàn tất**: `colorUtils.ts`, `useSvgId.ts`, `seriesPalette`, chuẩn hóa alias `durationFrames` / `staggerFrames`, thêm `style?` cho toàn bộ 15 component `charts/`, 17 component `chemistry/`, toàn bộ root component `math/` và `physics/`, chuẩn hóa `maxWidth: '100%'` + `aria-hidden` cho SVG helper, và loại bỏ 100% `useId()` thô cũng như màu `#0f172a`/`#1e293b`/`#f8fafc`/`#ffffff` hardcoded ngoài `tokens.ts`.
  - **127/127 UI component** đều export đúng chuẩn `<Name>Props` và `React.FC<<Name>Props>`, `0` `export *`, `0` static SVG IDs.
- **Các tồn đọng nhỏ cấp độ tinh chỉnh (không chặn build/test)**:
  1. **LaTeX thuần trên text SVG**: Còn `src/libs/chemistry/PhaseDiagramPT.tsx:81` viết `'CO₂: 1 atm thấp hơn điểm ba → Thăng hoa trực tiếp'` (nên cân nhắc render công thức hóa học qua `<SvgLatex>` nếu muốn nhất quán 100%).
  2. **Kế thừa `MotionTimingProps`**: `9/9` hiệu ứng trong `core/effects/` kế thừa `BaseEffectProps`, nhưng các component domain vẫn khai báo trực tiếp `delayFrames?` / `durationFrames?` thay vì `extends MotionTimingProps` (`MotionTimingProps` có `0` lượt `extends`).
  3. **Hậu tố giây (`Sec` vs `Seconds` vs không hậu tố)**: `ThermoCycleDiagram.tsx` và `PhaseDiagramPT.tsx` dùng `cyclePeriodSeconds`, `TrajectoryMotion.tsx` dùng `maxTime` (chưa bổ sung alias `cyclePeriodSec` / `maxTimeSec`).
  4. **Prop `style?` cho 3 component con của `code/`**: `CodeDiff.tsx`, `CodeReveal.tsx`, `LineHighlighter.tsx` chưa có `style?: React.CSSProperties` (các component còn lại của `code/`, `general/`, `core/`, `charts/`, `chemistry/` và root canvas `math/`/`physics/` đã có đủ).

### 2.4. Trạng thái Xác minh Kỹ thuật Hiện tại (Mục 5)
- `npm run build:libs`: Build thành công cả 7 package (`@lib/core` → `@lib/code`).
- `npm test`: **65/65** contract tests trong `src/libs/__tests__/contracts.test.tsx` vượt qua.
- `npm run lint` (`tsc --noEmit`) và `vite build`: Không có lỗi kiểu hay lỗi đóng gói.

---

## 3. Kế hoạch Hành động Đề xuất (Ưu tiên Thực thi)

1. **Ưu tiên 1 — Chuẩn hóa Sidebar UX theo đúng `AGENTS.md` Mục 2 (`src/showcase/registry.tsx` + `src/App.tsx`)**:
   - Thêm thuộc tính phân nhóm chức năng (`subgroupId`, `subgroupLabel`) cho toàn bộ 132 mục trong `SHOWCASE_ITEMS` (kèm định nghĩa `LIBRARY_SUBGROUPS` hoặc helper nhóm rõ ràng).
   - Cập nhật `src/App.tsx`:
     - Khởi tạo mặc định **đóng** tất cả nhóm lớn (`openGroups` = `false`) và **đóng** tất cả mục con (`openSubgroups` = `false`).
     - Render cấu trúc 2 tầng: **Mục lớn (Thư viện / Examples) → Mục con theo chức năng/nhiệm vụ → Danh sách component/ví dụ**, mỗi cấp đều có nút đóng/mở kèm `aria-expanded` và đếm số lượng.
     - Tự động mở cả mục lớn và mục con khi có kết quả tìm kiếm khớp.
2. **Ưu tiên 2 — Tinh chỉnh các điểm lệch nhỏ còn lại ở Mục 3 & Mục 4**:
   - Bổ sung alias `cyclePeriodSec` (`ThermoCycleDiagram`, `PhaseDiagramPT`) và `maxTimeSec` (`TrajectoryMotion`), giữ prop cũ kèm `@deprecated`.
   - Bổ sung `style?: React.CSSProperties` cho `CodeDiff`, `CodeReveal`, `LineHighlighter`.
   - Chuyển dần các component domain có `delayFrames` + `durationFrames` sang `extends MotionTimingProps` và xử lý nốt text `CO₂` tại `PhaseDiagramPT.tsx:81`.
