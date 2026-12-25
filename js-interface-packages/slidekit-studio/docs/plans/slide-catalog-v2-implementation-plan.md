# Slide Catalog v2 — Bộ Thư viện Trình chiếu Toàn diện cho Thuyết trình & STEM (Toán · Lý · Hóa · Tin)

Kế hoạch nâng cấp toàn diện **SlideKit Studio** thành một hệ sinh thái **78 slide độc lập (26 mục đích × 3 phong cách lõi)** đạt thẩm mỹ xuất bản và độ chính xác khoa học cao, phục vụ trọn vẹn mọi mạch thuyết trình hiện đại cùng giảng dạy chuyên sâu bốn môn **Toán học, Vật lý, Hóa học và Tin học**. Toàn bộ thư viện khai thác đồng bộ **36 Primitives v2**, **42 hiệu ứng Animation Engine v2**, **32 hiệu ứng Transition v2**, giao diện duyệt Catalog lọc theo môn học và **5 bộ Deck bài giảng mẫu hoàn chỉnh**.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> Bốn quyết định cốt lõi dưới đây đã được xác nhận ở bước phỏng vấn và sẽ làm trục định hướng xuyên suốt quá trình triển khai. Nếu bạn muốn điều chỉnh phạm vi, tỷ trọng môn học hoặc thứ tự các pha triển khai (C1–C6), hãy phản hồi trước khi bắt đầu.

- **Hệ phong cách thị giác (Đã xác nhận):** Giữ vững **3 phong cách lõi** (`Academic Editorial`, `Obsidian Kinetic`, `Blueprint Studio`) nhưng tinh chỉnh lên cấp độ hoàn thiện cao nhất, đồng bộ hóa Surface Tokens và Primitives v2 thay vì dàn trải thêm phong cách thứ tư.
- **Quy mô mục đích slide (Đã xác nhận):** **26 mục đích slide** (`14 mục đích hiện hữu nâng cấp + 12 mục đích mới` cho Luồng Thuyết trình & 4 môn STEM), tạo thành **78 component slide độc lập** theo nguyên tắc *Opinionated Specialization*.
- **Chiến lược nâng cấp & Catalog Workbench (Đã xác nhận):** Nâng cấp đồng bộ cả **42 slide hiện hữu** lên chuẩn Primitives v2 / Motion v2 / Print-Safe, đồng thời nâng cấp giao diện **Slide Catalog Studio** với bộ lọc theo môn học (Toán, Lý, Hóa, Tin, Thuyết trình), bộ lọc theo pha kể chuyện và chế độ so sánh song song **Trio 3-Theme**.
- **Bộ bài giảng mẫu hoàn chỉnh (Đã xác nhận):** Tích hợp **5 Deck mẫu hoàn chỉnh** (4 Deck giảng dạy chuyên sâu cho Toán, Lý, Hóa, Tin + 1 Deck Keynote thuyết trình tổng hợp), chạy trọn vẹn với phím tắt, Slide Overview (`O`) và xuất PDF (`?print=1`).
- **Mặc định đề xuất cho dữ liệu mẫu đa môn:** Với các slide dùng chung (như *Định nghĩa Khái niệm*, *So sánh Đối chiếu*, *Ví dụ Minh họa*), cung cấp bộ chọn nhanh **Subject Preset** ngay trong trình thanh tra để xem cùng bố cục slide với dữ liệu Toán, Lý, Hóa hoặc Tin chỉ bằng một cú bấm.

---

## 1. Overview & Core Concept

### Mục tiêu & Giá trị Cốt lõi
SlideKit hiện đã hoàn thiện nền tảng kỹ thuật xuất sắc (Stage `1280×720`, 32 Transitions, 42 Animations, 36 Primitives v2, MDX Compiler). Tuy nhiên, bộ **42 slide** ban đầu mới dừng ở mức khung học thuật tổng quát, chưa khai thác 36 Primitives v2 mới ra mắt và còn thiếu các mẫu slide đặc thù cho **bản chứng minh toán học chuẩn sách giáo khoa**, **sơ đồ lực & thí nghiệm vật lý**, **cơ chế phản ứng & cấu trúc phân tử hóa học**, **mô phỏng chạy tay thuật toán & kiến trúc hệ thống**, cũng như **mạch kể chuyện dữ liệu trong keynote**.

