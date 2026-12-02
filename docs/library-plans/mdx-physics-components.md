# Danh mục component MDX cho Vật lý

Tài liệu này là phần mở rộng chuyên sâu của mục 7 trong `mdx-component-catalogue.md`, được tách riêng để dễ quản lý. Nó bao quát vật lý từ phổ thông, đại học đến Olympic, từ cơ học cổ điển đến lượng tử và vũ trụ học.

---

## 0. Cách dùng tài liệu này

**Mã định danh.** Mỗi component có một mã theo nhóm, ví dụ `MEC-03`. Mã không đổi khi bạn đổi tên component, nên dùng được làm khóa trong bảng theo dõi (xem mục 24).

**Cột "Tầng"** dùng cùng thang với tài liệu chính:
- **T0**: nền tảng, cần chốt trước khi viết nội dung.
- **T1**: nên có sau 2 đến 3 chương thật.
- **T2**: tạo khác biệt, giá trị cao.
- **T3**: mở rộng, tinh chỉnh.

**Cột "Props chính"** chỉ liệt kê tham số cốt lõi. Tham số chung (`id`, `title`, `caption`, `fallback`, `lang`) theo mục 17 của tài liệu chính.

**Bảng theo dõi** ở mục 24 là bảng mẫu để bạn nhập tiến độ từng component.

---

## 1. Nguyên tắc riêng cho component vật lý

1. **Đơn vị SI ở bên trong, đơn vị tùy chọn ở bên ngoài.** Mọi tính toán nội bộ dùng SI; việc hiển thị và nhập liệu theo đơn vị người đọc chọn.
2. **Không bao giờ có số "trần".** Đại lượng đi kèm đơn vị, và nếu là số đo thì đi kèm sai số và chữ số có nghĩa.
3. **Mô phỏng phải đúng trước khi đẹp.** Mỗi mô phỏng có bộ kiểm thử đối chiếu với nghiệm giải tích (nếu có) và kiểm tra bảo toàn (năng lượng, động lượng, mô-men động lượng) trong sai số cho phép.
4. **Bước thời gian cố định, tách khỏi tốc độ khung hình.** Dùng bộ tích lũy (accumulator); kết quả không đổi giữa máy nhanh và máy chậm.
5. **Tất cả tham số lưu được vào URL** (`ShareState`), để độc giả chia sẻ đúng cấu hình mình quan sát.
6. **Có trạng thái "tĩnh"**: ảnh hoặc đồ thị tĩnh kèm bảng số, cho in ấn, tiếp cận và khi tắt JS.
7. **Giảm chuyển động**: mô phỏng không tự chạy khi người dùng bật `prefers-reduced-motion`; mặc định dừng ở trạng thái đầu.
8. **Ghi rõ mô hình**: mỗi mô phỏng nêu giả thiết (bỏ qua ma sát, xấp xỉ góc nhỏ…) và khoảng giá trị hợp lệ.
9. **Hạt giống ngẫu nhiên có thể điều chỉnh** với mô phỏng ngẫu nhiên (Brown, Monte Carlo, lượng tử), để kết quả tái lập được.
10. **Hiệu năng**: mô phỏng nặng chạy trong Web Worker hoặc dùng `OffscreenCanvas`; chỉ nạp khi cuộn tới (`client:visible`).

---

## 2. Kiến trúc mô phỏng đề xuất

Tách ba lớp: **lõi** (thuần logic, không phụ thuộc DOM), **trình vẽ** (SVG, Canvas, WebGL), **điều khiển** (bảng tham số, nút thời gian). Lõi dùng lại được ở máy chủ để dựng ảnh tĩnh.

```js
// packages/physkit/src/core/createSim.js
export function createSim({ init, step, energy, observables }) {
  let state = init();
  let t = 0;
  return {
    step(dt) { state = step(state, dt); t += dt; },
    get state() { return state; },
    get time() { return t; },
    energy: () => energy?.(state),
    observe: () => observables?.(state, t),
    reset(params) { state = init(params); t = 0; },
  };
}
```

```js
// bộ tích phân có thể chọn
export const integrators = { euler, semiImplicitEuler, verlet, rk4, leapfrog, symplectic4 };
```

```mdx
<Simulation id="sim-proj" client:visible
  model="projectile"
  params={{ v0: 20, angle: 45, g: 9.81, drag: 0 }}
  integrator="rk4" dt={0.002}
  show={["trail", "velocity", "energy"]} />
```

Cấu trúc thư mục gợi ý:

```
packages/physkit/src/
  core/        createSim, integrators, units, vectors, rng
  models/      mechanics/, waves/, gravity/, em/, optics/, quantum/, ...
  render/      svg/, canvas/, webgl/
  tests/       analytic/, conservation/
apps/reader/src/components/physics/
  foundation/ semantic/ simulations/ lab/ pedagogy/
```

---

## 3. FND: Nền tảng đại lượng, đơn vị và sai số

| ID | Component | Hiển thị / chức năng | Props chính | Tầng |
|---|---|---|---|---|
| FND-01 | `Quantity` | Đại lượng có đơn vị trong dòng: `9,81 m/s²` | `value`, `unit`, `sig?` | T0 |
| FND-02 | `Unit` | Đơn vị riêng, tự định dạng (`kg·m·s⁻²`) | `of`, `style` | T0 |
| FND-03 | `Uncertain` | Giá trị ± sai số, cách viết chuẩn | `value`, `err`, `type` (`abs`/`rel`) | T0 |
| FND-04 | `SigFig` | Làm tròn theo chữ số có nghĩa | `value`, `n` | T1 |
| FND-05 | `SciNotation` | Ký hiệu khoa học `3,00×10⁸` | `value`, `precision` | T0 |
| FND-06 | `Constant` | Hằng số vật lý có nguồn, bản cập nhật CODATA | `name`, `show` (`value`/`symbol`/`both`) | T0 |
| FND-07 | `ConstantsTable` | Bảng hằng số dùng trong chương | `names[]` | T1 |
| FND-08 | `DimensionCheck` | Kiểm tra thứ nguyên của công thức | `expr`, `expected` | T1 |
| FND-09 | `UnitConverter` | Đổi đơn vị tương tác | `from`, `to`, `quantity` | T2 |
| FND-10 | `SIPrefixes` | Bảng tiền tố SI | | T2 |
| FND-11 | `OrderOfMagnitude` | Thang cỡ độ lớn (log) | `values[]`, `range` | T2 |
| FND-12 | `VectorLabel` | Ký hiệu vector đúng quy ước (mũi tên, in đậm) | `symbol`, `style` | T0 |
| FND-13 | `Tensor` | Hiển thị tensor, chỉ số trên dưới | `symbol`, `indices` | T3 |
| FND-14 | `Frame` | Khai báo hệ quy chiếu và hệ tọa độ | `type`, `axes`, `origin` | T1 |
| FND-15 | `ApproxBadge` | Nhãn xấp xỉ: "góc nhỏ", "vận tốc ≪ c" | `condition`, `error?` | T1 |
| FND-16 | `ValidityRange` | Miền hiệu lực của công thức | `from`, `to` | T1 |
| FND-17 | `ErrorPropagation` | Lan truyền sai số cho biểu thức | `expr`, `vars[]` | T2 |
| FND-18 | `FormatLocale` | Dấu thập phân, nhóm chữ số theo ngôn ngữ | `lang` | T1 |

---

## 4. SEM: Khối ngữ nghĩa vật lý

Dùng chung bộ props `title`, `id`, `number` với khối toán.

