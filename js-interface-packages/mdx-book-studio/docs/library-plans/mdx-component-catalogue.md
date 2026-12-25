# Danh mục component MDX cho sách web Toán và Khoa học

> **Các tài liệu liên quan:** danh mục theo môn trong `mdx-math-components.md`, `mdx-physics-components.md`, `mdx-chemistry-components.md`, `mdx-cs-components.md`; các thư viện cần xây để hiện thực toàn bộ danh mục trong **`mdx-libraries-architecture.md`**.

Tài liệu này liệt kê gần như toàn bộ component có thể đưa vào MDX khi xây một nền tảng sách web cao cấp (Toán, Khoa học tự nhiên, Olympic). Mỗi nhóm có bảng gồm **tên component**, **mục đích**, **props chính** và **ghi chú thiết kế**. Cuối tài liệu có phần phân tầng ưu tiên, quy ước chung và checklist.

> **Cách dùng:** đừng làm hết. Hãy chốt Tầng 0 trước khi viết nội dung, rồi thêm từ từ theo nhu cầu thật (xem mục 16).

---

## 0. Nguyên tắc nền tảng

1. **Đặt tên theo ý nghĩa, không theo hình thức.** `Theorem`, không phải `BrassBox`. Giao diện đổi thì tên không đổi.
2. **Props ít, rõ, có mặc định.** Thêm prop mới không được làm hỏng chương cũ.
3. **Số thứ tự, màu, bố cục do component và CSS lo**, không gõ tay trong nội dung.
4. **Mọi khối có `id` tùy chọn** để tham chiếu chéo, liên kết sâu, đánh dấu và đo lường.
5. **Component nào đụng DOM phải chạy ở trình duyệt** (`client:visible` hoặc `"use client"`); component thuần hiển thị nên render lúc build.
6. **Mọi thứ phải có phương án thay thế khi không có JS** (văn bản, bảng, ảnh tĩnh) và khi in ra giấy.
7. **Tiếp cận được (a11y)** là yêu cầu, không phải phần thêm: `aria-label`, thứ tự tab, độ tương phản, giảm chuyển động.

---

## 1. Cấu trúc sách và điều hướng

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `BookLayout` | Khung toàn sách (đầu trang, dock, ngăn kéo) | `book`, `chapter`, `theme` | Đặt ở layout, không đặt trong MDX |
| `Frontispiece` | Trang bìa/tựa với biểu tượng | `title`, `author`, `emblem`, `cta` | Hình khắc SVG, chỉ hiện một lần |
| `Dedication` | Lời đề tặng | `children` | Căn giữa, chữ nghiêng, rất nhiều khoảng trắng |
| `Epigraph` | Câu trích đầu chương | `quote`, `source`, `lang` | Cỡ nhỏ, lề phải |
| `Preface` / `Foreword` | Lời nói đầu | `author`, `date` | Có thể là chương `status=front` |
| `Part` | Phần (nhóm chương) | `numeral`, `title`, `summary` | Trang ngăn cách phần |
| `ChapterHeader` | Đầu chương: số La Mã, tiêu đề, phụ đề | `numeral`, `title`, `subtitle`, `tags` | Gắn hiệu ứng mở chương |
| `Abstract` | Tóm tắt chương | `children` | Hiện cả ở trang mục lục |
| `LearningObjectives` | Mục tiêu học tập | `items[]` | Liên kết tới `Checkpoint` cuối chương |
| `Prerequisites` | Kiến thức cần có | `items[]` (có liên kết chương) | Tự sinh từ frontmatter |
| `TableOfContents` | Mục lục sách | `book`, `depth` | Roman numeral, thẻ chủ đề, thời gian đọc |
| `LocalTOC` | Mục lục trong chương | `headings`, `sticky` | Làm nổi mục đang đọc (scroll-spy) |
| `ChapterNav` | Chương trước/sau | `prev`, `next` | Có phím tắt ← → |
| `Breadcrumb` | Đường dẫn Sách > Phần > Chương | `trail[]` | Rất hữu ích cho SEO |
| `ReadingProgress` | Thanh tiến độ hairline | `target` | Tôn trọng giảm chuyển động |
| `ChapterSummary` | Điểm chính cuối chương | `items[]` | Khác `Abstract`: viết lại sau khi đọc |
| `ColophonPage` | Thông tin sản xuất, phông, công cụ | `children` | Chi tiết nhỏ tạo cảm giác "sách thật" |
| `Appendix` | Phụ lục | `letter`, `title` | Đánh số A, B, C |
| `Index` | Chỉ mục thuật ngữ | `entries` | Tự sinh từ `IndexEntry` |
| `Glossary` | Bảng thuật ngữ | `terms` | Liên kết hai chiều với `Term` |
| `Bibliography` | Tài liệu tham khảo | `style`, `source` | Dùng BibTeX → CSL-JSON |
| `Errata` | Đính chính | `items[]` | Có ngày, mức độ |

