# 11. Thiết kế Cải tiến Toàn diện `@lib/physics` cho Vật lý THPT & HSG Việt Nam

> **Ghi chú phạm vi:** Trong hệ thống hiện tại, `@lib/math` đã được nâng cấp toàn diện qua các pha P0–P3 (xem [`10-lib-math-vietnam-thpt-hsg.md`](./10-lib-math-vietnam-thpt-hsg.md)). Thư viện đang còn mỏng và cần mở rộng tương xứng để làm video **Vật lý THPT (chương trình GDPT 2018: Lớp 10–12, ôn thi THPTQG)** và **Bồi dưỡng Học sinh giỏi (HSG Tỉnh, HSG Quốc gia VPhO)** chính là **`@lib/physics`** (`src/libs/physics/`). Tài liệu này đánh giá thực trạng `@lib/physics` và đề xuất kiến trúc nâng cấp toàn diện cho thư viện này, đồng thời giữ nguyên quy tắc DAG của repository (`@lib/physics` chỉ import từ `@lib/core`, phối hợp với `@lib/math` ở tầng Composition).

---

## 1. Đánh giá thẳng thắn hiện trạng `@lib/physics`

### 1.1. Quy mô hiện tại quá mỏng (mới có 6 component)
Hiện tại `src/libs/physics/` mới chỉ có `PhysicsStage`, `PhysicsContext`, `ForceVector`, `TrajectoryMotion`, `SpringOscillator`, `PendulumRig` và `WaveVisualizer`. Bộ này mới dừng ở mức demo cơ bản cho vài hiện tượng rời rạc, chưa thể dựng trọn vẹn các bài giảng trọng tâm của **Vật lý 10–12 (GDPT 2018)** hay **chuyên đề HSG** (như mặt phẳng nghiêng – ròng rọc, giản đồ pha dao động, sóng dừng & giao thoa, mạch điện RLC/mạch cầu, khí lý tưởng – chu trình nhiệt, quang hình – khe Y-âng, chuyển động hạt mang điện trong từ trường).

### 1.2. Các giới hạn kỹ thuật ngay trong 6 component hiện có

| Component hiện tại | Giới hạn thực tế khi làm video Vật lý THPT / HSG |
| :--- | :--- |
| `PhysicsStage` | • Không có mũi tên ở đầu dương trục $Ox, Oy$, không có nhãn gốc $O$ và vạch chia số tự động (`niceTickValues`).<br>• Lưới luôn chia cố định bước `1 m`: nếu mô phỏng hạt electron trong từ trường ($1\text{ cm}$ hoặc $1\text{ mm}$) hoặc quỹ đạo hành tinh ($10^{11}\text{ m}$), vòng lặp `for (let gx = minGridX; gx <= maxGridX; gx++)` sẽ treo hoặc mất lưới hoàn toàn.<br>• Chưa có `<clipPath>` theo khung stage (`clipStage`), chưa hỗ trợ mặt đất/tường/mặt bàn chuẩn hình vẽ SGK. |
| `ForceVector` | • Chỉ nhận `origin: [number, number]` tĩnh — không thể tự động bám theo vật đang chuyển động hoặc đọc vị trí theo thời gian `t` nếu composition không tính tay lại ở ngoài.<br>• Chưa có `halo` trên nhãn `F_x`, `F_y`, `\vec{F}` nên chữ dễ bị đường lưới hoặc thân mũi tên cắt ngang.<br>• Thiếu hiển thị góc hợp bởi vector với phương ngang/nghiêng ($\alpha$), thiếu chế độ vẽ **quy tắc hình bình hành tổng hợp lực** (`VectorSumDiagram`). |
| `TrajectoryMotion` | • Mới chỉ vẽ chấm tròn + vệt quỹ đạo; **thiếu vector vận tốc $\vec{v}(t)$ (tiếp tuyến)**, **vector gia tốc $\vec{a}(t)$** (hoặc $a_t, a_n$) và **chế độ ảnh hoạt nghiệm (strobe snapshots)** theo từng khoảng $\Delta t$ đều.<br>• Chỉ nhận hàm `positionAt(t)` đóng sẵn — chưa hỗ trợ giải phương trình vi phân lực cản không khí hay trường điện từ bằng RK4 deterministic. |
| `SpringOscillator` | • Chỉ hỗ trợ phương ngang/thẳng đứng thuần túy (không xoay nghiêng theo góc $\alpha$ của mặt phẳng nghiêng).<br>• Con lắc lò xo thẳng đứng **thiếu đánh dấu độ dãn tự nhiên $\Delta\ell_0$**, vị trí lò xo không biến dạng, và không hiển thị lực đàn hồi $\vec{F}_{đh}$ / lực kéo về $\vec{F}_{kv}$.<br>• Chưa kết nối được với **Vòng tròn pha (Fresnel)** và **Thanh cơ năng ($W_đ, W_t$)** đồng bộ cùng thời điểm `t`. |
| `PendulumRig` | • Bị khóa cứng vào công thức gần đúng nhỏ $\theta = \theta_0 \cos(\omega t + \varphi)$: không mô phỏng được **con lắc vướng đinh** (đổi chiều dài $L_1 \to L_2$ khi đi qua vị trí cân bằng — dạng cực quen của đề THPTQG/HSG), **dao động góc lớn**, hay **lực căng dây $\vec{T}$ & trọng lực $\vec{P}$** biến thiên trên dây treo. |
| `WaveVisualizer` | • Mới chỉ vẽ 1 sóng ngang hình sin truyền thẳng đơn giản.<br>• Hoàn toàn thiếu **Sóng dừng** (nút, bụng, đường bao), **Giao thoa 2 nguồn sóng 2D** (hệ vân cực đại/cực tiểu hypebol), **Sóng dọc** (phân bố nén/dãn), và **Giao thoa ánh sáng Y-âng**. |