| ID | Component | Mục đích | Props riêng | Tầng |
|---|---|---|---|---|
| SEM-01 | `Law` | Định luật (Newton, Ohm, Faraday…) | `name`, `domain?` | T0 |
| SEM-02 | `Principle` | Nguyên lý (bất định, tương đương, Fermat…) | `name` | T0 |
| SEM-03 | `PhysDefinition` | Định nghĩa đại lượng vật lý, kèm đơn vị và thứ nguyên | `quantity`, `symbol`, `unit` | T0 |
| SEM-04 | `Model` | Mô hình và giả thiết | `assumptions[]`, `validity` | T0 |
| SEM-05 | `Assumptions` | Danh sách giả thiết rõ ràng | `items[]` | T1 |
| SEM-06 | `Approximation` | Xấp xỉ và điều kiện áp dụng | `when`, `error` | T1 |
| SEM-07 | `LimitingCase` | Kiểm tra giới hạn ("khi $v\ll c$…") | `case`, `expect` | T1 |
| SEM-08 | `Derivation` | Rút ra công thức từng bước, có lý do vật lý | `steps[]` | T0 |
| SEM-09 | `FormulaCard` | Khung công thức cần nhớ (tên, biểu thức, đơn vị, khi nào dùng) | `items[]` | T1 |
| SEM-10 | `Experiment` | Thí nghiệm kinh điển (Michelson–Morley, Young, Millikan…) | `year`, `people[]`, `apparatus` | T1 |
| SEM-11 | `Observation` | Hiện tượng quan sát được | | T2 |
| SEM-12 | `Phenomenon` | Hiện tượng, cơ chế, ví dụ đời thường | | T2 |
| SEM-13 | `Application` | Ứng dụng kỹ thuật | `field` | T2 |
| SEM-14 | `Misconception` | Quan niệm sai thường gặp và sửa lại | `wrong`, `right` | T1 |
| SEM-15 | `Analogy` | Phép tương tự (dòng điện–dòng nước) và chỗ nó hỏng | `from`, `to`, `breaks` | T2 |
| SEM-16 | `ThoughtExperiment` | Thực nghiệm tưởng tượng (thang máy Einstein, mèo Schrödinger) | `title` | T2 |
| SEM-17 | `SanityCheck` | Kiểm tra hợp lý (đơn vị, cỡ độ lớn, dấu) | `items[]` | T1 |
| SEM-18 | `HistoricalNote` | Ghi chú lịch sử khoa học | `era` | T2 |
| SEM-19 | `OpenQuestion` | Vấn đề còn bỏ ngỏ | `status` | T3 |
| SEM-20 | `Convention` | Quy ước dấu, chiều dương, hệ ký hiệu | | T1 |

---

## 5. PRB: Bài toán và lời giải có cấu trúc

| ID | Component | Mục đích | Props chính | Tầng |
|---|---|---|---|---|
| PRB-01 | `PhysProblem` | Bài toán vật lý chuẩn: **Cho biết, Tìm, Giải, Kiểm tra** | `given[]`, `find[]`, `level` | T0 |
| PRB-02 | `Given` | Khối dữ kiện với đơn vị, ký hiệu và ghi chú | `items[]` | T0 |
| PRB-03 | `Find` | Đại lượng cần tìm | `items[]` | T0 |
| PRB-04 | `Strategy` | Phân tích hướng giải (định luật nào, vì sao) | | T1 |
| PRB-05 | `PhysSolution` | Lời giải thu gọn, từng bước có kiểm tra thứ nguyên | `steps[]`, `defaultOpen` | T0 |
| PRB-06 | `Evaluate` | Đánh giá kết quả: dấu, độ lớn, giới hạn | `checks[]` | T1 |
| PRB-07 | `FreeBodyDiagram` | Sơ đồ lực, hiển thị và có thể kéo vector | `forces[]`, `body` | T1 |
| PRB-08 | `ProblemFigure` | Hình đề bài có đánh dấu dữ kiện | `src`, `labels[]` | T1 |
| PRB-09 | `MultiPart` | Bài nhiều ý (a, b, c) có phụ thuộc | `parts[]` | T1 |
| PRB-10 | `Estimation` | Bài ước lượng kiểu Fermi | `steps[]`, `answerRange` | T2 |
| PRB-11 | `NumericAnswer` | Ô nhập đáp số có đơn vị, chấm theo dung sai | `answer`, `tol`, `unit` | T2 |
| PRB-12 | `SymbolicAnswer` | Nhập đáp số biểu thức, kiểm tra tương đương | `answer`, `vars` | T3 |
| PRB-13 | `ProblemSet` | Bộ bài tập theo mức độ | `problems[]`, `filter` | T1 |
| PRB-14 | `OlympiadProblem` | Bài Olympic (IPhO, VPhO) có nguồn | `source`, `year`, `points` | T2 |
| PRB-15 | `MarkingScheme` | Thang điểm (barem) từng ý | `items[]` (`desc`, `pts`) | T2 |
| PRB-16 | `AlternativeSolution` | Cách giải khác (năng lượng so với lực) | `method` | T2 |
| PRB-17 | `CommonError` | Lỗi sai điển hình trong bài | `wrong`, `why` | T2 |
| PRB-18 | `DataFitProblem` | Bài xử lý số liệu thí nghiệm | `dataset`, `task` | T3 |

---

## 6. SIM: Khung mô phỏng và công cụ điều khiển

| ID | Component | Chức năng | Props chính | Tầng |
|---|---|---|---|---|
| SIM-01 | `Simulation` | Khung chung gắn mô hình, trình vẽ, điều khiển | `model`, `params`, `integrator`, `dt` | T0 |
| SIM-02 | `TimeControls` | Chạy, dừng, bước, tua lại, tốc độ | `speeds[]`, `reverse?` | T0 |
| SIM-03 | `ParamPanel` | Bảng tham số có thanh trượt, ô số, đơn vị | `schema` | T0 |
| SIM-04 | `Presets` | Cấu hình mẫu bấm một lần | `items[]` | T1 |
| SIM-05 | `ResetButton` | Đặt lại | | T0 |
| SIM-06 | `ShareState` | Lưu trạng thái vào URL | `keys[]` | T1 |
| SIM-07 | `IntegratorPicker` | Chọn Euler, RK4, Verlet; xem sai khác | `options[]` | T2 |
| SIM-08 | `EnergyMonitor` | Động năng, thế năng, tổng theo thời gian | `terms[]` | T1 |
| SIM-09 | `ConservationMeter` | Độ trôi của đại lượng bảo toàn | `quantity` | T2 |
| SIM-10 | `LiveGraph` | Đồ thị liên kết thời gian thực với mô phỏng | `series[]`, `window` | T1 |
| SIM-11 | `PhaseSpace` | Đồ thị pha $(x,p)$ | `axes` | T2 |
| SIM-12 | `Trail` | Vệt chuyển động | `length`, `fade` | T1 |
| SIM-13 | `Stroboscope` | Ảnh nhấp nháy (hình ảnh theo khoảng thời gian cố định) | `interval` | T2 |
| SIM-14 | `VectorOverlay` | Chồng vector vận tốc, gia tốc, lực | `quantities[]`, `scale` | T1 |
| SIM-15 | `Ruler` / `Protractor` / `Stopwatch` | Dụng cụ đo trong cảnh | `snap` | T2 |
| SIM-16 | `Grid` | Lưới và thang tỷ lệ | `unit`, `labels` | T1 |
| SIM-17 | `FrameToggle` | Đổi hệ quy chiếu (phòng thí nghiệm, vật, khối tâm) | `frames[]` | T2 |
| SIM-18 | `Compare` | Hai mô phỏng song song (có và không ma sát) | `a`, `b`, `sync` | T2 |
| SIM-19 | `DataExport` | Xuất CSV cho độc giả phân tích | `columns` | T2 |
| SIM-20 | `SeedControl` | Hạt giống ngẫu nhiên | `seed` | T2 |
| SIM-21 | `ErrorBudget` | Hiển thị sai số số học của mô phỏng | | T3 |
| SIM-22 | `Annotations` | Chú thích tại thời điểm cụ thể ("tại đây va chạm") | `events[]` | T2 |
| SIM-23 | `Scrollytelling` | Mô phỏng thay đổi theo đoạn văn đang đọc | `steps[]` | T3 |
| SIM-24 | `StaticFallback` | Ảnh và bảng số thay thế | `image`, `table` | T0 |

---

## 7. VIZ: Hiển thị trường, vector và dữ liệu