---

## 2. Khối ngữ nghĩa toán học

Đây là lõi của sách Toán. Tất cả chia sẻ chung các props: `title?`, `id?`, `number?` (tự động), `tone?`.

> **Bản mở rộng đầy đủ cho Toán học** (hơn 700 component: khối ngữ nghĩa, chứng minh, bài tập, số học, đại số, giải tích, hình học và tô-pô, xác suất thống kê, rời rạc, giải tích số, ứng dụng, Olympic, Lean, sư phạm) nằm trong tài liệu riêng **`mdx-math-components.md`**. Bảng dưới đây chỉ là bản rút gọn.

| Component | Mục đích | Props riêng | Ghi chú thiết kế |
|---|---|---|---|
| `Definition` | Định nghĩa | `term?` | Vạch dọc màu xanh Prussia; tự thêm `term` vào chỉ mục |
| `Axiom` / `Postulate` | Tiên đề | | Dùng đường kẻ đôi |
| `Theorem` | Định lý | `name?` (tên người) | Vạch dọc màu đồng thau |
| `Lemma` | Bổ đề | | Giống `Theorem`, kích thước nhỏ hơn |
| `Proposition` | Mệnh đề | | |
| `Corollary` | Hệ quả | `of?` (id) | Liên kết ngược tới định lý gốc |
| `Conjecture` | Giả thuyết | `status` (`open`/`proved`) | Gắn nhãn trạng thái |
| `Claim` | Khẳng định trong chứng minh | | Dùng bên trong `Proof` |
| `Remark` / `Note` | Nhận xét | | Chữ nghiêng, không viền |
| `Example` | Ví dụ | `solved?` | Có thể chứa lời giải thu gọn |
| `Counterexample` | Phản ví dụ | | Nhấn màu son |
| `Notation` | Quy ước ký hiệu | `symbol` | Tự thêm vào bảng ký hiệu |
| `Convention` | Quy ước | | |
| `Proof` | Chứng minh | `intuition?`, `collapsible?`, `defaultOpen?`, `of?` | Dấu ■ tự thêm; thu gọn được |
| `ProofSketch` | Phác thảo chứng minh | | Dấu ◇ thay cho ■ |
| `Intuition` | Trực giác | | Khối chữ nghiêng, xám |
| `Step` / `Case` | Bước/trường hợp trong chứng minh | `label` | Đánh số tự động (Bước 1, Trường hợp A) |
| `Exercise` | Bài tập | `n`, `level`, `source?`, `tags?` | Mức: cơ bản, trung bình, nâng cao, Olympic |
| `Hint` | Gợi ý nhiều cấp | `level` | Hiện từng gợi ý một, không lộ đáp án |
| `Solution` | Lời giải thu gọn | `defaultOpen?` | Tách lời giải khỏi đề |
| `Problem` | Bài toán lớn (nghiên cứu) | `status` | Hiển thị độ mở của bài |
| `Challenge` | Thử thách | `reward?` | |
| `Algorithm` | Thuật toán có tên | `name`, `complexity?` | Gắn `Pseudocode` bên trong |
| `Fact` | Sự kiện đã biết, không chứng minh | `cite?` | |

---