Bản nâng cấp **Slide Catalog v2** sẽ thu hẹp hoàn toàn khoảng cách đó:
- **Đối tượng sử dụng:** Giảng viên đại học, giáo viên THPT chuyên/STEM, kỹ sư phần mềm, nhà nghiên cứu khoa học và người thuyết trình sản phẩm/dữ liệu cần slide có thẩm mỹ tương đương tạp chí xuất bản, Apple Keynote và giáo trình MIT/Tufte.
- **Giá trị nổi bật:** Mọi slide đều dùng **đồ họa vector thuần SVG + KaTeX chính xác 100%**, không phụ thuộc ảnh tĩnh dễ vỡ nét, hỗ trợ mở từng ý theo nhịp giảng (`StepContext`), chuyển đổi 1 chạm giữa 3 phong cách và xuất PDF phẳng sắc nét ở khổ `1280×720`.

### Bản đồ Toàn diện 26 Mục đích Slide (`78 Components`)

#### Phần A — 14 Mục đích Cốt lõi Nâng cấp lên Chuẩn v2 (`42 slides`)

| Pha Trình chiếu | Mục đích (`Purpose`) | Nâng cấp trọng tâm lên Chuẩn v2 | Ứng dụng Môn học |
| :--- | :--- | :--- | :--- |
| **A. Mở đầu & Điều hướng** | `Lesson Intro` | Bổ sung nhãn học phần/môn học tinh gọn, phân cấp tiêu đề `text-wrap: balance`, nhịp mở màn từ Animation Engine v2 | Mọi môn & Keynote |
| | `Agenda Roadmap` | Chuẩn hóa trục thời lượng `tabular-nums`, trạng thái chặng rõ ràng, tương thích `StepContext` | Mọi môn & Keynote |
| | `Section Divider` | Tối ưu độ tương phản nền tối/sáng, số chương cỡ đại làm điểm neo thị giác duy nhất | Mọi môn & Keynote |
| **B. Kiến tạo Lý thuyết** | `Concept Definition` | Tích hợp `MathBlock` v2, `CalloutBox` học thuật (loại bỏ viền trái dày), bảng ký hiệu `tabular-nums` | Toán · Lý · Hóa · Tin |
| | `Intuition Analogy` | Tối ưu cầu nối Trực giác ↔ Mô hình hình thức hai cột cân đối với mũi tên vector sắc nét | Toán · Lý · Hóa · Tin |
| | `Key Takeaway Quote` | Nâng cấp với `QuotePullBlock` và điểm nhấn `SumiInkAnnotation`, tuyệt đối không dùng thanh viền trái dày | Mọi môn & Keynote |
| **C. Phân tích & Trực quan** | `Split Comparison` | Chuẩn hóa bảng tiêu chí đối chiếu không nhiễu đường kẻ dọc, hỗ trợ `StepContext` mở từng tiêu chí | Mọi môn & Keynote |
| | `Pillar Grid` | Cân chỉnh tỷ lệ 3–4 cột đều nhịp theo quy luật 60-30-10, bỏ hoàn toàn badge rác | Mọi môn & Keynote |
| | `Visual Spotlight` | Kết nối trực tiếp `DiagramFrame` v2 + `ConnectorAnnotation` + `FocusSpotlightLens` | Lý · Hóa · Tin · Toán |
| | `Timeline Evolution` | Đồng bộ trục tiến hóa chuẩn `TimelineRail` với nhãn mốc không bao giờ chồng chéo | Mọi môn & Keynote |
| **D. Chứng minh & Thực hành** | `Step Derivation` | Nâng cấp sang `EquationDerivation` căn thẳng trục dấu `=`, `⇒`, `≤` cùng chú giải phải | Toán · Lý · Hóa |
| | `Code Walkthrough` | Tích hợp `CodeBlock` tokenizer thuần TS (hỗ trợ TS/Python/C++/SQL) + thanh spotlight trượt mượt | Tin học |
| | `Worked Example` | Tách mạch Đề bài – Chiến lược – Lời giải `StepItem` v2 kèm đáp số đóng khung rõ ràng | Toán · Lý · Hóa · Tin |
| **E. Tổng kết** | `Summary Checklist` | Tích hợp `FootnoteReferenceBar` chuẩn IEEE/Nature ở chân trang cho tài liệu tham khảo | Mọi môn & Keynote |

#### Phần B — 12 Mục đích Mới Chuyên sâu Luồng Thuyết trình & 4 Môn STEM (`36 slides`)

