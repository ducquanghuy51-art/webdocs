# Đánh giá Toàn diện Thư viện Charts & Tables (`@lib/charts`) cho Đa ngành & Giáo dục THPT (Toán – Vật lý – Hóa học – Tin học)

**Ngày đánh giá:** 2026-12-02  
**Phạm vi:** `src/libs/charts/` (`BarChart.tsx`, `LineChart.tsx`, `PieDonutChart.tsx`, `DataTable.tsx`, `ComparisonMatrix.tsx`, `index.ts`) và đặc tả [`docs/design/components/08-lib-charts-tables.md`](../design/components/08-lib-charts-tables.md), đối chiếu chéo với năng lực hiện có tại `@lib/core`, `@lib/math`, `@lib/physics`, `@lib/chemistry` và `@lib/code`.

---

## 1. Tóm tắt đánh giá (Executive Summary)

So với ba thư viện `@lib/math` (34+ components), `@lib/physics` (26 components) và `@lib/chemistry` (17 components) đã được mở rộng rất sâu cho chương trình GDPT 2018 & HSG, **`@lib/charts` hiện đang ở trạng thái MVP sơ khai (chỉ có 5 component cơ bản)**.

| Tiêu chí | Mức độ hiện tại | Đánh giá thẳng thắn |
| :--- | :--- | :--- |
| **Chất lượng nền tảng (Code & Contract)** | **Tốt (8/10)** | Tuân thủ sạch DAG (`@lib/core`), inline SVG + `React.CSSProperties`, dùng `useSafeFrame()` và `useVideoTheme()`, có `tabular-nums` chống rung số. |
| **Độ đầy đủ loại biểu đồ đa ngành** | **Thấp (3.5/10)** | Thiếu toàn bộ các dạng biểu đồ cốt lõi của phân tích dữ liệu hiện đại: Grouped/Stacked Bar, Histogram, Scatter + Regression, Error Bars, BoxPlot, Area, Heatmap, Radar, Combo 2-trục, Waterfall. |
| **Độ chi tiết & Tùy biến trên từng component** | **Trung bình – Yếu (4/10)** | Chưa có tiêu đề, nhãn trục X/Y, đơn vị trục, LaTeX trên trục, số thập phân (bị ép `Math.round()`), số âm, `colSpan` hay highlight từng ô. |
| **Phục vụ Toán THPT (GDPT 2018)** | **Hạn chế (2.5/10)** | Không vẽ được **Histogram mẫu số liệu ghép nhóm** (cột liền kề + đa giác tần số) và **BoxPlot** ($Q_1, M_e, Q_3$) — hai dạng biểu đồ trọng tâm mới trong SGK Toán 10–12. |
| **Phục vụ Vật lý THPT & Thực hành** | **Hạn chế (3/10)** | Thiếu **thanh sai số ($\pm \Delta x, \pm \Delta y$)**, **đồ thị phân tán thực nghiệm + đường khớp tuyến tính** ($y = ax + b, R^2$) và nhãn trục có đơn vị LaTeX. |
| **Phục vụ Hóa học THPT** | **Hạn chế (3/10)** | `BarChart` không vẽ được giá trị âm (như $\Delta_f H^\circ < 0$, $E^\circ < 0$); `PieDonutChart` mất phần thập phân của `%` thành phần nguyên tố; `LineChart` thiếu vùng ngắt chu kỳ tuần hoàn. |
| **Phục vụ Tin học THPT** | **Trung bình – Yếu (3.5/10)** | `ComparisonMatrix` chưa hỗ trợ LaTeX (`O(n\log n)`) và hardcode chữ `"Capability"`; `DataTable` chưa highlight từng ô cho **bảng truy vết thuật toán**, thiếu **Heatmap/Ma trận kề** và **thang logarit** cho độ phức tạp thuật toán. |

**Kết luận tổng thể:** `@lib/charts` hiện mới đáp ứng tốt các slide trình bày thống kê đơn giản kiểu "video giới thiệu tổng quan" (số nguyên dương, 1–4 mục, không sai số, không ghép nhóm). Để thực sự phục vụ **đa dạng nhu cầu** (báo cáo phân tích, EdTech, tài chính, khoa học dữ liệu) và đặc biệt là **dạy học Toán – Lý – Hóa – Tin THPT (GDPT 2018 & HSG)**, thư viện cần một đợt nâng cấp tương đương lộ trình P0–P3 đã làm với Toán, Lý, Hóa.