| ID | Component | Hiển thị | Props chính | Tầng |
|---|---|---|---|---|
| VIZ-01 | `VectorField2D` | Trường vector (mũi tên hoặc đường dòng) | `fn`, `domain`, `density` | T1 |
| VIZ-02 | `FieldLines` | Đường sức (điện, từ) | `sources[]` | T1 |
| VIZ-03 | `Equipotentials` | Mặt và đường đẳng thế | `potential`, `levels` | T1 |
| VIZ-04 | `ScalarField` | Bản đồ nhiệt của trường vô hướng | `fn`, `colormap` | T1 |
| VIZ-05 | `Contour` | Đường mức | `fn`, `levels` | T1 |
| VIZ-06 | `Streamlines` | Đường dòng chất lưu | `velocity`, `seeds` | T2 |
| VIZ-07 | `VectorField3D` | Trường vector 3D | `fn`, `slice?` | T3 |
| VIZ-08 | `Isosurface` | Mặt đẳng trị (orbital, thế) | `fn`, `iso` | T3 |
| VIZ-09 | `VolumeRender` | Dựng khối (mật độ xác suất) | `data` | T3 |
| VIZ-10 | `ColorLegend` | Chú giải màu có đơn vị | `range`, `unit` | T1 |
| VIZ-11 | `PlotXY` | Đồ thị đại lượng có đơn vị trên trục | `series[]`, `axes` | T0 |
| VIZ-12 | `LogLogPlot` | Đồ thị log-log, bán log, kèm hệ số mũ | `data`, `fit?` | T1 |
| VIZ-13 | `ErrorBarPlot` | Đồ thị có thanh sai số | `data`, `err` | T1 |
| VIZ-14 | `ResidualPlot` | Phần dư của khớp | `data`, `model` | T2 |
| VIZ-15 | `Spectrum` | Phổ (tần số, bước sóng, năng lượng) | `data`, `scale` | T1 |
| VIZ-16 | `Polar` | Đồ thị cực (bức xạ, nhiễu xạ) | `fn` | T2 |
| VIZ-17 | `Heatmap` | Bản đồ nhiệt 2D tổng quát | `matrix` | T1 |
| VIZ-18 | `DiagramSchematic` | Sơ đồ nguyên lý (cơ cấu, mạch, hệ thống) | `source` (SVG) | T1 |
| VIZ-19 | `ScaleRuler` | Thang kích thước, "lũy thừa của mười" | `from`, `to`, `items[]` | T2 |

---

## 8. MEC: Cơ học chất điểm, động học, động lực học, tĩnh học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MEC-01 | `Kinematics1D` | Đồ thị x–t, v–t, a–t liên kết, kéo để đổi | `mode` | T0 |
| MEC-02 | `FreeFall` | Rơi tự do, có hoặc không có lực cản | `h0`, `drag` | T0 |
| MEC-03 | `Projectile` | Ném xiên, tầm xa, độ cao, quỹ đạo | `v0`, `angle`, `drag` | T0 |
| MEC-04 | `RelativeMotion` | Vận tốc tương đối (thuyền qua sông, mưa và xe) | `frames` | T1 |
| MEC-05 | `UniformCircular` | Chuyển động tròn đều, gia tốc hướng tâm | `r`, `omega` | T1 |
| MEC-06 | `VectorAdder` | Cộng, phân tích vector, kéo thả | `vectors[]` | T0 |
| MEC-07 | `Newton2` | Lực, khối lượng và gia tốc, thí nghiệm xe trượt | `F`, `m`, `mu` | T0 |
| MEC-08 | `InclinedPlane` | Mặt phẳng nghiêng, ma sát, phân tích lực | `theta`, `mu` | T0 |
| MEC-09 | `Atwood` | Máy Atwood và hệ ròng rọc | `m1`, `m2` | T1 |
| MEC-10 | `PulleySystem` | Hệ ròng rọc phức hợp | `config` | T2 |
| MEC-11 | `Friction` | Ma sát tĩnh, động, ngưỡng trượt | `mu_s`, `mu_k` | T1 |
| MEC-12 | `Drag` | Lực cản (tuyến tính, bình phương), vận tốc giới hạn | `model`, `k` | T1 |
| MEC-13 | `Collision1D` | Va chạm một chiều (đàn hồi, mềm, một phần) | `m1`, `m2`, `e` | T0 |
| MEC-14 | `Collision2D` | Va chạm hai chiều, bảo toàn động lượng | `params` | T1 |
| MEC-15 | `CenterOfMass` | Khối tâm của hệ, hình dạng bất kỳ | `bodies[]` | T1 |
| MEC-16 | `Impulse` | Xung lượng và lực trung bình | `F(t)` | T2 |
| MEC-17 | `RocketEquation` | Phương trình tên lửa Tsiolkovsky | `ve`, `m0`, `mf` | T2 |
| MEC-18 | `WorkEnergy` | Công, động năng, thế năng, biểu đồ cột năng lượng | `scenario` | T0 |
| MEC-19 | `EnergyDiagram` | Giếng thế, điểm quay đầu, trạng thái cân bằng | `U(x)`, `E` | T1 |
| MEC-20 | `RollerCoaster` | Tàu lượn: năng lượng và lực nén | `track` | T2 |
| MEC-21 | `SpringForce` | Lò xo Hooke, nối tiếp, song song | `k`, `config` | T1 |
| MEC-22 | `Statics` | Cân bằng lực và mô-men | `forces[]` | T1 |
| MEC-23 | `Lever` | Đòn bẩy, mô-men lực | `arms` | T1 |
| MEC-24 | `Truss` | Giàn, lực trong thanh | `nodes`, `members` | T3 |
| MEC-25 | `Beam` | Dầm chịu tải, độ võng | `load`, `support` | T3 |
| MEC-26 | `NonInertialFrame` | Hệ quy chiếu phi quán tính, lực quán tính, lực Coriolis | `frame` | T2 |
| MEC-27 | `Constraints` | Hệ có ràng buộc (hạt trên vòng, đường cong) | `constraint` | T3 |
| MEC-28 | `Lagrangian` | Phương trình Lagrange cho hệ đơn giản, nhập tọa độ suy rộng | `L`, `coords` | T3 |
| MEC-29 | `Hamiltonian` | Phương trình Hamilton, quỹ đạo pha | `H` | T3 |
| MEC-30 | `Noether` | Đối xứng và bảo toàn (minh họa) | `symmetry` | T3 |

---

## 9. ROT: Chuyển động quay và vật rắn

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| ROT-01 | `RotationKinematics` | Góc quay, vận tốc góc, gia tốc góc | `alpha` | T1 |
| ROT-02 | `Torque` | Mô-men lực, tích có hướng | `r`, `F` | T1 |
| ROT-03 | `MomentOfInertia` | Mô-men quán tính của vật mẫu, định lý trục song song | `shape`, `axis` | T1 |
| ROT-04 | `RollingNoSlip` | Lăn không trượt, năng lượng, cuộc đua trên mặt nghiêng | `bodies[]` | T1 |
| ROT-05 | `AngularMomentum` | Bảo toàn mô-men động lượng (người trượt băng) | `I1`, `I2` | T1 |
| ROT-06 | `Gyroscope` | Con quay, tiến động | `omega`, `I` | T3 |
| ROT-07 | `SpinningTop` | Con quay chuyển động tiến động và chương động | `params` | T3 |
| ROT-08 | `RigidBody3D` | Vật rắn 3D, phương trình Euler | `inertiaTensor` | T3 |
| ROT-09 | `TennisRacketTheorem` | Hiệu ứng Dzhanibekov (trục trung gian bất ổn) | `ratios` | T3 |
| ROT-10 | `CentrifugalDemo` | Quả cầu quay, lực ly tâm trong hệ quay | `omega` | T2 |

---

