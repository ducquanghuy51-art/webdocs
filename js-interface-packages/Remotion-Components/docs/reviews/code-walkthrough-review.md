# Đánh giá Toàn diện Thư viện Code Walkthrough (`@lib/code`) cho Đa ngành & Giáo dục THPT (Toán – Vật lý – Hóa học – Tin học)

**Ngày đánh giá:** 2026-12-02  
**Phạm vi:** `src/libs/code/` (`CodeWindow.tsx`, `CodeReveal.tsx`, `LineHighlighter.tsx`, `CodeAnnotation.tsx`, `CodeDiff.tsx`, `index.ts`) và đặc tả [`docs/design/components/09-lib-code-walkthrough.md`](../design/components/09-lib-code-walkthrough.md), đối chiếu chéo với nhu cầu giảng dạy Tin học – Toán – Lý – Hóa THPT (GDPT 2018 & HSG) và video kỹ thuật đa ngành.

---

## 1. Tóm tắt đánh giá (Executive Summary)

So với `@lib/math`, `@lib/physics`, `@lib/chemistry` và `@lib/charts` đã được phát triển sâu theo lộ trình P0–P3, **`@lib/code` hiện vẫn giữ nguyên kiến trúc MVP ban đầu (5 component cơ bản)**, chủ yếu tối ưu cho các đoạn TypeScript ngắn (6–12 dòng) nằm trọn trong một khung tĩnh.

| Tiêu chí | Mức độ hiện tại | Đánh giá thẳng thắn |
| :--- | :--- | :--- |
| **Chất lượng nền tảng (Code & Contract)** | **Tốt (8/10)** | Tuân thủ sạch DAG (`@lib/core`), inline style + inline SVG, `useSafeFrame()`, `useVideoTheme()`, chiều cao dòng cố định chống rung layout, có extension point `tokenizeLine`. |
| **Độ đầy đủ cho Video Lập trình / DevRel đa ngành** | **Trung bình (4.5/10)** | Thiếu **Multi-file Tabs**, **Terminal / CLI Output**, **Split Diff & Word-level Diff**, **Auto-scroll dòng dài**, và **Multi-step Timeline Highlight** (hiện chỉ trượt được đúng 1 lần `prev -> next`). |
| **Độ chi tiết & Sửa lỗi trên 5 component hiện có** | **Trung bình – Yếu (4/10)** | `CodeReveal` lộ dòng 1 trước `delayFrames` và nhấp nháy màu chuỗi khi gõ typewriter; `CodeAnnotation` khóa cứng `left: '100%'` gây tràn khung trong `<SplitFrame>`; `CodeDiff` hardcode màu rgba và thiếu số dòng cũ/mới. |
| **Phục vụ Tin học THPT (GDPT 2018 & HSG)** | **Yếu (3/10)** | Bộ tokenizer mặc định **chỉ nhận JS/TS (`//`)**, hoàn toàn không nhận comment `#` của **Python** (ngôn ngữ chính SGK Tin 10–12), từ khóa **C++** (HSG), **SQL** (`--`, Lớp 11) hay **HTML/CSS** (Lớp 12). Thiếu **Console I/O**, **Call Stack / Variable Watch**, **Pseudocode** và **File Tree**. |
| **Phục vụ Toán – Vật lý – Hóa học THPT** | **Trung bình – Yếu (3.5/10)** | `CodeAnnotation` đã hỗ trợ `<Latex />`, nhưng vì luôn nhô ra ngoài mép phải (`left: '100%'`) nên rất khó đặt cạnh mô phỏng `<PhysicsStage>` hoặc `<CoordinatePlane>` trong `<SplitFrame>`. Thiếu **Khối Mã giả Toán–Tin** (`PseudocodeBlock`) và **Notebook Cell (Code + Output/Công thức)**. |

**Kết luận tổng thể:** `@lib/code` có kiến trúc nền rất thông minh ở nguyên tắc *chiều cao dòng cố định* (`LINE_HEIGHT`) giúp tính tọa độ deterministic không cần đo DOM. Tuy nhiên, nếu dùng cho **Tin học THPT (Python/C++/SQL/HTML)**, **giải thích thuật toán HSG**, hay **tutorial kỹ thuật đa ngành**, thư viện đang thiếu ngôn ngữ, thiếu cơ chế chạy từng bước nhiều chặng, và thiếu phần kết nối giữa **Code ↔ Thực thi (Terminal/Biến/Stack) ↔ Công thức/Mô phỏng**.

