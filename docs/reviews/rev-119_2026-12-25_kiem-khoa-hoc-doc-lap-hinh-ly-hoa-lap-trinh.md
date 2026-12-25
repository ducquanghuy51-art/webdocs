# `rev-119` — Kiểm khoa học độc lập 23 hình Vật lý, Hóa học và Lập trình (plan-087, gói K2)

- **Ngày:** 2026-12-25
- **Trạng thái:** 🔴 Chưa đạt DOM-2: còn mẫu đang giao bị sai và còn đường cho dữ liệu sai khoa học được vẽ mà không báo
- **Phạm vi:** `js-interface-packages/domain-visuals/src/physics` (10 hình), `src/chemistry` (10 hình), `src/code` (3 hình), tại commit `34f94d0`. Không sửa mã
- **Tiền nhiệm (Trước đó):** [rev-118](rev-118_2026-12-25_kiem-toan-toan-dien-ba-studio.md) · [plan-087](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md)

## 1. Kết luận

Số của mẫu mặc định và mẫu biên mà tôi tính lại đều khớp, trừ E° của dicromat (K2-02). Lỗi còn lại chủ yếu là **phép kiểm chỉ nhận đúng một cách viết**, **phần chữ quanh hình mâu thuẫn với hình**, và vài **trình bày làm người học đọc sai** (trục thời gian không có gốc, số mũ hỏng). Có 3 phát hiện P0, 8 phát hiện P1 và một nhóm P2.

Mức: **P0** nội dung đang giao dạy sai, không có cảnh báo · **P1** dữ liệu người soạn hợp lẽ cho ra hình sai hoặc gây hiểu sai · **P2** thiếu, quy ước, trình bày.

## 2. Cách làm

Dựng SSR từ mã nguồn (`renderToStaticMarkup`), chụp bằng Chromium, xem từng ảnh. Đã vẽ: `samples.typical` và `samples.edge` của 23 hình; khoảng 70 mẫu biên và mẫu sai tự dựng; mẫu Vật lý, Hóa, Lập trình trong `src/templates` và `src/lessons`. Chỉ theme `editorial`, khổ slide, `latexMode="svg-foreign-object"`.

Bằng chứng (tạm, có thể mất khi dọn máy): `/tmp/claude-0/s/344311948378/scratchpad/tmp/K2/`, viết tắt `$T`. Dữ liệu tái hiện: `$T/cases/*.mts`; chạy `$T/run.sh <tệp>.mts <tên>`; ảnh ở `$T/img/<tên>/`.

## 3. Phát hiện đã tái hiện

### P0

| # | Hình, nơi | Dữ liệu tái hiện | Đang xảy ra | Đúng ra phải thế | Ảnh trong `$T/img` |
| --- | --- | --- | --- | --- | --- |
| K2-01 | `TraceTableView`, mẫu `algorithm-trace` (ba studio) | Bước 3: `lo 5, mid 5, hi 5, arr[mid] 24` sau bước 2 `mid 5, arr 24` | Xét lại phần tử đã loại: vết tìm kiếm nhị phân sai | `lo 6, mid 6, hi 7, arr 31`. **Đã sửa trên nhánh chính ở `6014e1d`** (mới đọc diff, chưa vẽ lại) | `t1/tpl-algorithm-trace.png` |
| K2-02 | `ElectrochemicalCellView`, mẫu biên | `cathodePotentialV: 1.36` cho `Cr₂O₇²⁻, Cr³⁺, H⁺ \| Pt` | Ghi `E°pin = 1,36 − 0,00 = 1,36 V` | E°(Cr₂O₇²⁻/2Cr³⁺) = +1,33 V, E°pin = 1,33 V (1,36 V là của Cl₂/2Cl⁻). Bảng tra chỉ có kim loại nên không bắt được | `s/ElectrochemicalCellView-b.png` |
| K2-03 | `ForceVectorView` trong mẫu `physics-force-diagram` (Remotion, MDX-Book) | `N=86, P=100, F_ms=35, F_k=75`, góc 90/−90/180/0, không `inclineAngleDeg` | Tiêu đề "mặt phẳng nghiêng", hình là mặt ngang; hợp lực chếch xuống dưới (vật lún vào sàn). Danh sách bên cạnh ở Remotion ghi N = 42,4 N, P = 49,0 N, a = 3,20 m/s² | Mặt nghiêng 30°: N = 42,4; P = 49,0; F_ms = 8,5; a = 3,2; hình và chữ cùng một bộ số | `t2/tpl-force-as-studios.png` |