## 3. Công thức và ký hiệu

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Equation` | Công thức đứng riêng có số, nhãn, nút sao chép LaTeX | `id`, `tag?`, `copy?` | Số bên phải `(2.1)`; cuộn ngang khi quá rộng |
| `EquationGroup` | Nhiều dòng căn thẳng (`align`) | `numbered`, `rows[]` | Mỗi dòng có thể có số riêng |
| `Derivation` | Biến đổi từng bước với chú thích bên phải | `steps[]` (`tex`, `why`) | Có nút "hiện lý do" |
| `Annotate` | Chú thích mũi tên trên công thức | `targets[]` | Làm bằng SVG chồng lên |
| `Highlight` | Tô nổi một phần công thức, đồng bộ với đoạn văn | `id`, `color` | Rê chuột vào văn bản thì sáng phần công thức tương ứng |
| `Matrix` | Ma trận tương tác (đổi giá trị, định thức) | `data`, `editable` | |
| `Cases` | Hàm từng khúc | `rows[]` | |
| `CommutativeDiagram` | Giản đồ giao hoán | `nodes`, `arrows` | Xuất từ `tikz-cd` hoặc `xypic` ra SVG |
| `SymbolLegend` | Chú giải ký hiệu của công thức | `items[]` | Đặt dưới công thức |
| `NotationTable` | Bảng ký hiệu toàn chương/sách | `source` | Tự sinh từ `Notation` |
| `Units` | Đơn vị vật lý | `value`, `unit` | `siunitx`-style: `3,0 × 10^8 m/s` |
| `ChemFormula` | Công thức hóa học | `formula` | Dùng `mhchem` của KaTeX |
| `InlineMath` | Công thức trong dòng có tooltip | `tex`, `explain?` | Rê chuột hiện giải thích |
| `NumberFormat` | Số có chữ số có nghĩa | `value`, `sig` | |
| `Proofread` | Kiểm tra công thức với CAS | `expr`, `engine` | Tùy chọn, dùng khi cần chứng thực |

---

## 4. Tham chiếu chéo, chú thích và trích dẫn

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Ref` | Tham chiếu tới định lý, công thức, hình | `to`, `form?` | Hiện "Định lý 2.1"; rê chuột xem trước nội dung |
| `Cite` | Trích dẫn tài liệu | `key`, `page?` | Sinh `Bibliography` tự động |
| `Footnote` | Chú thích cuối | `id` | Liên kết hai chiều |
| `Sidenote` | Ghi chú bên lề đánh số (Tufte) | `title?`, `id` | Trên điện thoại thu thành bấm để mở |
| `Marginnote` | Ghi chú lề không đánh số | | Dành cho hình nhỏ, ghi chú ngắn |
| `Term` | Thuật ngữ có định nghĩa khi rê chuột | `of` (id thuật ngữ) | Liên kết với `Glossary` |
| `IndexEntry` | Đánh dấu mục chỉ mục | `term`, `sub?` | Không hiển thị |
| `Aside` | Rẽ nhánh nhỏ trong dòng | `title?` | Khác `Sidenote`: nằm trong luồng |
| `Backlinks` | "Chương nào nhắc đến mục này" | `id` | Tự sinh |
| `Permalink` | Liên kết cố định tới đoạn | `id` | Hiện khi rê chuột vào tiêu đề |
| `Tooltip` | Chú thích nhỏ | `content` | Có phương án cho cảm ứng |

---

