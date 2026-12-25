# `rev-120` — Kiểm khoa học độc lập 25 hình Toán và Thống kê (plan-087, gói K1)

- **Ngày:** 2026-12-25
- **Trạng thái:** 🔴 Chưa đạt DOM-2: còn đường cho dữ liệu sai khoa học được vẽ mà không báo
- **Phạm vi:** `js-interface-packages/domain-visuals/src/math` (12 hình) và `src/charts` (13 hình), tại commit `34f94d0`. Không sửa mã
- **Tiền nhiệm (Trước đó):** [rev-118](rev-118_2026-12-25_kiem-toan-toan-dien-ba-studio.md) · [plan-087](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md)

## 1. Kết luận

Số liệu của mẫu mặc định mà tôi tính lại đều khớp. Lỗi còn lại chủ yếu ở hai chỗ: **phép kiểm chỉ nhận ra đúng một cách viết** (đổi nhãn một chút là dữ liệu sai lọt qua), và **một số mẫu, mô tả trình bày thiếu hoặc khẳng định sai**. Có 5 phát hiện P0, 11 phát hiện P1 và 8 phát hiện P2.

Mức: **P0** hình dạy sai, không có cảnh báo · **P1** thiếu, gây hiểu sai hoặc im lặng bỏ qua yêu cầu · **P2** trình bày, quy ước.

## 2. Cách làm

Dựng SSR từ mã nguồn (`renderToStaticMarkup`), chụp bằng Chromium, xem từng ảnh. Đã vẽ: `samples.typical` và `samples.edge` của cả 25 hình (theme `editorial`, khổ slide, `latexMode` mặc định); mẫu biên và mẫu sai tự dựng; vẽ lại một phần hình Toán ở khổ sách với `latexMode="svg-foreign-object"` (chế độ ba studio dùng); mẫu hình Toán, Thống kê trong `src/templates` và `src/lessons`.

Tính lại độc lập (tay hoặc Python): bảng biến thiên và bảng xét dấu mẫu; hàm `x³/3 − x²/2 − 2x + 1` của template (13/6, −7/3); tổng Riemann trung điểm (2,6481) và hình thang; hồi quy mẫu thường (2; 0,05; R² 0,998) và mẫu biên (−0,00623; 28,71; 0,997); Poisson(6); E và Var mẫu PMF; trung bình, trung vị, s của bảng chỉ số; tổng hàng, cột bảng chéo; `t₉(0,01) = 2,821`; p của z = 2,3; công thức cộng xác suất.

Thư mục bằng chứng (tạm, có thể mất khi dọn máy): `/tmp/claude-0/s/344311948378/scratchpad/tmp/K1/`, viết tắt `$T`. Dữ liệu tái hiện: `$T/s1.mjs` đến `s5.mjs`; chạy `bash $T/go.sh s1.mjs out1`; kết quả chấp nhận hay từ chối ở `$T/out*/report.json`.

## 3. Phát hiện đã tái hiện

### P0

| # | Hình | Dữ liệu tái hiện | Đang xảy ra | Đúng ra phải thế | Ảnh trong `$T` |
| --- | --- | --- | --- | --- | --- |
| K1-01 | `HypothesisTestStageView` | `h0:'μ = 5', h1:'μ < 5', statisticValue:-1.8` (bỏ trống `tails`) | Vẽ hai phía, p = 0,0719, "Không bác bỏ H₀" | Một phía trái: p = 0,0359 < 0,05, phải bác bỏ. `tails` mâu thuẫn với `h1` phải bị từ chối. `h1:'μ > 0'` + `left-tailed` + z = −3 cũng lọt, ra "Bác bỏ H₀" | `out3/HypothesisTestStageView.png` |
| K1-02 | `SummaryStatsPanelView` | `data:[1,2,3]`, `stats:` "Số trung bình" 99, "x̄" 42, "s" −5, "Phương sai mẫu" −3 | Vẽ cả bốn, không lỗi | Trung bình 2, s = 1, phương sai 1. Phép kiểm chỉ nhận đúng vài tên; độ lệch chuẩn âm phải bị chặn | `out3/SummaryStatsPanelView.png` (`meanName`) |
| K1-03 | `GeometryCanvasView` | Tam giác 3-4-5, `AB` ghi "7 cm", `AC` ghi "1 cm" | Vẽ bình thường | Từ chối như khi ghi "5" không đơn vị | `out1/GeometryCanvasView.png` (`wrongLen`) |
| K1-04 | `StepDerivationBoardView` | `-2x > 4` → `x > -2`; `x^2 = x` → `x = 1`; `(x+1)^2 = 4` → `x^2 + 1 = 4`; `(a+b)^2 = a^2 + b^2` | Cả bốn được vẽ như phép biến đổi đúng | Đúng là `x < −2`; còn nghiệm 0; khai triển thiếu `2x`, `2ab`. Ít nhất hai bước liền nhau cùng biến phải được thử số; không kiểm được thì hồ sơ phải nói rõ | `out2/StepDerivationBoardView.png` |
| K1-05 | `CoordinatePlaneView` | `expression:'x^2', label:'(P): y = x^3'`; `expression:'2x+1', label:'d: y = x + 1'` | Parabol mang tên `y = x³` | Phép kiểm chỉ chạy khi nhãn bắt đầu bằng `y =` hoặc `f(x) =`; cách ghi `(P): …`, `d: …` là quy ước SGK phổ biến | `out1/CoordinatePlaneView.png` (`wrongLabel`) |