| Nhóm Chuyên môn | Mục đích Mới (`Purpose`) | Thiết kế Sư phạm & Thành phần Trọng tâm (Primitives v2) |
| :--- | :--- | :--- |
| **F. Luồng Thuyết trình (4)** | **15. Narrative Hook** *(Mở màn Gợi vấn đề)* | Mở đầu bằng nghịch lý, con số đối lập cỡ đại hoặc câu hỏi trung tâm gây tò mò trước khi công bố chủ đề. Kết hợp typography tương phản mạnh và `SumiInkAnnotation` / `KpiMetricTile`. |
| | **16. Data Story Chart** *(Kể chuyện Dữ liệu)* | Bố cục 65/35 gắn biểu đồ thuần SVG (`BarChartBlock`, `LineAreaChart`, hoặc `ScatterPlotMatrix`) sát ngay luận điểm định lượng (*Claim-to-Proof Adjacency*) và dải KPI `tabular-nums`. |
| | **17. Process Framework** *(Quy trình & Ma trận)* | Trình bày mô hình tư duy, chu trình cải tiến hoặc định vị chiến lược bằng `ProcessChevronFlow`, `CycleRadialDiagram` hoặc `MatrixQuadrant2x2` đồng bộ `StepContext`. |
| | **18. Closing & Q&A** *(Kết màn & Thảo luận)* | Chốt lại một thông điệp khắc sâu, 2–3 câu hỏi gợi mở thảo luận lớp học/hội thảo, mã nguồn/tài liệu tham khảo (`FootnoteReferenceBar`) và thông tin tác giả tinh gọn. |
| **G. Toán học (2)** | **19. Theorem & Proof Plate** *(Định lý & Chứng minh)* | Bản in định lý học thuật theo tinh thần Donald Knuth & Edward Tufte: cột chính 68% cho `EditorialTheoremCard` (giả thiết, công thức KaTeX, chứng minh từng bước, dấu Q.E.D. $\square$), cột lề 32% cho `MarginaliaLayout` (điều kiện biên, phản ví dụ, hệ quả). |
| | **20. Function Analysis** *(Đồ thị Hàm số & Giải phẫu Công thức)* | Sân khấu 2 tầng liên kết: hệ trục tọa độ Oxy thuần SVG hiển thị đồ thị hàm số, cực trị, tiệm cận, tiếp tuyến và miền tích phân tô bóng bên trên/trái; đồng bộ trực tiếp với `LiveFormulaInspector` giải phẫu vai trò từng tham số bên dưới/phải. |
| **H. Vật lý (2)** | **21. Physics Force & Vector** *(Phân tích Lực & Trường Vector)* | Không gian vẽ sơ đồ vật tự do (*Free-Body Diagram*), phân tích vector lực $(\vec{P}, \vec{N}, \vec{F}_{ms}, \vec{T})$, quỹ đạo parabol hoặc mạch điện RLC thuần SVG chuẩn tọa độ; cột phải tách phương trình chiếu theo trục Ox/Oy và bảng đại lượng chuẩn SI (`N`, `m/s²`, `Ω`, `J`). |
| | **22. Physics Lab Experiment** *(Thí nghiệm & Quy luật Thực nghiệm)* | Mạch báo cáo thí nghiệm chuẩn xác: sơ đồ bố trí dụng cụ đo thuần SVG, bảng số liệu thực đo kèm sai số $\pm\Delta x$ (`DataTableBlock` `tabular-nums`), và biểu đồ đối chiếu đường lý thuyết (nét liền) với điểm thực nghiệm & hồi quy OLS $R^2$ (`ScatterPlotMatrix` / `LineAreaChart`). |
| **I. Hóa học (2)** | **23. Chemistry Reaction & Energy** *(Phản ứng & Giản đồ Năng lượng)* | Thanh phương trình hóa học chuẩn KaTeX (chất tham gia, xúc tác/nhiệt độ trên mũi tên, cân bằng thuận nghịch $\rightleftharpoons$), cơ chế phản ứng từng giai đoạn (`StepContext`), đặt cạnh **giản đồ tọa độ phản ứng thuần SVG** thể hiện rõ trạng thái chuyển tiếp, năng lượng hoạt hóa $E_a$ và biến thiên enthalpy $\Delta H$ (tỏa/thu nhiệt). |
| | **24. Chemistry Molecular Plate** *(Cấu trúc Phân tử & Hóa lý)* | Khung minh họa cấu trúc phân tử 2D/góc liên kết/orbital hoặc mạng tinh thể thuần SVG sắc nét (ký hiệu phân cực $\delta^+ / \delta^-$, góc liên kết chuẩn độ) kết hợp bảng thông số hóa lý chuẩn `BlueprintSpecSheet` (khối lượng mol $\text{g/mol}$, độ âm điện, nhiệt độ sôi, ứng dụng). |
| **J. Tin học (2)** | **25. Algorithm Trace & Complexity** *(Mô phỏng Thuật toán & Độ phức tạp)* | Không gian mô phỏng chạy tay cấu trúc dữ liệu (mảng + con trỏ `lo/mid/hi`, ngăn xếp, hoặc cây/đồ thị qua `HierarchyTreeGraph`) biến đổi theo từng bước `StepContext`, đồng bộ sát với `CodeBlock` / `DiffCodeBlock` highlight dòng tương ứng và thanh so sánh độ phức tạp `ProgressBenchmarkBar`. |
| | **26. System Architecture** *(Kiến trúc Hệ thống & Pipeline)* | Bản vẽ kiến trúc hệ thống phân tầng bằng `ArchitectureNodeCanvas` (định tuyến Manhattan vuông góc, luồng tín hiệu động) kết hợp `BlueprintSpecSheet` thông số SLA/P95 và `TerminalBlock` trình diễn lệnh kiểm chứng thực tế. |