---

## 2. Kiểm toán Kỹ thuật Chi tiết 5 Component Hiện có

### 2.1. `CodeWindow` & `tokenizeCodeLine` (`src/libs/code/CodeWindow.tsx`)
- **Điểm làm tốt:** Thanh header gọn gàng hiển thị `filename` và `languageLabel`, dùng `theme.colors.surfaceCode` / `surfaceCodeHeader`, giữ ổn định `fontFamily: monoFamily` và `lineHeight`.
- **Lỗi & giới hạn kỹ thuật cụ thể trong code:**
  1. **Tokenizer mặc định khóa cứng JS/TS (Dòng 11–58):** `KEYWORDS` chỉ có 14 từ khóa JS/TS (`import`, `const`, `let`, `function`...) và tách comment bằng `line.indexOf('//')`. Hậu quả:
     - Gặp Python (`# comment`, `def`, `elif`, `while`, `in`, `not`, `and`, `or`, `None`, `True`, `False`), comment `#` bị tách sai thành punctuation + plain text.
     - Gặp SQL (`SELECT`, `FROM`, `WHERE`, `JOIN`, `-- comment`) hay C++ (`#include`, `int`, `long long`, `vector`, `cout`), toàn bộ từ khóa đặc trưng bị mất màu.
     - Kể cả với JS/TS, `line.indexOf('//')` cắt nhầm chuỗi chứa URL như `"https://example.com"`, và thiếu từ khóa cơ bản (`async`, `await`, `class`, `while`, `return`, `null`, `undefined`).
  2. **Thiếu `maxWidth: '100%'` & tràn ngang trong layout hẹp (Dòng 116–126):** `width = 1120` không có `maxWidth: '100%'` và vùng nội dung (`bodyStyle`) không có tùy chọn `overflowX` hoặc `scrollOffsetY`. Nếu nhúng vào `<SplitFrame>` 2 cột, khung code dễ tràn hoặc che khuất cột bên cạnh.
  3. **Thiếu đồng bộ metric qua Context:** `CodeWindow`, `CodeReveal`/`LineHighlighter`, và `CodeAnnotation` phải tự truyền lặp lại `fontSize`, `lineHeight`, `paddingTop` thủ công. Nếu sửa `lineHeight` ở một chỗ mà quên chỗ kia, mũi tên `CodeAnnotation` bị lệch nửa dòng.
  4. **Thiếu Multi-file Tabs, Window Chrome & Footer/Status Bar:** Không có thanh tab chuyển file (`main.py` | `utils.py` | `test_input.txt`), không có tùy chọn nút cửa sổ hoặc thanh trạng thái độ phức tạp / phiên bản ngôn ngữ ở đáy.

### 2.2. `CodeReveal` (`src/libs/code/CodeReveal.tsx`)
- **Điểm làm tốt:** Không gây giật chiều cao khung (render sẵn đủ số dòng); `tabular-nums` cho cột số dòng; hỗ trợ extension prop `tokenizeLine`.
- **Lỗi & giới hạn kỹ thuật cụ thể trong code:**
  1. **Lỗi logic lộ dòng 1 trước `delayFrames` (Dòng 36, 40, 89):** Ở chế độ `mode="line"`, khi `frame < delayFrames`, `localFrame = Math.max(0, frame - delayFrames) = 0`, dẫn đến `visibleLineCount = Math.floor(0 / framesPerStep) + 1 = 1`. Dòng 1 lập tức hiện ra ngay từ frame 0 dù `delayFrames = 30`! Nếu muốn ẩn hoàn toàn trước `delayFrames` (hoặc hiện dần từ 0 dòng), điều kiện `frame < delayFrames` cần trả về `visibleLineCount = 0`.
  2. **Lỗi đổi màu giữa chừng khi gõ `typewriter` (Dòng 86–88):** Component gọi `tokenizeLine(displayText, theme.mode)` trên chuỗi *đang gõ dở* thay vì chuỗi hoàn chỉnh `line`. Ví dụ khi gõ `print("Xin chào")`, trong lúc chưa gõ dấu `"` đóng ở cuối, chuỗi `"Xin chào` không khớp regex `/"[^"]*"/`, nên chữ chạy màu trắng rồi đột ngột "nháy" sang xanh lá ở frame cuối cùng! Cách chuẩn là tokenize toàn bộ `line` trước rồi cắt theo ngân sách ký tự `displayText.length`.
  3. **Chưa hỗ trợ mở khóa theo khối logic (`revealGroups`):** Khi giảng code thuật toán, giáo viên thường muốn hiện nhanh 3 dòng import một lúc, rồi dừng ở vòng `for`, rồi mới hiện phần thân `if/else` — thay vì ép tốc độ đều `framesPerStep` cho mọi dòng.