## 10. OSC: Dao động

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| OSC-01 | `SpringMass` | Con lắc lò xo, đồ thị và pha | `k`, `m`, `x0` | T0 |
| OSC-02 | `SimplePendulum` | Con lắc đơn, so góc nhỏ với nghiệm đúng | `L`, `theta0` | T0 |
| OSC-03 | `PhysicalPendulum` | Con lắc vật lý | `I`, `d` | T2 |
| OSC-04 | `DampedOscillator` | Dao động tắt dần: dưới, tới hạn, quá tắt | `gamma` | T1 |
| OSC-05 | `DrivenResonance` | Dao động cưỡng bức, đường cộng hưởng, độ lệch pha | `F0`, `omega_d` | T1 |
| OSC-06 | `CoupledOscillators` | Dao động ghép, phách | `k_c` | T2 |
| OSC-07 | `NormalModes` | Các mode chuẩn của hệ $N$ vật | `N` | T2 |
| OSC-08 | `Lissajous` | Hình Lissajous | `fx`, `fy`, `phi` | T2 |
| OSC-09 | `Beats` | Phách của hai tần số gần nhau | `f1`, `f2` | T1 |
| OSC-10 | `DoublePendulum` | Con lắc kép, hỗn loạn, nhạy điều kiện đầu | `theta1`, `theta2` | T2 |
| OSC-11 | `KapitzaPendulum` | Con lắc ngược ổn định nhờ rung | `amp`, `freq` | T3 |
| OSC-12 | `AnharmonicOscillator` | Dao động phi điều hòa (Duffing) | `beta` | T3 |
| OSC-13 | `PoincareSection` | Mặt cắt Poincaré | `system` | T3 |
| OSC-14 | `VanDerPol` | Dao động tự duy trì | `mu` | T3 |
| OSC-15 | `LCCircuitOscillation` | Dao động điện LC và tương tự cơ học | `L`, `C` | T1 |
| OSC-16 | `Chaos` | Bản đồ phân nhánh, hệ số Lyapunov | `map` | T3 |

---

## 11. WAV: Sóng và âm thanh

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| WAV-01 | `TravelingWave` | Sóng chạy: biên độ, bước sóng, chu kỳ, vận tốc pha | `A`, `lambda`, `f` | T0 |
| WAV-02 | `WaveOnString` | Sóng trên dây, phản xạ ở đầu cố định và tự do | `end`, `pulse` | T1 |
| WAV-03 | `Superposition` | Chồng chất, giao thoa | `waves[]` | T1 |
| WAV-04 | `StandingWaves` | Sóng dừng, nút và bụng | `n`, `bc` | T1 |
| WAV-05 | `WaveSpeedStrings` | Tốc độ sóng $v=\sqrt{T/\mu}$ | `T`, `mu` | T2 |
| WAV-06 | `RippleTank` | Bể sóng 2D: giao thoa, nhiễu xạ khe | `sources[]`, `slit?` | T2 |
| WAV-07 | `Interference2Src` | Giao thoa hai nguồn, vân cực đại, cực tiểu | `d`, `lambda` | T1 |
| WAV-08 | `Diffraction` | Nhiễu xạ khe đơn, khe đôi, cách tử | `a`, `d`, `lambda` | T1 |
| WAV-09 | `Doppler` | Hiệu ứng Doppler, nguồn và máy thu chuyển động | `vs`, `vo` | T1 |
| WAV-10 | `MachCone` | Sóng xung kích, nón Mach | `M` | T2 |
| WAV-11 | `Dispersion` | Tán sắc, vận tốc pha và nhóm | `omega(k)` | T2 |
| WAV-12 | `WavePacket` | Bó sóng, giới hạn bất định | `k0`, `sigma` | T2 |
| WAV-13 | `FourierSynth` | Tổng hợp Fourier, các hài | `harmonics[]` | T1 |
| WAV-14 | `FourierAnalyzer` | Phân tích phổ của tín hiệu nhập | `signal` | T2 |
| WAV-15 | `SoundIntensity` | Cường độ, dB, định luật nghịch đảo bình phương | `P`, `r` | T2 |
| WAV-16 | `ResonanceTube` | Cột khí cộng hưởng, ống kín và hở | `L`, `open` | T2 |
| WAV-17 | `MusicalScales` | Tần số nốt nhạc, âm giai, hòa âm | `tuning` | T3 |
| WAV-18 | `StringInstrument` | Mô hình dây đàn, vị trí gảy | `pluck` | T3 |
| WAV-19 | `Echo` / `Reverb` | Phản xạ âm, thời gian vang | `room` | T3 |
| WAV-20 | `Soliton` | Sóng đơn độc (KdV) | `params` | T3 |
| WAV-21 | `WaveEquation1D` | Phương trình sóng 1D bằng sai phân hữu hạn | `c`, `dx` | T2 |
| WAV-22 | `Seismograph` | Sóng P, S trong động đất | `distance` | T3 |
| WAV-23 | `AudioDemo` | Phát âm thanh tạo từ tham số (có nút bật) | `freq`, `wave` | T2 |

---

## 12. GRV: Hấp dẫn và cơ học thiên thể

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| GRV-01 | `Gravitation` | Lực hấp dẫn giữa hai vật, quan hệ nghịch đảo bình phương | `m1`, `m2`, `r` | T1 |
| GRV-02 | `Orbit` | Quỹ đạo Kepler: elip, parabol, hyperbol | `e`, `a` | T0 |
| GRV-03 | `KeplerLaws` | Ba định luật Kepler, diện tích quét | `e` | T1 |
| GRV-04 | `TwoBody` | Bài toán hai vật, khối tâm | `m1`, `m2` | T2 |
| GRV-05 | `ThreeBody` | Ba vật, hỗn loạn | `ic` | T2 |
| GRV-06 | `NBody` | N vật, lực tương tác | `N`, `method` | T3 |
| GRV-07 | `HohmannTransfer` | Quỹ đạo chuyển Hohmann | `r1`, `r2` | T2 |
| GRV-08 | `EscapeVelocity` | Vận tốc thoát, các vận tốc vũ trụ | `body` | T1 |
| GRV-09 | `LagrangePoints` | Điểm Lagrange, thế hiệu dụng | `mass_ratio` | T3 |
| GRV-10 | `Tides` | Thủy triều | `moon`, `sun` | T3 |
| GRV-11 | `SlingshotAssist` | Hiệu ứng súng cao su hấp dẫn | `planet`, `ship` | T3 |
| GRV-12 | `GravityField` | Trường hấp dẫn, mặt đẳng thế | `bodies[]` | T2 |
| GRV-13 | `Schwarzschild` | Hố đen: bán kính Schwarzschild, quỹ đạo lân cận | `M` | T3 |
| GRV-14 | `GravitationalLensing` | Thấu kính hấp dẫn | `M`, `d` | T3 |
| GRV-15 | `PrecessionPerihelion` | Tiến động cận điểm (Mercury, tương đối rộng) | `e`, `a` | T3 |
| GRV-16 | `SolarSystemScale` | Thang tỷ lệ hệ Mặt Trời | `mode` | T2 |
| GRV-17 | `Satellite` | Vệ tinh: chu kỳ, độ cao, địa tĩnh | `h` | T2 |

---

## 13. FLU: Chất lưu và khí động học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| FLU-01 | `Hydrostatics` | Áp suất theo độ sâu, bình thông nhau | `rho`, `h` | T1 |
| FLU-02 | `Buoyancy` | Lực đẩy Archimedes, nổi, chìm | `rho_obj`, `rho_fl` | T1 |
| FLU-03 | `PascalPrinciple` | Nguyên lý Pascal, máy ép thủy lực | `A1`, `A2` | T2 |
| FLU-04 | `Bernoulli` | Phương trình Bernoulli, ống Venturi | `A1`, `A2` | T1 |
| FLU-05 | `Continuity` | Phương trình liên tục | `A`, `v` | T1 |
| FLU-06 | `Torricelli` | Dòng chảy qua lỗ | `h`, `d` | T2 |
| FLU-07 | `ViscousFlow` | Độ nhớt, dòng Poiseuille | `eta`, `r` | T2 |
| FLU-08 | `ReynoldsNumber` | Chế độ chảy tầng và chảy rối | `Re` | T2 |
| FLU-09 | `StokesDrag` | Lực cản Stokes, vận tốc cuối | `r`, `eta` | T2 |
| FLU-10 | `FlowPastObject` | Dòng chảy quanh vật, đường dòng | `shape`, `Re` | T3 |
| FLU-11 | `KarmanVortex` | Dãy xoáy Kármán | `Re` | T3 |
| FLU-12 | `Airfoil` | Cánh máy bay, lực nâng | `angle`, `v` | T3 |
| FLU-13 | `LatticeBoltzmann` | Mô phỏng chất lưu bằng LBM | `grid`, `tau` | T3 |
| FLU-14 | `SurfaceTension` | Sức căng mặt ngoài, mao dẫn | `gamma`, `r` | T2 |
| FLU-15 | `Hydraulics` | Máy ép, phanh | `config` | T3 |
| FLU-16 | `Vortex` | Xoáy, tuần hoàn | `Gamma` | T3 |

---