---

## 2. Kiểm toán Kỹ thuật Chi tiết 5 Component Hiện có

### 2.1. `BarChart` (`src/libs/charts/BarChart.tsx`)
- **Điểm làm tốt:** Hỗ trợ cả `vertical` và `horizontal`, animate mượt bằng `spring()` có `staggerFrames`, bật `tabular-nums`, dùng `mapDomainToSvg` và theme tokens.
- **Lỗi & giới hạn kỹ thuật cụ thể trong code:**
  1. **Tự chia vạch trục bằng `Math.round` (Dòng 55–57):** Thay vì dùng `niceTickValues()` đã có sẵn trong `@lib/core/geometry.ts`, `BarChart` tính `Math.round((resolvedMax * i) / tickCount)`. Nếu dữ liệu có miền nhỏ như xác suất `[0, 1]`, nồng độ `[0, 0.5]`, hoặc độ lệch chuẩn `[0, 2]`, các vạch chia sẽ bị lặp thành `0, 0, 1, 1, 1`!
  2. **Mất toàn bộ số thập phân (Dòng 159):** `displayValue = Math.round(datum.value * Math.min(1, progress))` ép mọi giá trị thành số nguyên, không thể hiển thị `9.81 m/s²`, `0.25 mol`, `12.5%` hay `pH = 4.76`.
  3. **Không hỗ trợ giá trị âm:** Đường gốc luôn khóa cứng ở đáy (`0` bên dưới), khiến việc vẽ $\Delta_r H^\circ$, $E^\circ$ (pin điện hóa), biến thiên nhiệt độ âm hoặc lợi nhuận âm hoàn toàn bất khả thi.
  4. **Chỉ vẽ được 1 chuỗi cột đơn:** Thiếu chế độ **Grouped Bar** (so sánh 2–3 đối tượng trên cùng danh mục, VD: trước/sau xử lý, Nam/Nữ, lớp 12A/12B) và **Stacked Bar** (cơ cấu 100% hoặc chồng giá trị).
  5. **Thiếu metadata đồ thị:** Không có prop `title`, `xAxisLabel`, `yAxisLabel`, không hỗ trợ `<SvgLatex>` trên nhãn danh mục/trục, và không có `referenceLine` (VD: đường trung bình cộng $\bar{x}$ hoặc ngưỡng đạt).

### 2.2. `LineChart` (`src/libs/charts/LineChart.tsx`)
- **Điểm làm tốt:** Vẽ nhiều chuỗi qua `computePolylineLength` + `strokeDashoffset`, đồng bộ bật marker khi đường quét ngang `x`, responsive `viewBox`.
- **Lỗi & giới hạn kỹ thuật cụ thể trong code:**
  1. **Nhãn trục X/Y ép `Math.round(val)` (Dòng 158, 179):** Gây lỗi trùng số vạch chia hoặc sai lệch hoàn toàn khi `xDomain`/`yDomain` là số thực nhỏ (thời gian `0..1.5 s`, nồng độ `0..0.2 M`, tần suất `0..1`).
  2. **Legend xếp cứng `padLeft + idx * 200` (Dòng 116):** Khi có $\ge 5$ chuỗi hoặc tên chuỗi dài (VD: `"QuickSort O(n log n)"`), các nhãn chồng lên nhau hoặc tràn ra ngoài khung SVG bên phải.
  3. **Thiếu hoàn toàn tính năng đồ thị khoa học:**
     - Chỉ có nét liền nối thẳng (`L`); chưa hỗ trợ **đường cong mượt (cubic/monotone)**, **nét đứt (`strokeDasharray`)** cho đường lý thuyết đối chiếu thực nghiệm, hoặc **tô miền diện tích (`areaOpacity`)**.
     - Không có **thanh sai số (`errorBar: {xErr?, yErr?}`)** tại điểm đo.
     - Không có **tùy chọn ẩn đường nối** (Scatter mode) hoặc **vẽ đường hồi quy / khớp hàm** kèm phương trình.
     - Không có **thang logarit (`yScale?: 'linear' | 'log'`)** — rất cần khi so sánh độ phức tạp $O(n)$ với $O(2^n)$ hoặc $O(n^2)$ trong Tin học.
     - Không có **nhãn trục X/Y** và **tiêu đề**.