## 5. Bố cục

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Columns` + `Col` | Chia đôi/ba cột | `ratio`, `gap`, `stack` | Điện thoại xếp dọc |
| `WithSidebar` + `Main` + `Side` | Khung bên (tiểu sử, công thức cần nhớ) | `side`, `width`, `sticky` | `Side` đứng yên khi cuộn |
| `Wide` | Nội dung rộng hơn cột chữ | `bleed?` | Dùng cho bảng, hình lớn |
| `FullBleed` | Tràn hết chiều rộng màn hình | `background?` | Dành cho hình mở chương |
| `MarginFigure` | Hình nhỏ ở lề | `caption` | Kiểu Tufte |
| `Grid` | Lưới hình hoặc thẻ | `cols`, `gap` | |
| `Split` | Văn bản bên cạnh hình tương tác dính | `stickySide` | Nền tảng cho cuộn kể chuyện |
| `Tabs` + `Tab` | Chuyển giữa các cách chứng minh | `labels`, `sync?` | Đồng bộ tab giữa nhiều khối cùng nhóm |
| `Accordion` | Thu gọn | `title`, `defaultOpen` | Dùng `<details>` để dễ truy cập |
| `Callout` | Hộp lưu ý | `kind` (`note`, `warn`, `tip`, `pitfall`) | Giữ ít loại thôi |
| `PullQuote` | Câu trích nổi bật | `source` | Dùng tiết chế |
| `Divider` / `Fleuron` | Dấu ngăn cách trang trí | `variant` | ❦, ⁂, đường kẻ mảnh |
| `PageBreak` | Ngắt trang khi in | | |
| `Spread` | Trang đôi mở sách | | Chỉ cho chế độ "đọc như sách" |
| `Sticky` | Giữ phần tử khi cuộn | `top` | |
| `Collapse` | Thu gọn theo điều kiện (kích thước màn hình) | `below` | |
| `Center` / `Align` | Căn nhanh | `to` | Hạn chế, ưu tiên CSS |

---

## 6. Hình và đa phương tiện

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Figure` | Hình có chú thích, số thứ tự | `id`, `caption`, `src`, `width` | Tự sinh danh sách hình |
| `Subfigure` | Nhóm hình con (a), (b), (c) | `items[]` | |
| `ZoomImage` | Ảnh phóng to khi bấm | `src`, `alt` | Bản gốc độ phân giải cao |
| `Gallery` | Bộ sưu tập | `images[]` | |
| `Diagram` | Sơ đồ (Mermaid) | `code` | Dựng lúc build để tránh nhấp nháy |
| `TikZ` | Hình TikZ chuyển thành SVG | `src` | Chạy LaTeX lúc build, lưu SVG vào kho |
| `Plot` | Đồ thị hàm số tĩnh/động | `fn`, `domain`, `range` | Thư viện gợi ý: Mafs, JSXGraph, Observable Plot, D3 |
| `Chart` | Biểu đồ dữ liệu | `type`, `data` | |
| `Geometry` | Dựng hình hình học tương tác | `construction` | JSXGraph/GeoGebra; hợp Olympic hình học |
| `GeoGebraEmbed` | Nhúng GeoGebra | `materialId` | Nhớ nạp lười và có ảnh thay thế |
| `DesmosEmbed` | Nhúng Desmos | `expressions` | |
| `Scene3D` | Cảnh 3D (mặt cong, đa diện) | `model`, `controls` | three.js; có ảnh tĩnh cho in |
| `Canvas` | Vùng vẽ tự do cho widget tùy biến | `draw` | |
| `Video` | Video minh họa | `src`, `captions` | Phụ đề, không tự phát |
| `Audio` | Đọc to nội dung | `src` | |
| `Lottie` | Hoạt họa nhẹ | `src`, `loop` | |
| `Animation` | Hoạt hình có điều khiển (play, tua) | `frames`, `fps` | Có nút dừng |
| `MapEmbed` | Bản đồ (lịch sử, địa lý toán học) | `layers` | |
| `QRCode` | Mã QR liên kết tài nguyên | `url` | Cho bản in |

---

## 7. Widget tương tác toán và khoa học

Mỗi widget nên có: tiêu đề, mô tả ngắn, nút đặt lại, phương án văn bản thay thế, và hỗ trợ bàn phím.

> Bảng dưới là bản rút gọn. Danh mục đầy đủ theo môn: Toán trong **`mdx-math-components.md`**, Vật lý trong **`mdx-physics-components.md`**, Hóa học trong **`mdx-chemistry-components.md`**, Tin học trong **`mdx-cs-components.md`**.