### 2.3. `LineHighlighter` (`src/libs/code/LineHighlighter.tsx`)
- **Điểm làm tốt:** Thanh trượt focus mượt mà bằng `spring()` từ `prevFocusRange` sang `focusRange`, làm mờ dòng nền bằng `dimOpacity`.
- **Giới hạn kỹ thuật cụ thể trong code:**
  1. **Chỉ chuyển cảnh được 1 chặng (`prevFocusRange -> focusRange`):** Video giải thích code thực tế luôn đi qua 4–8 bước focus liên tiếp (VD: bước 1 dòng `[1,2]`, bước 2 dòng `[4,6]`, bước 3 dòng `[8,10]`, bước 4 quay lại dòng `[5,5]`). Hiện tại người dùng phải lồng nhiều `<Sequence>` và tính `prevFocusRange` thủ công cho từng đoạn. Cần hỗ trợ `steps?: Array<{range: [number, number]; startFrame: number; color?: string}>` để 1 component tự trượt mượt qua toàn bộ kịch bản!
  2. **Không highlight được nhiều dải dòng rời rạc cùng lúc:** Không thể vừa sáng dòng định nghĩa hàm (dòng `2–3`) vừa sáng dòng gọi đệ quy (dòng `11`), hoặc sáng đồng thời các dòng thỏa điều kiện.
  3. **Không có Inline Token Highlight:** Không thể tô sáng riêng một biến/biểu thức bên trong dòng (VD: tô sáng `dp[i - 1][j]` trong một dòng biểu thức dài).

### 2.4. `CodeAnnotation` (`src/libs/code/CodeAnnotation.tsx`)
- **Điểm làm tốt:** Vẽ mũi tên SVG bằng `strokeDashoffset` + spring callout, hỗ trợ tích hợp `<Latex />` bên trong callout (rất giá trị cho Toán–Lý–Tin).
- **Lỗi & giới hạn kỹ thuật cụ thể trong code:**
  1. **Tràn ra ngoài khung hình khi dùng trong `<SplitFrame>` hoặc khung rộng (Dòng 42–44 & 84):** Component khóa cứng `left: '100%'`, `marginLeft: 14`, và `whiteSpace: 'nowrap'`. Dù tài liệu thiết kế `09-lib-code-walkthrough.md` có ghi `side?: 'right' | 'bottom'`, code thực tế **chưa triển khai prop `side`**. Khi `CodeWindow` có `width >= 960` hoặc nằm ở cột trái của `<SplitFrame>`, hộp chú thích bị đẩy văng ra khỏi vùng hiển thị hoặc đè lên hình minh họa bên phải!
  2. **Chỉ trỏ được 1 dòng (`targetLine`), thiếu ngoặc chú thích nhiều dòng (`targetRange`):** Không vẽ được dấu ngoặc `{` ôm trọn khối lệnh (VD: chú thích khối vòng lặp 4 dòng là *“Bước quy hoạch động $O(n^2)$”*).
  3. **Thiếu `maxWidth` & tự xuống dòng cho văn bản giải thích dài:** Tiếng Việt có dấu dài hơn tiếng Anh dễ bị tràn khi bị ép `whiteSpace: 'nowrap'`.