### 1.3. Các mảng kiến thức Vật lý THPT (GDPT 2018) & HSG hoàn toàn bị bỏ trống
- **Cơ học chất điểm & Vật rắn (Lớp 10 + HSG)**: Không có **Mặt phẳng nghiêng**, **Hệ ròng rọc / máy Atwood**, **Va chạm 1D/2D bảo toàn động lượng**, **Chuyển động tròn & Lực hướng tâm**, **Moment lực & Cánh tay đòn**, **Quỹ đạo Kepler**.
- **Dao động & Sóng (Lớp 11 + HSG)**: Không có **Vòng tròn lượng giác Fresnel (Phasor)** giải bài toán thời gian/tổng hợp dao động, không có **Sóng dừng**, **Giao thoa 2 nguồn**, **Thí nghiệm Y-âng**.
- **Vật lý Nhiệt & Khí lý tưởng (Lớp 12 GDPT 2018 mới + HSG)**: Chương trình 2018 chuyển Nhiệt học & Khí lý tưởng lên Lớp 12 làm phần thi trọng tâm, nhưng `@lib/physics` chưa có **Xy-lanh – pít-tông phân tử khí** hay **Giản đồ chu trình nhiệt động $(p-V, p-T, V-T)$**.
- **Điện, Mạch điện & Từ trường (Lớp 11–12 + HSG)**: Không có **Sơ đồ mạch điện** (nguồn, điện trở, tụ $C$, cuộn cảm $L$, Ampe kế/Vôn kế, khóa $K$, dòng điện chạy), **Giản đồ vector xoay chiều RLC**, **Đường sức điện/từ trường** hay **Cảm ứng điện từ / Thanh dẫn trượt trong từ trường**.
- **Quang học & Vật lý Hạt nhân/Lượng tử (Lớp 11–12 + HSG)**: Không có **Băng quang học (thấu kính, gương, lăng kính)**, **Sơ đồ mức năng lượng Bo**, hay **Phân rã phóng xạ & Độ lệch tia trong điện/từ trường**.

---

## 2. Bản đồ nhu cầu theo Chương trình Vật lý Việt Nam (THPT & HSG)

| Mảng kiến thức | Nội dung giảng dạy trọng tâm | Component cần bổ sung / nâng cấp |
| :--- | :--- | :--- |
| **Cơ học 10 & HSG Cơ** | Chuyển động ném xiên/ngang, mặt phẳng nghiêng, ròng rọc, va chạm, moment lực, chuyển động tròn, Kepler | `PhysicsStage` (v2), `ForceVector` (v2), `VectorSumDiagram`, `TrajectoryMotion` (v2), `InclinedPlaneRig`, `PulleySystem`, `CollisionTrack`, `CircularMotionRig`, `RigidBodyPivot`, `KeplerOrbit` |
| **Dao động & Sóng 11** | Con lắc lò xo (ngang, đứng, nghiêng), con lắc đơn & vướng đinh, vòng tròn pha Fresnel, sóng dừng, giao thoa | `SpringOscillator` (v2), `PendulumRig` (v2), `PhasorDiagram`, `EnergyBarGauge`, `WaveVisualizer` (v2), `StandingWave`, `WaveInterference2D` |
| **Nhiệt học & Khí lý tưởng 12** | Mô hình động học phân tử, đẳng quá trình, chu trình Carnot/nhiệt động lực học $(p-V, V-T, p-T)$ | `GasPistonChamber`, `ThermoCycleDiagram` |
| **Điện học & Từ trường 11–12** | Đường sức điện, tụ điện, mạch điện một chiều/cầu/xoay chiều RLC, giản đồ Fresnel xoay chiều, lực Lorentz, cảm ứng từ | `FieldLines2D`, `ElectricCircuit`, `RlcPhasor`, `ElectromagneticInduction` |
| **Quang học & Hạt nhân** | Khúc xạ, lăng kính, thấu kính hội tụ/phân kỳ, giao thoa Y-âng, mẫu Bo, phóng xạ $\alpha/\beta/\gamma$ | `RayOpticsBench`, `YoungSlitPattern`, `EnergyLevelDiagram`, `NuclearDecayView` |