---

## 2. User Experience & Visual Design

### Hành trình Người dùng (Key User Flows)

1. **Khám phá & Lọc theo Môn học (`Slide Catalog Studio`):**
   - Người dùng mở **Slide Catalog** và nhìn thấy thanh lọc gọn gàng ngay đầu không gian làm việc: chọn theo **Môn học / Bối cảnh** (`Tất cả · Thuyết trình · Toán · Lý · Hóa · Tin`) hoặc theo **Pha bài giảng** (`Mở đầu · Lý thuyết · Trực quan · Chứng minh · Tổng kết`), kèm ô tìm kiếm không phân biệt dấu tiếng Việt.
   - Bấm vào bất kỳ slide nào trong danh sách bên trái sẽ nạp ngay sân khấu `1280×720` ở trung tâm; đồng thời có thể bật chế độ **Trio 3-Theme** để quan sát cùng một mục đích slide hiển thị song song trên cả 3 phong cách (*Academic Editorial*, *Obsidian Kinetic*, *Blueprint Studio*) trước khi chọn.
2. **Tùy biến Dữ liệu theo Môn & Kiểm thử Trình chiếu:**
   - Trong bảng thanh tra bên phải (*Props Inspector*), người dùng có thể đổi nhanh **Subject Preset** (ví dụ chuyển ngay dữ liệu mẫu của `Concept Definition` từ Giải tích sang Định luật Newton, Cân bằng Hóa học hoặc Độ phức tạp Thuật toán), chỉnh sửa công thức KaTeX, dữ liệu bảng/đồ thị hoặc các bước `StepContext` với phản hồi tức thì dưới 100ms.
   - Các công cụ kiểm định sân khấu nằm gọn ở thanh chân sân khấu: chuyển bước `← / →`, bật **Lưới an toàn `1280×720`**, thử chế độ **Print (`?print=1`)**, **Reduced Motion**, chọn một trong **32 Transition** để phát lại, hoặc chuyển sang tab **Mã nhúng** để sao chép JSX / MDX / Next.js App Router chỉ với 1 chạm.
3. **Trình chiếu Thử với 5 Bộ Deck Mẫu (`Live Deck Studio`):**
   - Trong khu vực **Live Deck Demo**, người dùng chọn một trong **5 Deck mẫu hoàn chỉnh** (`Toán học`, `Vật lý`, `Hóa học`, `Tin học`, `Keynote Tổng hợp`), trình chiếu toàn màn hình (`F`), mở lưới tổng quan (`O`), tiến từng bước `StepContext` bằng phím `Space` / `→` và xuất PDF in ấn sạch bằng `?print=1`.

### Bản sắc Thẩm mỹ — Tinh chỉnh 3 Phong cách Lõi (Grounded in Education, Science & Museum-Editorial Standards)

Mọi slide trong cả 3 phong cách đều tuân thủ nghiêm ngặt quy tắc **60-30-10** (60% nền chủ đạo, 30% bề mặt cấu trúc/đường kẻ mảnh, 10% màu nhấn có chủ đích), bộ font **2+1** hỗ trợ đầy đủ dấu tiếng Việt (`Playfair Display`, `Plus Jakarta Sans`, `JetBrains Mono` kèm `tabular-nums`), tỷ lệ sân khấu cố định `1280×720` với lề an toàn `48px–64px`, và **kỷ luật Anti-Slop tuyệt đối**:

- **`Academic Editorial` (Ấn phẩm Học thuật & Bảo tàng):**
  - *Bề mặt:* Giấy ngà ấm lưu trữ (`#FAF8F4`), thẻ phụ đá vôi dịu (`#F3EFE6`), chữ than chì (`#18181B`), đường kẻ mảnh `1px solid #DFD8CA`.
  - *Màu nhấn:* Xanh Cobalt học thuật (`#1E40AF`) cho định lý/vector chính và đỏ son tiết chế (`#9F1239`) cho chú thích lề, nghiệm đặc biệt hoặc liên kết hóa học cần nhấn.
  - *Typography & Bố cục:* Tiêu đề Serif (`Playfair Display`) cân bằng dòng (`text-wrap: balance`), nội dung Sans sắc nét, bố cục bất đối xứng 68/32 theo trường phái Edward Tufte cho các trang định lý, chứng minh và trích dẫn.
  - *Chuyển động:* Êm ái, tiết chế (`cubic-bezier(0.22, 1, 0.36, 1)`), ưu tiên kẻ đường mảnh `scaleX` và vẽ đường nét `SvgPathDraw`.