## 14. THM: Nhiệt học, nhiệt động lực học, vật lý thống kê

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| THM-01 | `Temperature` | Thang nhiệt độ, đổi đơn vị | `scale` | T1 |
| THM-02 | `HeatCapacity` | Nhiệt dung, trao đổi nhiệt, nhiệt lượng kế | `m`, `c` | T1 |
| THM-03 | `IdealGas` | Khí lý tưởng: hạt va chạm, áp suất, nhiệt độ | `N`, `T`, `V` | T0 |
| THM-04 | `GasLaws` | Boyle, Charles, Gay-Lussac, đồ thị đẳng quá trình | `process` | T1 |
| THM-05 | `PVDiagram` | Đồ thị P–V, công, nhiệt | `process[]` | T1 |
| THM-06 | `FirstLaw` | Nguyên lý một, $\Delta U=Q-W$ | `process` | T1 |
| THM-07 | `HeatEngine` | Động cơ nhiệt: Carnot, Otto, Diesel | `cycle` | T2 |
| THM-08 | `Entropy` | Entropy, mũi tên thời gian | `system` | T2 |
| THM-09 | `HeatConduction1D` | Dẫn nhiệt 1D, phương trình khuếch tán | `k`, `L` | T2 |
| THM-10 | `HeatConduction2D` | Dẫn nhiệt 2D | `grid`, `boundary` | T3 |
| THM-11 | `Radiation` | Bức xạ vật đen, Stefan–Boltzmann, Wien | `T` | T1 |
| THM-12 | `Planck` | Phổ Planck, đối chiếu cổ điển | `T` | T2 |
| THM-13 | `MaxwellBoltzmann` | Phân bố tốc độ phân tử | `T`, `m` | T2 |
| THM-14 | `Brownian` | Chuyển động Brown, khuếch tán | `D`, `seed` | T2 |
| THM-15 | `RandomWalk` | Bước đi ngẫu nhiên, định luật $\sqrt N$ | `N`, `dim` | T1 |
| THM-16 | `PhaseTransition` | Chuyển pha, giản đồ pha | `substance` | T2 |
| THM-17 | `VanDerWaals` | Khí thực, đường đẳng nhiệt tới hạn | `a`, `b` | T3 |
| THM-18 | `IsingModel` | Mô hình Ising, chuyển pha từ | `T`, `J`, `seed` | T3 |
| THM-19 | `Equipartition` | Định lý phân bố đều năng lượng | `dof` | T3 |
| THM-20 | `BoltzmannDistribution` | Phân bố Boltzmann, các mức năng lượng | `levels`, `T` | T2 |
| THM-21 | `StatMechPartition` | Hàm phân hoạch và nhiệt động lực học suy ra | `system` | T3 |
| THM-22 | `ThermalExpansion` | Giãn nở nhiệt | `alpha` | T2 |
| THM-23 | `MaxwellDemon` | Quỷ Maxwell, entropy và thông tin | | T3 |
| THM-24 | `BoseFermi` | Phân bố Bose–Einstein, Fermi–Dirac | `T` | T3 |

---

## 15. ELC: Điện học và mạch điện

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| ELC-01 | `ChargeSandbox` | Đặt điện tích, xem lực Coulomb và trường | `charges[]` | T0 |
| ELC-02 | `CoulombForce` | Định luật Coulomb | `q1`, `q2`, `r` | T1 |
| ELC-03 | `ElectricField` | Trường điện của hệ điện tích | `sources[]` | T0 |
| ELC-04 | `GaussLaw` | Mặt Gauss, thông lượng | `surface`, `charge` | T2 |
| ELC-05 | `ElectricPotential` | Điện thế, mặt đẳng thế | `charges[]` | T1 |
| ELC-06 | `Dipole` | Lưỡng cực, mô-men, trường | `p` | T2 |
| ELC-07 | `Capacitor` | Tụ điện, điện môi, năng lượng | `C`, `d`, `kappa` | T1 |
| ELC-08 | `DCCircuit` | Mạch DC: xây dựng, tính dòng và hiệu điện thế | `elements[]` | T0 |
| ELC-09 | `CircuitBuilder` | Trình dựng mạch kéo thả | `palette` | T2 |
| ELC-10 | `Kirchhoff` | Định luật Kirchhoff với mạch mẫu | `circuit` | T1 |
| ELC-11 | `Resistivity` | Điện trở suất, dây dẫn | `rho`, `L`, `A` | T2 |
| ELC-12 | `RCCircuit` | Mạch RC, đường nạp xả | `R`, `C` | T1 |
| ELC-13 | `RLCircuit` | Mạch RL | `R`, `L` | T2 |
| ELC-14 | `RLCSeries` | Mạch RLC nối tiếp, cộng hưởng | `R`, `L`, `C`, `f` | T1 |
| ELC-15 | `Phasor` | Biểu đồ pha (phasor), trở kháng | `elements` | T1 |
| ELC-16 | `ACPower` | Công suất AC, hệ số công suất | `V`, `I`, `phi` | T2 |
| ELC-17 | `Oscilloscope` | Giả lập dao động ký | `signals[]` | T2 |
| ELC-18 | `DriftVelocity` | Vận tốc trôi của electron | `n`, `I` | T3 |
| ELC-19 | `Semiconductor` | Diode, transistor (đặc tuyến) | `device` | T3 |
| ELC-20 | `Electrostatics2D` | Giải phương trình Poisson/Laplace 2D | `boundary` | T3 |
| ELC-21 | `Conductors` | Dẫn điện, che chắn tĩnh điện | `shape` | T3 |
| ELC-22 | `Dielectric` | Phân cực điện môi | `kappa` | T3 |

---

## 16. MAG: Từ học và điện từ học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MAG-01 | `MagneticField` | Từ trường dòng điện, thanh nam châm | `sources[]` | T0 |
| MAG-02 | `BiotSavart` | Từ trường theo Biot–Savart, vòng dây, ống dây | `geometry` | T2 |
| MAG-03 | `Ampere` | Định luật Ampère, các đường khép kín | `loop`, `current` | T2 |
| MAG-04 | `LorentzForce` | Hạt tích điện trong từ trường, quỹ đạo xoắn | `q`, `v`, `B` | T0 |
| MAG-05 | `Cyclotron` | Xyclotron | `B`, `V` | T2 |
| MAG-06 | `MassSpectrometer` | Khối phổ kế | `species[]` | T2 |
| MAG-07 | `HallEffect` | Hiệu ứng Hall | `n`, `B`, `I` | T3 |
| MAG-08 | `Faraday` | Cảm ứng điện từ, nam châm qua cuộn dây | `B(t)`, `N` | T0 |
| MAG-09 | `Lenz` | Định luật Lenz | `scenario` | T1 |
| MAG-10 | `Generator` / `Motor` | Máy phát, động cơ điện | `type` | T2 |
| MAG-11 | `Transformer` | Máy biến áp | `N1`, `N2` | T2 |
| MAG-12 | `Inductor` | Cuộn cảm, năng lượng từ | `L`, `I` | T2 |
| MAG-13 | `MutualInductance` | Hỗ cảm | `M` | T3 |
| MAG-14 | `EddyCurrents` | Dòng Foucault, phanh từ | `scenario` | T3 |
| MAG-15 | `MaxwellEquations` | Bốn phương trình Maxwell, hình ảnh trường | `form` | T1 |
| MAG-16 | `EMWave` | Sóng điện từ, $\vec E$, $\vec B$, vector Poynting | `f`, `polarization` | T1 |
| MAG-17 | `DipoleRadiation` | Bức xạ lưỡng cực dao động | `f` | T3 |
| MAG-18 | `Antenna` | Giản đồ bức xạ anten | `type` | T3 |
| MAG-19 | `EMSpectrum` | Phổ điện từ, ứng dụng | `highlight` | T1 |
| MAG-20 | `Magnetization` | Sắt từ, thuận từ, nghịch từ, đường trễ | `material` | T3 |
| MAG-21 | `EarthMagnetism` | Từ trường Trái Đất, bão từ | `view` | T3 |
| MAG-22 | `FDTD2D` | Mô phỏng Maxwell 2D bằng FDTD | `grid`, `source` | T3 |

---