---

## 3. Kiến trúc Mở rộng & Bổ sung tại `@lib/core`

Theo quy tắc DAG bắt buộc trong [`README.md`](./README.md), `@lib/physics` **chỉ được import từ `@lib/core`** (tuyệt đối không import từ `@lib/math`, `@lib/charts`, `@lib/general`). Để giữ mọi phép tính hình học/giải tích dùng chung sạch sẽ và deterministic:

### 3.1. Bổ sung hàm thuần trong `src/libs/core/geometry.ts`
1. **`buildSpringCoilPath(from, to, coils, radius, lead)`**: Sinh chuỗi path SVG lò xo zig-zag nối giữa 2 điểm bất kỳ $(x_1, y_1) \to (x_2, y_2)$ — dùng chung cho `SpringOscillator`, `InclinedPlaneRig` (lò xo trên mặt nghiêng) và `CoupledOscillators`.
2. **`solveOdeRK4(derivative, y0, t0, tEnd, steps)`**: Bộ giải phương trình vi phân Runge-Kutta bậc 4 deterministic chạy trong `useMemo` một lần theo props (ví dụ quỹ đạo có lực cản không khí $\vec{F}_c = -k\vec{v}$, dao động tắt dần/cưỡng bức phi tuyến, hạt mang điện trong từ trường không đều, quỹ đạo hành tinh Kepler).
3. **`traceStreamline2D(fieldFn, seed, stepSize, maxSteps, bounds)`**: Dò đường sức điện trường $\vec{E}(x, y)$ hoặc từ trường $\vec{B}(x, y)$ bằng phương pháp RK2 để vẽ `FieldLines2D`.

### 3.2. Chuẩn hóa Typography & Nhãn Vật lý
- Toàn bộ ký hiệu đại lượng, đơn vị có chỉ số/phân số (`m/s^2`, `\vec{P}_x`, `\Delta \ell_0`, `\Omega`, `\mu\text{F}`) render qua `<SvgLatex halo />` của `@lib/core` để không bị lưới cắt ngang.
- Các chữ giải thích tiếng Việt dài (như `"Vị trí cân bằng"`, `"Quá trình đẳng nhiệt"`, `"Nút sóng"`) render bằng `<text>` SVG hoặc HTML sử dụng `theme.typography.fontFamily` + `theme.typography.bodySize` (đã khắc phục ở `typography-review.md`).

### 3.3. Cấu trúc đề xuất trong `src/libs/physics/`
> **Lưu ý kiến trúc repo:** File component vẫn giữ phẳng trong `src/libs/physics/<ComponentName>.tsx` và export tập trung tại `src/libs/physics/index.ts` để tương thích bộ test kiểm tra DAG và cấu trúc build `scripts/build-libs.mjs` (hoặc cập nhật test scanner nếu tổ chức thư mục con).

---

## 4. Đặc tả Chi tiết Các Component Trọng tâm

### Nhóm A — Nâng cấp 6 Component hiện có (Tương thích ngược 100%)

#### A.1. `PhysicsStage` (v2)
Bổ sung props tùy chọn (giữ nguyên mặc định cho code cũ):
```ts
export interface PhysicsStageV2Props extends PhysicsStageProps {
  unitScale?: number;             // Đơn vị mỗi ô lưới (mặc định tự động niceTickValues theo chiều rộng)
  showOriginLabel?: boolean;      // Mặc định true: hiện gốc O
  showArrows?: boolean;           // Mặc định true: mũi tên đầu trục Ox, Oy
  clipStage?: boolean;            // Mặc định true: <clipPath> cắt tràn khung
  groundY?: number;               // Vẽ mặt đất/sàn gạch chéo kỹ thuật tại y = groundY
  wallX?: number;                 // Vẽ tường đứng gạch chéo tại x = wallX
}
```
- **Khắc phục lỗi chia lưới**: Dùng `niceTickValues` từ `@lib/core` tính theo miền mét thực tế `[minX, maxX]` thay vì bước cứng `1 m`, giúp mô phỏng cả quy mô milimét lẫn kilômét mà không bao giờ treo vòng lặp.