- **`Obsidian Kinetic` (Sân khấu Keynote & Trình diễn Công nghệ):**
  - *Bề mặt:* Nền tối sâu (`#07090F`) có lưới tọa độ rất mờ, bề mặt kính quang học tiết chế (`rgba(255,255,255,0.035)`, viền `1px` phản quang đỉnh), chữ trắng bù quang học (`#F8FAFC`, tăng nhẹ `tracking +0.01em` để chống mảnh nét).
  - *Màu nhấn:* Xanh Sky/Cyan hiệu chuẩn (`#38BDF8` / `#06B6D4`) và điểm nhấn hổ phách (`#F59E0B`) dùng Strictly trong ngân sách 10% cho đường cong, xung tín hiệu và chỉ số trọng tâm.
  - *Typography & Bố cục:* Display Sans hình học đậm (`Plus Jakarta Sans`), bố cục Bento bất đối xứng và khung kính `LiquidGlassPanel` có fallback tương phản cao khi bật Print Mode.
  - *Chuyển động:* Đàn hồi Spring vật lý mượt mà (`stiffness: 240, damping: 24`), `FocusSpotlightLens` dẫn hướng mắt người xem.

- **`Blueprint Studio` (Bản vẽ Kỹ thuật, Phòng thí nghiệm & CAD):**
  - *Bề mặt:* Xám trắng kỹ thuật (`#F4F6F9`) phủ lưới tọa độ vi mô, bảng thông số phẳng màu trắng tinh (`#FFFFFF`) với viền sắc `1px solid #CBD5E1`, chữ slate đậm (`#0F172A`).
  - *Màu nhấn:* Cam kỹ thuật (`#EA580C`) cho vector/điểm tới hạn và xanh đo lường (`#0284C7`) cho đường chuẩn lý thuyết, luôn đi kèm ký hiệu hoặc chữ nhãn (không bao giờ chỉ dùng màu sắc để báo trạng thái).
  - *Typography & Bố cục:* Kết hợp chặt chẽ `Plus Jakarta Sans` với `JetBrains Mono` (`tabular-nums`) cho đơn vị SI tách cấp, tọa độ $(x, y)$, bảng sai số và sơ đồ kiến trúc Manhattan vuông góc.
  - *Chuyển động:* Dứt khoát theo trục tọa độ (`180–240ms`), đường dẫn kỹ thuật vẽ chính xác bằng `SvgPathDraw`.

### Kỷ luật Chống Nhiễu & Tương thích In Ấn (Anti-Slop & Accessibility)
- **Không Pill Spam & Không Thanh Viền Trái Dày:** Tuyệt đối không bọc metadata tĩnh (môn học, mã chương, số bước) trong các viên thuốc màu mè hay dùng hộp `border-l-4`. Sử dụng chữ tách bằng dấu `·`, khoảng trắng rộng rãi và đường kẻ mảnh `1px`.
- **Không Tiền tố Giả Lập Trình & Không Điểm Sáng Trang Trí:** Không dùng tiêu đề kiểu `// 01_PHYSICS`, không gắn chấm tròn xanh nhấp nháy cạnh tiêu đề, không đặt chữ mờ (watermark) sau nội dung chính.
- **Một Điểm Neo Thị giác Chính / Slide:** Mỗi khung hình `1280×720` chỉ có duy nhất một tâm điểm chiếm ưu thế (đồ thị, sơ đồ lực, cơ chế phản ứng hoặc định lý); mọi chú giải vệ tinh có kích thước và tương phản phụ trợ rõ rệt.
- **Chuẩn Khoa học & Tiếng Việt:** Tất cả biểu thức Toán/Lý/Hóa dùng KaTeX hợp lệ 100% (không lỗi `.katex-error`); mọi số đo, đơn vị SI và bảng số liệu dùng `tabular-nums`; tiếng Việt có dấu thoáng `line-height` không cắt dấu thanh.
- **An toàn In PDF (`?print=1`) & `prefers-reduced-motion`:** Mọi slide mới và cũ đều hiển thị đủ 100% bước cuối, tắt hiệu ứng mờ kính/xung động khi in PDF và hạ chuyển động về tức thì khi hệ thống bật giảm chuyển động.