| Nhóm | Ví dụ component | Ghi chú |
|---|---|---|
| Số học | `Sieve` (sàng Eratosthenes), `GCDVisualizer`, `ModClock`, `CollatzTree`, `PrimeSpiral` (Ulam), `ContinuedFraction` | Rất hợp mở đầu |
| Đại số | `PolynomialRoots`, `MatrixTransform`, `GroupCayley` (bảng Cayley), `PermutationCycles`, `LinearSystem` | |
| Giải tích | `UnitCircle`, `LimitEpsilonDelta`, `RiemannSum`, `TaylorApprox`, `SeriesConvergence`, `DerivativeTangent`, `VectorField`, `ODESolver` | |
| Số phức | `ComplexPlane`, `MobiusTransform`, `Mandelbrot`, `Julia`, `RootsOfUnity` | |
| Hình học | `Construction` (thước và compa), `TriangleCenters`, `ConicSections`, `Tessellation`, `Isometry` | Dựng trên nền tảng hình học bạn có sẵn |
| Xác suất và thống kê | `RandomWalk`, `LawOfLargeNumbers`, `CLTDemo`, `Bayes`, `MonteCarloPi`, `Distribution` | |
| Rời rạc | `GraphEditor`, `GraphColoring`, `ShortestPath`, `Combinatorics` (đếm, tổ hợp), `TuringMachine` | |
| Lý thuyết tập hợp, logic | `CantorDiagonal`, `TruthTable`, `ProofTree` | |
| Vật lý | Xem tài liệu riêng **`mdx-physics-components.md`** (khoảng 400 component, có mã định danh và bảng theo dõi) | Cơ học, dao động, sóng, hấp dẫn, chất lưu, nhiệt, điện, từ, quang, tương đối, lượng tử, hạt nhân, chất rắn, thiên văn, thí nghiệm, sư phạm |
| Hóa học | Xem tài liệu riêng **`mdx-chemistry-components.md`** (khoảng 450 component, có mã định danh và bảng theo dõi) | Công thức và phương trình, cấu trúc phân tử, bảng tuần hoàn, phản ứng, dung dịch, cân bằng và động học, nhiệt hóa, điện hóa, vô cơ, hữu cơ, phân tích và phổ, hóa lý, vật liệu, hóa sinh, môi trường, thí nghiệm, sư phạm |
| Sinh | `Genetics` (Punnett) và các widget sinh học khác | Chưa tách tài liệu riêng; hóa sinh xem nhóm CBC trong `mdx-chemistry-components.md` |
| Tiện ích chung | `Slider`, `Playground` (bảng thử nghiệm), `ParamControl`, `ResetButton`, `ShareState` | `ShareState` mã hóa tham số vào URL |

**Quy ước giao diện widget:** `mount(el, options)` ở thư viện thuần; component bọc mỏng; màu lấy từ biến CSS (`--ink`, `--blue`, `--red`) để đổi theo chủ đề.

---

## 8. Mã nguồn và thuật toán

> Bảng dưới là bản rút gọn. Danh mục đầy đủ cho **Tin học** (mã nguồn, chạy mã trong hộp cát, bài tập lập trình, cấu trúc dữ liệu, thuật toán, hệ điều hành, mạng, cơ sở dữ liệu, biên dịch, web, kỹ thuật phần mềm, an toàn thông tin, AI, khoa học dữ liệu, tin học Olympic, năng lực số) nằm trong **`mdx-cs-components.md`** (hơn 1.000 component, có mã định danh và bảng theo dõi).

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `CodeBlock` | Mã có tô sáng cú pháp | `lang`, `title`, `lines`, `highlight` | Dùng Shiki hoặc `rehype-pretty-code` |
| `Pseudocode` | Giả mã kiểu sách giáo khoa | `numbered` | Giống `algorithmic` của LaTeX |
| `RunnableCode` | Mã chạy được trong trình duyệt | `lang`, `deps` | Python qua Pyodide, JS gốc; nên chạy trong sandbox |
| `Notebook` | Chuỗi ô mã + kết quả | `cells[]` | |
| `CodeDiff` | So sánh hai phiên bản mã | `before`, `after` | |
| `ComplexityTable` | Bảng độ phức tạp | `rows[]` | |
| `Terminal` | Mô phỏng dòng lệnh | `commands[]` | |
| `FileTree` | Cây thư mục | `tree` | |
| `CopyButton` | Nút sao chép | `text` | |
| `LaTeXSource` | Hiển thị mã LaTeX gốc cạnh kết quả | `tex` | Hợp với độc giả làm LaTeX |

---