#### A.2. `ForceVector` (v2) & `VectorSumDiagram`
```ts
export interface ForceVectorV2Props extends ForceVectorProps {
  originAt?: (t: number) => [number, number]; // Bám theo vật chuyển động tại thời điểm t
  vectorAt?: (t: number) => [number, number]; // Thành phần (fx, fy) biến thiên theo t
  anchorMode?: 'tail' | 'tip';                // 'tip': mũi tên đâm vào điểm đặt
  showAngleArc?: boolean;                     // Hiện góc hợp với trục Ox hoặc phương tham chiếu
  angleRefDeg?: number;
  angleLabel?: string;
  halo?: boolean;                             // Mặc định true: tránh lưới/trục đè nhãn
}
```
- **`VectorSumDiagram`**: Nhận mảng `vectors: Array<{ fx, fy, label, color? }>`, tự động animation vẽ từng vector thành phần, dựng các cạnh nét đứt của hình bình hành và bật ra vector tổng $\vec{F}_{hl} = \sum \vec{F}_i$.

#### A.3. `TrajectoryMotion` (v2)
Bổ sung props để biến thành công cụ giảng Động học & Động lực học thực thụ:
```ts
export interface TrajectoryMotionV2Props extends TrajectoryMotionProps {
  velocityAt?: (t: number) => [number, number];     // Tự ước lượng sai phân nếu bỏ trống khi showVelocity = true
  accelerationAt?: (t: number) => [number, number];
  showVelocity?: boolean;         // Vẽ vector tiếp tuyến v(t) bám theo vật
  showAcceleration?: boolean;     // Vẽ vector gia tốc a(t) (ví dụ trọng trường g hướng xuống)
  vectorScale?: number;
  strobeInterval?: number;        // Khoảng Δt (giây) để in lại dấu ảnh hoạt nghiệm mờ dần dọc quỹ đạo
  showProjections?: boolean;      // Chiếu nét đứt xuống Ox, Oy minh họa tính độc lập 2 phương ném xiên
}
```

#### A.4. `SpringOscillator` (v2) & `PendulumRig` (v2)
- **`SpringOscillator` (v2)**:
  - Thêm `angleDeg?: number` (cho phép đặt lò xo trượt trên **mặt phẳng nghiêng góc $\alpha$**!).
  - Thêm `equilibriumOffset?: number` ($\Delta \ell_0$ khi treo thẳng đứng hoặc trên mặt nghiêng) kèm vạch đánh dấu vị trí lò xo không biến dạng $\ell_0$ và vị trí cân bằng $O$.
  - Thêm `showVectors?: boolean` (tự động vẽ $\vec{F}_{kv}$ luôn hướng về $O$ và $\vec{v}$ đổi chiều ở 2 biên!).