### 2.5. `CodeDiff` (`src/libs/code/CodeDiff.tsx`)
- **Điểm làm tốt:** Dùng `ClipWipe` quét trái-phải cho dòng `added`, gạch ngang dòng `removed`.
- **Giới hạn kỹ thuật cụ thể trong code:**
  1. **Chỉ có chế độ gộp 1 cột (Unified Diff):** Thiếu **Side-by-Side (Split Diff)** — dạng trực quan nhất khi dạy học sinh so sánh 2 phiên bản thuật toán (VD: *Vét cạn $O(n^2)$* bên trái ↔ *Hai con trỏ $O(n)$* bên phải, hoặc *Đệ quy* ↔ *Quy hoạch động*).
  2. **Đánh số dòng sai thực tế khi có `removed`/`added` (Dòng 90):** In `idx + 1` tuần tự cho cả dòng xóa lẫn dòng thêm, làm người xem khó đối chiếu với số dòng thật trong file trước/sau khi sửa.
  3. **Không có Intra-line (Word/Token) Diff:** Khi sửa mỗi biểu thức `(x * x * x) / 3` trong một dòng dài, toàn bộ dòng bị tô xanh/đỏ thay vì nhấn đậm đúng phần token thay đổi.
  4. **Hardcode màu `rgba(239, 68, 68, 0.16)` và `rgba(52, 211, 153, 0.16)` (Dòng 53–55):** Không đọc từ `theme.colors.danger` / `theme.colors.success` hoặc biến đổi theo `theme.mode`.

---

## 3. Phân tích Khoảng trống theo Nhu cầu Đa ngành & 4 Môn THPT

### 3.1. Tin học THPT (GDPT 2018 & Bồi dưỡng HSG) — Trọng tâm lớn nhất
> **Lưu ý ranh giới kiến trúc:** Bảng truy vết lịch sử (`TraceTruthTable`), ma trận nhầm lẫn/ma trận kề (`HeatmapMatrix`) và đồ thị $O(\cdot)$ (`LineChart`) nằm ở `@lib/charts`. `@lib/code` chịu trách nhiệm trực quan hóa **mã nguồn đa ngôn ngữ, quá trình chạy code, console I/O, bộ nhớ/stack thực thi và cấu trúc tệp**.

| Nội dung Tin học THPT | Nhu cầu trực quan hóa | Trạng thái `@lib/code` hiện tại |
| :--- | :--- | :--- |
| **Lập trình Python (Lớp 10 & 11)** | Highlight đúng cú pháp Python (`#`, `def`, `elif`, `range`, `f"..."`, `in`, `not`, `and`, `or`), ẩn/hiện cột số dòng, minh họa thụt lề (*indentation guides*) — lỗi học sinh lớp 10 hay mắc nhất! | **Chưa đạt** (Tokenizer mặc định là JS/TS, không nhận `#`, không có vạch gióng thụt lề). |
| **Cơ sở dữ liệu SQL (Lớp 11)** | Highlight câu lệnh SQL (`SELECT`, `FROM`, `INNER JOIN`, `WHERE`, `GROUP BY`, `-- comment`) kèm bảng kết quả đầu ra thu gọn bên dưới. | **Chưa đạt** (Không có SQL tokenizer, không có Output panel). |
| **HTML / CSS (Lớp 12)** | Highlight thẻ HTML (`<div>`, `class=""`, `<!-- -->`) và thuộc tính CSS, đối chiếu DOM/mã nguồn. | **Chưa đạt** (Tokenizer không parse thẻ tag `<...>`). |
| **Lập trình C++ (HSG Tin học)** | Highlight `#include`, kiểu dữ liệu (`long long`, `vector<int>`), `/* ... */`, và trượt focus nhiều bước qua các hàm dài 30–60 dòng (có **Auto-scroll** theo focus). | **Chưa đạt** (Không có C++ tokenizer, không scroll được khi code > 18 dòng, không focus nhiều bước). |
| **Thực thi Code & Console I/O** | Khung **`TerminalConsole`** / **Output Panel** chạy song song với `CodeWindow`: hiển thị lệnh chạy (`python main.py`), luồng nhập `stdin`, kết quả `stdout` xuất hiện từng dòng đúng frame dòng `print()` / `cout` đang chạy, hoặc lỗi `IndexError` / `ZeroDivisionError`. | **Thiếu hoàn toàn.** |
| **Biến, Mảng & Call Stack khi chạy từng dòng** | Khung **`ExecutionMemoryStrip`** (hoặc `CodeVariableWatch` + `CallStackPanel`) đặt cạnh `CodeWindow`: hiển thị trực tiếp giá trị biến thay đổi (`sum: 0 → 3 → 7`), thanh mảng với các thẻ con trỏ `i`, `j`, `mid` di chuyển, và **ngăn xếp đệ quy** (`dfs(0) → dfs(1) → dfs(2)`) nở ra và thu lại theo từng bước! | **Thiếu hoàn toàn.** |
| **Mã giả (Pseudocode) SGK & HSG** | Khối **`PseudocodeBlock`** hiển thị thuật toán bằng ký hiệu toán học chuẩn (kết hợp `<Latex />` ngay trong dòng như `A[i] \leftarrow \min(A[i], A[j] + w)`), từ khóa **Algorithm / Input / Output / While / For / Return** in đậm, có vạch dọc cấu trúc khối lệnh. | **Thiếu hoàn toàn.** |