---

## 3. Key Product Decisions & Trade-Offs

- **Quyết định 1 — Giữ nguyên nguyên tắc *Opinionated Specialization* cho 78 Slide Component**
  - *Giải pháp chọn:* Mỗi cặp `(purpose, style)` là một component độc lập hoàn toàn (`26 × 3 = 78`), dùng chung khối cơ sở từ `Primitives v2` và `Surface Tokens` nhưng tự chủ hoàn toàn lưới không gian, tỷ lệ chữ và biên đạo chuyển động.
  - *Lý do:* Bảo đảm tính đặc trưng thẩm mỹ tối đa giữa *Editorial* (bố cục lề Tufte), *Kinetic* (Bento kính tối) và *Blueprint* (bản vẽ CAD có khung kỹ thuật) mà không tạo ra "God Component" rối rắm khó bảo trì.
  - *Phương án loại bỏ:* Gộp 3 phong cách bằng prop `variant="..."` — giúp ít file hơn nhưng làm phẳng hóa thẩm mỹ, dễ gây hồi quy chéo khi tinh chỉnh một phong cách.

- **Quyết định 2 — 100% Đồ họa Khoa học Thuần SVG + KaTeX (Zero Chart/Chem Heavy Dependencies)**
  - *Giải pháp chọn:* Toàn bộ đồ thị hàm số, sơ đồ lực Vật lý, giản đồ năng lượng & cấu trúc phân tử Hóa học, mô phỏng mảng/cây Tin học được dựng bằng **hàm hình học thuần TypeScript** (có unit test độc lập) kết hợp SVG chuẩn vector và KaTeX.
  - *Lý do:* Sắc nét tuyệt đối trên màn hình 4K lẫn PDF xuất từ trình duyệt, kích thước bundle nhẹ, tương thích trực tiếp với `SvgPathDraw` & `StepContext`, và không bị lỗi tải tài nguyên ngoại vi trong môi trường đóng.
  - *Phương án loại bỏ:* Nhúng các thư viện đồ họa nặng như D3/Plotly/RDKit WebAssembly — làm phình dung lượng, khó đồng bộ Surface Tokens của 3 phong cách và dễ gặp lỗi render khi in ấn.

- **Quyết định 3 — Dữ liệu Khoa học Có Cấu trúc + Chuyển đổi Nhanh Theo Môn (`Subject Presets`)**
  - *Giải pháp chọn:* Mở rộng siêu dữ liệu Registry thêm trường phân loại `subjects` (`math`, `physics`, `chemistry`, `cs`, `presentation`) và `flowStage` (`opening`, `theory`, `visual`, `practice`, `closing`), đồng thời hỗ trợ chuyển đổi dữ liệu mẫu theo môn cho các slide đa dụng.
  - *Lý do:* Giúp giảng viên Toán/Lý/Hóa/Tin tìm đúng mẫu slide cần dùng trong 2 giây mà không phải lục qua danh sách 78 mục phẳng, đồng thời vẫn giữ nguyên tương thích ngược 100% với các slide và MDX cũ.

- **Quyết định 4 — Tách Lộ trình Thành 6 Giai đoạn Độc lập (C1 → C6)**
  - *Giải pháp chọn:* Triển khai cuốn chiếu theo từng nhóm chuyên môn và kiểm định hình ảnh thực tế bằng trình duyệt sau mỗi giai đoạn thay vì viết dồn 36 slide mới cùng lúc.
  - *Lý do:* Bảo đảm mỗi nhóm slide (Luồng Thuyết trình, Toán, Lý, Hóa, Tin) đều được soi kỹ từng pixel trên khung `1280×720` ở cả 3 phong cách trước khi bước sang nhóm tiếp theo.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Kiến trúc Tổng thể & Quan hệ Thành phần

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                         SLIDEKIT STUDIO APPLICATION                          │
│  ┌─────────────────────┐  ┌─────────────────────────┐  ┌──────────────────┐  │
│  │  Catalog Navigation │  │  Slide Catalog Studio   │  │ Live Deck Studio │  │
│  │  (26 Purposes · 78) │  │  · Subject & Flow Filter│  │ · 5 Full Decks:  │  │
│  │  · Subject Counts   │  │  · Single / Trio Matrix │  │   Toán · Lý ·    │  │
│  │  · Engine Studios   │  │  · Subject Presets      │  │   Hóa · Tin ·    │  │
│  │    (Trans/Anim/Prim)│  │  · Live Props & Export  │  │   Keynote        │  │
│  └──────────┬──────────┘  └────────────┬────────────┘  └────────┬─────────┘  │
└─────────────┼──────────────────────────┼────────────────────────┼────────────┘
              │ (Chỉ đọc Public API — 0 import ngược từ Catalog)  │
              ▼                                                   ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                       INDEPENDENT SLIDE-KIT LIBRARY                          │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  Slide Registry & MDX Mapping (Single Source of Truth: 26 × 3 = 78)    │  │