- **`PendulumRig` (v2)**:
  - Thêm `pegOffset?: [number, number]` hoặc `pegDistanceBelowPivot?: number` để mô phỏng **con lắc vướng đinh** (khi góc lệch $\theta > 0$ dây quay quanh $O$ bán kính $L_1$, khi $\theta < 0$ dây vướng đinh quay quanh $O'$ bán kính $L_2 < L_1$, chu kỳ nửa bên là $T_1/2$ và $T_2/2$!).
  - Thêm `showForces?: boolean` (vẽ động vector trọng lực $\vec{P}$, thành phần $P_t, P_n$, và lực căng dây $\vec{T}(t)$ tỉ lệ theo $mg(3\cos\theta - 2\cos\theta_0)$!).

---

### Nhóm B — Cơ học & Chuyển động HSG (`mechanics/`)

#### B.1. `InclinedPlaneRig` (Mặt phẳng nghiêng — Ưu tiên P0)
Component "quốc dân" cho Vật lý 10 & HSG Cơ học:
```ts
export interface InclinedPlaneRigProps {
  angleDeg: number;               // Góc nghiêng α
  baseLength?: number;            // Độ dài đáy (mét)
  massPosition?: number | ((t: number) => number); // Tọa độ s dọc mặt nghiêng (0 = chân, 1 = đỉnh)
  blockLabel?: string;            // Mặc định 'm'
  showForceDiagram?: boolean;     // Tự động phân tích P, Px, Py, N, Fms
  frictionCoeff?: number;         // Hệ số ma sát μ
  pulleyAtTop?: boolean;          // Vẽ ròng rọc ở đỉnh + vật treo thứ 2 nếu có hangingMassLabel
  hangingMassLabel?: string;      // VD: "m_2"
  tensionLabel?: string;          // VD: "\\vec{T}"
  angleLabel?: string;            // Mặc định "\\alpha"
  delayFrames?: number;
}
```
- **Giá trị sư phạm**: Tự động tính toán đúng hình chiếu vuông góc trên hệ trục nghiêng $(Oxy)$ gắn vào mặt phẳng nghiêng, không bao giờ lệch góc giữa $\vec{N}$ và $\vec{P}_y$.

#### B.2. `PulleySystem` (Hệ ròng rọc & Máy Atwood — Ưu tiên P3)
Hỗ trợ 3 cấu hình chuẩn thi HSG: `'atwood'` (1 ròng rọc cố định 2 vật), `'movable'` (1 ròng rọc cố định + 1 ròng rọc động lợi 2 lần về lực), `'table-edge'` (1 vật trên mặt bàn có ma sát nối qua ròng rọc với vật treo). Tính động tọa độ dây, góc quay đĩa ròng rọc (có nan hoa xoay theo quãng đường $s / R$), và vector lực căng $\vec{T}_1, \vec{T}_2$.

#### B.3. `CollisionTrack` (Va chạm 1D đàn hồi / mềm — Ưu tiên P3)
Hiển thị 2 xe/bi khối lượng $m_1, m_2$ trên ray không ma sát với vận tốc trước va chạm $(v_1, v_2)$ tính chính xác thời điểm va chạm $t_c$, tự chuyển sang vận tốc sau va chạm $(v_1', v_2')$, kèm thanh vector động lượng $\vec{p}_1, \vec{p}_2$ trước và sau va chạm.

#### B.4. `RigidBodyPivot` & `CircularMotionRig` & `KeplerOrbit` (Ưu tiên P3)
- **`RigidBodyPivot`**: Thanh cứng / đĩa đồng chất quay quanh trục $O$, gắn nhiều lực $\vec{F}_i$ tại vị trí $r_i$ với góc $\beta_i$, tự động kẻ **đường kéo dài giá của lực** và **hạ đoạn vuông góc $d_i$ (cánh tay đòn)** từ $O$ kèm ký hiệu góc vuông — minh họa trực quan quy tắc Moment $\sum M = 0$.
- **`CircularMotionRig`**: Vật chuyển động trên đường tròn bán kính $R$ (trên mặt phẳng ngang hoặc vòng xiếc đứng), hiển thị đồng bộ $\vec{v}$ (tiếp tuyến), $\vec{a}_{ht}$ (hướng tâm), $\vec{a}_t$ (nếu biến đổi đều) và cung góc quét $\Delta\varphi = \omega t$.
- **`KeplerOrbit`**: Quỹ đạo elip tâm sai $e$ với Mặt Trời tại 1 tiêu điểm $F_1$, tô hai hình quạt quét diện tích bằng nhau trong khoảng thời gian $\Delta t$ bằng nhau (Định luật II Kepler) và tốc độ biến thiên đúng theo định luật bảo toàn moment động lượng (dùng Newton/Kepler equation solver deterministic).

---

### Nhóm C — Dao động, Sóng & Đồng hồ đo thời gian thực (`oscillations-waves/`)

#### C.1. `PhasorDiagram` (Vòng tròn pha Fresnel — Ưu tiên P0)
Đây là công cụ dạy **Dao động điều hòa Lớp 11–12** quan trọng nhất tại Việt Nam:
```ts
export interface PhasorVector {
  id: string;
  amplitude: number;              // A
  omega: number;                  // rad/s
  phase0: number;                 // pha ban đầu φ_0 (rad)
  label?: string;                 // VD: "x_1", "x", "v"
  color?: string;
}

export interface PhasorDiagramProps {
  phasors: PhasorVector[];
  showResultant?: boolean;        // Tự vẽ vector tổng theo quy tắc hình bình hành (tổng hợp dao động)
  showProjectionAxis?: boolean;   // Chiếu hình vuông góc xuống trục Ox (nằm ngang) và gióng sang đồ thị/lò xo
  highlightSector?: [number, number]; // Tô góc quét [φ1, φ2] giải bài toán tìm Δt ngắn nhất!
  radiusPx?: number;
  cx?: number;
  cy?: number;
  delayFrames?: number;
}
```
- **Phối hợp Composition**: Trong 1 `<PhysicsStage>` (hoặc `<SplitFrame>`), bên trái đặt `PhasorDiagram` quay tròn theo $\omega t$, bên phải đặt `SpringOscillator` hoặc đồ thị `AnimatedCurve` từ `@lib/math` — đường gióng ngang đồng bộ khít từng pixel tại mọi frame!

#### C.2. `EnergyBarGauge` (Đồng hồ cơ năng $W_đ, W_t, W$ — Ưu tiên P0)
Nhận hàm `kineticFn(t)` và `potentialFn(t)` (hoặc `omega, amplitude, phase`), vẽ 3 thanh cột đứng (`W_đ`, `W_t`, `W = const`) biến thiên liên tục ở góc khung hình theo thời gian thực để học sinh thấy rõ sự chuyển hóa năng lượng giữa vị trí biên và vị trí cân bằng.

#### C.3. `StandingWave` & `WaveInterference2D` (Ưu tiên P1)
- **`StandingWave`**:
  - Hỗ trợ `boundary: 'fixed-fixed' | 'fixed-free'`, số bó sóng `harmonics` ($k$), biên độ bụng `amplitude`, tần số `omega`.
  - Tự động vẽ: (1) Sóng dao động thực tế $y(x,t) = 2A\sin(kx)\cos(\omega t)$, (2) Đường bao biên độ nét đứt $\pm 2A|\sin(kx)|$, (3) Đánh dấu điểm **Nút (N)** và **Bụng (B)** + khoảng cách $\lambda/2, \lambda/4$.
- **`WaveInterference2D`**:
  - Vẽ 2 nguồn kết hợp $S_1, S_2$ cách nhau $S_1 S_2$, bước sóng $\lambda$.
  - Vẽ các vòng tròn gợn sóng đồng tâm lan truyền ra theo `t` (`r = k*λ + v*t`), đồng thời tính và vẽ **họ đường hypebol cực đại** (nét liền, $|d_2 - d_1| = k\lambda$) và **cực tiểu** (nét đứt, $|d_2 - d_1| = (k + 0.5)\lambda$), cho phép chấm điểm $M$ bất kỳ hiển thị $d_1, d_2$.

---

### Nhóm D — Điện học, Mạch điện & Từ trường (`electricity-magnetism/`)

#### D.1. `ElectricCircuit` (Sơ đồ mạch điện động — Ưu tiên P1)
Vẽ mạch điện chuẩn ký hiệu SGK Việt Nam bằng SVG thuần theo lưới tọa độ nút (grid topology hoặc danh sách nhánh):
```ts
export type CircuitElementType =
  | 'battery'     // Nguồn 1 chiều (E, r)
  | 'ac-source'   // Nguồn xoay chiều (~)
  | 'resistor'    // Điện trở hình chữ nhật chuẩn IEC/SGK VN (hoặc zig-zag tuỳ chọn)
  | 'capacitor'   // Tụ điện C
  | 'inductor'    // Cuộn cảm L
  | 'ammeter'     // Ampe kế (A)
  | 'voltmeter'   // Vôn kế (V)
  | 'bulb'        // Đèn sáng tỉ lệ cường độ dòng I^2 R
  | 'switch'      // Khóa K đóng/mở animated theo frame!
  | 'wire';

export interface CircuitBranch {
  id: string;
  from: [number, number];
  to: [number, number];
  type: CircuitElementType;
  label?: string;                 // LaTeX: "R_1 = 10\\,\\Omega", "C", "(E, r)"
  current?: number | ((t: number) => number); // Nếu != 0: animate các chấm điện tích/mũi tên chiều I!
  switchClosed?: boolean | ((t: number) => boolean);
  meterReading?: string;          // Giá trị hiển thị cạnh A/V kế
}
```
- **Điểm đắt giá**: Hỗ trợ cả **đóng/mở khóa K theo frame**, đèn phát sáng (radial glow) theo cường độ dòng $I(t)$, và các hạt điện tích chạy dọc theo mạch một chiều hoặc dao động qua lại với mạch xoay chiều!

#### D.2. `RlcPhasor` (Giản đồ vector xoay chiều RLC — Ưu tiên P1)
Chuyên dụng cho Chương Điện xoay chiều Lớp 12: vẽ trục chuẩn $\vec{I}$ nằm ngang, từ gốc hoặc nối tiếp vẽ $\vec{U}_R$ (cùng pha $I$), $\vec{U}_L$ (hướng lên $+90^\circ$), $\vec{U}_C$ (hướng xuống $-90^\circ$), $\vec{U}_{AB}$ tổng hợp kèm góc lệch pha $\varphi$ (hỗ trợ animate biến thiên $L, C$ hoặc $\omega$ tiến tới trạng thái **cộng hưởng** $U_L = U_C$).

#### D.3. `FieldLines2D` & `ElectromagneticInduction` (Ưu tiên P1–P2)
- **`FieldLines2D`**:
  - Chế độ `'electrostatic'`: Nhận danh sách điện tích `charges: Array<{ x, y, q, label? }>`, tự động sinh đường sức bằng `traceStreamline2D` từ `@lib/core` kèm mũi tên hướng từ $+$ sang $-$.
  - Chế độ `'magnetic-uniform'`: Vẽ vùng từ trường đều ký hiệu $\otimes$ (vào mặt phẳng) hoặc $\odot$ (ra ngoài), hỗ trợ hạt mang điện $(q, m, \vec{v}_0)$ chuyển động theo quỹ đạo tròn bán kính $R = \frac{mv}{|q|B}$ dưới tác dụng của **lực Lorentz $\vec{F}_L$** luôn hướng vào tâm!
- **`ElectromagneticInduction`**:
  - Mô phỏng bài toán **thanh dẫn $MN$ trượt trên 2 thanh ray song song** trong từ trường $\vec{B}$ (hoặc khung dây quay trong $\vec{B}$): hiển thị chiều dòng cảm ứng $I_c$ theo định luật Len-xơ, lực từ $\vec{F}_t$ cản trở chuyển động, và giá trị từ thông $\Phi(t), e_c(t)$.

---

### Nhóm E — Nhiệt học GDPT 2018, Quang học & Hạt nhân (`thermo-optics-modern/`)

#### E.1. `GasPistonChamber` (Xy-lanh khí lý tưởng — Ưu tiên P2)
Phục vụ trọng tâm mới của **Vật lý 12 GDPT 2018**:
- Vẽ xy-lanh cách nhiệt/dẫn nhiệt có pít-tông dịch chuyển theo thể tích $V(t)$ (tính từ tỷ số nén $V(t)/V_0$).
- Chứa $N$ phân tử khí chuyển động nảy thành deterministic (tính vị trí phản xạ tam giác/modulo theo `random(seed + i)` và tốc độ tỉ lệ $\sqrt{T(t)}$ — **tăng nhiệt độ $T$ thấy phân tử chuyển động nhanh rõ rệt**, nén thể tích $V$ thấy mật độ va chạm tăng!).
- Đính kèm đồng hồ hiển thị áp suất $p$, thể tích $V$, nhiệt độ $T$ (Kelvin).

#### E.2. `ThermoCycleDiagram` (Giản đồ chu trình $(p-V, p-T, V-T)$ — Ưu tiên P2)
Vẽ các nhánh quá trình đẳng nhiệt (hypebol $pV = \text{const}$), đẳng tích, đẳng áp, đoạn nhiệt ($pV^\gamma = \text{const}$), tự động nối khép kín thành chu trình (Carnot, đẳng áp–đẳng tích...), gắn mũi tên hướng chạy theo `frame` và tô mờ diện tích công $A = \oint p\,dV$ bên trong chu trình.

#### E.3. `RayOpticsBench` & `YoungSlitPattern` (Ưu tiên P2)
- **`RayOpticsBench`**: Vẽ trục chính $\Delta$, thấu kính hội tụ/phân kỳ (hoặc gương cầu/lăng kính) với các tiêu điểm $F, F'$, vật sáng $AB$ (có thể trượt animation vị trí $d$ tiến lại gần $F$!), tự động dò và vẽ **3 tia sáng đặc biệt** (song song trục chính $\to F'$, qua quang tâm $O$ truyền thẳng, qua $F \to$ song song trục chính) bằng tia liền và tia kéo dài nét đứt để hiện ra ảnh thật/ảnh ảo $A'B'$ tự động!
- **`YoungSlitPattern`**: Vẽ 2 khe hẹp $S_1, S_2$, màn quan sát $E$ cách $D$, 2 tia sáng giao thoa tại $M(x)$ kèm hiệu đường đi $\Delta d = \frac{ax}{D}$, và dải vân sáng/tối tuần hoàn (đơn sắc hoặc quang phổ 7 màu ánh sáng trắng) dọc theo màn $E$.