## 9. Dữ liệu và bảng

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Table` | Bảng chuẩn (booktabs) | `caption`, `columns` | Chỉ vạch ngang, không kẻ ô |
| `DataTable` | Bảng sắp xếp, lọc, tìm | `data`, `columns` | Cho dữ liệu lớn |
| `TruthTable` | Bảng chân trị | `vars`, `expr` | Có thể sinh tự động từ biểu thức |
| `ValueTable` | Bảng giá trị hàm số | `fn`, `xs` | |
| `Stat` | Con số nổi bật | `value`, `label` | Dùng ít |
| `Comparison` | So sánh các phương pháp | `items[]`, `criteria[]` | |
| `Timeline` | Dòng thời gian | `events[]` | |
| `Tree` | Cây phân cấp (phân loại, chứng minh) | `data` | |
| `ConceptMap` | Bản đồ khái niệm liên kết | `nodes`, `edges` | Giúp ôn tập |

---

## 10. Học tập và đánh giá

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Quiz` | Trắc nghiệm nhiều câu | `questions[]`, `shuffle` | Giải thích sau mỗi đáp án |
| `Question` | Một câu hỏi nhanh trong dòng | `q`, `options`, `answer` | Giúp "chủ động nhớ lại" |
| `FillBlank` | Điền vào chỗ trống (hỗ trợ công thức) | `template`, `answers` | Kiểm tra bằng CAS khi cần |
| `ProofOrdering` | Sắp xếp các bước chứng minh (Parsons) | `steps[]` | Rất hiệu quả cho chứng minh |
| `Flashcard` / `FlashcardDeck` | Thẻ ghi nhớ | `front`, `back` | Có thể đồng bộ với ôn lặp lại |
| `SpacedRepetition` | Lịch ôn lặp lại | `cards` | Cần lưu trạng thái người dùng |
| `Checkpoint` | Điểm tự kiểm tra cuối mục | `items[]` | |
| `SelfAssess` | Tự đánh giá "đã hiểu chưa" | `scale` | |
| `HintLadder` | Bậc thang gợi ý | `hints[]` | |
| `Poll` | Thăm dò ý kiến | `options` | |
| `ProgressChecklist` | Danh sách việc cần làm của chương | `items[]` | |
| `DifficultyBadge` | Nhãn độ khó | `level` | |
| `ReadingTime` | Thời gian đọc ước tính | `minutes` | Tự tính |
| `CommonMistakes` | Lỗi thường gặp | `items[]` | Rất có giá trị sư phạm |
| `KeyTakeaways` | Ý chính | `items[]` | |
| `Recap` | Nhắc lại chương trước | `chapters[]` | |
| `WorkedExample` | Ví dụ giải từng bước | `steps[]` | Hiện từng bước theo yêu cầu |
| `Practice` | Bộ bài luyện có chấm tự động | `problems[]` | |

---