│  │  Metadata: purpose · style · subjects[] · flowStage · subjectPresets   │  │
│  └───────────────────────────────────┬────────────────────────────────────┘  │
│                                      │                                       │
│  ┌───────────────────────────────────▼────────────────────────────────────┐  │
│  │  78 Independent Slide Components (1280×720 Fixed Stage Contract)       │  │
│  │  · 14 Core Upgraded (42)  · 4 Flow (12)  · 2 Math (6)                  │  │
│  │  · 2 Physics (6)          · 2 Chem (6)   · 2 CS (6)                    │  │
│  └──────────┬──────────────────────────────────────────────┬──────────────┘  │
│             │                                              │                 │
│  ┌──────────▼────────────────────┐    ┌────────────────────▼──────────────┐  │
│  │  Primitives System v2 (36)    │    │  Pure STEM Geometry & Math Utils  │  │
│  │  Core · Data · SmartArt ·     │    │  · Function Curve & Integral Path │  │
│  │  Media · 9 Signature Plates   │    │  · Force Vector & Equilibrium Calc│  │
│  │  + 3 Surface Token Palettes   │    │  · Reaction Energy Curve (Ea, ΔH) │  │
│  └──────────┬────────────────────┘    │  · 2D Molecule Bond Layout        │  │
│             │                         │  · Array/Pointer Trace State      │  │
│  ┌──────────▼─────────────────────────┴───────────────────────────────────┐  │
│  │  Core Engine: SlideStage · SlideDeck · StepContext · 32 Transitions ·  │  │
│  │               42 Animations · MDX Compiler · Print PDF (?print=1)      │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Mô hình Dữ liệu & Mở rộng Registry
- **Phân loại Môn học (`SlideSubjectTag`):** `'presentation' | 'math' | 'physics' | 'chemistry' | 'cs'`. Mỗi slide mục đích gắn 1 hoặc nhiều môn phù hợp để hiển thị chính xác khi người dùng lọc theo môn.
- **Pha Mạch Thuyết trình (`SlideFlowStage`):** `'opening' | 'theory' | 'visual' | 'practice' | 'closing'` giúp người dùng lắp ráp nhanh một bài giảng từ mở đầu tới kết thúc.
- **Bộ Dữ liệu Khoa học Thuần túy (Pure STEM Geometry Module):** Xây dựng bộ hàm tính toán thuần túy (tách khỏi UI, có unit test tự động bằng `node:test`) cho:
  1. Lấy mẫu tọa độ đồ thị hàm số $y = f(x)$, xác định điểm cực trị, đường tiệm cận và đa giác tô miền tích phân $\int_a^b f(x)\,dx$.
  2. Tính toán mũi tên vector lực (góc $\theta$, độ dài tỷ lệ chuẩn hóa, vị trí nhãn tránh va chạm) cho bài toán cơ học và trường vật lý.
  3. Sinh đường cong năng lượng hoạt hóa mượt ($E_{\text{reactants}} \to E^{\ddagger} \to E_{\text{products}}$) kèm mũi tên đo $E_a$ và $\Delta H$ cho phản ứng hóa học.
  4. Định tọa độ nguyên tử, liên kết đơn/đôi/ba và nhãn phân cực $\delta^+ / \delta^-$ cho sơ đồ phân tử 2D.
  5. Biểu diễn từng khung trạng thái mảng/con trỏ cho mô phỏng thuật toán theo `StepContext`.
- **Tương thích Ngược 100%:** Toàn bộ tên component, ID registry và cấu trúc props của 42 slide hiện hữu được giữ nguyên để không làm hỏng bất kỳ slide MDX hay deck nào đang dùng.