### P1

| # | Hình | Dữ liệu tái hiện | Đang xảy ra → đúng ra | Ảnh trong `$T` |
| --- | --- | --- | --- | --- |
| K1-06 | `ProbabilityTreeView` | **Mẫu mặc định** | Bốn lá chỉ ghi `P(A∩B)=0,42; 0,18; 0,08; 0,32`, không có tên B, B̄ ở bất kỳ đâu → sơ đồ cây phải ghi biến cố ở mỗi nhánh | `out0/ProbabilityTreeView.png` |
| K1-07 | `HistogramView`, `ScatterRegressionView`, `BoxPlotView`, `BarChartView` | **Mọi mẫu mặc định** | Không có tên đại lượng hai trục; Histogram, Scatter, BoxPlot cũng không có thuộc tính để ghi (BarChart chỉ có `unit`) → biểu đồ phải cho biết trục là gì, đơn vị gì. Histogram lớp đều không ghi cả chữ "Tần số" | `out0/*.png` |
| K1-08 | `NumberLineView` | `start:-2, startInclusive:false, label:'x ≥ −2'`; `[−2; 3]` đóng hai đầu, nhãn `−2 < x < 3` | Chấm rỗng dưới nhãn "≥", chấm đặc dưới nhãn "<" → từ chối như nhãn ngoặc vuông, tròn | `out1/NumberLineView.png` |
| K1-09 | `VennProbabilityView` | Toán "25 học sinh", Văn "20 học sinh", giao "30 học sinh"; A 0,5, B 0,4, giữa ghi `P(A∪B)=0,99` | Được vẽ → giao không quá 20; hợp không quá 0,9 | `out2/VennProbabilityView.png` |
| K1-10 | `VennProbabilityView` | `P(A)=0,3; P(B)=0,4; P(A∩B)=0,3` (A ⊂ B) | Vẽ hai vòng giao nhau một phần, có miền A∖B dù xác suất 0 → vẽ A nằm trong B | `out2/VennProbabilityView.png` (`subset`) |
| K1-11 | `ConfidenceIntervalPlotView` | `confidenceLevel:0.99, confidenceLabel:'KTC 95%'` | Đầu hình ghi "KTC 95%" cho khoảng 99% → từ chối | `out3/ConfidenceIntervalPlotView.png` (`wrongLabel`) |
| K1-12 | `ScatterRegressionView` | `showEquation:true, showR2:true, showResiduals:true` nhưng không ghi `slope` | Không đường, không phương trình, không R², không báo gì → tự tính từ các điểm hoặc nêu lỗi thiếu `slope` | `out5/ScatterRegressionView.png` (`eqNoSlope`) |
| K1-13 | `UnitCircleView` | `angleDeg:60, pointLabel:'M(\\frac{\\sqrt{3}}{2}; \\frac{1}{2})'` | Ghi ngược tọa độ, trong khi chú giải ghi cos = 1/2 → kiểm như nhãn điểm của mặt phẳng tọa độ | `out1/UnitCircleView.png` (`wrongPoint`) |
| K1-14 | `CoordinatePlaneView` | `(x^2-1)/(x-1)` | Đường thẳng chỉ hở một khe vài điểm ảnh tại x = 1 → phải có chấm rỗng tại (1; 2) | `out5/CoordinatePlaneView.png` |
| K1-15 | `StepDerivationBoardView` (chữ thường, `latexMode` mặc định `none`) | `\\frac{b}{a}x`, `\\frac{b^2}{4a^2}` (**mẫu biên**); `\\int`, `\\sum`, `\\sqrt[3]{8}`, `\\,` | Ra `b/ax`, `b²/4a²`, `x₁,2`, `int₀¹ x\,dx`, `sum_i=1^n`, `sqrt[3]8` → `(b/a)x`, `b²/(4a²)`, không lộ mã LaTeX. Ba studio mặc định KaTeX nên không gặp; người gọi component trực tiếp thì gặp | `out0/StepDerivationBoardView.png`, `out2/StepDerivationBoardView.png` |
| K1-16 | `StepDerivationBoardView` (KaTeX) | Bước có `\\begin{cases}…\\end{cases}` kèm `reason` | Ngoặc hệ phương trình đè lên dòng lý do → tính đủ chiều cao | `out4/StepDerivationBoardView.png` (`cases`) |