## 11. Lịch sử và ngữ cảnh

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Biography` | Tiểu sử ngắn | `name`, `years`, `portrait` | Đặt ở khung bên |
| `HistoricalNote` | Ghi chú lịch sử | `era` | |
| `PersonCard` | Thẻ nhân vật liên kết | `person` | |
| `Quote` | Trích dẫn có nguồn | `source`, `lang`, `original?` | Có bản gốc và bản dịch |
| `PrimarySource` | Trích từ bản thảo gốc | `image`, `transcript` | Ảnh bản thảo kèm phiên âm |
| `IdeaMap` | Bản đồ lan truyền ý tưởng | `nodes` | |
| `Translation` | Dịch cạnh nhau | `original`, `translated` | |
| `Etymology` | Nguồn gốc thuật ngữ | `term`, `origin` | |

---

## 12. Truy cập, bán hàng và tương tác với độc giả

| Component | Mục đích | Props chính | Ghi chú |
|---|---|---|---|
| `Paywall` / `Gate` | Chặn nội dung phía sau | `access`, `preview` | **Phải kiểm tra quyền ở máy chủ** |
| `PreviewEnd` | Điểm kết thúc đọc thử | `cta` | |
| `Locked` | Khối khóa riêng lẻ (đáp án, bài nâng cao) | `plan` | |
| `Upsell` / `CTA` | Lời mời mua | `product`, `copy` | Dùng tiết chế, không chen giữa lập luận |
| `PricingTable` | Bảng giá | `plans` | |
| `BookCard` | Thẻ giới thiệu sách | `book` | |
| `Testimonial` | Nhận xét độc giả | `quote`, `author` | |
| `Bookmark` | Đánh dấu trang (dải ruy băng) | `anchor` | Đồng bộ tài khoản |
| `Highlighter` | Người đọc tự tô sáng và ghi chú | | Lưu theo tài khoản |
| `NotesPanel` | Sổ tay cá nhân | | |
| `ProgressSync` | Lưu tiến độ | | |
| `ShareQuote` | Chia sẻ đoạn văn đẹp | `text`, `permalink` | |
| `CiteThis` | "Trích dẫn trang này" | `formats` | BibTeX, APA |
| `DownloadPDF` | Tải bản PDF | `edition` | Cùng nguồn với bản web |
| `License` | Giấy phép nội dung | `type` | |
| `Changelog` / `Version` | Lịch sử chỉnh sửa | `entries` | Quan trọng khi sách cập nhật |
| `ReportError` | Báo lỗi nội dung | `anchor` | Gắn vào mỗi đoạn |
| `Comments` | Bình luận | `thread` | Dùng nếu có cộng đồng |
| `Newsletter` | Đăng ký nhận tin | | |

---

## 13. Tiếp cận, đa ngôn ngữ, in ấn

| Component hoặc tính năng | Mục đích | Ghi chú |
|---|---|---|
| `SkipLink` | Nhảy tới nội dung chính | Đặt ở đầu trang |
| `MathSpeak` / `aria-label` cho công thức | Đọc công thức bằng trình đọc màn hình | MathML của KaTeX hỗ trợ tốt; kiểm tra thực tế |
| `FontSize` | Chọn cỡ chữ S/M/L | Lưu lựa chọn |
| `ThemeSwitch` | Giấy cổ, sepia, đêm | Tôn trọng `prefers-color-scheme` |
| `MotionToggle` | Tắt chuyển động | Tôn trọng `prefers-reduced-motion` |
| `LangSwitch` | Chuyển ngôn ngữ Việt/Anh | Đánh dấu `lang` đúng cho từng đoạn |
| `PrintStyles` | Bản in sạch | Ẩn widget, thay bằng ảnh tĩnh và mã QR |
| `TTS` | Đọc to | Tùy chọn |
| `FocusMode` | Chế độ tập trung, ẩn khung | |
| `KeyboardHelp` | Bảng phím tắt | `?` mở |

---

## 14. Hạ tầng (không hẳn là component hiển thị)

| Thành phần | Vai trò |
|---|---|
| `MDXProvider` / bảng `components` | Gắn tên thẻ MDX với component, một chỗ duy nhất |
| `ClientOnly` | Bọc code chỉ chạy ở trình duyệt |
| `ErrorBoundary` | Một widget hỏng không làm hỏng cả chương |
| `Skeleton` / `Placeholder` | Khung chờ có chiều cao cố định, tránh nhảy bố cục |
| `LazyWidget` | Nạp widget khi cuộn tới |
| `Analytics` | Sự kiện: mở chương, hoàn thành, tương tác widget (nhớ tuân thủ quyền riêng tư) |
| `SEO` / `JSONLD` | Siêu dữ liệu sách, chương (`Book`, `Chapter`) |
| `OGImage` | Ảnh chia sẻ xã hội sinh tự động |
| `RSS` / `Sitemap` | Phân phối |
| `Hydration` | Quy tắc nạp widget: `client:visible`, `client:idle`, `client:load` |

---

## 15. Plugin Markdown/MDX đi kèm (không phải component)

Các plugin dưới đây cần được kiểm tra phiên bản và tương thích với bản MDX bạn dùng khi cài đặt.

| Plugin | Việc làm |
|---|---|
| `remark-math` + `rehype-katex` (hoặc `rehype-mathjax`) | Công thức |
| `remark-gfm` | Bảng, danh sách việc, chú thích cuối |
| `remark-directive` | Cú pháp `:::theorem` gọn hơn JSX cho tác giả |
| `rehype-slug` + `rehype-autolink-headings` | Neo tiêu đề |
| `rehype-pretty-code` / Shiki | Tô sáng mã |
| `remark-smartypants` | Dấu nháy, gạch ngang đúng chuẩn in |
| Plugin tự viết: đánh số | Tự đánh số định lý, công thức, hình theo chương |
| Plugin tự viết: tham chiếu | Phân giải `<Ref to>` và cảnh báo khi id thiếu |
| Plugin tự viết: chỉ mục, thuật ngữ | Thu thập `IndexEntry`, `Term` |
| `rehype-citation` hoặc tự viết | Trích dẫn BibTeX |
| Plugin tự viết: thời gian đọc | Đếm từ, trừ phần công thức |
| `remark-lint` | Kiểm tra chất lượng bản thảo |

---

## 16. Phân tầng ưu tiên

**Tầng 0: chốt trước khi viết nội dung**
`Definition`, `Theorem`, `Lemma`, `Corollary`, `Remark`, `Example`, `Proof` (có `intuition`, thu gọn), `Exercise` + `Solution` + `Hint`, `Equation` (số + sao chép), `Ref`, `Cite`, `Sidenote`, `Figure`, `Callout`, `Columns`, `WithSidebar`, `ChapterHeader`, `Paywall`, frontmatter schema.

**Tầng 1: thêm sau 2 đến 3 chương thật**
`Derivation`, `Tabs`, `Accordion`, `Term` + `Glossary`, `Quiz`, `Pseudocode`, `CodeBlock`, `Table` (booktabs), `Plot`, `Diagram`, `Biography`, `KeyTakeaways`, `CommonMistakes`, `ReadingProgress`, `TableOfContents`, `ChapterNav`, `Bookmark`, `CiteThis`, `Changelog`.

**Tầng 2: tạo khác biệt và giá trị cao**
Widget toán tương tác theo từng chủ đề (mục 7), `ProofOrdering`, `WorkedExample`, `Highlight` (đồng bộ văn bản và công thức), `Geometry`, `ShareState`, `RunnableCode`, `Scene3D`, `Practice` chấm tự động, `Highlighter` + `NotesPanel`, `SpacedRepetition`, `Index`.

**Tầng 3: tinh chỉnh và mở rộng**
`CommutativeDiagram`, `TikZ` tự động, `PrimarySource`, `Etymology`, `Translation`, `Spread`, `TTS`, `Comments`, `OGImage`, `Annotate`, `Proofread`, `ConceptMap`.

---

## 17. Quy ước props chung (nên áp dụng cho mọi component)

| Prop | Ý nghĩa |
|---|---|
| `id` | Neo liên kết, tham chiếu chéo |
| `title` | Tiêu đề hoặc tên riêng của khối |
| `number` | Mặc định tự động; cho phép ghi đè hiếm khi |
| `tone` | `quiet` / `normal` / `emphasis` (không đặt tên màu) |
| `defaultOpen` | Với khối thu gọn |
| `collapsible` | Cho phép thu gọn |
| `width` | `text` / `wide` / `full` |
| `caption` | Chú thích hình/bảng |
| `lang` | Ngôn ngữ riêng của đoạn (đúng cho phát âm, ngắt dòng) |
| `access` | `free` / `preview` / `paid` (cho khối bị khóa riêng) |
| `fallback` | Nội dung thay thế khi không có JS hoặc khi in |

---

## 18. Ví dụ cú pháp mẫu

```mdx
<Theorem id="thm-euclid" title="Euclid">