## 17. OPT: Quang học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| OPT-01 | `RayOptics` | Tia sáng qua gương, thấu kính | `elements[]` | T0 |
| OPT-02 | `Reflection` | Phản xạ, gương phẳng, cầu | `mirror` | T1 |
| OPT-03 | `Refraction` | Khúc xạ, định luật Snell | `n1`, `n2` | T0 |
| OPT-04 | `TotalInternalReflection` | Phản xạ toàn phần, sợi quang | `n1`, `n2` | T1 |
| OPT-05 | `ThinLens` | Thấu kính mỏng, ảnh, công thức thấu kính | `f`, `d_o` | T0 |
| OPT-06 | `OpticalBench` | Băng quang học: nhiều thấu kính | `elements[]` | T2 |
| OPT-07 | `Prism` | Lăng kính, tán sắc | `A`, `n(λ)` | T2 |
| OPT-08 | `Aberrations` | Cầu sai, sắc sai | `lens` | T3 |
| OPT-09 | `Telescope` / `Microscope` | Kính thiên văn, hiển vi | `config` | T2 |
| OPT-10 | `HumanEye` | Mắt, tật khúc xạ, kính điều chỉnh | `defect` | T2 |
| OPT-11 | `Fermat` | Nguyên lý Fermat | `medium` | T2 |
| OPT-12 | `YoungDoubleSlit` | Giao thoa Young | `d`, `D`, `lambda` | T0 |
| OPT-13 | `SingleSlit` | Nhiễu xạ khe đơn | `a`, `lambda` | T1 |
| OPT-14 | `DiffractionGrating` | Cách tử nhiễu xạ | `N`, `d` | T2 |
| OPT-15 | `ThinFilm` | Giao thoa màng mỏng | `n`, `t` | T2 |
| OPT-16 | `Michelson` | Giao thoa kế Michelson | `arm_diff` | T2 |
| OPT-17 | `Polarization` | Phân cực, định luật Malus | `angle` | T1 |
| OPT-18 | `Brewster` | Góc Brewster | `n` | T3 |
| OPT-19 | `Laser` | Nguyên lý laser, nghịch đảo độ tích lũy | `levels` | T3 |
| OPT-20 | `ColorMixing` | Trộn màu cộng và trừ | `model` | T2 |
| OPT-21 | `Spectroscopy` | Phổ phát xạ và hấp thụ | `element` | T2 |
| OPT-22 | `Rainbow` | Cầu vồng, quang sai giọt nước | `drop` | T3 |
| OPT-23 | `Scattering` | Tán xạ Rayleigh, vì sao trời xanh | `size` | T3 |
| OPT-24 | `Holography` | Giao thoa và ảnh ba chiều | | T3 |
| OPT-25 | `FourierOptics` | Quang học Fourier, lọc không gian | `mask` | T3 |
| OPT-26 | `GaussianBeam` | Chùm Gauss, độ rộng eo | `w0`, `lambda` | T3 |

---

## 18. REL: Thuyết tương đối

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| REL-01 | `MinkowskiDiagram` | Giản đồ không thời gian, các sự kiện, hệ quy chiếu | `events[]`, `frames` | T0 |
| REL-02 | `LorentzTransform` | Phép biến đổi Lorentz | `beta` | T0 |
| REL-03 | `LightClock` | Đồng hồ ánh sáng, giãn nở thời gian | `v` | T0 |
| REL-04 | `LengthContraction` | Co ngắn độ dài | `v`, `L0` | T1 |
| REL-05 | `Simultaneity` | Tính tương đối của đồng thời | `v` | T1 |
| REL-06 | `TwinParadox` | Nghịch lý song sinh, giản đồ | `v`, `trip` | T2 |
| REL-07 | `VelocityAddition` | Cộng vận tốc tương đối | `u`, `v` | T1 |
| REL-08 | `RelativisticDoppler` | Doppler tương đối | `beta` | T2 |
| REL-09 | `EnergyMomentum` | $E^2=(pc)^2+(mc^2)^2$, đồ thị | `m` | T1 |
| REL-10 | `FourVectors` | Bốn vector, bất biến | `vectors[]` | T3 |
| REL-11 | `LadderParadox` | Nghịch lý thang và nhà kho | `v` | T2 |
| REL-12 | `RelativisticAberration` | Sai hướng sao, nhìn đối tượng chuyển động nhanh | `beta` | T3 |
| REL-13 | `EquivalencePrinciple` | Nguyên lý tương đương, thang máy Einstein | `scenario` | T2 |
| REL-14 | `Spacetime Curvature` | Mô phỏng không thời gian cong (hình học) | `mass` | T3 |
| REL-15 | `GPSCorrection` | Hiệu chỉnh tương đối cho GPS | `orbit` | T3 |
| REL-16 | `MuonDecay` | Muon: bằng chứng giãn thời gian | `v` | T2 |
| REL-17 | `CausalStructure` | Nón ánh sáng, nhân quả | | T2 |

---

## 19. QNT: Cơ học lượng tử

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| QNT-01 | `Wavefunction1D` | Hàm sóng, xác suất, pha | `psi` | T0 |
| QNT-02 | `ParticleInBox` | Hạt trong hộp thế, các trạng thái dừng | `n`, `L` | T0 |
| QNT-03 | `QHO` | Dao động tử điều hòa lượng tử | `n`, `omega` | T1 |
| QNT-04 | `Tunneling` | Xuyên hầm qua hàng rào thế | `V0`, `a`, `E` | T1 |
| QNT-05 | `Scattering1D` | Tán xạ, phản xạ, truyền qua | `potential` | T2 |
| QNT-06 | `TDSE1D` | Giải phương trình Schrödinger phụ thuộc thời gian | `V(x)`, `psi0` | T2 |
| QNT-07 | `WavepacketEvolution` | Bó sóng tiến triển và lan rộng | `sigma`, `k0` | T2 |
| QNT-08 | `Uncertainty` | Nguyên lý bất định, $\Delta x\,\Delta p$ | `sigma` | T1 |
| QNT-09 | `DoubleSlitElectron` | Giao thoa electron từng hạt | `rate`, `seed` | T1 |
| QNT-10 | `SternGerlach` | Thí nghiệm Stern–Gerlach, spin | `orientation` | T2 |
| QNT-11 | `BlochSphere` | Qubit trên mặt cầu Bloch | `state` | T1 |
| QNT-12 | `Spin` | Spin-½, phép đo, các hướng | `axis` | T2 |
| QNT-13 | `HydrogenOrbital` | Orbital nguyên tử hydro 2D, 3D | `n`, `l`, `m` | T1 |
| QNT-14 | `RadialProbability` | Phân bố xác suất xuyên tâm | `n`, `l` | T2 |
| QNT-15 | `Measurement` | Phép đo, suy sụp hàm sóng | `observable` | T2 |
| QNT-16 | `Entanglement` | Rối lượng tử, tương quan | `state` | T2 |
| QNT-17 | `BellTest` | Bất đẳng thức Bell, giả lập CHSH | `angles` | T3 |
| QNT-18 | `QuantumCircuit` | Mạch lượng tử đơn giản (cổng H, X, CNOT) | `gates[]` | T2 |
| QNT-19 | `Commutator` | Giao hoán tử, bất định tổng quát | `A`, `B` | T3 |
| QNT-20 | `Dirac` | Ký hiệu Dirac và phép biến đổi cơ sở | `state` | T2 |
| QNT-21 | `Perturbation` | Lý thuyết nhiễu loạn, hiệu ứng Stark | `H1` | T3 |
| QNT-22 | `Superposition` | Chồng chất, giao thoa xác suất | `states` | T1 |
| QNT-23 | `Decoherence` | Mất kết hợp | `rate` | T3 |
| QNT-24 | `Photoelectric` | Hiệu ứng quang điện | `f`, `phi` | T1 |
| QNT-25 | `DeBroglie` | Bước sóng de Broglie | `m`, `v` | T1 |
| QNT-26 | `QuantumWell` | Giếng thế hữu hạn | `V0`, `L` | T2 |
| QNT-27 | `PathIntegral` | Tích phân đường (minh họa) | `paths` | T3 |

---