K2-03: hình đã vẽ đúng bộ thuộc tính mà hai studio truyền; phần chữ và tiêu đề đọc từ mã, chưa chụp trong studio.

### P1

| # | Hình | Dữ liệu tái hiện | Đang xảy ra → đúng ra | Ảnh |
| --- | --- | --- | --- | --- |
| K2-04 | `SpringOscillatorView` | **Mẫu biên** `period .628, time 3.3`; hoặc `period 1, time 7.25` | Khi `time > 2T` cửa sổ đồ thị trượt nhưng trục tung không ghi mốc, vạch đầu ghi `5T` (hoặc `7T`): đọc như chu kì dài gấp nhiều lần → ghi mốc ở gốc (`4T`, `6T`) hoặc ngắt trục | `s/SpringOscillatorView-b.png`, `p1/spring-mid.png` |
| K2-05 | `EnergyProfileView` | **Mẫu mặc định**: `[HO···CH₃···Br]‡` | Trạng thái chuyển tiếp của SN2 mất điện tích → `[HO···CH₃···Br]⁻‡` (bảo toàn điện tích) | `s/EnergyProfileView-a.png` |
| K2-06 | `ElectrochemicalCellView` | `anodeLabel 'Cu \| Cu2+', cathodeLabel 'Zn2+ \| Zn', cellPotentialV 1.1`; hoặc `'Cu \| CuSO₄'`, `'ZnSO₄ \| Zn'` | Pin lắp ngược cực được vẽ (mẫu sai của hồ sơ chỉ chặn đúng cách ghi `²⁺`); `2+` gõ thường còn hiện thành `Cu₂+`, `Zn₂+` → nhận cả hai cách ghi, hoặc từ chối | `c1/el-ascii-reversed.png` |
| K2-07 | `EnergyProfileView` | `Ea 80, ΔH −40`, `activationLabel 'Eₐ: 200 kJ/mol'`, `deltaHLabel 'ΔH: +40 kJ/mol'`; hoặc `'Phản ứng thu nhiệt'` | Vẽ mũi tên đi xuống cạnh chữ "+40", "thu nhiệt" → chỉ nhãn có `=`, `≈`, `<`, `>` được kiểm | `c1/en-label-wrong.png`, `c1/en-unit-kcal.png` |
| K2-08 | `PhasorDiagramView` | `referenceLabel 'i'`, `u_L` ở −90°, `u_C` ở +90°; hoặc mạch song song `U` làm trục, `I_L` +90°, `I_C` −90° | Vẽ cuộn cảm trễ/sớm pha ngược → luật chỉ áp khi trục là đúng chữ `I` và nhãn `U_R, U_L, U_C`. `I_L` phải trễ 90° so với U, `I_C` sớm 90° | `p1/phasor-i-lower.png`, `p1/phasor-parallel.png` |
| K2-09 | `ElectricCircuitView` | Nguồn một chiều nối tiếp `C`; hoặc nguồn xoay chiều 220 V, R 100 Ω, `'I = 500 A'`; hoặc nguồn một chiều chỉ có `L`, `'I = 3 A'` | Vẫn vẽ mũi tên dòng điện `I` qua tụ (khi ổn định I = 0); 500 A được nhận (đúng 2,2 A); cuộn thuần cảm với nguồn một chiều không có dòng hữu hạn | `p1/cir-dc-cap.png`, `p1/cir-ac-wrong.png`, `p1/cir-short-L.png` |
| K2-10 | `NuclearDecayCurveView` | `halfLife 4.5e9, initialAmount 6.02e23` | Trục ghi `6,02 e + 23`, `3,01 e + 23` → `6,02·10²³`; chu kì `4,5·10⁹ năm` | `p1/nuc-big.png` |
| K2-11 | `ForceVectorView` qua SlideKit (`useDomainVisual`) | Đúng phép ánh xạ của `SlidePhysicsForceDiagramTemplate`: chỉ `symbol, angleDeg, magnitude` | Mất đơn vị nên gia tốc `a` bị coi là lực: hợp lực `R` đè lên `a`, mất mọi giá trị. Độ lớn mẫu (0,96; 1,12; 0,56) cũng không tỉ lệ với 42,4; 49,0; 8,5 → truyền `label, unit, valueLabel, inclineAngleDeg` | `t3/slidekit-force-usedomain.png` |