### Ánh xạ Tương tác & Luồng Trạng thái Workbench
- **Thanh lọc Môn học & Pha (Catalog Navigation & Header):** Khi người dùng chọn môn (ví dụ `Vật lý`) hoặc gõ từ khóa (`định lý`, `năng lượng`, `quicksort`), bộ lọc thuần túy tính lại danh sách mục đích phù hợp tức thì, giữ nguyên slide đang chọn nếu còn khớp hoặc tự chọn mục đầu tiên trong danh sách mới, kèm trạng thái rỗng có nút đặt lại bộ lọc.
- **Chế độ Sân khấu Single ↔ Trio 3-Theme:** Chuyển đổi không mất dữ liệu đang chỉnh sửa trong `PropsEditor`; ở chế độ Trio, bấm vào thẻ phong cách bất kỳ sẽ kích hoạt ngay phong cách đó làm mục chọn hiện hành.
- **Bộ chọn `Subject Preset` & `PropsEditor`:** Khi chọn môn mẫu trên slide đa dụng, state props cập nhật đồng bộ cả sân khấu lẫn tab xuất mã JSX/MDX; nút **Khôi phục** đưa slide về đúng `defaultProps` gốc.
- **Trình Chuyển Đổi 5 Deck (`Live Deck Studio`):** Đổi deck tự động đặt lại chỉ số slide về `0`, đồng bộ URL `?s=1`, giữ nguyên hiệu ứng chuyển cảnh đã chọn và hoạt động trơn tru với Overview (`O`) và Print Mode (`?print=1`).

### Lộ trình Triển khai Chi tiết (6 Giai đoạn Cuốn chiếu: C1 → C6)

| Pha | Phạm vi Triển khai | Đầu ra & Nghiệm thu Chính |
| :--- | :--- | :--- |
| **C1 — Nền tảng Metadata, Bộ Hàm Hình học STEM & 4 Mục đích Luồng Thuyết trình** | Mở rộng `SlideSubjectTag`, `SlideFlowStage`, bộ hàm hình học thuần túy (Toán/Lý/Hóa/Tin + unit tests) và xây dựng 4 mục đích thuyết trình mới (`NarrativeHook`, `DataStoryChart`, `ProcessFramework`, `ClosingQa` × 3 styles = **12 slides**). | Đủ 18 mục đích (54 slides), vượt qua unit test hình học & MDX mapping, kiểm định hình ảnh trên trình duyệt. |
| **C2 — Chuyên đề Toán học & Vật lý (4 Mục đích · 12 Slides)** | Xây dựng `TheoremProof` & `FunctionAnalysis` (Toán học), `PhysicsForceDiagram` & `PhysicsExperimentLab` (Vật lý) trên cả 3 phong cách (`Editorial`, `Kinetic`, `Blueprint`). | 0 lỗi KaTeX, đường cong đồ thị/vector lực sắc nét ở 3 bề mặt, kiểm định tràn khung `1280×720` và `?print=1`. |
| **C3 — Chuyên đề Hóa học & Tin học (4 Mục đích · 12 Slides)** | Xây dựng `ChemistryReaction` & `ChemistryMolecular` (Hóa học), `AlgorithmTrace` & `SystemArchitecture` (Tin học) trên cả 3 phong cách. | Hoàn tất đủ **26 mục đích = 78 slides** đăng ký trọn vẹn trong Registry và MDX Compiler. |
| **C4 — Nâng cấp Đồng bộ 42 Slide Hiện hữu lên Chuẩn v2** | Tinh chỉnh 14 mục đích hiện hữu (42 slides) khai thác `Primitives v2`, `Surface Tokens`, `Animation Engine v2`, loại bỏ mọi chi tiết cũ chưa đồng nhất và bổ sung `Subject Presets`. | 100% trong tổng số 78 slides đạt chuẩn thẩm mỹ đồng nhất, tương phản WCAG AA và Print-Safe. |
| **C5 — Nâng cấp Giao diện Slide Catalog Studio & 5 Deck Mẫu Hoàn chỉnh** | Nâng cấp giao diện duyệt Catalog (lọc theo Môn học, Pha thuyết trình, Trio 3-Theme Matrix, bộ đổi `Subject Preset`, Safe Grid Overlay) và xây dựng **5 bộ Deck mẫu hoàn chỉnh** (Toán, Lý, Hóa, Tin, Keynote) trong `Live Deck Studio`. | Toàn bộ luồng lọc, so sánh 3 phong cách, sửa props, xuất mã và trình chiếu 5 Deck hoạt động mượt mà ở `1440×900` & `1280×720`. |
| **C6 — Kiểm định Toàn diện & Đồng bộ Tài liệu Kế hoạch** | Kiểm thử hồi quy toàn bộ unit tests, kiểm tra ranh giới thư viện độc lập (`0` import chéo), chạy kiểm định trực quan đa môn trên trình duyệt thực tế (`Single`, `Trio`, `5 Decks`, `?print=1`, `reducedMotion`), lưu bản theo dõi tiến độ vào tài liệu kế hoạch của dự án. | 0 lỗi TypeScript/Lint/Console/KaTeX; mọi tiêu chí thẩm mỹ và kỹ thuật đạt chuẩn xuất xưởng. |