---

### 3.2. Toán học, Vật lý & Hóa học THPT (Tích hợp STEM & Lập trình mô phỏng)
Trong chương trình GDPT 2018 và các video EdTech STEM hiện đại, code thường đóng vai trò **cầu nối công cụ tính toán / mô phỏng** cho Toán – Lý – Hóa:
1. **Toán học (Phương pháp số, Tổ hợp – Xác suất mô phỏng, Quy hoạch):**
   - Ghép đoạn code Python (chia đôi tìm nghiệm, phương pháp hình thang tính tích phân, quy hoạch động đếm đường đi, mô phỏng tung xúc xắc Monte Carlo) với công thức `<Latex />` tương ứng.
   - Hiện tại `CodeAnnotation` chỉ đặt được bên phải (`left: '100%'`), gây đụng chạm bố cục khi đặt `CodeWindow` ở bên trái của `<SplitFrame>` và đặt `<CoordinatePlane>` hoặc `<RiemannSum>` ở bên phải!
2. **Vật lý (Vật lý tính toán — Euler / RK4 / FFT):**
   - Khi minh họa code mô phỏng dao động điều hòa hoặc ném xiên có lực cản không khí (`ax = -k*v*vx/m`), cần **đồng bộ `LineHighlighter` đa bước** với thời gian `t` của `<PhysicsStage>` bên cạnh, kèm chú thích `side="bottom"` hoặc `side="inline-below"` để không lấn sang vùng mô phỏng Vật lý.
3. **Hóa học (Hóa tính toán — Ma trận cân bằng phản ứng, pH, Động học):**
   - Chạy script Python giải hệ phương trình cân bằng phản ứng oxi hóa–khử hoặc tính pH dung dịch đệm, hiển thị cả **Code Python + Kết quả Terminal (`stdout`)** trong một **Notebook Cell** hoặc khối chia trên-dưới gọn gàng.

---

### 3.3. Nhu cầu Đa dạng Ngoài nhà trường (DevRel, Engineering, AI/ML, Tài liệu API)
1. **Terminal / CLI Walkthrough (`TerminalWindow`):** Chiếu lệnh terminal có prompt (`$`, `>`), màu ANSI chuẩn (xanh thành công, đỏ lỗi, vàng cảnh báo), hiệu ứng gõ lệnh + in log kết quả (rất cần cho Git, Docker, npm/bun, pytest, curl API).
2. **Multi-file Tabs & Project File Tree (`FileTree`):** Video giải thích kiến trúc repo hoặc bài học lập trình web nhiều file luôn cần cây thư mục (`src/`, `components/`, `index.html`) kèm thanh tab chuyển file mượt mà.
3. **Side-by-Side Diff & Word-level Diff (`CodeDiff` v2):** So sánh code cũ/mới theo 2 cột song song và tô sáng đúng từ/biểu thức thay đổi bên trong dòng.
4. **Notebook / Code + Preview Split (`CodeOutputCell`):** Kết hợp code nguồn + kết quả chạy (stdout, JSON response, hoặc biểu thức/preview) trong một khung thống nhất.