K2-11: vẽ bằng đúng thuộc tính đã ánh xạ, chưa chạy trong SlideKit; mặc định mẫu không bật `useDomainVisual`.

### P2

| # | Hình | Phát hiện (dữ liệu → đúng ra) | Ảnh |
| --- | --- | --- | --- |
| K2-12 | `ReactionKineticsPlotView` | `k = 5 s⁻¹` không kèm `halfLife`, `k = 5·10⁻³ s⁻¹` khi t½ = 3 s, hoặc `L·mol⁻¹·s⁻¹` cho bậc 1 đều lọt | `c1/kin-half-nomatch.png`, `kin-k-sci.png`, `kin-k-wrong-unit.png` |
| K2-13 | `PeriodicTableHighlightView` | Mẫu mặc định: chú thích "Khối f xếp riêng" nhưng không vẽ hai hàng f, thiếu Ce–Lu, Th–Lr | `s/PeriodicTableHighlightView-a.png` |
| K2-14 | `HessCycleDiagramView` | `CO(g) + O₂(g)` (đúng ½O₂) được nhận: không kiểm cân bằng nguyên tố giữa các trạng thái | `c1/hess-bad.png` |
| K2-15 | `MoleculeDiagramView` | δ+ trên O, δ− trên H của nước được nhận; CO₂ gấp khúc được nhận; mẫu biên ethanol có góc C–O–H khoảng 155° (thực khoảng 109°) | `c1/mol-bad-delta.png`, `mol-co2-bent.png`, `s/MoleculeDiagramView-b.png` |
| K2-16 | `PhaseDiagramPTView` | Nhãn "Điểm ba (100 °C; 1 atm)" cho H₂O, điểm "Nước đá" nằm trong vùng lỏng đều lọt (chỉ nhận chữ rắn, lỏng, khí; không kiểm số) | `c1/phase-swapped.png` |
| K2-17 | `ThermoCycleDiagramView` | Một khối khí có γ = 1,67 ở nhánh này và 1,1 ở nhánh kia; hình chữ nhật mang tên "Chu trình Carnot" | `p1/thermo-two-gamma.png`, `thermo-fake-carnot.png` |
| K2-18 | `ForceVectorView` | Mặt nghiêng 30°, P = 10, N = 20, F_ms = 30, không gia tốc được vẽ | `p1/force-down.png` |
| K2-19 | `EnergyLevelView` | Nhãn `f = 1·10¹⁵ Hz` cho 10,2 eV (đúng 2,47·10¹⁵ Hz) được nhận | `p1/energy-pos.png` |
| K2-20 | `SpringOscillatorView` | `x = 0,1`, `x = −0,38` không đơn vị; `amplitude` không có thuộc tính đơn vị | `s/SpringOscillatorView-a.png` |
| K2-21 | `CollisionTrackView` | `m, v, p, K` không đơn vị; hai thanh động lượng không chú giải; hai vật dính nhau nên gọi "va chạm mềm" | `s/CollisionTrackView-b.png` |
| K2-22 | `WaveInterferenceView` | Khác bước sóng vẫn ghi `Δφ = −2 rad` dù tiêu đề nói độ lệch pha đổi theo vị trí | `s/WaveInterferenceView-b.png` |
| K2-23 | `NuclearDecayCurveView` | Số mũ `2^{−t/T}` hiện `t, T` đứng thẳng (ISO: đại lượng in nghiêng) | `s/NuclearDecayCurveView-a.png` |
| K2-24 | `CodeWindowView` | `const re = /\/*/g;` tô cả phần còn lại thành chú thích; không ghi `language` vẫn gắn nhãn TS | `k1/code-regex.png`, `code-long.png` |
| K2-25 | Mẫu `physics-force-diagram` | `domainPayload.objectLabel` không thuộc hợp đồng hình (`bodyLabel`): truyền thẳng thì hình báo lỗi | `t1.mts` (thông báo trên console) |