### 2.3. `PieDonutChart` (`src/libs/charts/PieDonutChart.tsx`)
- **Điểm làm tốt:** Tính góc cung bằng `strokeDasharray` trên `<circle>` rất gọn và không lỗi đường cung `A` khi đạt `100%`, đã bổ sung `legendPlacement?: 'right' | 'bottom'` và `maxWidth: '100%'`.
- **Giới hạn kỹ thuật cụ thể trong code:**
  1. **Làm tròn `%` cứng nhắc (`Math.round`, Dòng 171):** Trong Hóa học (tính `%` khối lượng nguyên tố trong hợp chất như `%C = 52.17%`, `%H = 13.04%`, `%O = 34.78%`) hoặc thống kê xác suất, làm tròn nguyên làm mất độ chính xác và dễ khiến tổng `%` hiển thị thành `99%` hoặc `101%`. Cần prop `decimalPlaces?: number` và `valueFormat?: 'percent' | 'value' | 'both'`.
  2. **Thiếu nhãn trực tiếp trên lát cắt / leader lines:** Chỉ hiển thị `centerLabel` và legend bên cạnh; chưa có tùy chọn in `%` trực tiếp lên lát rộng hoặc kéo đường chỉ dẫn ra ngoài lát hẹp.
  3. **Thiếu nhấn mạnh lát cắt (Slice Highlight / Explode):** Trong video giảng dạy từng thành phần (ví dụ phân tích khí quyển $78\%\text{ N}_2, 21\%\text{ O}_2, 1\%\text{ khác}$), chưa có `highlightSliceIndex` để đẩy nhẹ lát đang giảng ra ngoài hoặc làm mờ các lát còn lại.
  4. **Legend thiếu bố cục nhiều cột & cuộn an toàn:** Khi có 6–10 danh mục ở `legendPlacement="right"`, cột legend cao vượt quá `svgSize`.

### 2.4. `DataTable` (`src/libs/charts/DataTable.tsx`)
- **Điểm làm tốt:** Kiểu `React.ReactNode` cho cả `column.label` lẫn `row[col.key]` giúp nhúng `<Latex />` hoặc badge màu trực tiếp rất linh hoạt; animate stagger theo hàng rõ ràng.
- **Giới hạn kỹ thuật cụ thể trong code:**
  1. **Dùng Flexbox phẳng nên không gộp được ô (`colSpan` / `rowSpan`):** Không tạo được header phân cấp (ví dụ: `"Điểm kiểm tra"` gộp 2 cột `"Lý thuyết"` và `"Thực hành"`, hoặc bảng chân trị / bảng thống kê hai chiều).
  2. **Cắt cụt nội dung bằng `whiteSpace: 'nowrap'` + `overflow: 'hidden'` (Dòng 60–62):** Văn bản giải thích tiếng Việt hơi dài hoặc biểu thức KaTeX có phân số/chỉ số cao dễ bị cắt mất biên trên/dưới hoặc biến thành `...`. Cần prop `wrapText?: boolean` và `density?: 'compact' | 'comfortable'`.
  3. **Chưa highlight được ô đơn lẻ (Cell-level Highlight) & Trạng thái thay đổi:** Hiện chỉ highlight cả hàng (`highlightRow?: number`) hoặc cả cột (`highlightCol?: string`). Khi dạy **bảng truy vết thuật toán (Tin học)** hoặc **bảng quy hoạch động (DP table)**, giáo viên cần tô sáng đúng 1 ô `(row, col)` (hoặc nhiều ô đang so sánh `cellHighlights`) và hiển thị mũi tên/màu phụ thuộc!
  4. **Thiếu hàng tổng kết (`summaryRow`) & Zebra striping:** Thiếu đường kẻ tổng cộng ($\sum$, Trung bình $\bar{x}$, Độ lệch chuẩn) tách biệt ở đáy bảng.