---

## 4. Vấn đề Trải nghiệm Nhà phát triển & Kiến trúc Trong `@lib/code`

1. **Đánh mất lợi thế `CodeContext`:** Hiện `CodeWindow`, `CodeReveal`, `LineHighlighter`, `CodeAnnotation`, `CodeDiff` không chia sẻ `fontSize`, `lineHeight`, `paddingTop` và `tokenizeLine` qua Context nội bộ. Người dùng phải truyền lặp lại cùng 3–4 prop cho mọi component con bên trong `<CodeWindow>`.
2. **Thiếu Auto-Scroll theo tiêu điểm (`scrollOffsetLines`):** Khi code dài 25–40 dòng (rất phổ biến ở bài giải HSG C++/Python hoặc ví dụ React/API thực tế), ở độ phân giải `1080p` với `lineHeight = 40px` chỉ chứa vừa khoảng `16–18` dòng. Không có viewport cuộn mượt theo `focusRange` khiến `@lib/code` bị giới hạn ở các đoạn snippet ngắn dưới 15 dòng.
3. **Chưa có `Indentation Guides` (đường gióng thụt lề):** Đặc biệt với **Python** (ngôn ngữ thụt lề bắt buộc) và cấu trúc lồng nhau nhiều cấp (`for` → `for` → `if`), thiếu vạch kẻ dọc thụt lề khiến học sinh khó nhìn phạm vi khối lệnh trên màn hình video.

---

## 5. Lộ trình Đề xuất Nâng cấp Toàn diện `@lib/code` (P0 → P3)

Đề xuất lộ trình 4 pha giữ **tương thích ngược 100%** với API cũ của 5 component hiện có:

| Giai đoạn | Hạng mục triển khai | Giá trị mở khóa ngay |
| :--- | :--- | :--- |
| **P0 — Sửa lõi & Nâng cấp toàn diện 5 Component hiện có** | 1. **Built-in Multi-Language Tokenizers + `CodeContext`:** Bổ sung `tokenizePython`, `tokenizeCpp`, `tokenizeSql`, `tokenizeHtml`, `tokenizeJsTs` (sửa lỗi `//` trong chuỗi, hỗ trợ `#`, `--`, `/* */`) và prop `language?: 'ts' \| 'js' \| 'python' \| 'cpp' \| 'sql' \| 'html' \| 'plain'` ngay trên `CodeWindow` (tự truyền xuống con qua Context!).<br>2. **`CodeWindow` (v2):** Thêm `maxWidth: '100%'`, `tabs?: CodeTab[]`, `showWindowControls`, `footer`, `maxVisibleLines` + `scrollToLine` cuộn mượt bằng `spring()`.<br>3. **`CodeReveal` (v2):** Sửa lỗi lộ dòng 1 trước `delayFrames`; sửa lỗi nháy màu `typewriter` bằng cách tokenize cả dòng trước khi cắt ký tự; thêm `showIndentGuides` và `revealGroups`.<br>4. **`LineHighlighter` (v2):** Hỗ trợ **kịch bản nhiều bước `steps`** (tự trượt mượt qua 3–10 dải dòng theo frame), **nhiều dải focus rời rạc (`focusRanges`)**, và **highlight token/chuỗi con nội dòng (`inlineHighlights`)**.<br>5. **`CodeAnnotation` (v2):** Triển khai đầy đủ `side?: 'right' \| 'left' \| 'bottom' \| 'inline-below'`, `targetRange?: [number, number]` (vẽ ngoặc khối nhiều dòng), `maxWidth` tự xuống dòng văn bản tiếng Việt + `<Latex />`.<br>6. **`CodeDiff` (v2):** Thêm `layout?: 'unified' \| 'split'`, số dòng kép `oldLine \| newLine`, **word-level intra-line diff**, và dùng màu chuẩn từ `useVideoTheme()`. | Khắc phục dứt điểm toàn bộ bug hiển thị, hỗ trợ ngay **Python / C++ / SQL / HTML** cho Tin học THPT, hết tràn khung khi ghép `<SplitFrame>` với Toán–Lý–Hóa. |
| **P1 — Bộ Trực quan hóa Thực thi & Thuật toán THPT (Tin học & STEM)** | Xây mới:<br>1. **`TerminalConsole`**: Khung giả lập Terminal / Console I/O (gõ lệnh `$ ...`, luồng `stdin`/`stdout` hiện từng dòng theo `stepFrame`, tô màu lỗi Traceback/ANSI, tùy chọn prompt Python REPL `>>>`).<br>2. **`PseudocodeBlock`**: Khối trình bày **Mã giả chuẩn SGK/HSG** kết hợp từ khóa thuật toán in đậm + biểu thức toán học `<Latex />` nội dòng + vạch dọc khối lệnh + thanh focus từng bước.<br>3. **`ExecutionWatchPanel`**: Bảng **theo dõi biến (`Variable Watch`), con trỏ mảng (`Array Pointer Strip`) và Ngăn xếp đệ quy (`Call Stack`)** đồng bộ frame với `LineHighlighter` của đoạn code bên cạnh. | Biến `@lib/code` thành công cụ giảng dạy **Thuật toán, Đệ quy, Mảng & Lập trình Python/C++ THPT/HSG** thực thụ thay vì chỉ chiếu chữ tĩnh. |
| **P2 — Hệ sinh thái IDE, Dự án & Notebook** | Xây mới:<br>1. **`FileTreeExplorer`**: Cây thư mục dự án có hiệu ứng đóng/mở thư mục, badge trạng thái (`added`, `modified`, `active`) và mũi tên chỉ tệp đang giảng.<br>2. **`NotebookCodeCell`**: Khối kiểu Jupyter/Colab kết hợp tiêu đề bước (`In [n]:`) + code Python + vùng `Out [n]:` hiển thị kết quả số, bảng rút gọn, hoặc công thức `<Latex />` (cực hợp cho Toán–Lý–Hóa tính toán và AI Lớp 12). | Phục vụ trọn vẹn môn **Tin học 12 (Thiết kế web nhiều tệp, Khoa học dữ liệu/AI)** và **STEM Toán–Lý–Hóa tính toán**. |
| **P3 — DevRel, Kiến trúc Hệ thống & Tương tác nâng cao** | Xây mới:<br>1. **`CodeStepPlayer`**: Component điều phối tổng hợp (*all-in-one*) chỉ nhận một mảng `walkthroughSteps` duy nhất để tự động đồng bộ `CodeWindow` (cuộn dòng) + `LineHighlighter` + `CodeAnnotation` + `TerminalConsole` + `ExecutionWatchPanel` theo timeline video.<br>2. **`HttpApiPlayground`**: Khung minh họa Request/Response JSON/REST & status code animate cho video Backend / Web API. | Giảm 70% boilerplate viết `<Sequence>` khi dựng video hướng dẫn kỹ thuật dài và chuyên nghiệp hóa mảng DevRel/Engineering. |

---

## 6. Nguyên tắc kỹ thuật cần giữ vững khi mở rộng `@lib/code`

1. **Giữ sạch DAG 100%:** `@lib/code` chỉ import từ `@lib/core` (`Latex`, `Fade`, `SpringSlide`, `ClipWipe`, `useSafeFrame`, `useSafeVideoConfig`, `useVideoTheme`). Không import từ `@lib/charts`, `@lib/math`, `@lib/physics` hay `@lib/chemistry`.
2. **Bảo toàn tính Deterministic `LINE_HEIGHT`:** Dù bổ sung cuộn mượt (`scrollOffsetLines`), ngoặc khối `targetRange`, hay vạch thụt lề (`indentGuides`), mọi tọa độ Y vẫn phải tính thuần túy theo công thức tuyến tính từ `lineHeight` và `paddingTop`, tuyệt đối không đo DOM (`getBoundingClientRect`).
3. **An toàn Render Tĩnh & Đa nền tảng:** Khi chạy ngoài `<Player>` (mặc định `frame = 120`) hoặc qua `StaticFrameProvider`, mọi bước gõ phím, terminal output, con trỏ stack và chú thích đều phải rơi vào trạng thái hiển thị rõ ràng, đầy đủ, không bị kẹt ở frame 0.