## 4. Suy luận, chưa coi là lỗi chắc chắn

- `ReactionKineticsPlotView`, mẫu biên 2NO₂ → 2NO + O₂ với `k = 0,25`, `t½ = 20 phút` dùng `1/[A] = 1/[A]₀ + kt`. Theo định nghĩa tốc độ có chia hệ số tỉ lượng (Hóa 10), `v = k[NO₂]²` cho `t½ = 1/(2k[A]₀) = 10 phút`. Cần chủ dự án chốt quy ước và ghi trong hồ sơ.
- Mẫu biên bảng vết Dijkstra bỏ qua bước lấy mục cũ `(B, 4)` khỏi hàng đợi; hình không kèm đồ thị nên không kiểm được trọng số.

## 5. Từng hình đã tính lại

| Hình | Đã đối chiếu độc lập | Kết quả |
| --- | --- | --- |
| Vectơ lực | N, F_ms, a của mẫu 30°; hợp lực 30–40–50; góc, tỉ lệ mũi tên | Khớp; K2-03, 11, 18 |
| Mạch điện | I = 12/6; cực nguồn và chiều dòng | Khớp; K2-09 |
| Mức năng lượng | 10,2 và 12,1 eV; sáu bước sóng Lyman, Balmer | Khớp; K2-19 |
| Thấu kính | d′ cho hội tụ, phân kì, vật ở F, ảnh xa, vật dưới trục; tia đặc biệt | Khớp |
| Chu trình nhiệt | Chiều và dấu công; PV và γ của mẫu Carnot (1,67) | Khớp; K2-17 |
| Giao thoa | A = √2; ngược pha triệt tiêu; tỉ lệ bước sóng | Khớp; K2-22 |
| Con lắc | T = 2π√(m/k) = 0,628 s và 1,987 s | Khớp; K2-04, 20 |
| Va chạm | p và K của hai mẫu | Khớp; K2-21 |
| Giản đồ vectơ | φ = 36,9° và −53,1°; tổng vectơ sai bị chặn | Khớp; K2-08 |
| Phân rã | N₀/2ᵏ, kT | Khớp; K2-10, 23 |
| Nguyên tử Bohr | Mg, Og, Fe³⁺, Cl⁻ | Khớp |
| Pin điện hóa | 1,10 V; 0,46 V; chiều electron, cực | K2-02, 06 |
| Giản đồ năng lượng | ΔH của 2HI → H₂ + I₂ = +9,4 kJ/mol; độ cao các mức | Khớp; K2-05, 07 |
| Chu trình Hess | −393,5; −890,3 kJ | Khớp; K2-14 |
| Công thức cấu tạo | Góc H–O–H 104°; hóa trị NH₄⁺ | Khớp; K2-15 |
| Ô orbital | Cr, Fe²⁺, Og | Khớp |
| Bảng tuần hoàn | Vị trí H, C, Fe, La, Ce, Hg, U, Og | Khớp; K2-13 |
| Giản đồ pha | Độ dốc nóng chảy H₂O, CO₂; vùng của điểm trạng thái | Khớp; K2-16 |
| Động học | t½ bậc 0, 1; các nồng độ | Khớp; K2-12, mục 4 |
| Chuẩn độ | pH 1 → 12,52; 2,88 và 8,73 (acid yếu); 10,78, 5,55, 2,2 (NH₃) | Khớp |
| Diff | Đếm dòng thêm, xóa | Khớp |
| Cửa sổ mã | Python, SQL, C++, chú thích, chuỗi | K2-24 |
| Bảng vết | Hai mẫu hồ sơ, mẫu template, mẫu bài học | K2-01 |

## 6. Chưa kiểm

Theme `modern`, `blueprint`, `chalkboard`; khổ sách và video; chạy trong ba studio; chữ mô tả trợ năng (`describe`); hoạt hình theo `progress`; adapter từ 12 gói tính toán. Chú thích bài học ngoài hình chỉ đọc lướt.