#### E.4. `EnergyLevelDiagram` & `NuclearDecayView` (Ưu tiên P3)
- **`EnergyLevelDiagram`**: Các mức năng lượng dừng $K, L, M, N, O$ ($E_n = -13.6/n^2\text{ eV}$), mũi tên chuyển mức phát xạ (vạch Lyman, Balmer, Paschen) hoặc hấp thụ kèm sóng sin photon $\varepsilon = hf$ bay ra!
- **`NuclearDecayView`**: Mô phỏng lưới hạt nhân ban đầu $N_0$ phân rã theo chu kỳ bán rã $T$ (`N(t) = N_0 \cdot 2^{-t/T}`) sử dụng hàm băm deterministic theo `random(seed)` để từng hạt đổi màu theo thời gian, đồng bộ với đồ thị hàm mũ phân rã.

---

## 5. Ví dụ Kịch bản Ghép nối Thực tế (Phối hợp `@lib/physics` + `@lib/math` + `@lib/general`)

> Vì các thư viện domain độc lập nhau theo DAG, composition video nhập cả `@lib/physics` và `@lib/math` để ghép đồng bộ hai khung hình trong `<SplitFrame>`:

### Kịch bản: Dao động điều hòa — Đồng bộ Con lắc lò xo, Vòng tròn Pha & Đồ thị $x(t)$ (Vật lý 11–12)
```tsx
<SplitFrame ratio={[1.1, 1]} gap={32}>
  {/* Cột trái: Vòng tròn pha Fresnel + Con lắc lò xo + Thanh cơ năng */}
  <PhysicsStage width={920} height={860} pixelsPerMeter={110} origin={[460, 320]} showGrid={false} showAxes={false}>
    <PhasorDiagram
      cx={460}
      cy={260}
      radiusPx={150}
      phasors={[{id: 'x', amplitude: 1.5, omega: Math.PI, phase0: -Math.PI / 3, label: 'x'}]}
      showProjectionAxis
    />
    <SpringOscillator
      anchor={[-2.2, -2.5]}
      restLength={2.2}
      amplitude={1.5}
      omega={Math.PI}
      phase={-Math.PI / 3}
      showVectors
    />
    <EnergyBarGauge
      omega={Math.PI}
      amplitude={1.5}
      phase={-Math.PI / 3}
      x={760}
      y={560}
    />
  </PhysicsStage>

  {/* Cột phải: Đồ thị x(t) bên @lib/math + Phương trình */}
  <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
    <FormulaReveal
      latex="x = A\cos\left(\omega t - \frac{\pi}{3}\right)"
      caption="Phương trình li độ theo thời gian"
      boxed
    />
    <CoordinatePlane xDomain={[0, 4]} yDomain={[-2, 2]} width={820} height={520} xLabel="t\,(s)" yLabel="x\,(cm)">
      <AnimatedCurve fn={(t) => 1.5 * Math.cos(Math.PI * t - Math.PI / 3)} fromX={0} toX={4} />
    </CoordinatePlane>
  </div>
</SplitFrame>
```