### P2

| # | Hình | Dữ liệu tái hiện | Đang xảy ra → đúng ra | Ảnh |
| --- | --- | --- | --- | --- |
| K1-17 | `DiscretePMFChartView`, `PieDonutChartView` | Xúc xắc đều; ba lát bằng nhau | Mô tả trợ năng nói "lớn nhất là 1" / "Lớn nhất là A"; lát bằng nhau ghi 33,4% và 33,3% → nói "bằng nhau" | `report.json` |
| K1-18 | `RadarChartView` | Giá trị 0,4 đến 3,7, bỏ trống `maxValue` | Thang mặc định 100, đa giác co thành một chấm → tự chọn thang hoặc bắt ghi | `out3/RadarChartView.png` |
| K1-19 | `DiscretePMFChartView` | **Mẫu biên** Poisson(6) | `P(0)` ghi 0,003, giá trị đúng 0,0025 → 0,002 (làm tròn hai lần); dữ liệu 0,0225 lại hiện 0,022 | `out0/DiscretePMFChartView.png` |
| K1-20 | `CoordinatePlaneView` | **Mẫu biên** | Đường gấp khúc chữ V (y = \|x\|) đặt tên `d`, tên thường chỉ đường thẳng | `out0/CoordinatePlaneView.png` |
| K1-21 | `GraphCanvasView` | **Mẫu biên** | Trọng số 12 của cung `v₁→v₃` nằm giữa hai cung `v₂⇄v₄`, dễ đọc nhầm | `out0/GraphCanvasView.png` |
| K1-22 | `UnitCircleView` | **Mẫu biên** 270° | Nhãn `M` bị nét trục cắt, đọc thành "M\|" | `out4/UnitCircleView.png` |
| K1-23 | `RiemannSumView`, `VectorField2DView` | `'1000*x^3'`, `['1000*x','1000*y']` | Lộ dấu `*`; số 1000000, 3906250 không tách nhóm như các biểu đồ khác | `out2/*.png` |
| K1-24 | `NumberLineView` | Mọi mẫu | Dùng chấm đặc, rỗng. Theo hiểu biết của tôi, SGK Toán 10 dùng ngoặc `[ ]`, `( )` và gạch phần bỏ. **Suy luận, chưa đối chiếu sách**; cần chủ dự án quyết | `out0/NumberLineView.png` |

## 4. Đã thử mà không thấy lỗi

| Hình | Đã xác nhận |
| --- | --- |
| Bảng biến thiên, bảng xét dấu | Mẫu và template đúng; thứ tự mốc, dấu sai, chiều mũi tên bị chặn. Mốc ký hiệu (`m`, `x₁`) được vẽ mà không kiểm dấu (chấp nhận theo thiết kế) |
| Đường tròn lượng giác | 0°, 45°, 89°, 90°, 120°, 200°, 270°, −30°, 405° đúng giá trị và "không xác định" |
| Tổng Riemann | Trái, phải, trung điểm, hình thang đúng; cực trong đoạn bị chặn |
| Trường vectơ, đồ thị đỉnh cạnh, hình học | Góc sai bị chặn; khuyên bị chặn |
| Cây xác suất, Venn | Tổng nhánh khác 1, giao lớn hơn biến cố, miền âm bị chặn |
| Hộp, tần số, đường, cột, KTC | Thứ tự tứ phân vị, hàng rào ngoại lai, lớp rộng khác nhau, trục cột từ 0 đúng |
| PMF, bảng chéo, bản đồ nhiệt | Tổng khác 1, kỳ vọng sai, kỳ vọng tần số sai, giá trị ngoài thang bị chặn |

## 5. Chưa kiểm

- Ba theme còn lại, khổ video, các khung trung gian của `progress`.
- Ứng dụng thật của ba studio và đường biên dịch MDX (chỉ dựng component).
- Mẫu sai tự dựng chỉ vẽ ở `latexMode="none"`, khổ slide.
- Quy ước SGK dựa trên hiểu biết của người kiểm, không đối chiếu bản in.
- Không chạy lint, test, build vì không sửa mã.

`docs/reviews/` ở gốc không có `README.md`, nên báo cáo này không kèm dòng bảng nào.