## 20. ATM: Nguyên tử, hạt nhân, hạt cơ bản

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| ATM-01 | `BohrModel` | Mô hình Bohr, chuyển mức, quang phổ | `n_i`, `n_f` | T1 |
| ATM-02 | `SpectralLines` | Vạch quang phổ hydro, hệ Lyman, Balmer, Paschen | `series` | T1 |
| ATM-03 | `AtomicStructure` | Cấu hình electron, bảng tuần hoàn | `Z` | T1 |
| ATM-04 | `Compton` | Tán xạ Compton | `theta` | T2 |
| ATM-05 | `XRay` | Tia X, phổ đặc trưng | `Z`, `V` | T2 |
| ATM-06 | `RadioactiveDecay` | Phân rã phóng xạ, chu kỳ bán rã, mô phỏng | `N0`, `T½`, `seed` | T0 |
| ATM-07 | `DecayChain` | Chuỗi phân rã | `chain` | T2 |
| ATM-08 | `BindingEnergy` | Đường cong năng lượng liên kết | `A` | T1 |
| ATM-09 | `NuclearReactions` | Phản ứng hạt nhân: phân hạch, nhiệt hạch | `reaction` | T1 |
| ATM-10 | `ChainReaction` | Phản ứng dây chuyền | `k` | T2 |
| ATM-11 | `NuclideChart` | Bảng các nuclide | `highlight` | T2 |
| ATM-12 | `Rutherford` | Thí nghiệm Rutherford, tán xạ alpha | `b` | T2 |
| ATM-13 | `StandardModel` | Bảng các hạt cơ bản | `highlight` | T1 |
| ATM-14 | `FeynmanDiagram` | Biểu đồ Feynman | `process` | T2 |
| ATM-15 | `CloudChamber` | Buồng mây: vết các hạt | `particles` | T3 |
| ATM-16 | `Accelerator` | Máy gia tốc | `type` | T3 |
| ATM-17 | `ParticleDetector` | Máy dò hạt, các lớp phát hiện | | T3 |
| ATM-18 | `Dosimetry` | Liều bức xạ, đơn vị, an toàn | | T3 |
| ATM-19 | `RadiometricDating` | Định tuổi bằng đồng vị phóng xạ | `isotope` | T2 |
| ATM-20 | `Isospin` / `Quarks` | Quark, hadron, màu | | T3 |

---

## 21. SLD: Vật lý chất rắn và vật liệu

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| SLD-01 | `CrystalLattice` | Mạng tinh thể 3D, ô cơ sở | `type` | T2 |
| SLD-02 | `MillerIndices` | Chỉ số Miller, mặt tinh thể | `hkl` | T3 |
| SLD-03 | `BraggDiffraction` | Nhiễu xạ Bragg | `d`, `lambda` | T2 |
| SLD-04 | `BandStructure` | Cấu trúc vùng năng lượng | `material` | T3 |
| SLD-05 | `Semiconductors` | Chất bán dẫn, pha tạp | `doping` | T2 |
| SLD-06 | `PNJunction` | Tiếp xúc p–n, diode | `V` | T3 |
| SLD-07 | `Phonons` | Dao động mạng, phonon | `chain` | T3 |
| SLD-08 | `StressStrain` | Đường cong ứng suất–biến dạng, Young | `material` | T2 |
| SLD-09 | `ElasticWaves` | Sóng đàn hồi trong vật rắn | `modulus` | T3 |
| SLD-10 | `Superconductor` | Siêu dẫn, hiệu ứng Meissner | `T` | T3 |
| SLD-11 | `Magnetism` | Sắt từ, đường trễ | `material` | T3 |
| SLD-12 | `FreeElectronGas` | Khí electron tự do, mức Fermi | `n` | T3 |

---

## 22. AST, GEO, BIO: Thiên văn, địa vật lý, lý sinh

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| AST-01 | `HRDiagram` | Giản đồ Hertzsprung–Russell | `stars` | T2 |
| AST-02 | `StellarEvolution` | Vòng đời của sao | `mass` | T2 |
| AST-03 | `Redshift` | Dịch chuyển đỏ, Hubble | `z` | T2 |
| AST-04 | `HubbleLaw` | Định luật Hubble, đồ thị | `data` | T2 |
| AST-05 | `CosmicScale` | Thang vũ trụ, từ Trái Đất tới siêu đám | `scale` | T2 |
| AST-06 | `CMB` | Nền vi sóng vũ trụ, phổ vật đen | | T3 |
| AST-07 | `BlackbodyStar` | Màu sao và nhiệt độ | `T` | T2 |
| AST-08 | `ExoplanetTransit` | Phương pháp quá cảnh | `Rp`, `Rs` | T3 |
| AST-09 | `Friedmann` | Mô hình Friedmann, giãn nở | `omega` | T3 |
| AST-10 | `Constellations` | Bầu trời sao, tọa độ thiên cầu | `date`, `lat` | T3 |
| GEO-01 | `Atmosphere` | Các tầng khí quyển, áp suất, nhiệt độ | `h` | T2 |
| GEO-02 | `Coriolis` | Lực Coriolis, hoàn lưu | `lat` | T2 |
| GEO-03 | `ClimateBalance` | Cân bằng năng lượng, hiệu ứng nhà kính | `albedo`, `ghg` | T3 |
| GEO-04 | `SeismicWaves` | Sóng địa chấn, cấu trúc Trái Đất | `layers` | T3 |
| GEO-05 | `PlateTectonics` | Kiến tạo mảng (mô hình đơn giản) | | T3 |
| BIO-01 | `ActionPotential` | Điện thế hoạt động (Hodgkin–Huxley) | `I` | T3 |
| BIO-02 | `ECG` | Điện tâm đồ, mô hình đơn giản | `rate` | T3 |
| BIO-03 | `BloodFlow` | Dòng máu, Poiseuille, huyết áp | `r`, `eta` | T3 |
| BIO-04 | `Biomechanics` | Cơ sinh học (đòn bẩy xương khớp) | `joint` | T3 |
| BIO-05 | `Diffusion` | Khuếch tán qua màng | `D`, `L` | T3 |
| BIO-06 | `MedicalImaging` | Nguyên lý X-quang, CT, MRI, siêu âm | `method` | T3 |

---

## 23. LAB và PED: Thí nghiệm, xử lý số liệu, sư phạm

### 23.1 LAB: Thí nghiệm và dữ liệu

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| LAB-01 | `VirtualLab` | Phòng thí nghiệm ảo có dụng cụ | `apparatus[]` | T2 |
| LAB-02 | `Apparatus` | Dụng cụ (đồng hồ, ampe kế, thước kẹp) với độ chính xác | `type`, `resolution` | T2 |
| LAB-03 | `DataTable` | Bảng số liệu có cột đại lượng và sai số | `columns`, `rows` | T0 |
| LAB-04 | `LinearFit` | Hồi quy tuyến tính, hệ số, sai số, $R^2$ | `x`, `y`, `err` | T1 |
| LAB-05 | `CurveFit` | Khớp hàm tổng quát | `model`, `p0` | T2 |
| LAB-06 | `Linearize` | Tuyến tính hóa (log, nghịch đảo) | `transform` | T2 |
| LAB-07 | `UncertaintyBudget` | Bảng nguồn sai số | `sources[]` | T2 |
| LAB-08 | `RepeatedMeasure` | Đo lặp, trung bình, độ lệch chuẩn | `data` | T1 |
| LAB-09 | `Histogram` | Phân bố kết quả đo | `data`, `bins` | T1 |
| LAB-10 | `ImportData` | Nhập dữ liệu thật (CSV) | `schema` | T3 |
| LAB-11 | `Protocol` | Quy trình thí nghiệm từng bước | `steps[]` | T1 |
| LAB-12 | `LabReport` | Khung báo cáo (mục đích, phương pháp, kết quả, thảo luận) | `sections` | T3 |
| LAB-13 | `SafetyNotice` | Lưu ý an toàn | `level` | T1 |
| LAB-14 | `ComparisonTheory` | So sánh số liệu với lý thuyết | `data`, `model` | T2 |
| LAB-15 | `ChiSquare` | Kiểm định mức độ phù hợp | `data`, `model` | T3 |