### 2.5. `ComparisonMatrix` (`src/libs/charts/ComparisonMatrix.tsx`)
- **Điểm làm tốt:** Tự động render `<TickIcon />` / `<CrossIcon />` sắc nét từ boolean, highlight cột phương án ưu việt.
- **Lỗi & giới hạn kỹ thuật cụ thể trong code:**
  1. **Hardcode chữ tiếng Anh `"Capability"` ở ô góc trên trái (Dòng 90):** Không thể đổi sang `"Tiêu chí"`, `"Thuật toán"`, `"Loại liên kết"` hay `"Hợp chất"` qua props!
  2. **Không hỗ trợ LaTeX/JSX ở `feature`, `headers`, `values`:** Tất cả bị khóa kiểu `string` (và `boolean | string`), nên không viết được `O(n\log n)`, `\text{NaCl}`, `\Delta H < 0` bằng `<Latex />`.
  3. **Thiếu trạng thái trung gian (`'partial'` / warning icon) và cột đối tượng không đồng nhất kiểu dữ liệu:** Chưa hỗ trợ tốt thang đánh giá 3 mức (Có / Một phần / Không) hoặc badge màu định lượng.

---

## 3. Phân tích Khoảng trống theo Nhu cầu Đa ngành & 4 Môn THPT

### 3.1. Toán học THPT (GDPT 2018 & Bồi dưỡng HSG)
> **Lưu ý ranh giới kiến trúc:** `@lib/math` đã lo rất tốt đồ thị hàm số (`CoordinatePlane`, `VariationTable`, `SignTable`, `ProbabilityTree`, `VennDiagram`, `CombinatorialGrid`). Tuy nhiên, **mảng Thống kê & Xác suất dữ liệu thực tế** của SGK Toán 10–12 GDPT 2018 thuộc thẳng về `@lib/charts`.

| Nội dung Toán THPT (GDPT 2018) | Nhu cầu trực quan hóa | Trạng thái `@lib/charts` hiện tại |
| :--- | :--- | :--- |
| **Mẫu số liệu ghép nhóm (Lớp 11–12)** | **Biểu đồ tần số ghép nhóm (Histogram)**: các cột sát nhau trên trục liên tục $[a_i; a_{i+1})$, chiều cao tỉ lệ mật độ tần số (nếu độ rộng nhóm không đều) + **Đa giác tần số** nối trung điểm đỉnh cột + **Đường tần số tích lũy (Ogive)**. | **Thiếu hoàn toàn** (`BarChart` luôn chừa khe rỗng và chỉ nhận nhãn rời rạc, không vẽ được đoạn $[150; 160)$ liên tục). |
| **Các số đặc trưng đo độ phân tán (Lớp 10 & 12)** | **Biểu đồ Hộp & Râu (Box & Whisker Plot)**: so sánh nhiều mẫu qua $\min, Q_1, M_e\,(Q_2), Q_3, \max$, **Khoảng tứ phân vị $\Delta_Q = Q_3 - Q_1$** và các điểm ngoại lệ (*outliers*). | **Thiếu hoàn toàn.** |
| **Tương quan & Hồi quy tuyến tính (Chuyên đề Toán / KHTN)** | **Biểu đồ phân tán (Scatter Plot)** kèm đường xu hướng bình phương tối thiểu $\hat{y} = ax + b$, hệ số tương quan $r$ / $R^2$ và khoảng dư (*residuals*). | **Thiếu hoàn toàn.** |
| **Bảng phân bố tần số – tần suất** | Bảng ghép nhóm có cột khoảng $[a_i; b_i)$, giá trị đại diện $c_i$, tần số $n_i$, tần suất $f_i$, tần số tích lũy và **dòng tổng $\sum n_i = N$** ở đáy. | **Thiếu** `summaryRow`, chưa có định dạng phân số/thập phân chuẩn ở `DataTable`. |

---

### 3.2. Vật lý THPT & Thực hành Thí nghiệm (GDPT 2018)
> **Lưu ý ranh giới:** Mô phỏng cơ chế hiện tượng đã có ở `@lib/physics` (`ThermoCycleDiagram`, `PhasorDiagram`, v.v.). `@lib/charts` đóng vai trò **xử lý bảng số liệu đo đạc thực hành và đồ thị thực nghiệm** — nội dung bắt buộc trong các bài thực hành Lớp 10–12 và đề thi HSG thực nghiệm.