---

## 6. Lộ trình Triển khai Đề xuất (P0 → P3)

| Giai đoạn | Hạng mục triển khai | Giá trị mở khóa ngay |
| :--- | :--- | :--- |
| **P0 — Nâng cấp lõi & Cơ học/Dao động THPT** | 1. Thêm `buildSpringCoilPath` ở `@lib/core/geometry.ts`.<br>2. Nâng cấp `PhysicsStage`, `ForceVector`, `TrajectoryMotion`, `SpringOscillator`, `PendulumRig` (vướng đinh, vector lực).<br>3. Xây mới: **`VectorSumDiagram`**, **`InclinedPlaneRig`**, **`PhasorDiagram`**, **`EnergyBarGauge`**. | Làm trọn vẹn **~75% video Vật lý 10–11 trọng tâm** (Mặt phẳng nghiêng, Ném xiên hoạt nghiệm, Dao động điều hòa, Vòng tròn pha). |
| **P1 — Sóng, Điện xoay chiều & Từ trường** | **`StandingWave`**, **`WaveInterference2D`**, **`ElectricCircuit`**, **`RlcPhasor`**, **`FieldLines2D`** (kèm `traceStreamline2D` ở `@lib/core`). | Phủ đủ **Sóng cơ, Giao thoa, Mạch điện 11–12, Giản đồ RLC, Hạt mang điện trong $\vec{E}, \vec{B}$**. |
| **P2 — Nhiệt học GDPT 2018 & Quang học** | **`GasPistonChamber`**, **`ThermoCycleDiagram`**, **`RayOpticsBench`**, **`YoungSlitPattern`**, **`ElectromagneticInduction`**. | Phủ **Vật lý Nhiệt Lớp 12 mới**, **Thấu kính – Y-âng**, và **Thanh dẫn cảm ứng từ**. |
| **P3 — Chuyên đề HSG VPhO & Hiện đại** | Thêm `solveOdeRK4` ở `@lib/core/geometry.ts`; xây mới: **`PulleySystem`**, **`CollisionTrack`**, **`RigidBodyPivot`**, **`CircularMotionRig`**, **`KeplerOrbit`**, **`EnergyLevelDiagram`**, **`NuclearDecayView`**. | Phủ chuyên sâu **HSG Cơ học Vật rắn – Va chạm – Thiên văn** và **Vật lý Nguyên tử – Hạt nhân**. |

### Quy chuẩn bắt buộc khi hiện thực hóa từng component
1. **Contract `@lib/core`**: Chỉ dùng `useSafeFrame()`, `useSafeVideoConfig()`, `useVideoTheme()`, `React.useId()`, và `random(seed)` của Remotion nếu cần hạt ngẫu nhiên (tuyệt đối cấm `Math.random()` / CSS animation).
2. **Tương thích Web Showcase & Static Render**: Khi `frame` đứng yên tại mặc định `120` (4 giây ở `30fps`), mọi mô phỏng theo `t` vẫn phải hiển thị trạng thái vật lý đẹp và có ý nghĩa, không ở trạng thái biến mất (`opacity: 0`).
3. **Cập nhật liên tục Showcase & Contract Tests**: Ngay khi xong từng pha, cập nhật `src/libs/physics/index.ts`, đăng ký demo + bảng props trong `src/showcase/registry.tsx` và bổ sung test trong `src/libs/__tests__/contracts.test.tsx`.