### 23.2 PED: Sư phạm vật lý

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| PED-01 | `PredictObserveExplain` | Dự đoán, quan sát, giải thích (POE) | `question`, `options`, `sim` | T1 |
| PED-02 | `ConceptQuestion` | Câu hỏi khái niệm (kiểu FCI), không cần tính toán | `q`, `options`, `why` | T1 |
| PED-03 | `PredictThenReveal` | Đóng băng đáp án đến khi người đọc đoán | `prompt`, `answer` | T1 |
| PED-04 | `SimExplore` | Bài khám phá có hướng dẫn quanh mô phỏng | `tasks[]` | T2 |
| PED-05 | `WhatIf` | "Điều gì xảy ra nếu…" đổi tham số và so sánh | `scenarios[]` | T2 |
| PED-06 | `RealWorldLink` | Liên hệ đời sống | `example` | T1 |
| PED-07 | `DemoVideo` | Video thí nghiệm có phụ đề | `src` | T2 |
| PED-08 | `ConceptMapPhysics` | Bản đồ khái niệm liên kết các định luật | `nodes`, `edges` | T2 |
| PED-09 | `ReviewCard` | Thẻ ôn công thức, định luật | `front`, `back` | T2 |
| PED-10 | `ProgressionPath` | Lộ trình học theo mức độ | `levels` | T3 |

---

## 24. Bảng theo dõi tiến độ

Sao chép mẫu sau vào bảng tính hoặc Notion, mỗi dòng ứng với một mã component.

| ID | Component | Nhóm | Tầng | Trạng thái | Lõi (core) | Trình vẽ | Kiểm thử đối chiếu | A11y | In ấn | Người phụ trách | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|
| MEC-03 | `Projectile` | MEC | T0 | `design` | ☐ | ☐ | ☐ | ☐ | ☐ | | |

**Giá trị cột Trạng thái:** `idea` → `spec` → `design` → `core` → `render` → `tested` → `docs` → `published` (hoặc `deprecated`).

**Định nghĩa "xong" cho một component mô phỏng:**
1. Lõi có kiểm thử đối chiếu nghiệm giải tích và kiểm tra bảo toàn.
2. Có trạng thái tĩnh (`StaticFallback`) và bản in.
3. Điều khiển bằng bàn phím và có nhãn cho trình đọc màn hình.
4. Tôn trọng giảm chuyển động.
5. Lưu được trạng thái vào URL.
6. Có trang tài liệu: mục đích, mô hình, giả thiết, khoảng hợp lệ, ví dụ MDX, ảnh chụp.
7. Đã đo hiệu năng trên điện thoại tầm trung.

---

## 25. Kiểm thử và đảm bảo chất lượng cho vật lý

| Loại kiểm thử | Mô tả | Ví dụ |
|---|---|---|
| Nghiệm giải tích | So sánh mô phỏng với công thức đã biết | Con lắc góc nhỏ: $T=2\pi\sqrt{L/g}$ |
| Bảo toàn | Theo dõi năng lượng, động lượng, mô-men động lượng | Quỹ đạo Kepler dùng bộ tích phân symplectic |
| Giới hạn | Kiểm tra các giới hạn đã biết | $v\ll c$ cho kết quả cổ điển |
| Thứ nguyên | Mọi công thức nhất quán đơn vị | `DimensionCheck` trong kiểm thử tự động |
| Tái lập | Cùng hạt giống cho cùng kết quả | Brown, Monte Carlo |
| Độc lập với khung hình | Kết quả không phụ thuộc FPS | Chạy 30 và 144 FPS, so sánh |
| Ổn định số | Không "nổ" ở tham số cực đoan | Thử biên các thanh trượt |
| Hình ảnh | So ảnh chụp trạng thái tĩnh | Kiểm thử hồi quy giao diện |
| Nội dung | Thông tin thật: hằng số, dữ liệu | Đối chiếu nguồn chuẩn (CODATA, PDG) |
| Sư phạm | Người học thật thử | Ghi nhận chỗ hiểu sai |

---

## 26. Thư viện hỗ trợ gợi ý

Danh sách chỉ để định hướng; hãy kiểm tra phiên bản, giấy phép và mức duy trì trước khi chọn.

| Mục đích | Gợi ý |
|---|---|
| Vật rắn 2D | `matter-js`, `planck-js` (Box2D) |
| Vật rắn 3D | `rapier`, `cannon-es` |
| Dựng hình 3D | `three.js` |
| Đồ thị, hình học | `Mafs`, `JSXGraph`, `Observable Plot`, `D3`, `Plotly` |
| Đơn vị | `mathjs` (có đơn vị), `js-quantities`, `unitmath` |
| Công thức | `KaTeX` (+ `mhchem` cho hóa học) |
| Tính số nặng | Web Worker, WebAssembly, WebGPU |
| Python trong trình duyệt | Pyodide (NumPy, SciPy) cho ô tính |
| Ma trận, đại số tuyến tính | `mathjs`, `ml-matrix` |
| FFT | `fft.js` hoặc tự viết |
| Âm thanh | Web Audio API |
| Mạch điện | tự viết bộ giải MNA nhỏ |
| Phương trình vi phân | tự viết RK4, Verlet; hoặc `odex` |

---

## 27. Gợi ý kế hoạch triển khai

**Giai đoạn A (nền tảng):** FND-01…06, 12; SEM-01…04, 08; PRB-01…03, 05; SIM-01…03, 05, 24; VIZ-11.
**Giai đoạn B (cơ học và dao động cốt lõi):** MEC-01…03, 06…08, 13, 18; OSC-01, 02; WAV-01.
**Giai đoạn C (điện từ và quang):** ELC-01, 03, 08; MAG-01, 04, 08; OPT-01, 03, 05, 12.
**Giai đoạn D (nhiệt, hiện đại):** THM-03; REL-01…03; QNT-01, 02; ATM-06.
**Giai đoạn E (nâng cao, Olympic):** Các mục T2, T3 theo nhu cầu từng khóa.

Một chương vật lý điển hình nên có: `LearningObjectives` → `PredictObserveExplain` → `Law` + `Derivation` → mô phỏng chính → `PhysProblem` với `PhysSolution` → `Misconception` + `SanityCheck` → `ConceptQuestion` → `ProblemSet`.

---

## 28. Ví dụ MDX hoàn chỉnh

```mdx
import { Law, Derivation, PhysProblem, Given, Find, PhysSolution, Misconception } from '@/components/physics';
import { Simulation, Quantity, Constant, Uncertain } from '@/components/physics';

<PredictObserveExplain
  question="Một quả bóng ném lên với góc nào thì bay xa nhất (bỏ qua lực cản)?"
  options={["30°", "45°", "60°"]}
  answer="45°"
>
Quan sát bằng mô phỏng bên dưới, thử đổi góc rồi so với dự đoán của bạn.
</PredictObserveExplain>

<Law name="Chuyển động ném xiên">

Với tốc độ ban đầu $v_0$ và góc ném $\theta$, tầm xa trên mặt phẳng ngang là

$$R=\frac{v_0^{2}\sin 2\theta}{g}\tag{3.1}$$

</Law>

<Simulation id="sim-proj" client:visible
  model="projectile"
  params={{ v0: 20, angle: 45, g: 9.81, drag: 0 }}
  integrator="rk4" dt={0.002}
  show={["trail","velocity","energy"]}
  share />

Với $g=$<Constant name="g" show="value" />, tầm xa cực đại là <Quantity value={40.8} unit="m" sig={3} />.

<PhysProblem level="cơ bản">
<Given items={[{sym:"v_0", val:20, unit:"m/s"}, {sym:"\\theta", val:30, unit:"°"}]} />
<Find items={["R"]} />

<PhysSolution>

Áp dụng $(3.1)$: $R=\dfrac{20^{2}\sin 60^{\circ}}{9{,}81}\approx 35{,}3\ \text{m}$.

</PhysSolution>
</PhysProblem>

<Misconception wrong="Vật nặng hơn rơi nhanh hơn." right="Khi bỏ qua lực cản, mọi vật rơi cùng gia tốc $g$.">

</Misconception>
```

---

## 29. Cập nhật về sau

- Khi thêm component mới, cấp mã mới theo nhóm (ví dụ `MEC-31`), không dùng lại mã đã bỏ.
- Khi bỏ component, đánh dấu `deprecated` trong bảng theo dõi và giữ nhãn trong tài liệu.
- Các tên và props ở đây là **đề xuất**; hãy chốt bản cuối trong tài liệu thiết kế của bạn trước khi viết nội dung hàng loạt.