Có vô hạn số nguyên tố.

</Theorem>

<Proof of="thm-euclid" intuition="Nếu danh sách đã đầy, ta luôn chế được một số nằm ngoài danh sách.">

Giả sử chỉ có hữu hạn số nguyên tố $p_1,\dots,p_n$. Đặt
$$N=p_1\cdots p_n+1.\tag{1.1}$$
Theo <Ref to="eq-N" />, …

</Proof>

<Figure id="fig-sieve" caption="Sàng Eratosthenes đến 100.">
  <Sieve client:visible upTo={100} />
</Figure>

<Tabs labels={["Đại số", "Hình học"]} sync="proof-style">
<Tab>

…

</Tab>
<Tab>

…

</Tab>
</Tabs>
```

Cú pháp gọn bằng `remark-directive` (nếu muốn tác giả viết nhanh):

```md
:::theorem{#thm-euclid title="Euclid"}
Có vô hạn số nguyên tố.
:::
```

---

## 19. Checklist trước khi "đóng băng" bộ component

- [ ] Mỗi component có tài liệu: mục đích, props, ví dụ, ảnh chụp.
- [ ] Có chương mẫu "kitchen sink" dùng mọi component, dùng để kiểm thử giao diện.
- [ ] Schema frontmatter kiểm tra bằng Zod, lỗi báo khi build.
- [ ] Mọi `id` được kiểm tra trùng và thiếu; `Ref` hỏng làm build thất bại.
- [ ] Từng widget có văn bản thay thế, hỗ trợ bàn phím, nút đặt lại.
- [ ] Công thức rộng cuộn ngang được, không làm tràn trang trên điện thoại.
- [ ] Kiểm tra hiển thị ở ba chủ đề màu và cả bản in.
- [ ] Bản in và PDF dùng chung nguồn với bản web.
- [ ] Việc khóa nội dung (Paywall) được thực hiện ở máy chủ, không chỉ ẩn bằng CSS.
- [ ] Đo kích thước bundle của từng widget; widget nặng dùng `client:visible`.
- [ ] Có codemod hoặc script để đổi tên component hàng loạt khi cần.
- [ ] Kiểm tra trình đọc màn hình với công thức và widget chính.