| Nội dung Vật lý THPT | Nhu cầu trực quan hóa | Trạng thái `@lib/charts` hiện tại |
| :--- | :--- | :--- |
| **Đồ thị thực nghiệm có sai số (Lớp 10–12)** | Đồ thị điểm đo $(x_i \pm \Delta x_i,\; y_i \pm \Delta y_i)$ với **thanh sai số chữ thập (Error Bars)** + **đường thẳng khớp tuyến tính** (VD: đồ thị $T^2$ theo $\ell$ để tìm $g = \frac{4\pi^2}{\tan\alpha}$, đồ thị $U$–$I$ tìm $E, r$, đồ thị $\frac{1}{d} + \frac{1}{d'}$). | **Thiếu hoàn toàn** (không vẽ được error bars, không tự khớp tuyến tính, trục `LineChart` làm tròn nguyên). |
| **Bảng xử lý sai số phép đo** | Bảng nhiều lần đo $n = 1\dots 5$, cột $\bar{x}$, $\Delta x_i = |x_i - \bar{x}|$, $\overline{\Delta x}$, kết quả $x = \bar{x} \pm \Delta x$ với header LaTeX và dòng tổng kết trung bình. | `DataTable` dùng được một phần nhưng **thiếu `summaryRow` và bị cắt chữ khi header LaTeX dài**. |
| **Biểu đồ phân bố năng lượng / công suất / hiệu suất** | Grouped Bar hoặc Stacked Bar so sánh năng lượng hữu ích vs hao phí ($Q_{\text{tỏa}}, A_{\text{có ích}}$), hoặc Combo Bar+Line. | **Thiếu** Grouped/Stacked Bar và số thập phân. |

---

### 3.3. Hóa học THPT (GDPT 2018 & HSG)
> **Lưu ý ranh giới:** Phổ IR/MS, chuẩn độ pH, giản đồ năng lượng phản ứng đã nằm ở `@lib/chemistry`. `@lib/charts` phục vụ **so sánh định lượng, bảng dữ liệu nhiệt động/tuần hoàn và cơ cấu thành phần**.

| Nội dung Hóa học THPT | Nhu cầu trực quan hóa | Trạng thái `@lib/charts` hiện tại |
| :--- | :--- | :--- |
| **So sánh $\Delta_f H^\circ_{298}$, $E^\circ_{\text{pin}}$, nhiệt độ nóng chảy/sôi** | **BarChart hỗ trợ giá trị âm và dương** quanh đường gốc `0` (VD: thế điện cực chuẩn $E^\circ$ từ $-3.04\text{ V}$ của $\text{Li}^+/\text{Li}$ đến $+2.87\text{ V}$ của $\text{F}_2/\text{F}^-$, hoặc $\Delta_f H^\circ$ tỏa nhiệt âm vs thu nhiệt dương) + hỗ trợ số thập phân. | **Không làm được** (`BarChart` khóa `0` ở đáy và làm tròn `Math.round`). |
| **Xu hướng tuần hoàn theo số hiệu nguyên tử $Z$ (Hóa 10)** | **LineChart có điểm ngắt giữa các chu kỳ** (VD: năng lượng ion hóa $I_1$, bán kính nguyên tử từ $Z=1\dots 20$: tăng/giảm trong chu kỳ rồi nhảy vọt khi sang chu kỳ mới), có vùng tô phân nhóm hoặc nhãn nguyên tố bằng `<SvgLatex>`. | **Chưa hỗ trợ** (nối liền mọi điểm, không chèn ngắt đoạn hoặc vùng nền theo chu kỳ, nhãn trục làm tròn nguyên). |
| **Thành phần `%` khối lượng nguyên tố / phần trăm thể tích khí** | `PieDonutChart` hiển thị **2 chữ số thập phân** (VD: `52.17%`), hỗ trợ công thức hóa học `<Latex>` ở legend và highlight lát cắt đang phân tích. | **Chưa đạt** (ép `Math.round`, chỉ nhận string thường ở label). |
| **Bảng tính chất vật lý – hóa học / So sánh hợp chất** | `ComparisonMatrix` so sánh các chất (Ankan vs Anken vs Ankin, Pin Galvani vs Điện phân) với công thức LaTeX ở tiêu đề cột và tên tiêu chí. | **Chưa đạt** (`ComparisonMatrix` khóa `string`, hardcode `"Capability"`). |

---

### 3.4. Tin học THPT (GDPT 2018: Thuật toán, CSDL & Khoa học dữ liệu / AI)
> **Lưu ý ranh giới:** `@lib/code` chỉ có trình chiếu mã nguồn (`CodeWindow`, `CodeReveal`, `LineHighlighter`, `CodeAnnotation`, `CodeDiff`). Phần **trực quan hóa bảng truy vết, bảng chân trị, hiệu năng thuật toán và ma trận dữ liệu** là khoảng trống rất lớn mà `@lib/charts` cần gánh vác.

| Nội dung Tin học THPT | Nhu cầu trực quan hóa | Trạng thái `@lib/charts` hiện tại |
| :--- | :--- | :--- |
| **So sánh độ phức tạp thuật toán (Lớp 10–11–12)** | • `LineChart` vẽ đường cong $O(1), O(\log n), O(n), O(n\log n), O(n^2), O(2^n)$ với **thang trục logarit**, chú thích ký hiệu LaTeX và **dựng đường trực tiếp từ hàm `fn(n)`**.<br>• `ComparisonMatrix` so sánh thời gian tốt nhất/trung bình/xấu nhất, bộ nhớ phụ, tính ổn định (`O(n \log n)` bằng LaTeX). | **Thiếu** log scale, thiếu LaTeX trên `ComparisonMatrix`, tràn legend khi >4 thuật toán. |
| **Truy vết thuật toán & Quy hoạch động (Tin học 11–12 & HSG)** | **Algorithm Trace Table / DP Grid**: bảng hiển thị giá trị biến theo từng bước lặp (`i`, `j`, `mid`, `dp[i][j]`), **highlight cấp độ ô đơn lẻ** (ô đang đọc vs ô vừa cập nhật màu khác nhau), làm nổi bật thay đổi giữa các bước bằng animation! | `DataTable` chỉ highlight được cả hàng hoặc cả cột, **không highlight được từng ô cụ thể**. |
| **Mạch logic & Bảng chân trị (Truth Table)** | Bảng tổ hợp đầu vào $(A, B, C) \in \{0, 1\}$ và đầu ra cổng logic (`AND`, `OR`, `XOR`, `NAND`) với highlight tổ hợp thỏa điều kiện, header gộp nhóm (`Đầu vào` / `Đầu ra` qua `colSpan`). | `DataTable` thiếu `colSpan` và phân nhóm cột. |
| **Khoa học dữ liệu & Học máy cơ bản (Tin học 12 GDPT 2018)** | **Heatmap / Confusion Matrix** (Ma trận nhầm lẫn TP/FP/FN/TN, ma trận tương quan dữ liệu, ma trận kề đồ thị có trọng số). | **Thiếu hoàn toàn.** |

---

### 3.5. Nhu cầu Đa dạng Ngoài nhà trường (Báo cáo, Tài chính, Dashboard, Infographics)
Khi dùng `@lib/charts` cho video phân tích kinh doanh, sản phẩm, báo cáo KPI hoặc dashboard web ngoài Remotion:
1. **Grouped & Stacked Bar / 100% Stacked Bar:** So sánh nhiều kỳ, phân rã cơ cấu doanh thu theo khu vực/kênh.
2. **Area & Stacked Area Chart:** Xu hướng tích lũy theo thời gian (lưu lượng người dùng, tăng trưởng tài sản).
3. **Combo Chart (Bar + Line Dual Y-Axis):** Cột biểu diễn doanh thu (trục trái, tỷ đồng) kết hợp đường biểu diễn tốc độ tăng trưởng (trục phải, `%`).
4. **Waterfall Chart (Biểu đồ thác nước):** Giải thích cầu nối tăng/giảm từ giá trị đầu kỳ đến cuối kỳ (tài chính, ngân sách, cân bằng nhiệt/năng lượng).
5. **Radar / Spider Chart:** Đánh giá đa chiều 5–8 tiêu chí (so sánh 2–3 sản phẩm, năng lực học sinh, cấu hình phần cứng).
6. **Heatmap Matrix & Funnel Chart:** Cường độ theo ma trận hàng×cột và tỷ lệ chuyển đổi theo tầng.

---

## 4. Vấn đề Trải nghiệm Nhà phát triển & Khả năng Tái sử dụng Riêng trong `@lib/charts`

1. **Không tận dụng `niceTickValues` và `SvgLatex` từ `@lib/core`:** `@lib/core` đã xây sẵn `niceTickValues` (chia bước `1, 2, 5 × 10^k` cực sạch) và `SvgLatex`, nhưng `BarChart` và `LineChart` vẫn tự chia tick thô sơ và dùng SVG `<text>` thường. Điều này cũng gây **lệch phong cách typography** giữa biểu đồ `@lib/charts` (Sans-serif) với đồ thị `@lib/math`/`@lib/physics`/`@lib/chemistry` (Computer Modern KaTeX) khi đặt cạnh nhau trên cùng một `<SplitFrame>` (đã được chỉ ra trong [`typography-review.md`](./typography-review.md)).
2. **Thiếu Responsive & Khung tiêu đề thống nhất:** `DataTable` và `ComparisonMatrix` đặt mặc định `width = 1120` (chưa dùng `maxWidth: '100%'`), nếu nhúng vào `<SplitFrame>` hẹp hoặc màn hình mobile dễ bị tràn ngang nếu người dùng quên truyền `width="100%"`.
3. **Thiếu tương tác Animation theo bước giảng (Progressive Highlighting):** Video giáo dục rất cần prop kiểu `activeStep` / `highlightIndices` / `revealRange` để diễn giả nói đến cột/dòng/lát nào thì phần tử đó sáng lên ở frame tương ứng, thay vì chỉ animate xuất hiện một lần từ frame 0.

---

## 5. Lộ trình Đề xuất Nâng cấp Toàn diện `@lib/charts` (P0 → P3)

Tương tự lộ trình P0–P3 của Toán – Lý – Hóa, đề xuất nâng cấp `@lib/charts` theo 4 pha giữ **tương thích ngược 100%** với API cũ:

| Giai đoạn | Hạng mục triển khai | Giá trị mở khóa ngay |
| :--- | :--- | :--- |
| **P0 — Sửa lõi & Nâng cấp toàn diện 5 Component hiện có** | 1. **`BarChart` (v2):** Thay ticks bằng `niceTickValues`; hỗ trợ **số thập phân (`decimalPlaces`)**, **giá trị âm/dương quanh mốc `0`**, **Grouped & Stacked Bar** (`series`/`groups`), `title`, `xLabel`/`yLabel` (hỗ trợ LaTeX), `referenceLine`, `highlightIndices`.<br>2. **`LineChart` (v2):** Dùng `niceTickValues`; hỗ trợ **thang logarit (`yScale: 'linear' \| 'log'`)**, **nét đứt (`dashed`)**, **đường cong mượt (`curve: 'linear' \| 'smooth'`)**, **tô vùng (`areaFill`)**, **error bars (`xErr`, `yErr`)**, **điểm rời rạc (`showLine: false`)**, legend tự xuống dòng, tiêu đề & nhãn trục LaTeX.<br>3. **`PieDonutChart` (v2):** Thêm `decimalPlaces`, `valueDisplay: 'percent' \| 'value' \| 'both'`, **nhãn trực tiếp / leader lines**, `highlightSliceIndex` (tách nhẹ lát cắt), legend linh hoạt (`ReactNode`).<br>4. **`DataTable` (v2):** Thêm `maxWidth: '100%'`, `wrapText`, **`cellHighlights`** (tô màu từng ô `(row, col)` + badge), **header phân cấp (`headerGroups` / `colSpan`)**, **`summaryRow`** ở đáy bảng, `zebra`.<br>5. **`ComparisonMatrix` (v2):** Cho phép **`featureHeader?: ReactNode`**, `headers: ReactNode[]`, `feature: ReactNode`, `values: Array<boolean \| 'partial' \| ReactNode>`. | Khắc phục dứt điểm toàn bộ lỗi làm tròn, số âm, mất chữ, cứng tiếng Anh và mở khóa ngay việc vẽ đồ thị thực nghiệm Lý–Hóa–Tin trên nền 5 component cũ. |
| **P1 — Bộ Biểu đồ Trọng tâm Giáo dục THPT (Toán – Lý – Hóa – Tin)** | Xây mới:<br>1. **`HistogramChart`**: Cột liền kề trên miền khoảng liên tục $[a_i; a_{i+1})$ (tự tính mật độ khi độ rộng nhóm không đều), tùy chọn chồng **Đa giác tần số** và **Đường tần số tích lũy (Ogive)**.<br>2. **`BoxPlotChart`**: Biểu đồ hộp & râu ngang/dọc hiển thị $\min, Q_1, M_e, Q_3, \max$, $\Delta_Q$ và điểm ngoại lệ cho nhiều nhóm mẫu.<br>3. **`ScatterRegressionChart`**: Biểu đồ phân tán thực nghiệm $(x_i \pm \Delta x_i, y_i \pm \Delta y_i)$ tự tính và vẽ **đường hồi quy tuyến tính** $\hat{y} = ax + b$, $R^2$, hoặc khớp đa thức/hàm mũ kèm dải sai số.<br>4. **`TraceTruthTable`**: Bảng chuyên dụng Tin học cho **truy vết thuật toán theo từng bước `stepIndex`** (hiển thị giá trị biến, mảng con trỏ `i/j/mid`, highlight ô vừa đọc/ghi) và **bảng chân trị logic** phân tách Input/Output. | Phủ trọn bộ chương trình **Thống kê Toán THPT GDPT 2018**, **Thực hành sai số Vật lý**, **Đồ thị Hóa lý**, và **Thuật toán – Logic Tin học THPT**. |
| **P2 — Biểu đồ Phân tích Đa chiều & Đa ngành** | Xây mới:<br>1. **`HeatmapMatrix`**: Ma trận màu 2D hiển thị giá trị số trong ô (dùng cho **Confusion Matrix** Tin học AI, **Ma trận kề có trọng số**, bảng tương quan, lịch hoạt động).<br>2. **`ComboChart`**: Biểu đồ kết hợp **Cột + Đường với 2 trục tung độc lập** (Doanh thu + Tăng trưởng `%`, Lượng mưa + Nhiệt độ, Tốc độ + Hiệu suất).<br>3. **`RadarChart`**: Biểu đồ mạng nhện đa trục (5–8 tiêu chí) so sánh nhiều đối tượng chồng lớp. | Mở rộng mạnh mẽ sang **Khoa học dữ liệu, AI (Tin học 12)**, **Địa lý/Sinh học** và **Báo cáo kinh doanh – phân tích đa tiêu chí**. |
| **P3 — Infographics, Tài chính & Dashboard Tổng hợp** | Xây mới:<br>1. **`WaterfallChart`**: Biểu đồ thác nước tăng/giảm cộng dồn (tài chính, phân tích đóng góp yếu tố).<br>2. **`FunnelChart`**: Biểu đồ phễu chuyển đổi theo tầng.<br>3. **`KpiStatCard`**: Thẻ chỉ số định lượng kèm số đếm animate, mũi tên biến động `%` và **Sparkline** tích hợp. | Hoàn thiện bộ công cụ dựng video **tổng kết báo cáo, tài chính, infographics và LMS/Dashboard**. |

---

## 6. Nguyên tắc kỹ thuật cần giữ vững khi mở rộng `@lib/charts`

1. **Giữ sạch DAG 100%:** Mọi phép tính thống kê thuần (`computeLinearRegression`, `computeQuartiles`, `computeHistogramBins`) nên đặt thành hàm thuần trong `src/libs/core/geometry.ts` (hoặc helper nội bộ trong `src/libs/charts/`), **không** import từ `@lib/math`, `@lib/physics` hay `@lib/code`.
2. **Đồng nhất Typography Toán – Biểu đồ:** Mọi tiêu đề công thức, trục số khoa học hoặc đơn vị đo cần hỗ trợ `SvgLatex` / `Latex` (đồng thời giữ tùy chọn text thường `Plus Jakarta Sans` cho biểu đồ kinh doanh phổ thông).
3. **An toàn Render Tĩnh & Đa nền tảng:** Giữ chuẩn `useSafeFrame()`, `useSafeVideoConfig()`, `useVideoTheme()`, `React.useId()`, và đảm bảo tại `frame = 120` (hoặc ngoài `<Player>`) mọi biểu đồ/bảng đều hiển thị đầy đủ dữ liệu ở trạng thái hoàn tất.
