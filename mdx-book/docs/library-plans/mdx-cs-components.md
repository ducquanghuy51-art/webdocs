# Danh mục component MDX cho Tin học

Tài liệu này là phần mở rộng chuyên sâu cho Tin học, tách riêng khỏi `mdx-component-catalogue.md`, cùng khuôn với các file Toán, Vật lý, Hóa học. Nó bao quát từ tin học phổ thông và năng lực số, qua lập trình, cấu trúc dữ liệu và thuật toán, đến hệ điều hành, mạng, cơ sở dữ liệu, biên dịch, lý thuyết tính toán, web, kỹ thuật phần mềm, an toàn thông tin, AI và học máy, khoa học dữ liệu, hệ thống phân tán, đồ họa, và tin học Olympic.

---

## 0. Cách dùng tài liệu này

**Mã định danh.** Mỗi component có mã theo nhóm, ví dụ `TAL-12`. Mã không đổi khi bạn đổi tên component, nên dùng làm khóa cho bảng theo dõi (mục 31).

**Cột "Tầng"** dùng cùng thang với tài liệu chính:
- **T0**: nền tảng, chốt trước khi viết nội dung.
- **T1**: nên có sau 2 đến 3 chương thật.
- **T2**: tạo khác biệt, giá trị cao.
- **T3**: mở rộng, tinh chỉnh.

**Cột "Props chính"** chỉ liệt kê tham số cốt lõi. Tham số chung (`id`, `title`, `caption`, `fallback`, `lang`) theo mục 17 của tài liệu chính.

**Danh mục các nhóm mã:**

| Mã | Nhóm | Mã | Nhóm |
|---|---|---|---|
| TCD | Mã nguồn và biểu diễn mã | TSE | Kỹ thuật phần mềm và công cụ |
| TSM | Khối ngữ nghĩa tin học | TSC | An toàn thông tin và mật mã |
| TRN | Chạy mã và môi trường thực thi | TAI | Trí tuệ nhân tạo và học máy |
| TPR | Bài tập lập trình | TDA | Khoa học dữ liệu |
| TDS | Cấu trúc dữ liệu | TDI | Hệ thống phân tán và đám mây |
| TAL | Thuật toán | TGF | Đồ họa máy tính và game |
| TCX | Phân tích thuật toán | TOL | Tin học Olympic |
| TPL | Ngôn ngữ lập trình | TVZ | Trực quan hóa thực thi |
| TAR | Kiến trúc máy tính, điện tử số | TED | Giáo dục tin học, tư duy tính toán |
| TOS | Hệ điều hành | TLT | Tin học ứng dụng, năng lực số |
| TNW | Mạng máy tính | TPJ | Dự án |
| TDB | Cơ sở dữ liệu | THS | Lịch sử, đạo đức, nghề nghiệp |
| TCP | Biên dịch, lý thuyết ngôn ngữ | | |
| TTH | Lý thuyết tính toán | | |
| TWB | Phát triển web | | |

---

## 1. Nguyên tắc riêng cho component tin học

1. **Mã được kiểm thử, không chép tay.** Mọi đoạn mã trong sách lấy từ file nguồn thật (`<CodeFile>`, `<Snippet>`), được biên dịch và chạy trong CI. Mã trong sách chạy sai là lỗi build.
2. **Trực quan hóa sinh từ thực thi thật.** Mọi hoạt hình thuật toán và cấu trúc dữ liệu sinh từ **vệt thực thi** (execution trace) của mã chạy thật, không dựng tay. Nhờ vậy hình luôn khớp với mã, và độc giả đổi dữ liệu vào là thấy kết quả đúng.
3. **Tiến lùi được.** Mọi trình xem thực thi có bước tới, bước lui, nhảy tới sự kiện, đổi tốc độ.
4. **Đa ngôn ngữ nhất quán.** Cùng thuật toán có thể có tab Python, C++, Java, JavaScript; tab chọn được ghi nhớ toàn sách (`sync`).
5. **Chạy mã trong hộp cát.** Mã của độc giả chạy trong sandbox (WASM, Worker hoặc máy chủ chấm bài), có giới hạn thời gian, bộ nhớ, không mạng, bảo vệ chống vòng lặp vô hạn.
6. **Phiên bản ngôn ngữ ghi rõ** (Python 3.x, C++17/20, Java 17…) và dùng bản cố định để kết quả tái lập được. Các thư viện được ghim phiên bản.
7. **Hạt giống ngẫu nhiên điều chỉnh được** cho mọi mô phỏng ngẫu nhiên.
8. **Mã dễ truy cập**: sao chép, số dòng, điều hướng bằng bàn phím, tương phản đủ, trình đọc màn hình đọc được từng dòng, có tùy chọn bỏ số dòng khi sao chép.
9. **An toàn và đạo đức.** Nội dung bảo mật chỉ ở mức giáo dục, không cung cấp mã khai thác vận hành; mọi thí nghiệm có nhãn rõ và chạy trong môi trường cô lập.
10. **Có phương án tĩnh.** Mỗi hoạt hình có ảnh các bước chính và bảng thực thi cho in ấn, tiếp cận và khi tắt JS; đầu ra mẫu được ghi lại lúc build.
11. **Giấy phép rõ ràng** cho mã mẫu, bộ dữ liệu, hình và đề bài; nguồn đề Olympic phải ghi rõ và có quyền dùng.
12. **Giảm chuyển động**: hoạt hình không tự phát khi `prefers-reduced-motion`.

---

## 2. Kiến trúc và chuẩn dữ liệu

**Mã nguồn thật, trích theo vùng:**

```
examples/
  sorting/
    bubble_sort.py        # có # region core ... # endregion
    bubble_sort.cpp
    bubble_sort.test.py   # kiểm thử CI
```

```mdx
<CodeTabs sync="lang">
  <CodeFile lang="python" src="examples/sorting/bubble_sort.py" region="core" />
  <CodeFile lang="cpp" src="examples/sorting/bubble_sort.cpp" region="core" />
</CodeTabs>
```

**Vệt thực thi (trace) làm dữ liệu cho trình xem:**

```json
{
  "language": "python",
  "version": "3.12",
  "events": [
    { "step": 0, "line": 3, "kind": "call", "frame": "bubble_sort", "locals": { "a": [5, 2, 4] } },
    { "step": 1, "line": 5, "kind": "compare", "i": 0, "j": 1, "locals": { "a": [5, 2, 4], "i": 0, "j": 0 } },
    { "step": 2, "line": 6, "kind": "swap", "i": 0, "j": 1, "locals": { "a": [2, 5, 4] } }
  ]
}
```

Hai chế độ sinh vệt: **lúc build** (máy chủ chạy mã, lưu JSON, nhẹ cho người đọc) và **trong trình duyệt** (cho phép đổi dữ liệu).

**Chạy mã trong trình duyệt hoặc máy chủ:**

| Môi trường | Công nghệ gợi ý | Ghi chú |
|---|---|---|
| JavaScript | Web Worker, iframe sandbox | Giới hạn thời gian bằng ngắt Worker |
| Python | Pyodide (WASM) | Cố định phiên bản gói; nạp lười |
| C, C++, Rust | Biên dịch WASM, hoặc máy chủ chấm bài | Chấm bài nên chạy phía máy chủ |
| SQL | SQLite hoặc Postgres, DuckDB bản WASM | Cơ sở dữ liệu mẫu nạp sẵn |
| Shell | Mô phỏng lệnh hạn chế | Không chạy shell thật cho độc giả |
| Chấm bài | Máy chủ cô lập (Judge0, Piston hoặc tự dựng) | Giới hạn CPU, RAM, mạng, đĩa |

**Giao diện trình xem thuật toán dùng chung:**

```js
// packages/codekit/src/viz/createViz.js
export function createViz({ trace, render, controls }) {
  let i = 0;
  return {
    step(d = 1) { i = Math.max(0, Math.min(trace.events.length - 1, i + d)); render(trace.events[i], i); },
    seek(n) { i = n; render(trace.events[i], i); },
    get position() { return i; },
  };
}
```

**Cấu trúc thư mục gợi ý:**

```
packages/codekit/src/
  highlight/   shiki, annotations, diff
  runners/     pyodide, js-worker, wasm-c, sql, judge-client
  trace/       tracers (python, js), schema, recorder
  viz/         ds/, algo/, os/, net/, db/, compiler/, graphics/
  judge/       checker, generator, stress, scoring
  tests/       snippets/, trace/, sandbox/
apps/reader/src/components/cs/
  code/ semantic/ run/ exercises/ ds/ algo/ systems/ network/ db/ ai/ pedagogy/
```

---

## 3. TCD: Mã nguồn và biểu diễn mã

| ID | Component | Hiển thị / chức năng | Props chính | Tầng |
|---|---|---|---|---|
| TCD-01 | `CodeBlock` | Mã có tô sáng cú pháp, số dòng, nút sao chép | `lang`, `title`, `lines`, `highlight` | T0 |
| TCD-02 | `CodeFile` | Mã lấy từ file nguồn thật theo vùng (đã được kiểm thử) | `src`, `region`, `lang` | T0 |
| TCD-03 | `Snippet` | Đoạn mã nhỏ trong dòng hoặc khối từ file nguồn | `file`, `lines` | T0 |
| TCD-04 | `CodeTabs` | Nhiều ngôn ngữ cùng thuật toán, đồng bộ lựa chọn | `sync`, `langs[]` | T0 |
| TCD-05 | `LineHighlight` | Tô sáng dòng hoặc đoạn, đồng bộ với đoạn văn | `lines`, `id` | T1 |
| TCD-06 | `CodeAnnotation` | Chú thích gắn dòng mã (mũi tên, ghi chú bên lề) | `notes[]` | T1 |
| TCD-07 | `CodeWalkthrough` | Giải thích mã từng bước, mỗi bước sáng một vùng | `steps[]` | T1 |
| TCD-08 | `CodeDiff` | So sánh hai phiên bản mã | `before`, `after` | T1 |
| TCD-09 | `CodeCompare` | Hai cách viết cạnh nhau (tốt và chưa tốt) | `a`, `b`, `verdict` | T1 |
| TCD-10 | `CodeFold` | Thu gọn các hàm, vùng phụ | `regions[]` | T2 |
| TCD-11 | `InlineCode` | Mã trong dòng, có chú giải khi rê chuột | `code`, `explain?` | T0 |
| TCD-12 | `Terminal` | Màn hình dòng lệnh tĩnh hoặc phát lại (lệnh và đầu ra) | `session[]` | T0 |
| TCD-13 | `OutputBlock` | Kết quả chạy mã, ghi lại lúc build | `from`, `stream` | T0 |
| TCD-14 | `FileTree` | Cây thư mục dự án, tô sáng file | `tree`, `highlight` | T0 |
| TCD-15 | `Pseudocode` | Giả mã kiểu sách giáo khoa, đánh số dòng | `numbered`, `style` | T0 |
| TCD-16 | `Flowchart` | Lưu đồ thuật toán (chuẩn ký hiệu) | `nodes`, `edges` | T0 |
| TCD-17 | `FlowchartFromCode` | Tự sinh lưu đồ từ mã đơn giản | `code` | T3 |
| TCD-18 | `ClassDiagram` | Sơ đồ lớp UML | `classes[]` | T1 |
| TCD-19 | `SequenceDiagram` | Sơ đồ tuần tự | `actors[]`, `messages[]` | T1 |
| TCD-20 | `StateDiagram` | Sơ đồ trạng thái, máy hữu hạn trạng thái | `states`, `transitions` | T1 |
| TCD-21 | `ERDiagram` | Sơ đồ thực thể quan hệ | `entities`, `relations` | T1 |
| TCD-22 | `ArchitectureDiagram` | Sơ đồ kiến trúc hệ thống (C4, khối) | `layers` | T1 |
| TCD-23 | `UseCaseDiagram` | Sơ đồ ca sử dụng | `actors`, `cases` | T2 |
| TCD-24 | `DependencyGraph` | Đồ thị phụ thuộc module, gói | `graph` | T2 |
| TCD-25 | `LanguageBadge` | Nhãn ngôn ngữ và phiên bản | `lang`, `version` | T0 |
| TCD-26 | `CopyButton` | Nút sao chép (tùy chọn bỏ số dòng, dấu nhắc) | `text`, `stripPrompt` | T0 |
| TCD-27 | `DownloadFile` | Tải file mã hoặc dự án | `src` | T1 |
| TCD-28 | `OpenInPlayground` | Mở mã trong sân chơi trực tuyến | `lang`, `code` | T2 |
| TCD-29 | `Diagram` | Sơ đồ chung (Mermaid) dựng lúc build | `code` | T0 |
| TCD-30 | `AsciiDiagram` | Sơ đồ ký tự (bố cục bộ nhớ, gói tin) | `text` | T1 |
| TCD-31 | `MemoryLayout` | Sơ đồ bố cục byte (struct, gói tin, header) | `fields[]` | T1 |
| TCD-32 | `BitFields` | Các trường bit của thanh ghi, cờ | `fields[]` | T2 |
| TCD-33 | `HexDump` | Xem hex và ASCII của dữ liệu | `bytes`, `highlight` | T1 |
| TCD-34 | `JSONViewer` | Xem, thu gọn JSON, tìm kiếm | `data` | T1 |
| TCD-35 | `DataFormatCompare` | So sánh JSON, XML, YAML, CSV cho cùng dữ liệu | `data` | T2 |
| TCD-36 | `ConfigBlock` | Cấu hình (YAML, TOML, env) kèm giải thích khóa | `lang`, `keys` | T1 |
| TCD-37 | `CommandRef` | Mục tra cứu lệnh: cú pháp, tùy chọn, ví dụ | `command` | T1 |
| TCD-38 | `APIRef` | Mục tra cứu hàm: chữ ký, tham số, trả về, ngoại lệ | `symbol`, `lang` | T1 |
| TCD-39 | `ErrorMessage` | Thông báo lỗi và cách đọc, nguyên nhân thường gặp | `message`, `lang` | T1 |
| TCD-40 | `StackTrace` | Dấu vết lỗi, giải thích từng dòng | `trace` | T2 |

---

## 4. TSM: Khối ngữ nghĩa tin học

Dùng chung `title`, `id`, `number`, `tone`.

| ID | Component | Mục đích | Props riêng | Tầng |
|---|---|---|---|---|
| TSM-01 | `CSDefinition` | Định nghĩa khái niệm (có tên tiếng Anh) | `term`, `en?` | T0 |
| TSM-02 | `Concept` | Khái niệm cốt lõi, ví dụ trực giác | `name` | T0 |
| TSM-03 | `AlgorithmBox` | Thuật toán có tên: đầu vào, đầu ra, giả mã, độ phức tạp | `name`, `input`, `output`, `complexity` | T0 |
| TSM-04 | `Invariant` | Bất biến vòng lặp, bất biến cấu trúc | `statement` | T1 |
| TSM-05 | `PrePostCondition` | Tiền điều kiện, hậu điều kiện | `pre`, `post` | T1 |
| TSM-06 | `Theorem` / `Lemma` | Kết quả có chứng minh (dùng chung với khối toán) | `name` | T1 |
| TSM-07 | `Property` | Tính chất của cấu trúc, thuật toán | | T1 |
| TSM-08 | `Pattern` | Mẫu thiết kế, mẫu giải bài | `name`, `intent` | T1 |
| TSM-09 | `AntiPattern` | Phản mẫu, thực hành xấu và cách sửa | `name`, `fix` | T1 |
| TSM-10 | `BestPractice` | Thực hành tốt | | T1 |
| TSM-11 | `Pitfall` | Cạm bẫy, lỗi thường gặp | `wrong`, `right` | T0 |
| TSM-12 | `Gotcha` | Điều gây bất ngờ của ngôn ngữ, công cụ | `lang` | T1 |
| TSM-13 | `Tip` | Mẹo | | T1 |
| TSM-14 | `Warning` | Cảnh báo (mất dữ liệu, bảo mật, hiệu năng) | `level` | T0 |
| TSM-15 | `Note` | Ghi chú | | T0 |
| TSM-16 | `SpecExcerpt` | Trích đặc tả chuẩn (RFC, ISO, ECMAScript) có nguồn | `source`, `section` | T2 |
| TSM-17 | `TradeOff` | Đánh đổi giữa các lựa chọn, bảng ưu nhược | `options[]`, `criteria[]` | T1 |
| TSM-18 | `Decision` | Hồ sơ quyết định kiến trúc (ADR): bối cảnh, lựa chọn, hệ quả | `status` | T2 |
| TSM-19 | `CaseStudy` | Nghiên cứu tình huống thực tế | `system` | T2 |
| TSM-20 | `PostMortem` | Phân tích sự cố: dòng thời gian, nguyên nhân gốc, bài học | `incident` | T2 |
| TSM-21 | `Example` | Ví dụ | `solved?` | T0 |
| TSM-22 | `Counterexample` | Phản ví dụ (đầu vào làm thuật toán sai) | `of` | T1 |
| TSM-23 | `EdgeCases` | Danh sách trường hợp biên cần nghĩ tới | `items[]` | T1 |
| TSM-24 | `Complexity` | Khung độ phức tạp thời gian, bộ nhớ (tốt nhất, trung bình, xấu nhất) | `time`, `space` | T0 |
| TSM-25 | `ComplexityTable` | Bảng độ phức tạp so sánh | `rows[]` | T0 |
| TSM-26 | `CheatSheet` | Bảng tra nhanh theo chủ đề (cú pháp, lệnh, công thức) | `topic` | T1 |
| TSM-27 | `Checklist` | Danh sách kiểm tra (review mã, triển khai, bảo mật) | `items[]` | T1 |
| TSM-28 | `Intuition` | Giải thích trực giác | | T0 |
| TSM-29 | `Motivation` | Vì sao cần: vấn đề mà kỹ thuật này giải quyết | | T1 |
| TSM-30 | `HistoricalNote` | Ghi chú lịch sử | `era` | T2 |
| TSM-31 | `RealWorld` | Ví dụ trong sản phẩm thật | `system` | T1 |
| TSM-32 | `Misconception` | Quan niệm sai và sửa lại | `wrong`, `right` | T0 |
| TSM-33 | `Glossary` / `Term` | Thuật ngữ Việt–Anh, rê chuột xem nghĩa | `of` | T1 |
| TSM-34 | `Recap` | Nhắc lại kiến thức đã học | `chapters[]` | T1 |
| TSM-35 | `OpenQuestion` | Câu hỏi còn bỏ ngỏ (nghiên cứu) | `status` | T3 |
| TSM-36 | `Convention` | Quy ước đặt tên, phong cách mã | `style` | T1 |

---

## 5. TRN: Chạy mã và môi trường thực thi

| ID | Component | Chức năng | Props chính | Tầng |
|---|---|---|---|---|
| TRN-01 | `RunnableCode` | Mã chạy được trong sách, có nút Chạy, Đặt lại | `lang`, `code`, `timeout` | T0 |
| TRN-02 | `Repl` | Dòng lệnh tương tác (Python, JS) | `lang`, `preload` | T1 |
| TRN-03 | `PythonCell` | Ô Python (Pyodide), gói đã ghim | `code`, `packages` | T1 |
| TRN-04 | `JSCell` | Ô JavaScript trong Worker | `code` | T1 |
| TRN-05 | `WasmRunner` | Chạy C, C++, Rust biên dịch sang WASM | `lang`, `code`, `stdin` | T2 |
| TRN-06 | `SQLCell` | Ô SQL với cơ sở dữ liệu mẫu | `db`, `query` | T1 |
| TRN-07 | `ShellSim` | Mô phỏng shell hạn chế, hệ tập tin giả | `fs`, `commands` | T2 |
| TRN-08 | `NotebookCells` | Chuỗi ô mã và kết quả, trạng thái chia sẻ | `cells[]` | T2 |
| TRN-09 | `StdinStdout` | Bảng nhập (stdin) và xuất (stdout, stderr) | `input` | T1 |
| TRN-10 | `TestRunner` | Chạy bộ kiểm thử, hiển thị đạt, hỏng | `tests[]` | T1 |
| TRN-11 | `Autograder` | Chấm tự động, báo lỗi theo từng ca | `suite`, `limits` | T2 |
| TRN-12 | `JudgeClient` | Gửi mã lên máy chủ chấm, nhận kết quả | `endpoint`, `problem` | T2 |
| TRN-13 | `Benchmark` | Đo thời gian chạy nhiều đầu vào, vẽ đồ thị | `fn`, `sizes` | T2 |
| TRN-14 | `Profiler` | Hồ sơ hiệu năng, biểu đồ lửa (flamegraph) | `profile` | T3 |
| TRN-15 | `Debugger` | Gỡ lỗi từng bước, điểm dừng, biến theo dõi | `code`, `watch[]` | T2 |
| TRN-16 | `Breakpoints` | Đặt điểm dừng trong trình xem | `lines[]` | T2 |
| TRN-17 | `WatchPanel` | Bảng theo dõi biến, biểu thức | `exprs[]` | T2 |
| TRN-18 | `CallStackView` | Ngăn xếp lời gọi khi chạy | `trace` | T1 |
| TRN-19 | `HeapView` | Đồ thị đối tượng, con trỏ trên heap | `trace` | T2 |
| TRN-20 | `TracePlayer` | Phát lại vệt thực thi (tiến, lùi, nhảy) | `trace` | T0 |
| TRN-21 | `LiveEditor` | Soạn mã trực tiếp, kết quả cập nhật | `lang`, `code` | T2 |
| TRN-22 | `ExecutionLimits` | Hiển thị và cấu hình giới hạn thời gian, bộ nhớ | `time`, `memory` | T1 |
| TRN-23 | `ResetButton` | Đặt lại mã về bản gốc | | T0 |
| TRN-24 | `ShareState` | Lưu mã và cấu hình vào URL | `keys` | T2 |
| TRN-25 | `InputForm` | Biểu mẫu nhập dữ liệu có kiểm tra hợp lệ | `schema` | T1 |
| TRN-26 | `Packages` | Danh sách thư viện sẵn có, phiên bản | `list` | T2 |
| TRN-27 | `SandboxFrame` | Khung iframe cô lập cho HTML, JS, CSS của độc giả | `files`, `permissions` | T1 |
| TRN-28 | `WebContainer` | Môi trường Node trong trình duyệt (nếu giấy phép cho phép) | `project` | T3 |
| TRN-29 | `OfflineOutput` | Đầu ra ghi lúc build khi không chạy được | `snapshot` | T0 |
| TRN-30 | `SecurityNote` | Nhắc "mã chạy trong hộp cát, không có mạng" | | T1 |
| TRN-31 | `CompilerExplorer` | Xem mã máy, assembly sinh ra từ mã nguồn | `lang`, `flags` | T3 |
| TRN-32 | `RandomSeedControl` | Hạt giống cho chương trình ngẫu nhiên | `seed` | T1 |
| TRN-33 | `StressTest` | Chạy thử ngẫu nhiên so lời giải nhanh và chậm | `gen`, `fast`, `brute` | T3 |
| TRN-34 | `TimeoutGuard` | Ngắt mã chạy quá lâu, giải thích | `ms` | T1 |

---

## 6. TPR: Bài tập lập trình và thi cử

| ID | Component | Mục đích | Props chính | Tầng |
|---|---|---|---|---|
| TPR-01 | `ProgrammingExercise` | Bài lập trình: đề, mã khởi đầu, kiểm thử | `lang`, `starter`, `tests` | T0 |
| TPR-02 | `StarterCode` | Mã khởi đầu có phần cần điền | `code` | T0 |
| TPR-03 | `TestCases` | Ca kiểm thử hiện và ẩn | `public[]`, `hidden[]` | T0 |
| TPR-04 | `HintLadder` | Gợi ý từng bậc | `hints[]` | T0 |
| TPR-05 | `Solution` | Lời giải thu gọn, nhiều ngôn ngữ | `defaultOpen?` | T0 |
| TPR-06 | `ParsonsProblem` | Sắp xếp các dòng mã đúng thứ tự | `lines[]` | T1 |
| TPR-07 | `FillInCode` | Điền chỗ trống trong mã | `template`, `answers` | T1 |
| TPR-08 | `FindTheBug` | Tìm và sửa lỗi trong mã | `code`, `bug` | T1 |
| TPR-09 | `PredictOutput` | Dự đoán đầu ra rồi kiểm chứng bằng cách chạy | `code`, `answer` | T0 |
| TPR-10 | `TraceTable` | Bảng theo dõi giá trị biến từng bước | `code`, `vars[]` | T1 |
| TPR-11 | `CodeReview` | Bài đọc và nhận xét mã | `code`, `issues[]` | T2 |
| TPR-12 | `RefactorTask` | Bài cải tiến mã giữ nguyên hành vi | `code`, `tests` | T2 |
| TPR-13 | `MatchCode` | Ghép mã với kết quả, khái niệm | `pairs[]` | T2 |
| TPR-14 | `CSQuiz` | Trắc nghiệm có giải thích | `questions[]` | T1 |
| TPR-15 | `ComplexityQuiz` | Câu hỏi xác định độ phức tạp của đoạn mã | `code`, `answer` | T1 |
| TPR-16 | `ProjectTask` | Bài tập lớn theo mốc | `milestones[]` | T2 |
| TPR-17 | `Kata` | Bài luyện ngắn lặp lại | `level` | T2 |
| TPR-18 | `AutograderResult` | Hiển thị kết quả chấm từng ca, thời gian, bộ nhớ | `results` | T1 |
| TPR-19 | `Rubric` | Thang chấm mô tả theo mức (đúng, hiệu quả, rõ ràng) | `levels[]` | T2 |
| TPR-20 | `DiffAnswer` | So đầu ra của bạn với đáp án, tô khác biệt | `expected`, `actual` | T1 |
| TPR-21 | `PeerReview` | Đánh giá chéo bài làm | `criteria` | T3 |
| TPR-22 | `DifficultyBadge` | Nhãn độ khó | `level` | T1 |
| TPR-23 | `SourceTag` | Nguồn đề, giấy phép | `source` | T1 |
| TPR-24 | `ProblemStatement` | Đề theo khuôn thi đấu: mô tả, input, output, ràng buộc, ví dụ | `sections` | T1 |
| TPR-25 | `SampleIO` | Ví dụ vào ra, nút sao chép, giải thích | `samples[]` | T0 |
| TPR-26 | `Constraints` | Bảng ràng buộc ($n$, giá trị, thời gian, bộ nhớ) | `items` | T1 |
| TPR-27 | `SubtaskTable` | Bảng subtask và điểm | `subtasks[]` | T2 |
| TPR-28 | `ScoringScheme` | Cách tính điểm từng phần | `scheme` | T2 |
| TPR-29 | `CheckerSpec` | Mô tả chương trình chấm (đáp án không duy nhất) | `spec` | T3 |
| TPR-30 | `GeneratorSpec` | Mô tả bộ sinh dữ liệu thử | `spec` | T3 |
| TPR-31 | `ValidatorSpec` | Mô tả bộ kiểm tra dữ liệu hợp lệ | `spec` | T3 |
| TPR-32 | `ProblemSet` | Bộ bài tập theo chủ đề, mức độ | `problems[]`, `filter` | T1 |
| TPR-33 | `AlternativeSolution` | Cách giải khác (đơn giản, tối ưu) | `method` | T2 |
| TPR-34 | `CommonError` | Lỗi sai điển hình trong bài làm | `wrong`, `why` | T1 |
| TPR-35 | `EdgeCaseGame` | Trò chơi tìm đầu vào làm mã của bạn sai | `code` | T3 |
| TPR-36 | `Explain Code` | Bài giải thích mã bằng lời | `code`, `rubric` | T2 |
| TPR-37 | `WriteTests` | Bài viết kiểm thử cho hàm cho sẵn | `fn`, `mutants` | T3 |
| TPR-38 | `MultiLangTask` | Cùng bài ở nhiều ngôn ngữ | `langs[]` | T2 |
| TPR-39 | `UnplugExercise` | Bài tập không cần máy tính (giấy, thẻ) | `materials` | T2 |
| TPR-40 | `ExamStyle` | Câu hỏi kiểu đề thi (THPT, đại học, Olympic) | `exam` | T2 |

---

## 7. TDS: Cấu trúc dữ liệu

Mỗi cấu trúc có trình xem tương tác chạy từ vệt thực thi thật, gồm các thao tác chính.

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TDS-01 | `ArrayViz` | Mảng, chỉ số, thao tác chèn xóa, dịch chuyển | `data`, `ops` | T0 |
| TDS-02 | `DynamicArray` | Mảng động, tăng dung lượng, chi phí khấu hao | `growth` | T1 |
| TDS-03 | `LinkedListViz` | Danh sách liên kết đơn, đôi, vòng | `kind`, `ops` | T0 |
| TDS-04 | `StackViz` | Ngăn xếp, ứng dụng (ngoặc, biểu thức hậu tố) | `ops` | T0 |
| TDS-05 | `QueueViz` | Hàng đợi, hàng đợi vòng, hai đầu | `kind`, `ops` | T0 |
| TDS-06 | `HashTableViz` | Bảng băm: xung đột, nối chuỗi, địa chỉ mở | `method`, `hashFn` | T0 |
| TDS-07 | `HashFunctions` | Hàm băm, phân bố, va chạm | `fn`, `data` | T2 |
| TDS-08 | `SetMapViz` | Tập hợp và ánh xạ (cây, băm) so sánh | `impl` | T1 |
| TDS-09 | `BinaryTreeViz` | Cây nhị phân, các cách duyệt (tiền, trung, hậu, theo tầng) | `tree`, `order` | T0 |
| TDS-10 | `BSTViz` | Cây nhị phân tìm kiếm: chèn, xóa, tìm | `data`, `ops` | T0 |
| TDS-11 | `AVLViz` | Cây AVL, quay cân bằng | `data` | T1 |
| TDS-12 | `RedBlackViz` | Cây đỏ đen | `data` | T2 |
| TDS-13 | `BTreeViz` | B-cây, B+ cây, chia tách nút | `order` | T2 |
| TDS-14 | `HeapViz` | Đống nhị phân, sắp xếp vun đống | `kind`, `ops` | T0 |
| TDS-15 | `PriorityQueueViz` | Hàng đợi ưu tiên và ứng dụng | `ops` | T1 |
| TDS-16 | `TrieViz` | Cây tiền tố, tìm kiếm, tự hoàn thành | `words`, `ops` | T1 |
| TDS-17 | `SegmentTreeViz` | Cây phân đoạn, truy vấn đoạn, cập nhật lười | `data`, `op` | T1 |
| TDS-18 | `FenwickViz` | Cây chỉ số nhị phân (BIT) | `data` | T1 |
| TDS-19 | `UnionFindViz` | Hợp nhất tập rời nhau, nén đường đi, hợp theo hạng | `n`, `ops` | T1 |
| TDS-20 | `SparseTableViz` | Bảng thưa, truy vấn RMQ | `data` | T2 |
| TDS-21 | `SkipListViz` | Danh sách bỏ qua | `data` | T3 |
| TDS-22 | `BloomFilterViz` | Bộ lọc Bloom, tỉ lệ dương tính giả | `m`, `k` | T2 |
| TDS-23 | `GraphRepresentation` | Danh sách kề, ma trận kề, danh sách cạnh | `graph` | T0 |
| TDS-24 | `GraphViz` | Đồ thị: dựng, kéo thả, trọng số, có hướng | `graph` | T0 |
| TDS-25 | `SuffixStructures` | Mảng hậu tố, cây hậu tố, automaton hậu tố | `string` | T3 |
| TDS-26 | `LRUCacheViz` | Bộ nhớ đệm LRU (băm và danh sách đôi) | `capacity`, `ops` | T1 |
| TDS-27 | `RopeViz` | Rope cho xâu lớn | `string` | T3 |
| TDS-28 | `TreapViz` | Treap, cây ngẫu nhiên | `data` | T3 |
| TDS-29 | `SplayTreeViz` | Cây Splay | `data` | T3 |
| TDS-30 | `LinkCutTree` | Cây link-cut (minh họa) | `forest` | T3 |
| TDS-31 | `DisjointSparse` | Cấu trúc truy vấn khác (sqrt decomposition) | `data` | T3 |
| TDS-32 | `IntervalTree` | Cây khoảng | `intervals` | T3 |
| TDS-33 | `KDTree` | Cây k-d, tìm láng giềng gần nhất | `points` | T3 |
| TDS-34 | `Quadtree` | Cây tứ phân, phân vùng không gian | `points` | T3 |
| TDS-35 | `BitsetViz` | Bitset, thao tác bit | `n`, `ops` | T2 |
| TDS-36 | `CircularBuffer` | Bộ đệm vòng | `size` | T1 |
| TDS-37 | `Deque` | Hàng đợi hai đầu | `ops` | T1 |
| TDS-38 | `MonotonicStack` | Ngăn xếp đơn điệu, hàng đợi đơn điệu | `data` | T2 |
| TDS-39 | `CompareDS` | So sánh cấu trúc dữ liệu: chi phí từng thao tác | `structures[]` | T1 |
| TDS-40 | `ChooseDS` | Cây quyết định chọn cấu trúc dữ liệu phù hợp | `scenario` | T2 |
| TDS-41 | `PersistentDS` | Cấu trúc dữ liệu bất biến, bền vững | `kind` | T3 |
| TDS-42 | `ConcurrentDS` | Cấu trúc đồng thời, khóa, lock-free (minh họa) | `kind` | T3 |
| TDS-43 | `MemoryOfDS` | Cách cấu trúc nằm trong bộ nhớ (con trỏ, byte) | `ds` | T2 |
| TDS-44 | `StreamStructures` | Count-min, HyperLogLog, reservoir (minh họa) | `kind` | T3 |
| TDS-45 | `GraphMatrixOps` | Phép toán ma trận kề (lũy thừa, đường đi) | `graph` | T3 |

---

## 8. TAL: Thuật toán

### 8.1 Sắp xếp và tìm kiếm

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TAL-01 | `SortViz` | Trình xem sắp xếp chung (cột, hoán đổi, so sánh), chọn thuật toán | `alg`, `data` | T0 |
| TAL-02 | `BubbleSort` | Nổi bọt, với tối ưu dừng sớm | `data` | T0 |
| TAL-03 | `SelectionSort` | Chọn | `data` | T0 |
| TAL-04 | `InsertionSort` | Chèn | `data` | T0 |
| TAL-05 | `MergeSort` | Trộn, cây đệ quy, hợp nhất | `data` | T0 |
| TAL-06 | `QuickSort` | Nhanh, chọn pivot, phân hoạch | `data`, `pivot` | T0 |
| TAL-07 | `HeapSort` | Vun đống | `data` | T1 |
| TAL-08 | `CountingRadix` | Đếm phân phối, cơ số | `data` | T1 |
| TAL-09 | `ShellSort` / `TimSort` | Shell, Tim | `data` | T3 |
| TAL-10 | `SortRace` | Đua các thuật toán trên cùng dữ liệu, đếm bước | `algs[]`, `n` | T1 |
| TAL-11 | `SortStability` | Tính ổn định của sắp xếp | `data` | T2 |
| TAL-12 | `LowerBoundSort` | Cây quyết định và cận dưới $\Omega(n\log n)$ | `n` | T3 |
| TAL-13 | `BinarySearchViz` | Tìm kiếm nhị phân, biến thể biên | `data`, `target` | T0 |
| TAL-14 | `LinearSearch` / `Interpolation` | Tìm tuần tự, nội suy | `data` | T1 |
| TAL-15 | `TernarySearch` | Tìm kiếm tam phân trên hàm lồi | `f` | T2 |
| TAL-16 | `BinarySearchAnswer` | Tìm nhị phân theo đáp số | `predicate` | T1 |
| TAL-17 | `QuickSelect` | Chọn phần tử thứ $k$ | `data`, `k` | T2 |

### 8.2 Đồ thị

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TAL-20 | `BFSViz` | Duyệt theo chiều rộng, hàng đợi, khoảng cách | `graph`, `start` | T0 |
| TAL-21 | `DFSViz` | Duyệt theo chiều sâu, thời gian vào ra | `graph`, `start` | T0 |
| TAL-22 | `DijkstraViz` | Đường đi ngắn nhất, đống ưu tiên | `graph`, `s` | T0 |
| TAL-23 | `BellmanFord` | Bellman–Ford, chu trình âm | `graph`, `s` | T1 |
| TAL-24 | `FloydWarshall` | Floyd–Warshall, ma trận khoảng cách | `graph` | T1 |
| TAL-25 | `AStarViz` | A*, hàm heuristic, lưới | `grid`, `heuristic` | T1 |
| TAL-26 | `KruskalViz` | Kruskal, hợp nhất tập | `graph` | T0 |
| TAL-27 | `PrimViz` | Prim | `graph` | T0 |
| TAL-28 | `TopologicalSort` | Sắp xếp topo (Kahn, DFS) | `dag` | T1 |
| TAL-29 | `SCCViz` | Thành phần liên thông mạnh (Tarjan, Kosaraju) | `graph` | T2 |
| TAL-30 | `BridgesArticulation` | Cầu và khớp | `graph` | T2 |
| TAL-31 | `MaxFlowViz` | Luồng cực đại (Ford–Fulkerson, Dinic), lát cắt | `network` | T2 |
| TAL-32 | `BipartiteMatchingViz` | Ghép cặp (Hungarian, Hopcroft–Karp) | `graph` | T2 |
| TAL-33 | `EulerPath` | Đường đi Euler (Hierholzer) | `graph` | T2 |
| TAL-34 | `LCAViz` | Tổ tiên chung gần nhất (nhị phân, Euler tour) | `tree` | T2 |
| TAL-35 | `TreeDP` | Quy hoạch động trên cây | `tree` | T2 |
| TAL-36 | `TwoSAT` | Bài toán 2-SAT bằng SCC | `clauses` | T3 |
| TAL-37 | `ShortestPathCompare` | So sánh các thuật toán đường đi ngắn nhất | `graph` | T1 |
| TAL-38 | `GraphColoringAlg` | Tô màu tham lam, backtracking | `graph` | T2 |
| TAL-39 | `CycleDetection` | Phát hiện chu trình (có hướng, vô hướng) | `graph` | T1 |
| TAL-40 | `PageRankViz` | PageRank, lặp lũy thừa | `graph` | T2 |
| TAL-41 | `TravelingSalesman` | TSP: vét cạn, láng giềng gần nhất, 2-opt | `points` | T2 |
| TAL-42 | `MazeSolvers` | Mê cung: sinh, giải (DFS, BFS, A*) | `maze` | T1 |

### 8.3 Quy hoạch động, tham lam, chia để trị, quay lui

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TAL-50 | `RecursionTree` | Cây gọi đệ quy, trùng lặp bài toán con | `fn`, `n` | T0 |
| TAL-51 | `MemoizationViz` | Ghi nhớ, bảng bài toán con | `fn`, `n` | T0 |
| TAL-52 | `DPTable` | Bảng quy hoạch động điền từng ô, truy vết đáp án | `problem` | T0 |
| TAL-53 | `KnapsackViz` | Cái túi 0/1, đầy đủ | `items`, `W` | T0 |
| TAL-54 | `LCSViz` | Dãy con chung dài nhất | `a`, `b` | T0 |
| TAL-55 | `LISViz` | Dãy con tăng dài nhất ($O(n\log n)$) | `a` | T1 |
| TAL-56 | `EditDistance` | Khoảng cách chỉnh sửa | `a`, `b` | T1 |
| TAL-57 | `CoinChange` | Đổi tiền, đếm số cách | `coins`, `target` | T1 |
| TAL-58 | `MatrixChain` | Nhân dãy ma trận | `dims` | T2 |
| TAL-59 | `BitmaskDP` | DP trên mặt nạ bit (TSP, gán việc) | `problem` | T2 |
| TAL-60 | `DigitDP` | DP chữ số | `range`, `constraint` | T3 |
| TAL-61 | `IntervalDP` | DP trên đoạn | `problem` | T3 |
| TAL-62 | `DPOptimization` | Tối ưu DP (Knuth, CHT, chia để trị) | `kind` | T3 |
| TAL-63 | `DPFromRecursion` | Chuyển từ đệ quy sang quy hoạch động từng bước | `fn` | T1 |
| TAL-64 | `GreedyViz` | Tham lam: lựa chọn từng bước, chứng minh trao đổi | `problem` | T1 |
| TAL-65 | `ActivitySelection` | Chọn hoạt động, lịch khoảng | `intervals` | T1 |
| TAL-66 | `HuffmanViz` | Mã Huffman, xây cây | `text` | T1 |
| TAL-67 | `FractionalKnapsack` | Cái túi phân số | `items` | T2 |
| TAL-68 | `DivideConquer` | Chia để trị, định lý thợ | `problem` | T1 |
| TAL-69 | `ClosestPair` | Cặp điểm gần nhất | `points` | T2 |
| TAL-70 | `KaratsubaViz` | Nhân Karatsuba | `a`, `b` | T3 |
| TAL-71 | `FFTViz` | Biến đổi Fourier nhanh, nhân đa thức | `poly` | T3 |
| TAL-72 | `BacktrackingViz` | Quay lui: cây không gian trạng thái, cắt tỉa | `problem` | T0 |
| TAL-73 | `NQueensViz` | N quân hậu | `n` | T0 |
| TAL-74 | `SudokuSolver` | Sudoku | `grid` | T1 |
| TAL-75 | `PermutationsSubsets` | Sinh hoán vị, tập con, tổ hợp | `n`, `k` | T1 |
| TAL-76 | `BranchAndBound` | Nhánh cận | `problem` | T3 |
| TAL-77 | `TowerOfHanoiAlg` | Tháp Hà Nội đệ quy | `n` | T1 |
| TAL-78 | `MeetInTheMiddle` | Gặp nhau ở giữa | `problem` | T3 |

### 8.4 Xâu, hình học, số học và các lớp khác

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TAL-90 | `KMPViz` | KMP, bảng tiền tố | `text`, `pattern` | T1 |
| TAL-91 | `ZAlgorithm` | Thuật toán Z | `text` | T2 |
| TAL-92 | `RabinKarp` | Băm cuộn Rabin–Karp | `text`, `pattern` | T2 |
| TAL-93 | `AhoCorasick` | Aho–Corasick, nhiều mẫu | `patterns` | T3 |
| TAL-94 | `Manacher` | Xâu đối xứng dài nhất | `text` | T3 |
| TAL-95 | `SuffixArrayViz` | Mảng hậu tố, LCP | `text` | T3 |
| TAL-96 | `ConvexHullViz` | Bao lồi (Graham, Andrew, Jarvis) | `points`, `alg` | T1 |
| TAL-97 | `SweepLine` | Đường quét, cắt nhau đoạn thẳng | `segments` | T3 |
| TAL-98 | `PointInPolygon` | Điểm trong đa giác | `polygon`, `p` | T2 |
| TAL-99 | `SieveAlg` | Sàng nguyên tố (xem toán) | `n` | T1 |
| TAL-100 | `GCDEuclidAlg` | Euclid và Euclid mở rộng | `a`, `b` | T1 |
| TAL-101 | `ModularExp` | Lũy thừa nhanh theo modulo | `a`, `n`, `m` | T1 |
| TAL-102 | `MillerRabin` | Kiểm tra nguyên tố ngẫu nhiên | `n` | T3 |
| TAL-103 | `FastDoubling` | Fibonacci nhanh (ma trận, nhân đôi) | `n` | T2 |
| TAL-104 | `RandomizedAlg` | Thuật toán ngẫu nhiên: Las Vegas, Monte Carlo | `problem` | T2 |
| TAL-105 | `ReservoirSampling` | Lấy mẫu hồ chứa | `stream`, `k` | T3 |
| TAL-106 | `ApproximationAlg` | Thuật toán xấp xỉ (vertex cover, TSP) | `problem` | T3 |
| TAL-107 | `OnlineAlg` | Thuật toán trực tuyến, tỷ lệ cạnh tranh | `problem` | T3 |
| TAL-108 | `StreamingAlg` | Thuật toán dòng dữ liệu | `kind` | T3 |
| TAL-109 | `GameTreeSearch` | Minimax, cắt tỉa alpha–beta | `tree` | T2 |
| TAL-110 | `LifeGame` | Trò chơi Sự sống, ô tự động | `rule` | T1 |
| TAL-111 | `CompressionAlg` | LZ77, LZW, Huffman: nén từng bước | `text`, `alg` | T2 |
| TAL-112 | `DiffAlg` | Thuật toán diff (Myers) | `a`, `b` | T3 |
| TAL-113 | `ConsistentHashing` | Băm nhất quán (xem hệ thống phân tán) | `nodes` | T2 |
| TAL-114 | `ParallelAlg` | Thuật toán song song: prefix sum, map reduce (minh họa) | `kind` | T3 |
| TAL-115 | `AlgorithmPicker` | Cây quyết định chọn thuật toán cho một lớp bài | `scenario` | T2 |

---

## 9. TCX: Phân tích thuật toán

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TCX-01 | `BigOChart` | Đồ thị tăng trưởng $1,\log n,n,n\log n,n^2,2^n,n!$ | `fns[]`, `range` | T0 |
| TCX-02 | `BigOCompare` | So hai hàm, tìm điểm giao, hằng số ẩn | `f`, `g` | T1 |
| TCX-03 | `AsymptoticNotation` | $O,\Omega,\Theta,o,\omega$ có hình minh họa định nghĩa | `notation` | T0 |
| TCX-04 | `LoopAnalysis` | Đếm số phép toán của vòng lặp lồng nhau từng bước | `code` | T0 |
| TCX-05 | `RecurrenceSolver` | Giải hệ thức truy hồi (thế, cây, định lý thợ) | `rec` | T1 |
| TCX-06 | `MasterTheorem` | Máy tính định lý thợ, ba trường hợp | `a`, `b`, `f` | T1 |
| TCX-07 | `RecursionTreeCost` | Cây đệ quy với chi phí từng tầng | `rec` | T1 |
| TCX-08 | `AmortizedAnalysis` | Phân tích khấu hao (gộp, kế toán, thế năng) | `ds`, `ops` | T2 |
| TCX-09 | `EmpiricalComplexity` | Đo thực nghiệm, vẽ log–log, ước lượng bậc | `fn`, `sizes` | T1 |
| TCX-10 | `SpaceComplexity` | Phân tích bộ nhớ, đệ quy ngăn xếp | `code` | T1 |
| TCX-11 | `BestAvgWorst` | Ba trường hợp, phân bố đầu vào | `alg` | T1 |
| TCX-12 | `LoopInvariantProof` | Khung chứng minh đúng đắn bằng bất biến vòng lặp | `init`, `maint`, `term` | T1 |
| TCX-13 | `TerminationProof` | Chứng minh dừng bằng hàm giảm | `measure` | T2 |
| TCX-14 | `CorrectnessProof` | Khung chứng minh thuật toán đúng | `claim` | T1 |
| TCX-15 | `GreedyExchange` | Khung chứng minh tham lam bằng đối số trao đổi | `problem` | T2 |
| TCX-16 | `InductionOnAlgorithm` | Quy nạp cho thuật toán đệ quy | `alg` | T2 |
| TCX-17 | `LowerBound` | Cận dưới, đối số kẻ thù | `problem` | T3 |
| TCX-18 | `CacheEffects` | Ảnh hưởng bộ nhớ đệm lên thời gian chạy thực tế | `access` | T2 |
| TCX-19 | `ConstantFactor` | Khi hằng số quan trọng hơn bậc (so sánh thực đo) | `algs[]` | T2 |
| TCX-20 | `ProbabilisticAnalysis` | Phân tích ngẫu nhiên, kỳ vọng số bước | `alg` | T3 |
| TCX-21 | `InputSizeBudget` | Bảng: $n$ tối đa theo độ phức tạp và giới hạn thời gian | `limit` | T1 |
| TCX-22 | `ReductionViz` | Quy dẫn giữa bài toán, minh họa | `A`, `B` | T3 |
| TCX-23 | `NPReductionChain` | Chuỗi quy dẫn SAT, 3-SAT, Clique, VC | `chain` | T3 |
| TCX-24 | `ComplexityClassMap` | Sơ đồ các lớp P, NP, co-NP, PSPACE | `highlight` | T2 |

---

## 10. TPL: Ngôn ngữ lập trình

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TPL-01 | `SyntaxTour` | Tour cú pháp cơ bản của một ngôn ngữ | `lang` | T0 |
| TPL-02 | `LanguageCompare` | So sánh cùng chương trình ở nhiều ngôn ngữ | `langs[]`, `task` | T1 |
| TPL-03 | `VariablesTypes` | Biến, kiểu dữ liệu, ép kiểu | `lang` | T0 |
| TPL-04 | `TypeSystemMap` | Kiểu tĩnh, động, mạnh, yếu: bản đồ ngôn ngữ | `langs` | T2 |
| TPL-05 | `TypeInference` | Suy luận kiểu từng bước | `expr` | T3 |
| TPL-06 | `ValueVsReference` | Truyền giá trị, tham chiếu, sao chép nông và sâu | `lang` | T0 |
| TPL-07 | `StackHeapViz` | Ngăn xếp, heap, đời sống đối tượng | `code`, `lang` | T0 |
| TPL-08 | `PointerViz` | Con trỏ, địa chỉ, số học con trỏ (C, C++) | `code` | T0 |
| TPL-09 | `ScopeViz` | Phạm vi biến, che khuất, vòng đời | `code` | T1 |
| TPL-10 | `ClosureViz` | Closure, môi trường được bắt | `code` | T1 |
| TPL-11 | `GarbageCollectorViz` | Thu gom rác: đếm tham chiếu, đánh dấu và quét | `algorithm`, `heap` | T2 |
| TPL-12 | `RustOwnership` | Quyền sở hữu, mượn, vòng đời (Rust) | `code` | T2 |
| TPL-13 | `ControlFlow` | If, vòng lặp, rẽ nhánh, quan hệ với lưu đồ | `code` | T0 |
| TPL-14 | `FunctionsViz` | Hàm, tham số, giá trị trả về, ngăn xếp gọi | `code` | T0 |
| TPL-15 | `RecursionViz` | Đệ quy: ngăn xếp, trường hợp cơ sở | `fn`, `n` | T0 |
| TPL-16 | `OOPViz` | Lớp, đối tượng, kế thừa, đa hình (sơ đồ và mã) | `classes` | T1 |
| TPL-17 | `VTableViz` | Bảng hàm ảo, gọi động | `classes` | T3 |
| TPL-18 | `PrototypeChain` | Chuỗi nguyên mẫu JavaScript | `objects` | T2 |
| TPL-19 | `FunctionalViz` | map, filter, reduce từng phần tử | `data`, `fn` | T1 |
| TPL-20 | `Immutability` | Bất biến, hàm thuần | `lang` | T2 |
| TPL-21 | `PatternMatching` | So khớp mẫu | `lang`, `cases` | T2 |
| TPL-22 | `ErrorHandling` | Ngoại lệ, giá trị lỗi, Result, Option | `lang` | T1 |
| TPL-23 | `Generics` | Kiểu tổng quát, ràng buộc | `lang` | T2 |
| TPL-24 | `Modules` | Module, gói, phụ thuộc, import | `lang` | T1 |
| TPL-25 | `IteratorGenerator` | Iterator, generator, đánh giá lười | `code` | T2 |
| TPL-26 | `EventLoopViz` | Vòng lặp sự kiện, hàng đợi vi tác vụ, vĩ tác vụ | `code` | T1 |
| TPL-27 | `AsyncAwait` | Bất đồng bộ: Promise, async, await, so sánh đồng bộ | `code` | T1 |
| TPL-28 | `ThreadsViz` | Luồng, chia sẻ bộ nhớ, tranh chấp | `code` | T2 |
| TPL-29 | `GoroutinesChannels` | Goroutine và kênh (Go), mô hình CSP | `code` | T3 |
| TPL-30 | `ActorModel` | Mô hình actor | `system` | T3 |
| TPL-31 | `RegexTester` | Thử biểu thức chính quy, tô khớp, nhóm bắt | `pattern`, `text` | T1 |
| TPL-32 | `UnicodeViewer` | Mã điểm Unicode, UTF-8, UTF-16 | `text` | T1 |
| TPL-33 | `NumberRepresentationLang` | Số nguyên, tràn số, số thực trong ngôn ngữ cụ thể | `lang` | T1 |
| TPL-34 | `StringInternals` | Xâu bất biến, nối xâu và hiệu năng | `lang` | T2 |
| TPL-35 | `StdLibRef` | Tra cứu thư viện chuẩn | `lang`, `module` | T1 |
| TPL-36 | `Macros` | Macro, mở rộng macro | `lang`, `code` | T3 |
| TPL-37 | `Metaprogramming` | Phản chiếu, decorator, siêu lập trình | `lang` | T3 |
| TPL-38 | `StyleGuide` | Quy ước đặt tên và phong cách mã | `lang` | T1 |
| TPL-39 | `BuildToolchain` | Quy trình biên dịch, liên kết, chạy (C, Java…) | `lang` | T1 |
| TPL-40 | `PythonSpecials` | Đặc thù Python: list comprehension, slicing, GIL | `topic` | T1 |
| TPL-41 | `CppSpecials` | Đặc thù C++: STL, RAII, template | `topic` | T1 |
| TPL-42 | `JavaSpecials` | Đặc thù Java: JVM, bộ sưu tập, stream | `topic` | T2 |
| TPL-43 | `JSSpecials` | Đặc thù JavaScript: hoisting, this, bất đồng bộ | `topic` | T1 |
| TPL-44 | `SQLvsOthers` | So sánh khai báo và mệnh lệnh | `task` | T3 |
| TPL-45 | `ParadigmMap` | Bản đồ mô thức: mệnh lệnh, hướng đối tượng, hàm, logic | `highlight` | T2 |
| TPL-46 | `LanguageGenealogy` | Cây phả hệ ngôn ngữ lập trình | `from` | T3 |

---

## 11. TAR: Kiến trúc máy tính và điện tử số

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TAR-01 | `BaseConverter` | Đổi cơ số 2, 8, 10, 16, từng bước | `n`, `base` | T0 |
| TAR-02 | `TwosComplement` | Số bù hai, phép cộng trừ, tràn số | `bits`, `n` | T0 |
| TAR-03 | `IEEE754Viz` | Số thực dấu phẩy động: dấu, mũ, định trị | `x`, `bits` | T0 |
| TAR-04 | `FloatingPointError` | Sai số làm tròn, $0.1+0.2$ | `expr` | T1 |
| TAR-05 | `Endianness` | Thứ tự byte lớn, nhỏ | `value` | T1 |
| TAR-06 | `BitManipulation` | Thao tác bit (AND, OR, XOR, dịch), mẹo | `a`, `b`, `op` | T0 |
| TAR-07 | `CharacterEncoding` | ASCII, Unicode, mã hóa ký tự | `text` | T1 |
| TAR-08 | `LogicGatesSim` | Mạch cổng logic kéo thả | `circuit` | T0 |
| TAR-09 | `TruthTableCircuit` | Bảng chân trị của mạch | `circuit` | T0 |
| TAR-10 | `BooleanSimplify` | Rút gọn biểu thức Boole, Karnaugh | `expr` | T1 |
| TAR-11 | `AdderCircuit` | Bộ cộng nửa, đầy đủ, nối tiếp, lookahead | `bits` | T1 |
| TAR-12 | `ALUViz` | Khối số học và logic | `op` | T2 |
| TAR-13 | `MuxDecoder` | Bộ dồn kênh, giải mã | `n` | T2 |
| TAR-14 | `FlipFlops` | Chốt, flip-flop SR, D, JK, T, giản đồ thời gian | `type` | T1 |
| TAR-15 | `RegistersCounters` | Thanh ghi, bộ đếm | `bits` | T2 |
| TAR-16 | `FSMDesign` | Thiết kế máy trạng thái hữu hạn | `states` | T2 |
| TAR-17 | `ToyCPU` | CPU mô phỏng đơn giản, chu kỳ nạp, giải mã, thực thi | `program` | T1 |
| TAR-18 | `AssemblyStepper` | Chạy từng lệnh assembly (RISC-V, ARM, x86 rút gọn) | `isa`, `code` | T2 |
| TAR-19 | `InstructionEncoding` | Mã hóa lệnh, các trường bit | `isa`, `instr` | T2 |
| TAR-20 | `AddressingModes` | Các chế độ định địa chỉ | `isa` | T2 |
| TAR-21 | `PipelineViz` | Đường ống, giản đồ thời gian, xung đột | `program` | T2 |
| TAR-22 | `HazardsViz` | Xung đột dữ liệu, điều khiển, chuyển tiếp | `program` | T3 |
| TAR-23 | `BranchPredictor` | Bộ dự đoán rẽ nhánh | `pattern` | T3 |
| TAR-24 | `CacheSimulator` | Bộ nhớ đệm: ánh xạ trực tiếp, kết hợp tập, tỉ lệ trúng | `config`, `trace` | T1 |
| TAR-25 | `MemoryHierarchy` | Phân cấp bộ nhớ, độ trễ, dung lượng | | T1 |
| TAR-26 | `VirtualMemoryViz` | Bộ nhớ ảo, bảng trang, TLB | `config`, `access` | T2 |
| TAR-27 | `StructPadding` | Căn lề, kích thước struct | `fields` | T2 |
| TAR-28 | `StackFrameViz` | Khung ngăn xếp, địa chỉ trả về, tham số | `code` | T2 |
| TAR-29 | `InterruptsIO` | Ngắt, DMA, vào ra | `scenario` | T3 |
| TAR-30 | `BusViz` | Bus, giao thức bus | `system` | T3 |
| TAR-31 | `SIMDViz` | SIMD, vector hóa | `op` | T3 |
| TAR-32 | `GPUArchitecture` | Kiến trúc GPU, warp, bộ nhớ | `model` | T3 |
| TAR-33 | `AmdahlLaw` | Định luật Amdahl, tăng tốc tối đa | `p`, `n` | T1 |
| TAR-34 | `PerformanceMetrics` | CPI, tần số, MIPS, thời gian CPU | `params` | T2 |
| TAR-35 | `StorageDevices` | HDD, SSD, RAID, độ bền | `device` | T2 |
| TAR-36 | `RAIDViz` | Các mức RAID | `level` | T2 |
| TAR-37 | `FPGAIntro` | Giới thiệu FPGA, bảng tra LUT | | T3 |
| TAR-38 | `CPUComparison` | Bảng so sánh các kiến trúc CPU | `cpus[]` | T3 |
| TAR-39 | `ParityECC` | Bit chẵn lẻ, mã Hamming sửa lỗi | `data` | T2 |
| TAR-40 | `NumberSystemsHistory` | Các hệ đếm trong lịch sử | | T3 |
| TAR-41 | `MemoryMapViz` | Bản đồ bộ nhớ của tiến trình | `layout` | T2 |
| TAR-42 | `ComputerAnatomy` | Các thành phần máy tính (phổ thông), hình ảnh | `parts` | T1 |
| TAR-43 | `PowerConsumption` | Năng lượng và nhiệt trong chip | `params` | T3 |

---

## 12. TOS: Hệ điều hành

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TOS-01 | `OSOverview` | Vai trò hệ điều hành, các lớp | | T0 |
| TOS-02 | `ProcessStates` | Trạng thái tiến trình, chuyển trạng thái | `events` | T0 |
| TOS-03 | `ProcessVsThread` | So sánh tiến trình và luồng | | T1 |
| TOS-04 | `SchedulerViz` | Lập lịch CPU: FCFS, SJF, RR, ưu tiên, MLFQ | `algo`, `jobs` | T0 |
| TOS-05 | `GanttChart` | Biểu đồ Gantt, thời gian chờ, hoàn thành | `schedule` | T0 |
| TOS-06 | `RaceCondition` | Tranh chấp dữ liệu, kết quả không xác định | `code` | T1 |
| TOS-07 | `MutexSemaphore` | Khóa, semaphore, monitor | `scenario` | T1 |
| TOS-08 | `ProducerConsumer` | Nhà sản xuất, người tiêu thụ | `buffer` | T1 |
| TOS-09 | `DiningPhilosophers` | Triết gia ăn tối | `n`, `strategy` | T1 |
| TOS-10 | `ReadersWriters` | Bài toán người đọc, người ghi | `policy` | T3 |
| TOS-11 | `DeadlockViz` | Bế tắc, đồ thị cấp phát tài nguyên | `graph` | T1 |
| TOS-12 | `BankersAlgorithm` | Thuật toán nhà băng | `state` | T2 |
| TOS-13 | `PagingViz` | Phân trang, bảng trang | `config` | T1 |
| TOS-14 | `SegmentationViz` | Phân đoạn | `config` | T2 |
| TOS-15 | `PageReplacement` | FIFO, LRU, tối ưu, đồng hồ | `algo`, `refs` | T1 |
| TOS-16 | `MemoryAllocation` | Cấp phát: first fit, best fit, phân mảnh | `algo`, `requests` | T2 |
| TOS-17 | `FileSystemViz` | Hệ tập tin, inode, khối, FAT | `type` | T2 |
| TOS-18 | `DirectoryTree` | Cây thư mục, đường dẫn tuyệt đối và tương đối | `tree` | T0 |
| TOS-19 | `DiskScheduling` | Lập lịch đĩa (FCFS, SSTF, SCAN) | `algo`, `requests` | T2 |
| TOS-20 | `SystemCalls` | Lời gọi hệ thống, ranh giới người dùng và nhân | `call` | T1 |
| TOS-21 | `StraceViz` | Vết lời gọi hệ thống của một lệnh | `trace` | T3 |
| TOS-22 | `ShellBasics` | Lệnh shell cơ bản, đường ống, chuyển hướng | `commands` | T0 |
| TOS-23 | `PipesRedirect` | Đường ống, chuyển hướng minh họa luồng dữ liệu | `command` | T1 |
| TOS-24 | `PermissionsCalc` | Quyền tập tin, chmod, bát phân | `mode` | T1 |
| TOS-25 | `SignalsIPC` | Tín hiệu, IPC: pipe, socket, bộ nhớ chia sẻ | `kind` | T2 |
| TOS-26 | `BootProcess` | Quá trình khởi động | | T2 |
| TOS-27 | `VirtualizationViz` | Máy ảo, container, so sánh | | T2 |
| TOS-28 | `ContainerLayers` | Các lớp container, namespace, cgroup | | T3 |
| TOS-29 | `KernelModes` | Chế độ nhân, người dùng, bảo vệ | | T2 |
| TOS-30 | `ForkExec` | fork, exec, wait: cây tiến trình | `code` | T1 |
| TOS-31 | `ContextSwitch` | Chuyển ngữ cảnh, chi phí | | T2 |
| TOS-32 | `OSComparison` | So sánh Windows, Linux, macOS, Android | `os[]` | T2 |
| TOS-33 | `TaskManagerSim` | Trình quản lý tác vụ, đọc tài nguyên | | T2 |
| TOS-34 | `LinuxCommandRef` | Tra cứu lệnh Linux theo nhóm | `group` | T1 |
| TOS-35 | `EnvironmentVars` | Biến môi trường, PATH | `shell` | T2 |

---

## 13. TNW: Mạng máy tính

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TNW-01 | `LayerModels` | Mô hình OSI, TCP/IP, chức năng từng tầng | `model` | T0 |
| TNW-02 | `Encapsulation` | Đóng gói dữ liệu qua các tầng, header | `message` | T0 |
| TNW-03 | `PacketJourney` | Hành trình gói tin từ máy tới máy | `topology` | T1 |
| TNW-04 | `NetworkTopology` | Các mô hình mạng: bus, sao, vòng, lưới | `type` | T0 |
| TNW-05 | `TopologyEditor` | Trình dựng mạng kéo thả, thử ping | `devices` | T2 |
| TNW-06 | `EthernetARP` | Khung Ethernet, địa chỉ MAC, ARP | `scenario` | T1 |
| TNW-07 | `IPAddressing` | Địa chỉ IPv4, lớp, riêng tư và công cộng | `ip` | T0 |
| TNW-08 | `SubnetCalculator` | Chia mạng con, CIDR, mặt nạ, địa chỉ quảng bá | `cidr` | T0 |
| TNW-09 | `IPv6Intro` | Địa chỉ IPv6, rút gọn | `ip` | T2 |
| TNW-10 | `RoutingViz` | Định tuyến: bảng định tuyến, RIP, OSPF | `network` | T1 |
| TNW-11 | `BGPIntro` | Giới thiệu BGP, hệ tự trị | `as[]` | T3 |
| TNW-12 | `NATViz` | NAT, ánh xạ cổng | `topology` | T1 |
| TNW-13 | `DHCPFlow` | Quá trình DHCP: Discover, Offer, Request, Ack | | T1 |
| TNW-14 | `DNSResolution` | Phân giải tên miền từng bước (gốc, TLD, máy chủ có thẩm quyền) | `domain` | T0 |
| TNW-15 | `TCPHandshake` | Bắt tay ba bước, đóng kết nối | `scenario` | T0 |
| TNW-16 | `TCPReliability` | Số thứ tự, ACK, cửa sổ trượt, truyền lại | `loss` | T1 |
| TNW-17 | `CongestionControl` | Điều khiển tắc nghẽn (slow start, Reno, CUBIC), đồ thị cwnd | `algo` | T2 |
| TNW-18 | `TCPvsUDP` | So sánh hai giao thức, khi nào dùng | | T0 |
| TNW-19 | `PortsSockets` | Cổng, socket, ghép kênh | | T1 |
| TNW-20 | `HTTPViz` | Yêu cầu và phản hồi HTTP, mã trạng thái, tiêu đề | `request` | T0 |
| TNW-21 | `HTTPVersions` | HTTP/1.1, 2, 3, ghép kênh luồng | | T2 |
| TNW-22 | `TLSHandshake` | Bắt tay TLS, chứng chỉ, khóa phiên | | T1 |
| TNW-23 | `WebSocketFlow` | WebSocket và so sánh với polling | | T2 |
| TNW-24 | `RESTvsGraphQL` | So sánh kiểu API, ví dụ truy vấn | `example` | T2 |
| TNW-25 | `CDNViz` | CDN, bộ nhớ đệm biên | | T2 |
| TNW-26 | `LoadBalancerViz` | Cân bằng tải, thuật toán | `algo` | T2 |
| TNW-27 | `PacketCaptureViewer` | Trình xem gói tin kiểu Wireshark (mẫu) | `capture` | T2 |
| TNW-28 | `LatencyBandwidth` | Độ trễ, băng thông, tích BDP | `params` | T1 |
| TNW-29 | `EmailProtocols` | SMTP, IMAP, POP3 | | T2 |
| TNW-30 | `WirelessBasics` | Wi-Fi, kênh, nhiễu, di động | | T2 |
| TNW-31 | `VPNTunnel` | VPN, đường hầm | | T2 |
| TNW-32 | `FirewallRules` | Bộ lọc gói, quy tắc tường lửa | `rules` | T2 |
| TNW-33 | `ProxyViz` | Proxy xuôi, ngược | | T2 |
| TNW-34 | `TracerouteViz` | Truy vết đường đi, TTL | `path` | T1 |
| TNW-35 | `PingTool` | Mô phỏng ping, mất gói | `loss`, `rtt` | T1 |
| TNW-36 | `NetworkSimulator` | Mô phỏng mạng nhỏ (độ trễ, mất gói) | `config` | T3 |
| TNW-37 | `P2PViz` | Mạng ngang hàng, DHT | | T3 |
| TNW-38 | `QoSViz` | Chất lượng dịch vụ, hàng đợi gói | | T3 |
| TNW-39 | `NetworkCommands` | Tra cứu lệnh mạng (ip, ping, dig, curl) | | T1 |
| TNW-40 | `InternetStructure` | Cấu trúc Internet: ISP, IXP, cáp biển | | T2 |
| TNW-41 | `IoTBasics` | Internet vạn vật, giao thức nhẹ (MQTT) | | T3 |
| TNW-42 | `HomeNetwork` | Mạng gia đình (phổ thông): modem, router, Wi-Fi | | T0 |

---

## 14. TDB: Cơ sở dữ liệu

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TDB-01 | `ERModeling` | Mô hình thực thể quan hệ, kiểu liên kết, bản số | `entities`, `rels` | T0 |
| TDB-02 | `RelationalModel` | Bảng, khóa chính, khóa ngoại, ràng buộc | `schema` | T0 |
| TDB-03 | `ERToSchema` | Chuyển ER sang lược đồ quan hệ từng bước | `model` | T1 |
| TDB-04 | `SQLCellDB` | Ô SQL với cơ sở dữ liệu mẫu, kết quả bảng | `db`, `query` | T0 |
| TDB-05 | `SQLQueryBuilder` | Dựng truy vấn bằng khối, xem SQL sinh ra | `schema` | T2 |
| TDB-06 | `SelectExplain` | Thứ tự thực thi logic của SELECT (FROM, WHERE, GROUP, HAVING…) | `query` | T0 |
| TDB-07 | `JoinViz` | Các loại JOIN: Venn và bảng kết quả | `type`, `tables` | T0 |
| TDB-08 | `GroupByViz` | GROUP BY, hàm tổng hợp từng bước | `query` | T1 |
| TDB-09 | `SubqueryViz` | Truy vấn con, CTE, truy vấn đệ quy | `query` | T2 |
| TDB-10 | `WindowFunctions` | Hàm cửa sổ, phân vùng, khung | `query` | T2 |
| TDB-11 | `RelationalAlgebra` | Phép toán đại số quan hệ, bộ ước lượng | `expr` | T2 |
| TDB-12 | `Normalization` | Chuẩn hóa 1NF đến BCNF từng bước, dị thường | `schema`, `fds` | T1 |
| TDB-13 | `FDCalculator` | Phụ thuộc hàm, bao đóng, khóa ứng viên | `fds` | T2 |
| TDB-14 | `IndexViz` | Chỉ mục B+ cây, khi nào dùng, chi phí | `table`, `index` | T1 |
| TDB-15 | `QueryPlanViz` | Kế hoạch thực thi (EXPLAIN), chi phí | `plan` | T2 |
| TDB-16 | `QueryOptimizer` | Tối ưu truy vấn: đẩy chọn xuống, thứ tự join | `query` | T3 |
| TDB-17 | `TransactionsACID` | Giao dịch, ACID, commit, rollback | `scenario` | T1 |
| TDB-18 | `IsolationAnomalies` | Mức cô lập, đọc bẩn, không lặp lại, bóng ma | `level`, `schedule` | T2 |
| TDB-19 | `LockingViz` | Khóa, bế tắc trong CSDL | `schedule` | T2 |
| TDB-20 | `MVCCViz` | Điều khiển đa phiên bản | `scenario` | T3 |
| TDB-21 | `WALRecovery` | Nhật ký ghi trước, phục hồi sau sự cố | `log` | T3 |
| TDB-22 | `NoSQLTypes` | Khóa–giá trị, tài liệu, cột, đồ thị | `type` | T1 |
| TDB-23 | `DocumentModel` | Mô hình tài liệu (JSON), nhúng và tham chiếu | `data` | T2 |
| TDB-24 | `GraphDB` | CSDL đồ thị, truy vấn mẫu | `graph`, `query` | T3 |
| TDB-25 | `CAPTheorem` | Định lý CAP, các lựa chọn | | T2 |
| TDB-26 | `ReplicationSharding` | Sao chép, phân mảnh dữ liệu | `config` | T2 |
| TDB-27 | `SQLInjectionSafe` | SQL injection trong hộp cát, chống bằng tham số hóa | | T2 |
| TDB-28 | `SchemaDesigner` | Trình thiết kế lược đồ kéo thả | | T3 |
| TDB-29 | `OLAPCube` | Khối OLAP, xoay, khoan sâu | `cube` | T3 |
| TDB-30 | `DataWarehouse` | Kho dữ liệu, lược đồ sao, bông tuyết | | T3 |
| TDB-31 | `TimeSeriesDB` | CSDL chuỗi thời gian | | T3 |
| TDB-32 | `VectorDB` | CSDL vector, tìm láng giềng gần | | T3 |
| TDB-33 | `SQLDialects` | So sánh phương ngữ SQL (SQLite, Postgres, MySQL) | `topic` | T2 |
| TDB-34 | `ORMVsSQL` | ORM và SQL thô: so sánh | | T3 |
| TDB-35 | `DataIntegrity` | Ràng buộc toàn vẹn, kiểm tra, khóa | | T1 |
| TDB-36 | `SpreadsheetVsDB` | Bảng tính và CSDL: khi nào chuyển | | T1 |
| TDB-37 | `BackupRestore` | Sao lưu, phục hồi, chiến lược | | T2 |
| TDB-38 | `SampleDatabases` | Bộ CSDL mẫu cho bài tập (cửa hàng, trường học) | `db` | T0 |

---

## 15. TCP: Biên dịch và lý thuyết ngôn ngữ

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TCP-01 | `CompilerPipeline` | Các giai đoạn: lexer, parser, ngữ nghĩa, IR, tối ưu, sinh mã | | T0 |
| TCP-02 | `LexerViz` | Phân tích từ vựng, token | `source` | T1 |
| TCP-03 | `RegexToAutomata` | Biểu thức chính quy sang NFA sang DFA từng bước | `regex` | T1 |
| TCP-04 | `DFAMinimize` | Tối thiểu hóa DFA | `dfa` | T2 |
| TCP-05 | `GrammarTools` | Văn phạm phi ngữ cảnh, dẫn xuất, nhập nhằng | `grammar` | T1 |
| TCP-06 | `ParseTreeViz` | Cây phân tích cú pháp và cây cú pháp trừu tượng | `source`, `grammar` | T0 |
| TCP-07 | `LLParserViz` | Phân tích LL(1), bảng phân tích, FIRST và FOLLOW | `grammar` | T2 |
| TCP-08 | `LRParserViz` | Phân tích LR, ngăn xếp, hành động | `grammar` | T3 |
| TCP-09 | `PrecedenceParsing` | Độ ưu tiên toán tử, Pratt | `expr` | T2 |
| TCP-10 | `ASTViewer` | Xem AST của mã thật | `lang`, `code` | T1 |
| TCP-11 | `SymbolTable` | Bảng ký hiệu, phạm vi | `code` | T2 |
| TCP-12 | `TypeChecker` | Kiểm tra kiểu từng bước | `expr` | T2 |
| TCP-13 | `IRViz` | Mã trung gian ba địa chỉ, SSA | `code` | T2 |
| TCP-14 | `ControlFlowGraph` | Đồ thị luồng điều khiển, khối cơ bản | `code` | T2 |
| TCP-15 | `OptimizationPasses` | Gấp hằng, loại bỏ mã chết, nội tuyến, vòng lặp | `code`, `passes` | T2 |
| TCP-16 | `RegisterAllocation` | Cấp phát thanh ghi bằng tô màu đồ thị | `code` | T3 |
| TCP-17 | `CodeGeneration` | Sinh mã máy, assembly | `ir`, `target` | T3 |
| TCP-18 | `BytecodeVM` | Máy ảo ngăn xếp, bytecode từng lệnh | `program` | T2 |
| TCP-19 | `InterpreterViz` | Trình thông dịch, đánh giá biểu thức | `source` | T2 |
| TCP-20 | `LinkerLoader` | Liên kết, nạp, bảng tái định vị | | T3 |
| TCP-21 | `JITViz` | Biên dịch JIT, tối ưu theo thực thi | | T3 |
| TCP-22 | `LambdaCalculus` | Rút gọn phép tính lambda từng bước | `term` | T3 |
| TCP-23 | `OperationalSemantics` | Ngữ nghĩa thao tác, cây suy dẫn | `rules` | T3 |
| TCP-24 | `PushdownAutomaton` | Ôtômát đẩy xuống | `pda` | T3 |
| TCP-25 | `ChomskyHierarchy` | Phân cấp Chomsky, ngôn ngữ nhận bởi từng mô hình | | T2 |
| TCP-26 | `MiniCompiler` | Trình biên dịch nhỏ qua các bước (dự án) | | T3 |
| TCP-27 | `TypeTheoryIntro` | Nhập môn lý thuyết kiểu | | T3 |
| TCP-28 | `DSLBuilder` | Xây ngôn ngữ chuyên biệt nhỏ | | T3 |
| TCP-29 | `SyntaxHighlightWhy` | Cách tô sáng cú pháp hoạt động | | T3 |
| TCP-30 | `GarbageCollectionAlgo` | Thuật toán thu gom rác (xem TPL) | `algo` | T3 |

---

## 16. TTH: Lý thuyết tính toán

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TTH-01 | `DFASim` | Ôtômát hữu hạn đơn định, chạy trên xâu | `dfa`, `input` | T0 |
| TTH-02 | `NFASim` | Ôtômát không đơn định, các nhánh đồng thời | `nfa`, `input` | T1 |
| TTH-03 | `RegexAutomata` | Tương đương biểu thức chính quy và ôtômát | `regex` | T1 |
| TTH-04 | `PumpingLemma` | Bổ đề bơm, trò chơi với đối thủ | `language` | T3 |
| TTH-05 | `TuringMachineSim` | Máy Turing: băng, đầu đọc, bảng chuyển | `machine`, `input` | T0 |
| TTH-06 | `TMExamples` | Các máy Turing mẫu (cộng, đối xứng, nhân đôi) | `which` | T1 |
| TTH-07 | `UniversalTM` | Máy Turing phổ dụng (minh họa) | | T3 |
| TTH-08 | `HaltingProof` | Chứng minh bài toán dừng bằng đường chéo | | T2 |
| TTH-09 | `Decidability` | Quyết định được, nửa quyết định được, bản đồ | | T2 |
| TTH-10 | `ChurchTuring` | Luận đề Church–Turing, các mô hình tương đương | | T2 |
| TTH-11 | `ReductionsDemo` | Quy dẫn: ánh xạ đầu vào, giữ đáp án | `A`, `B` | T2 |
| TTH-12 | `PvsNP` | Bản đồ P, NP, NP-đầy đủ, NP-khó | | T1 |
| TTH-13 | `SATViz` | SAT: bảng gán trị, DPLL từng bước | `cnf` | T2 |
| TTH-14 | `CookLevin` | Cook–Levin (phác thảo trực quan) | | T3 |
| TTH-15 | `NPCompleteExamples` | Clique, đỉnh phủ, TSP, cái túi: quy dẫn trực quan | `problem` | T2 |
| TTH-16 | `CircuitModels` | Mạch Boole, độ phức tạp mạch | | T3 |
| TTH-17 | `RandomizedClasses` | RP, BPP, ZPP | | T3 |
| TTH-18 | `ApproxHardness` | Xấp xỉ và độ khó xấp xỉ | | T3 |
| TTH-19 | `ParameterizedComplexity` | Độ phức tạp tham số, FPT | | T3 |
| TTH-20 | `KolmogorovComplexity` | Độ phức tạp Kolmogorov (minh họa nén) | `string` | T3 |
| TTH-21 | `CellularAutomataTheory` | Ô tự động, luật 110 phổ dụng | `rule` | T2 |
| TTH-22 | `LambdaTheory` | Phép tính lambda và tính toán | `term` | T3 |
| TTH-23 | `QuantumBasics` | Qubit, cổng, đo lường, chồng chất | `circuit` | T2 |
| TTH-24 | `GroverShor` | Grover, Shor (phác thảo, mô phỏng nhỏ) | `n` | T3 |
| TTH-25 | `InformationTheory` | Entropy, nén, dung lượng kênh | `dist` | T2 |
| TTH-26 | `UndecidableTilings` | Lát gạch Wang, bài toán không quyết định được | | T3 |
| TTH-27 | `PostCorrespondence` | Bài toán tương ứng Post | | T3 |
| TTH-28 | `CommunicationComplexity` | Độ phức tạp giao tiếp | | T3 |
| TTH-29 | `ComplexityZoo` | Bản đồ các lớp độ phức tạp | | T3 |
| TTH-30 | `ProofOfComputation` | Chứng minh bằng mô phỏng tính toán | | T3 |

---

## 17. TWB: Phát triển web

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TWB-01 | `HTMLCSSJSEditor` | Trình soạn HTML, CSS, JS với xem trực tiếp | `files` | T0 |
| TWB-02 | `DOMTreeViz` | Cây DOM, chọn phần tử, sửa thuộc tính | `html` | T0 |
| TWB-03 | `BoxModel` | Mô hình hộp CSS: margin, border, padding | `values` | T0 |
| TWB-04 | `FlexboxPlayground` | Thử Flexbox, hiển thị thuộc tính sinh ra | | T1 |
| TWB-05 | `GridPlayground` | Thử CSS Grid | | T1 |
| TWB-06 | `SpecificityCalc` | Tính độ ưu tiên bộ chọn | `selectors` | T1 |
| TWB-07 | `CSSCascade` | Thác CSS, kế thừa, thứ tự | | T1 |
| TWB-08 | `ResponsiveViewer` | Xem ở nhiều kích thước màn hình | `html`, `breakpoints` | T1 |
| TWB-09 | `MediaQueries` | Truy vấn media, điểm ngắt | | T1 |
| TWB-10 | `RenderingPipeline` | Quy trình trình duyệt vẽ trang: phân tích, bố cục, vẽ, ghép | | T1 |
| TWB-11 | `BrowserEventLoop` | Vòng lặp sự kiện và vẽ lại | | T2 |
| TWB-12 | `EventBubbling` | Nổi bọt, bắt sự kiện, ủy quyền | `html` | T1 |
| TWB-13 | `FetchDemo` | Gọi API giả, trạng thái đang tải, lỗi | `endpoint` | T1 |
| TWB-14 | `APITester` | Thử REST API giả: phương thức, tiêu đề, thân | `mock` | T1 |
| TWB-15 | `JWTDecoder` | Giải mã JWT, các phần header, payload, chữ ký | `token` | T2 |
| TWB-16 | `AuthFlows` | OAuth 2.0, OpenID Connect, phiên, cookie | `flow` | T2 |
| TWB-17 | `CookiesSessions` | Cookie, phiên, lưu trữ cục bộ | | T1 |
| TWB-18 | `CORSExplainer` | CORS, yêu cầu preflight | | T2 |
| TWB-19 | `HTTPCaching` | Bộ nhớ đệm HTTP, ETag, Cache-Control | | T2 |
| TWB-20 | `ServiceWorker` | Service worker, ngoại tuyến | | T3 |
| TWB-21 | `WebPerformance` | Core Web Vitals, tối ưu tải | | T2 |
| TWB-22 | `AccessibilityChecker` | Kiểm tra truy cập: tương phản, nhãn, thứ tự tab | `html` | T2 |
| TWB-23 | `SEOBasics` | Thẻ meta, dữ liệu có cấu trúc | | T3 |
| TWB-24 | `ReactRenderTree` | Cây component, props, state | `app` | T2 |
| TWB-25 | `VirtualDOMDiff` | So sánh DOM ảo, cập nhật tối thiểu | | T3 |
| TWB-26 | `StateManagement` | Luồng dữ liệu, quản lý trạng thái | `pattern` | T2 |
| TWB-27 | `BundlerGraph` | Đồ thị phụ thuộc, đóng gói, tách mã | | T3 |
| TWB-28 | `SSRvsCSR` | Dựng phía máy chủ so với trình duyệt | | T2 |
| TWB-29 | `WebComponents` | Custom elements, shadow DOM | | T3 |
| TWB-30 | `WebAssemblyIntro` | WebAssembly, gọi từ JS | | T3 |
| TWB-31 | `CanvasPlayground` | Bảng Canvas 2D thử mã | | T1 |
| TWB-32 | `WebGLPlayground` | WebGL, shader (xem TGF) | | T3 |
| TWB-33 | `JSONSchemaValidator` | Kiểm tra JSON theo lược đồ | `schema`, `data` | T2 |
| TWB-34 | `OpenAPIViewer` | Xem tài liệu OpenAPI | `spec` | T3 |
| TWB-35 | `HTMLSemantics` | Thẻ HTML ngữ nghĩa và cấu trúc tài liệu | | T0 |
| TWB-36 | `FormsValidation` | Biểu mẫu, kiểm tra hợp lệ | | T1 |
| TWB-37 | `CSSAnimations` | Chuyển tiếp, hoạt ảnh, đường cong easing | | T2 |
| TWB-38 | `FrontendBackend` | Mô hình khách–chủ, các thành phần ứng dụng web | | T0 |
| TWB-39 | `RestDesign` | Thiết kế REST: tài nguyên, phương thức, mã trạng thái | | T1 |
| TWB-40 | `NodeServerDemo` | Máy chủ Node nhỏ (mô phỏng) | | T3 |
| TWB-41 | `URLAnatomy` | Cấu trúc URL: giao thức, miền, đường dẫn, truy vấn | `url` | T0 |
| TWB-42 | `HowSearchWorks` | Công cụ tìm kiếm: thu thập, lập chỉ mục, xếp hạng (phổ thông) | | T2 |
| TWB-43 | `WebStandards` | W3C, WHATWG, quy trình chuẩn | | T3 |
| TWB-44 | `BrowserDevTools` | Công cụ nhà phát triển: giới thiệu | | T1 |

---

## 18. TSE: Kỹ thuật phần mềm và công cụ

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TSE-01 | `GitGraph` | Đồ thị commit, nhánh, HEAD, trực quan | `history` | T0 |
| TSE-02 | `GitSimulator` | Mô phỏng lệnh Git (commit, branch, merge, rebase, reset) | `repo` | T0 |
| TSE-03 | `MergeVsRebase` | So sánh merge và rebase trên đồ thị | `repo` | T1 |
| TSE-04 | `ConflictResolution` | Xử lý xung đột merge từng bước | `files` | T1 |
| TSE-05 | `BranchingStrategies` | Git flow, trunk-based, chiến lược nhánh | `strategy` | T1 |
| TSE-06 | `PullRequestMock` | PR giả: diff, nhận xét, duyệt | | T2 |
| TSE-07 | `CIPipeline` | Đường ống CI/CD: build, test, deploy | `stages` | T1 |
| TSE-08 | `DockerLayers` | Lớp image, Dockerfile, bộ nhớ đệm build | `dockerfile` | T2 |
| TSE-09 | `ContainersK8s` | Container, Pod, Deployment, Service | | T3 |
| TSE-10 | `TestingPyramid` | Kim tự tháp kiểm thử (đơn vị, tích hợp, E2E) | | T0 |
| TSE-11 | `UnitTestExample` | Ví dụ kiểm thử đơn vị chạy được | `lang`, `code`, `tests` | T0 |
| TSE-12 | `TDDCycle` | Chu trình đỏ, xanh, tái cấu trúc, ví dụ tương tác | `kata` | T1 |
| TSE-13 | `MockingStubs` | Mock, stub, fake, spy | `lang` | T2 |
| TSE-14 | `CoverageViz` | Độ phủ kiểm thử, dòng chưa chạy | `report` | T2 |
| TSE-15 | `PropertyBasedTesting` | Kiểm thử theo thuộc tính, thu nhỏ phản ví dụ | `fn` | T3 |
| TSE-16 | `MutationTesting` | Kiểm thử đột biến | `code` | T3 |
| TSE-17 | `CodeReviewChecklist` | Danh sách kiểm tra review mã | `items` | T1 |
| TSE-18 | `DesignPatterns` | Mẫu thiết kế: UML, mã, ví dụ, khi nào dùng | `pattern` | T1 |
| TSE-19 | `SOLIDViz` | Năm nguyên tắc SOLID: trước và sau | `principle` | T1 |
| TSE-20 | `RefactoringCatalog` | Danh mục tái cấu trúc, trước và sau | `name` | T2 |
| TSE-21 | `CodeSmells` | Mùi mã và cách xử lý | `smell` | T1 |
| TSE-22 | `CleanCode` | Quy tắc mã sạch (tên, hàm, chú thích) | | T1 |
| TSE-23 | `ArchitectureStyles` | Phân lớp, MVC, hexagonal, kiến trúc sạch | `style` | T2 |
| TSE-24 | `MonolithVsMicroservices` | So sánh, khi nào tách | | T2 |
| TSE-25 | `EventDriven` | Kiến trúc hướng sự kiện, hàng đợi, pub/sub | | T3 |
| TSE-26 | `MessageQueueViz` | Hàng đợi thông điệp, bảo đảm giao | | T3 |
| TSE-27 | `SDLCModels` | Thác nước, xoắn ốc, Agile: so sánh | | T0 |
| TSE-28 | `ScrumBoard` | Bảng Scrum, Kanban tương tác | | T1 |
| TSE-29 | `PlanningPoker` | Ước lượng bằng planning poker | | T3 |
| TSE-30 | `RequirementsEngineering` | Yêu cầu: chức năng, phi chức năng, user story | | T1 |
| TSE-31 | `UMLDiagrams` | Tổng quan các sơ đồ UML | | T1 |
| TSE-32 | `Documentation` | Tài liệu: README, API, ADR, phong cách viết | | T1 |
| TSE-33 | `SemVerCalc` | Đánh số phiên bản ngữ nghĩa, khoảng phụ thuộc | | T2 |
| TSE-34 | `DependencyHell` | Phụ thuộc, xung đột phiên bản, khóa phiên bản | | T2 |
| TSE-35 | `LicensePicker` | Chọn giấy phép nguồn mở, so sánh | | T2 |
| TSE-36 | `LoggingObservability` | Nhật ký, số liệu, vết, giám sát | | T2 |
| TSE-37 | `DebuggingStrategies` | Chiến lược gỡ lỗi, chia đôi tìm lỗi | | T0 |
| TSE-38 | `FlameGraph` | Biểu đồ lửa, đọc hiệu năng | `profile` | T3 |
| TSE-39 | `TechnicalDebt` | Nợ kỹ thuật, ví dụ và cách đo | | T3 |
| TSE-40 | `IncidentTimeline` | Dòng thời gian sự cố | | T3 |
| TSE-41 | `DeploymentStrategies` | Blue/green, canary, rolling | | T2 |
| TSE-42 | `InfraAsCode` | Hạ tầng dạng mã (khái niệm) | | T3 |
| TSE-43 | `ConfigManagement` | Cấu hình, bí mật, biến môi trường | | T2 |
| TSE-44 | `APIDesign` | Thiết kế API, tương thích ngược | | T2 |
| TSE-45 | `ErrorBudgets` | SLO, SLA, ngân sách lỗi | | T3 |
| TSE-46 | `PerformanceTuning` | Tối ưu hiệu năng theo đo đạc | | T2 |
| TSE-47 | `TeamPractices` | Phương pháp làm việc nhóm: lập trình cặp, review | | T2 |
| TSE-48 | `ProjectEstimation` | Ước lượng, phân rã công việc | | T2 |
| TSE-49 | `SoftwareQuality` | Chất lượng: bảo trì, tin cậy, hiệu năng | | T2 |
| TSE-50 | `VersionControlBasics` | Khái niệm kiểm soát phiên bản cho người mới | | T0 |
| TSE-51 | `OpenSourceWorkflow` | Quy trình đóng góp mã nguồn mở (fork, PR) | | T2 |
| TSE-52 | `CareerLadders` | Con đường nghề nghiệp kỹ sư phần mềm | | T3 |

---

## 19. TSC: An toàn thông tin và mật mã

Mọi component trong nhóm này chỉ ở mức giáo dục: mô phỏng trong hộp cát, số nhỏ, không cung cấp mã khai thác vận hành. Mỗi mục có `SecurityNote` nhắc điều này.

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TSC-01 | `CIATriad` | Bảo mật, toàn vẹn, sẵn sàng, ví dụ cho từng yếu tố | | T0 |
| TSC-02 | `ThreatModel` | Mô hình mối đe dọa (STRIDE), bề mặt tấn công | `system` | T2 |
| TSC-03 | `ClassicalCiphers` | Caesar, Vigenère, thay thế, phân tích tần suất | `text`, `key` | T0 |
| TSC-04 | `EnigmaSim` | Mô phỏng máy Enigma | `settings` | T3 |
| TSC-05 | `SymmetricCrypto` | Mã đối xứng, chế độ CBC, ECB (ảnh Tux) | `mode` | T1 |
| TSC-06 | `AESRounds` | Các vòng AES từng bước | `block` | T3 |
| TSC-07 | `HashViz` | Hàm băm, hiệu ứng thác đổ, va chạm | `text`, `algo` | T0 |
| TSC-08 | `HMACViz` | HMAC, xác thực thông điệp | `key`, `msg` | T2 |
| TSC-09 | `PublicKeyCrypto` | Khóa công khai, riêng tư, ý tưởng | | T1 |
| TSC-10 | `RSAWalkthrough` | RSA với số nhỏ, từng bước | `p`, `q`, `m` | T1 |
| TSC-11 | `DiffieHellmanViz` | Trao đổi khóa bằng màu trộn và số | `p`, `g` | T2 |
| TSC-12 | `ECCIntro` | Đường cong elliptic, phép cộng điểm | `curve` | T3 |
| TSC-13 | `DigitalSignature` | Chữ ký số, ký và xác minh | `msg` | T1 |
| TSC-14 | `CertificateChain` | Chuỗi chứng chỉ, tin cậy gốc | | T2 |
| TSC-15 | `TLSInDepth` | TLS từng bước (xem TNW), chọn bộ mã | | T2 |
| TSC-16 | `PasswordStorage` | Băm mật khẩu, muối, bcrypt, Argon2, chi phí | `algo`, `cost` | T1 |
| TSC-17 | `PasswordStrength` | Độ mạnh mật khẩu, entropy, thời gian bẻ khóa ước lượng | `policy` | T1 |
| TSC-18 | `MFAFlow` | Xác thực đa yếu tố, TOTP, khóa bảo mật | | T1 |
| TSC-19 | `AccessControl` | RBAC, ABAC, nguyên tắc đặc quyền tối thiểu | `model` | T2 |
| TSC-20 | `OWASPCards` | Thẻ các rủi ro web hàng đầu, cách phòng | `items` | T1 |
| TSC-21 | `SQLiSandbox` | SQL injection trong hộp cát và cách phòng | | T2 |
| TSC-22 | `XSSSandbox` | XSS trong hộp cát, thoát ký tự, CSP | | T2 |
| TSC-23 | `CSRFFlow` | CSRF, token chống giả mạo | | T2 |
| TSC-24 | `BufferOverflowViz` | Tràn bộ đệm ở mức khái niệm, ngăn xếp (không có mã khai thác) | | T3 |
| TSC-25 | `MalwareTaxonomy` | Phân loại phần mềm độc hại, cách phòng (mức khái niệm) | | T2 |
| TSC-26 | `PhishingAwareness` | Nhận biết lừa đảo qua tin nhắn, email giả | `examples` | T0 |
| TSC-27 | `SocialEngineering` | Kỹ nghệ xã hội, tình huống và cách đối phó | | T1 |
| TSC-28 | `FirewallIDS` | Tường lửa, hệ thống phát hiện xâm nhập (khái niệm) | | T2 |
| TSC-29 | `NetworkAttacksConcept` | DoS, man-in-the-middle ở mức khái niệm, phòng thủ | | T2 |
| TSC-30 | `ZeroKnowledgeDemo` | Chứng minh không tiết lộ tri thức (hang Ali Baba) | | T3 |
| TSC-31 | `MerkleTree` | Cây Merkle, xác minh toàn vẹn | `leaves` | T2 |
| TSC-32 | `BlockchainBasics` | Chuỗi khối, băm, đào, đồng thuận (mô phỏng nhỏ) | | T2 |
| TSC-33 | `PrivacyConcepts` | Quyền riêng tư, dữ liệu cá nhân, ẩn danh hóa | | T1 |
| TSC-34 | `DifferentialPrivacy` | Quyền riêng tư vi phân, thêm nhiễu | `epsilon` | T3 |
| TSC-35 | `KAnonymity` | k-ẩn danh, tái định danh | `data`, `k` | T3 |
| TSC-36 | `DigitalForensicsBasics` | Hex, siêu dữ liệu, chuỗi bằng chứng (khái niệm) | | T3 |
| TSC-37 | `Steganography` | Giấu tin trong ảnh (minh họa) | | T3 |
| TSC-38 | `SecureCodingChecklist` | Danh sách kiểm tra lập trình an toàn | `lang` | T1 |
| TSC-39 | `SupplyChainSecurity` | An toàn chuỗi cung ứng phần mềm, phụ thuộc | | T3 |
| TSC-40 | `IncidentResponse` | Quy trình ứng phó sự cố | | T2 |
| TSC-41 | `CTFPuzzlesSafe` | Câu đố kiểu CTF trong môi trường an toàn | `level` | T3 |
| TSC-42 | `ResponsibleDisclosure` | Công bố có trách nhiệm | | T2 |
| TSC-43 | `LegalEthicsSecurity` | Pháp luật và đạo đức an ninh mạng, ranh giới | | T1 |
| TSC-44 | `SecurityNote` | Nhắc "chỉ để học, không dùng thực tế" | | T0 |
| TSC-45 | `EncryptionAtRestTransit` | Mã hóa khi lưu trữ và khi truyền | | T1 |
| TSC-46 | `BackupRansomware` | Sao lưu 3-2-1, phòng chống mã độc tống tiền | | T1 |
| TSC-47 | `SafeBrowsing` | Duyệt web an toàn, kiểm tra liên kết, HTTPS | | T0 |

---

## 20. TAI: Trí tuệ nhân tạo và học máy

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TAI-01 | `AIOverview` | Phân biệt AI, học máy, học sâu, AI tạo sinh | | T0 |
| TAI-02 | `LinearRegressionViz` | Hồi quy tuyến tính, đường khớp, phần dư | `data` | T0 |
| TAI-03 | `GradientDescentViz` | Hạ gradient trên bề mặt hàm mất mát | `loss`, `lr` | T0 |
| TAI-04 | `LogisticRegressionViz` | Hồi quy logistic, ranh giới quyết định | `data` | T1 |
| TAI-05 | `KNNViz` | k láng giềng gần nhất | `data`, `k` | T1 |
| TAI-06 | `DecisionTreeViz` | Xây cây quyết định từng bước, entropy, Gini | `data` | T1 |
| TAI-07 | `RandomForestViz` | Rừng ngẫu nhiên, bỏ phiếu | `data`, `n` | T2 |
| TAI-08 | `SVMMargin` | SVM, lề, vector hỗ trợ | `data` | T2 |
| TAI-09 | `KMeansViz` | Phân cụm k-means từng vòng lặp | `data`, `k` | T1 |
| TAI-10 | `PCAViz` | PCA, chiếu xuống các thành phần chính | `data` | T2 |
| TAI-11 | `NaiveBayesViz` | Naive Bayes, ví dụ lọc thư rác | `data` | T1 |
| TAI-12 | `NeuralNetPlayground` | Mạng nơ-ron nhỏ, chọn lớp, kích hoạt, dữ liệu | `layers` | T1 |
| TAI-13 | `BackpropStepByStep` | Lan truyền ngược từng bước với số cụ thể | `net` | T1 |
| TAI-14 | `ActivationFunctions` | ReLU, sigmoid, tanh, softmax, đồ thị và đạo hàm | `fn` | T1 |
| TAI-15 | `LossLandscape` | Bề mặt mất mát, điểm yên ngựa | `model` | T3 |
| TAI-16 | `CNNFilters` | Bộ lọc tích chập, bản đồ đặc trưng | `image`, `kernel` | T2 |
| TAI-17 | `RNNLSTM` | Mạng hồi quy, LSTM (minh họa) | `seq` | T3 |
| TAI-18 | `AttentionViz` | Cơ chế chú ý, bản đồ nhiệt | `tokens` | T2 |
| TAI-19 | `TransformerBlocks` | Các khối Transformer, luồng dữ liệu | | T2 |
| TAI-20 | `TokenizerViz` | Mã hóa token (BPE), số token | `text` | T1 |
| TAI-21 | `EmbeddingSpace` | Không gian embedding, phép tương tự từ | `words` | T2 |
| TAI-22 | `NextTokenDemo` | Mô hình ngôn ngữ dự đoán token kế tiếp, phân bố xác suất | `prompt`, `temperature` | T1 |
| TAI-23 | `SamplingParams` | Nhiệt độ, top-k, top-p, ảnh hưởng đầu ra | `dist` | T2 |
| TAI-24 | `PromptingGuide` | Cách viết lời nhắc: rõ ràng, ví dụ, vai trò (với ví dụ) | | T1 |
| TAI-25 | `RAGPipeline` | Sơ đồ truy xuất rồi sinh, các bước | | T2 |
| TAI-26 | `AgentsLoop` | Vòng lặp tác tử: quan sát, suy nghĩ, hành động | | T3 |
| TAI-27 | `OverfittingViz` | Quá khớp, thiếu khớp, đường cong | `degree` | T0 |
| TAI-28 | `BiasVariance` | Đánh đổi thiên lệch và phương sai | | T2 |
| TAI-29 | `TrainValTest` | Chia tập huấn luyện, kiểm định, kiểm tra | | T0 |
| TAI-30 | `CrossValidation` | Kiểm định chéo | `k` | T2 |
| TAI-31 | `ConfusionMatrix` | Ma trận nhầm lẫn, độ chính xác, thu hồi, F1 | `data` | T1 |
| TAI-32 | `ROCCurve` | ROC, AUC, ngưỡng | `scores` | T2 |
| TAI-33 | `FeatureEngineering` | Xây đặc trưng, chuẩn hóa | `data` | T2 |
| TAI-34 | `DataLeakage` | Rò rỉ dữ liệu: ví dụ và cách tránh | | T2 |
| TAI-35 | `ReinforcementGrid` | Học tăng cường trên lưới, Q-learning | `grid` | T2 |
| TAI-36 | `Bandits` | Bài toán tay máy, khám phá và khai thác | `arms` | T3 |
| TAI-37 | `SearchAI` | Tìm kiếm trong AI (A*, minimax) (xem TAL) | | T2 |
| TAI-38 | `ConstraintSatisfaction` | Thỏa mãn ràng buộc, quay lui, lan truyền | `problem` | T2 |
| TAI-39 | `KnowledgeGraph` | Đồ thị tri thức, truy vấn | `graph` | T3 |
| TAI-40 | `BayesNetwork` | Mạng Bayes, suy luận | `network` | T3 |
| TAI-41 | `GenerativeModels` | GAN, khuếch tán (giải thích trực quan) | | T3 |
| TAI-42 | `ImageClassifierDemo` | Phân loại ảnh trong trình duyệt (mô hình nhỏ) | `model` | T3 |
| TAI-43 | `FairnessMetrics` | Chỉ số công bằng, đánh đổi | `data` | T2 |
| TAI-44 | `Explainability` | Giải thích mô hình (SHAP, LIME minh họa) | `model` | T3 |
| TAI-45 | `ModelCard` | Thẻ mô hình: mục đích, giới hạn, dữ liệu | | T2 |
| TAI-46 | `DatasetCard` | Thẻ bộ dữ liệu, nguồn, thiên lệch | | T2 |
| TAI-47 | `AIEthicsCards` | Thẻ đạo đức AI: thiên lệch, riêng tư, trách nhiệm | | T1 |
| TAI-48 | `HallucinationAwareness` | Ảo giác của mô hình ngôn ngữ, cách kiểm chứng | `examples` | T0 |
| TAI-49 | `EvaluateLLM` | Đánh giá đầu ra mô hình: tiêu chí, so sánh | `rubric` | T2 |
| TAI-50 | `AIInDailyLife` | AI trong đời sống (phổ thông), ví dụ và giới hạn | | T0 |
| TAI-51 | `MLWorkflow` | Quy trình học máy từ dữ liệu đến triển khai | | T1 |
| TAI-52 | `AutoDiff` | Vi phân tự động, đồ thị tính toán | `expr` | T3 |
| TAI-53 | `Optimizers` | SGD, Momentum, Adam, so sánh quỹ đạo | `loss` | T2 |
| TAI-54 | `Regularization` | L1, L2, dropout | `model` | T2 |
| TAI-55 | `ClusteringCompare` | So sánh các thuật toán phân cụm | `data` | T3 |
| TAI-56 | `DimensionalityReduction` | PCA, t-SNE, UMAP so sánh | `data` | T3 |
| TAI-57 | `RecommendationDemo` | Gợi ý theo cộng tác, nội dung | `data` | T3 |
| TAI-58 | `ChatbotBuilder` | Dựng chatbot luật đơn giản, so với mô hình | | T3 |

---

## 21. TDA: Khoa học dữ liệu

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TDA-01 | `DataTableView` | Bảng dữ liệu sắp xếp, lọc, tìm | `data` | T0 |
| TDA-02 | `CSVViewer` | Xem, kiểm tra CSV, phát hiện kiểu cột | `file` | T1 |
| TDA-03 | `DataCleaning` | Làm sạch: thiếu, trùng, ngoại lai, từng bước | `data` | T1 |
| TDA-04 | `PandasCell` | Ô pandas với bảng mẫu | `code` | T1 |
| TDA-05 | `EDADashboard` | Phân tích khám phá: phân bố, tương quan | `data` | T2 |
| TDA-06 | `HistogramBoxplot` | Histogram, boxplot, chọn khoảng | `data` | T0 |
| TDA-07 | `ScatterMatrix` | Ma trận phân tán | `data` | T2 |
| TDA-08 | `CorrelationHeatmap` | Bản đồ nhiệt tương quan | `data` | T1 |
| TDA-09 | `GroupByPivot` | Nhóm và bảng pivot từng bước | `data` | T1 |
| TDA-10 | `JoinMerge` | Nối bảng (xem CSDL) trong pandas | `data` | T1 |
| TDA-11 | `SQLvsPandas` | Cùng thao tác bằng SQL và pandas | `task` | T2 |
| TDA-12 | `TimeSeriesViz` | Chuỗi thời gian: xu hướng, mùa vụ | `series` | T2 |
| TDA-13 | `MissingDataViz` | Dữ liệu thiếu và cách xử lý | `data` | T2 |
| TDA-14 | `Outliers` | Ngoại lai: IQR, z-score | `data` | T1 |
| TDA-15 | `SamplingBias` | Thiên lệch lấy mẫu, ví dụ lịch sử | | T1 |
| TDA-16 | `ChartChooser` | Chọn biểu đồ phù hợp với dữ liệu | `data` | T1 |
| TDA-17 | `MisleadingCharts` | Biểu đồ gây hiểu lầm và cách sửa | `examples` | T1 |
| TDA-18 | `VisGrammar` | Ngữ pháp biểu đồ (kênh thị giác) | | T3 |
| TDA-19 | `DashboardBuilder` | Dựng bảng điều khiển nhỏ | `widgets` | T3 |
| TDA-20 | `ETLPipeline` | Quy trình trích xuất, biến đổi, nạp | `stages` | T2 |
| TDA-21 | `MapReduceViz` | MapReduce đếm từ | `data` | T2 |
| TDA-22 | `SparkDAG` | Đồ thị thực thi Spark (khái niệm) | | T3 |
| TDA-23 | `StreamWindows` | Cửa sổ trượt, cửa sổ nhảy cho dòng dữ liệu | `events` | T3 |
| TDA-24 | `DataQualityChecks` | Kiểm tra chất lượng dữ liệu | `rules` | T2 |
| TDA-25 | `DataProvenance` | Nguồn gốc, phiên bản, giấy phép dữ liệu | | T2 |
| TDA-26 | `DataTypes` | Kiểu dữ liệu: số, phân loại, thứ tự, văn bản, ngày | | T0 |
| TDA-27 | `StatsInDS` | Thống kê dùng trong khoa học dữ liệu (xem toán) | | T2 |
| TDA-28 | `ABTest` | Thử nghiệm A/B, cỡ mẫu, kết luận | `data` | T2 |
| TDA-29 | `DataEthics` | Đạo đức dữ liệu: sự đồng ý, ẩn danh, công bằng | | T1 |
| TDA-30 | `OpenDataPortal` | Nguồn dữ liệu mở và cách dùng | | T2 |
| TDA-31 | `TextProcessing` | Xử lý văn bản: tách từ, TF-IDF | `text` | T2 |
| TDA-32 | `GeoData` | Dữ liệu địa lý, bản đồ | `data` | T3 |
| TDA-33 | `ReproducibleAnalysis` | Phân tích tái lập: sổ tay, môi trường, hạt giống | | T2 |
| TDA-34 | `DataStorytelling` | Kể chuyện bằng dữ liệu | | T3 |
| TDA-35 | `SpreadsheetToCode` | Từ bảng tính sang mã (cầu nối) | | T2 |

---

## 22. TDI: Hệ thống phân tán và đám mây

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TDI-01 | `DistributedIntro` | Vì sao phân tán, các thách thức (mạng, lỗi, đồng hồ) | | T0 |
| TDI-02 | `CAPViz` | CAP và PACELC | | T1 |
| TDI-03 | `ConsistencyModels` | Nhất quán mạnh, nhân quả, cuối cùng, so sánh | | T1 |
| TDI-04 | `LamportClocks` | Đồng hồ Lamport | `events` | T2 |
| TDI-05 | `VectorClocks` | Đồng hồ vector | `events` | T2 |
| TDI-06 | `RaftViz` | Đồng thuận Raft: bầu leader, sao chép nhật ký | `cluster` | T2 |
| TDI-07 | `PaxosIntro` | Paxos (giải thích trực quan) | | T3 |
| TDI-08 | `LeaderElection` | Bầu leader | `nodes` | T2 |
| TDI-09 | `ReplicationViz` | Sao chép chủ–tớ, đa chủ | `mode` | T2 |
| TDI-10 | `ShardingViz` | Phân mảnh, khóa phân mảnh | `data` | T2 |
| TDI-11 | `ConsistentHashingViz` | Băm nhất quán, nút ảo | `nodes` | T2 |
| TDI-12 | `TwoPhaseCommit` | Cam kết hai pha, vấn đề chặn | | T3 |
| TDI-13 | `SagaPattern` | Mẫu Saga cho giao dịch phân tán | | T3 |
| TDI-14 | `MessageBrokers` | Kafka, RabbitMQ: hàng đợi, chủ đề, nhóm tiêu thụ | | T2 |
| TDI-15 | `PubSubViz` | Xuất bản, đăng ký | | T2 |
| TDI-16 | `LoadBalancingAlgos` | Vòng tròn, ít kết nối nhất, băm | `algo` | T2 |
| TDI-17 | `RateLimiter` | Giới hạn tốc độ: token bucket, leaky bucket | `algo`, `rate` | T1 |
| TDI-18 | `CachingStrategies` | Cache-aside, write-through, write-back, vô hiệu hóa | `strategy` | T1 |
| TDI-19 | `CDNEdge` | CDN và biên (xem mạng) | | T2 |
| TDI-20 | `MicroservicesMap` | Dịch vụ nhỏ, cổng API, phát hiện dịch vụ | | T2 |
| TDI-21 | `ServiceMesh` | Lưới dịch vụ (khái niệm) | | T3 |
| TDI-22 | `ServerlessModel` | Hàm theo yêu cầu, khởi động nguội | | T2 |
| TDI-23 | `CloudModels` | IaaS, PaaS, SaaS, trách nhiệm chia sẻ | | T0 |
| TDI-24 | `CloudCostCalc` | Ước tính chi phí đám mây | `params` | T3 |
| TDI-25 | `KubernetesScheduling` | Lập lịch Pod (khái niệm) | | T3 |
| TDI-26 | `FaultTolerance` | Dự phòng, thử lại, ngắt mạch | | T2 |
| TDI-27 | `ChaosEngineering` | Thử nghiệm hỗn loạn | | T3 |
| TDI-28 | `ObservabilityStack` | Nhật ký, số liệu, vết phân tán | | T2 |
| TDI-29 | `SLOCalc` | SLA, SLO, thời gian ngừng cho phép | `availability` | T2 |
| TDI-30 | `CapacityPlanning` | Lập kế hoạch dung lượng, ước lượng tải | `params` | T3 |
| TDI-31 | `IdempotencyViz` | Tính lũy đẳng, thử lại an toàn | | T2 |
| TDI-32 | `CRDTViz` | CRDT, hợp nhất trạng thái | | T3 |
| TDI-33 | `ByzantineFaults` | Lỗi Byzantine, tướng quân | | T3 |
| TDI-34 | `DistributedTracing` | Vết phân tán, span | | T3 |
| TDI-35 | `DesignInterviewTemplates` | Khung thiết kế hệ thống (đề mẫu) | `problem` | T3 |

---

## 23. TGF: Đồ họa máy tính và game

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TGF-01 | `PixelGrid` | Ảnh là lưới điểm, giá trị màu | `image` | T0 |
| TGF-02 | `ColorSpaces` | RGB, HSV, HSL, CMYK, Lab: chọn và đổi | `color` | T1 |
| TGF-03 | `ImageRepresentation` | Bitmap, vector, nén, độ sâu màu | | T0 |
| TGF-04 | `BresenhamLine` | Vẽ đường thẳng Bresenham từng điểm ảnh | `p1`, `p2` | T1 |
| TGF-05 | `Rasterization` | Rasterize tam giác từng bước | `triangle` | T2 |
| TGF-06 | `Transformations2D` | Phép tịnh tiến, quay, co giãn bằng ma trận | `matrix` | T1 |
| TGF-07 | `Transformations3D` | Biến đổi 3D, tọa độ đồng nhất | `matrix` | T2 |
| TGF-08 | `CameraProjection` | Camera, phép chiếu phối cảnh, trực giao | `fov` | T2 |
| TGF-09 | `LightingPhong` | Chiếu sáng Phong: môi trường, khuếch tán, phản chiếu | `light`, `material` | T2 |
| TGF-10 | `RayTracingStep` | Ray tracing từng tia | `scene` | T3 |
| TGF-11 | `ZBuffer` | Z-buffer, che khuất | `scene` | T3 |
| TGF-12 | `TextureMapping` | Ánh xạ kết cấu, mipmap | `texture` | T3 |
| TGF-13 | `ShaderPlayground` | Thử shader GLSL, uniform | `code` | T2 |
| TGF-14 | `MeshViewer` | Lưới đa giác, đỉnh, cạnh, mặt | `mesh` | T2 |
| TGF-15 | `BezierEditor` | Đường cong Bézier, spline, kéo điểm điều khiển | `points` | T1 |
| TGF-16 | `ImageFilters` | Bộ lọc ảnh bằng tích chập (làm mờ, làm nét, cạnh) | `image`, `kernel` | T1 |
| TGF-17 | `JPEGCompression` | Nén JPEG: DCT, lượng tử hóa | `image` | T3 |
| TGF-18 | `DitheringHalftone` | Dithering, halftone | `image` | T3 |
| TGF-19 | `EasingCurves` | Đường cong easing cho hoạt họa | `fn` | T2 |
| TGF-20 | `AnimationPrinciples` | Nguyên lý hoạt họa, khung hình | | T3 |
| TGF-21 | `GameLoop` | Vòng lặp trò chơi, bước thời gian cố định | | T1 |
| TGF-22 | `CollisionDetection` | AABB, vòng tròn, SAT | `shapes` | T2 |
| TGF-23 | `Physics2D` | Vật lý 2D đơn giản (lực, va chạm) | `world` | T2 |
| TGF-24 | `PathfindingGrid` | Tìm đường trên lưới trong game | `grid` | T1 |
| TGF-25 | `StateMachinesGame` | Máy trạng thái cho AI nhân vật | `states` | T2 |
| TGF-26 | `ECSDiagram` | Entity–Component–System | | T3 |
| TGF-27 | `ProceduralNoise` | Nhiễu Perlin, địa hình sinh thủ tục | `seed` | T2 |
| TGF-28 | `ParticleSystem` | Hệ hạt: phát, đời sống, lực | `params` | T2 |
| TGF-29 | `AudioSynthesis` | Tổng hợp âm thanh, sóng, bao hình ADSR | | T3 |
| TGF-30 | `SpriteAnimation` | Hoạt họa sprite sheet | `sheet` | T2 |
| TGF-31 | `GameDesignLoop` | Vòng thiết kế game, kiểm thử người chơi | | T3 |
| TGF-32 | `CanvasPaint` | Bảng vẽ Canvas 2D thử mã | | T1 |
| TGF-33 | `FractalsRender` | Mandelbrot, Julia dựng bằng GPU hoặc CPU | `zoom` | T2 |
| TGF-34 | `VectorGraphicsSVG` | SVG: đường dẫn, biến đổi, hoạt hình | `svg` | T1 |
| TGF-35 | `DepthOfFieldEtc` | Hiệu ứng hậu kỳ (mờ, bloom) | | T3 |

---

## 24. TOL: Tin học Olympic (lập trình thi đấu)

Nhóm này dành cho các bài giảng thi đấu (OLP, VNOI, IOI, ICPC, kỳ thi tin học). Nguồn đề phải ghi rõ và có quyền sử dụng.

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TOL-01 | `ContestFormat` | Các thể thức: ICPC, IOI, OI, Codeforces, giải thích chấm điểm | `format` | T1 |
| TOL-02 | `ReadStatementGuide` | Cách đọc đề: bóc ràng buộc, suy ra độ phức tạp | | T1 |
| TOL-03 | `ComplexityBudget` | Từ giới hạn $n$ và thời gian suy ra thuật toán khả thi | `n`, `time` | T0 |
| TOL-04 | `TechniqueCard` | Thẻ kỹ thuật: ý tưởng, điều kiện, mẫu mã, bẫy | `name`, `topic` | T0 |
| TOL-05 | `TemplateLibrary` | Thư viện mã mẫu (đọc nhanh, DSU, segment tree…) | `lang`, `items` | T1 |
| TOL-06 | `FastIO` | Đọc ghi nhanh, mẹo theo ngôn ngữ | `lang` | T1 |
| TOL-07 | `STLCheatSheet` | Tra nhanh STL (C++), collections (Java), cấu trúc Python | `lang` | T1 |
| TOL-08 | `OverflowChecker` | Kiểm tra tràn số, chọn kiểu dữ liệu | `ops` | T1 |
| TOL-09 | `EdgeCaseChecklist` | Danh sách trường hợp biên theo dạng bài | `type` | T1 |
| TOL-10 | `StressTestHarness` | Bộ chạy thử ngẫu nhiên: lời giải, vét cạn, sinh dữ liệu, so sánh | `gen`, `sol`, `brute` | T2 |
| TOL-11 | `GeneratorBruteChecker` | Mẫu ba file: generator, brute, checker | `lang` | T2 |
| TOL-12 | `JudgeSimulator` | Mô phỏng chấm: các mã kết quả (AC, WA, TLE, MLE, RE) | `verdicts` | T2 |
| TOL-13 | `VerdictExplainer` | Giải thích từng kết quả chấm và cách xử lý | `verdict` | T1 |
| TOL-14 | `ContestSimulator` | Phòng thi giả lập: đồng hồ, bài, nộp, bảng xếp hạng | `contest` | T3 |
| TOL-15 | `VirtualContest` | Thi ảo theo đề cũ | `archive` | T3 |
| TOL-16 | `Scoreboard` | Bảng xếp hạng, penalty | `data` | T3 |
| TOL-17 | `DifficultyRating` | Độ khó và nhãn chủ đề của bài | `rating`, `tags` | T1 |
| TOL-18 | `ProblemArchive` | Kho đề (có quyền sử dụng) lọc theo chủ đề, mức độ, nguồn | `filter` | T3 |
| TOL-19 | `EditorialTiers` | Lời giải theo bậc: gợi ý, ý tưởng, mã | `tiers` | T1 |
| TOL-20 | `InteractiveProblem` | Bài tương tác: mô phỏng người chấm | `spec` | T3 |
| TOL-21 | `OutputOnlyProblem` | Bài chỉ nộp kết quả, trình xem dữ liệu | `data` | T3 |
| TOL-22 | `GreedyToolkit` | Bộ kỹ thuật tham lam, sắp xếp, hàng đợi ưu tiên | | T1 |
| TOL-23 | `DPToolkit` | Bộ kỹ thuật quy hoạch động (trạng thái, chuyển, thứ tự) | | T1 |
| TOL-24 | `GraphToolkit` | Bộ kỹ thuật đồ thị (SCC, cầu, LCA, luồng, ghép cặp, MST) | | T1 |
| TOL-25 | `DSToolkit` | Bộ cấu trúc dữ liệu thi đấu (segment tree lười, BIT, DSU, sparse table, sqrt, Mo, HLD, centroid, treap) | | T2 |
| TOL-26 | `StringToolkit` | Bộ kỹ thuật xâu (KMP, Z, băm, mảng hậu tố, automaton) | | T2 |
| TOL-27 | `MathToolkit` | Bộ toán thi đấu (mod, tổ hợp, FFT và NTT, lũy thừa ma trận, Lucas) | | T2 |
| TOL-28 | `GeometryToolkit` | Bộ hình học tính toán thi đấu (tích có hướng, bao lồi, đường quét) | | T2 |
| TOL-29 | `GameTheoryToolkit` | Bộ trò chơi (Nim, Sprague–Grundy, minimax) | | T2 |
| TOL-30 | `BinarySearchOnAnswer` | Tìm nhị phân theo đáp số, mẫu bài | | T1 |
| TOL-31 | `TwoPointers` | Hai con trỏ, cửa sổ trượt | `problem` | T1 |
| TOL-32 | `BitmaskTricks` | Mẹo mặt nạ bit, duyệt tập con | | T1 |
| TOL-33 | `MeetInMiddleTool` | Gặp nhau ở giữa | | T3 |
| TOL-34 | `DCOptimization` | Tối ưu quy hoạch động: chia để trị, Knuth, CHT, Slope trick | | T3 |
| TOL-35 | `OfflineQueries` | Truy vấn ngoại tuyến, sắp xếp lại truy vấn | | T3 |
| TOL-36 | `RandomizationTricks` | Băm ngẫu nhiên, xáo trộn, chống test | | T3 |
| TOL-37 | `DebuggingForContest` | Gỡ lỗi nhanh: in, assert, kiểm thử nhỏ | | T1 |
| TOL-38 | `TimeMemoryEstimator` | Ước lượng thời gian, bộ nhớ từ mã và đầu vào | | T2 |
| TOL-39 | `SubtaskStrategy` | Chiến lược lấy điểm từng subtask | | T2 |
| TOL-40 | `ContestMindset` | Chiến lược phòng thi: thứ tự bài, quản lý thời gian | | T2 |
| TOL-41 | `OlympiadSyllabusCS` | Bản đồ chương trình tin học Olympic, các mô-đun | `track` | T2 |
| TOL-42 | `SolutionTemplate` | Khung bài giải mẫu (ý tưởng, độ phức tạp, mã, kiểm thử) | | T1 |
| TOL-43 | `RatingProgress` | Theo dõi tiến độ luyện, bài đã làm | | T3 |

---

## 25. TVZ: Trực quan hóa thực thi (hạ tầng dùng chung)

Nhóm này là bộ dựng nền cho các trình xem ở những nhóm trên (TDS, TAL, TOS, TNW, TDB, TCP…), thống nhất giao diện điều khiển và định dạng vệt thực thi.

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TVZ-01 | `TraceSchema` | Lược đồ JSON của vệt thực thi dùng chung | | T0 |
| TVZ-02 | `TraceRecorder` | Ghi vệt từ mã chạy thật (Python, JS) | `lang`, `code` | T0 |
| TVZ-03 | `StepControls` | Bước tới, lùi, phát, tạm dừng, tốc độ, thanh kéo | | T0 |
| TVZ-04 | `VariableTable` | Bảng giá trị biến theo từng bước | | T0 |
| TVZ-05 | `CallStackPanel` | Ngăn xếp lời gọi có khung | | T0 |
| TVZ-06 | `ObjectGraph` | Đồ thị đối tượng, con trỏ, tham chiếu | | T1 |
| TVZ-07 | `MemoryMap` | Bản đồ bộ nhớ (code, data, heap, stack) | | T1 |
| TVZ-08 | `ArrayBars` | Mảng dạng cột, đánh dấu so sánh, hoán đổi | | T0 |
| TVZ-09 | `MatrixGrid` | Lưới ma trận, ô được tô theo bước | | T0 |
| TVZ-10 | `TreeLayout` | Bố cục cây tự động | `tree` | T0 |
| TVZ-11 | `GraphLayout` | Bố cục đồ thị (lực, phân tầng) | `graph` | T0 |
| TVZ-12 | `LinkedStructures` | Vẽ nút và con trỏ | | T1 |
| TVZ-13 | `TimelineViz` | Dòng thời gian sự kiện, đồng bộ nhiều luồng | `events` | T1 |
| TVZ-14 | `GanttTimeline` | Biểu đồ Gantt chung | | T1 |
| TVZ-15 | `StateDiagramLive` | Sơ đồ trạng thái sáng theo bước | | T1 |
| TVZ-16 | `SequenceLive` | Sơ đồ tuần tự phát dần | | T1 |
| TVZ-17 | `FlowchartLive` | Lưu đồ sáng nút đang chạy | | T2 |
| TVZ-18 | `CFGLive` | Đồ thị luồng điều khiển sáng khối đang chạy | | T3 |
| TVZ-19 | `CallGraph` | Đồ thị lời gọi | | T2 |
| TVZ-20 | `FlameGraphViz` | Biểu đồ lửa | | T3 |
| TVZ-21 | `HeatmapOps` | Bản đồ nhiệt số lần truy cập ô, dòng mã | | T2 |
| TVZ-22 | `StepAnnotation` | Chú thích văn bản gắn với từng bước | `notes` | T1 |
| TVZ-23 | `CompareRuns` | So sánh hai lần chạy (hai thuật toán, hai đầu vào) | `a`, `b` | T2 |
| TVZ-24 | `SpeedControl` | Điều khiển tốc độ, tôn trọng giảm chuyển động | | T0 |
| TVZ-25 | `StaticStepsExport` | Xuất các bước chính ra ảnh tĩnh, bảng cho in ấn | | T0 |
| TVZ-26 | `A11yNarration` | Lời mô tả bước cho trình đọc màn hình | | T1 |
| TVZ-27 | `ShareTraceLink` | Chia sẻ trạng thái bước hiện tại qua URL | | T2 |
| TVZ-28 | `CounterPanel` | Bộ đếm phép so sánh, hoán đổi, truy cập bộ nhớ | | T0 |
| TVZ-29 | `InvariantOverlay` | Hiển thị bất biến đang đúng ở mỗi bước | `invariant` | T2 |
| TVZ-30 | `PseudocodeSync` | Giả mã sáng dòng đang thực thi | | T0 |

---

## 26. TED: Giáo dục tin học và tư duy tính toán

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TED-01 | `ComputationalThinking` | Bốn trụ cột: phân rã, nhận dạng mẫu, trừu tượng hóa, thuật toán | | T0 |
| TED-02 | `DecomposeProblem` | Bài tập phân rã vấn đề thành bước nhỏ | `problem` | T1 |
| TED-03 | `PatternHunt` | Tìm quy luật trong dãy, hình, dữ liệu | `data` | T1 |
| TED-04 | `AbstractionLevels` | Các mức trừu tượng, ví dụ đời sống và phần mềm | | T1 |
| TED-05 | `BlockProgramming` | Lập trình khối kéo thả (kiểu Scratch, Blockly) | `workspace` | T0 |
| TED-06 | `TurtleGraphics` | Đồ họa rùa, vẽ hình bằng lệnh | `code` | T0 |
| TED-07 | `RobotGrid` | Robot trên lưới, lệnh, điều kiện, vòng lặp | `level` | T0 |
| TED-08 | `UnpluggedActivity` | Hoạt động không cần máy tính (thẻ, giấy, trò chơi) | `activity` | T1 |
| TED-09 | `FlowchartBuilder` | Dựng lưu đồ rồi chạy thử | | T1 |
| TED-10 | `BlocksToText` | Chuyển từ khối sang Python, cầu nối | `blocks` | T1 |
| TED-11 | `ProgramTracer` | Bảng theo dõi chương trình từng bước | `code` | T0 |
| TED-12 | `DebuggingChallenge` | Tìm lỗi trong chương trình nhỏ | `code`, `bug` | T0 |
| TED-13 | `ReadCodeFirst` | Đọc, dự đoán trước khi chạy | `code` | T0 |
| TED-14 | `FadedExampleCode` | Ví dụ mã giảm dần chỗ trống | `steps` | T1 |
| TED-15 | `ParsonsMini` | Parsons ngắn cho người mới | `lines` | T1 |
| TED-16 | `SyntaxFlashcards` | Thẻ cú pháp, thuật ngữ | `deck` | T1 |
| TED-17 | `SpacedRepetitionCS` | Ôn lặp lại thuật ngữ, cú pháp | `cards` | T3 |
| TED-18 | `ConceptQuestionCS` | Câu hỏi khái niệm lập trình | `q`, `options`, `why` | T0 |
| TED-19 | `MisconceptionsProgramming` | Quan niệm sai thường gặp (biến là hộp, gán là bằng nhau…) | `items` | T0 |
| TED-20 | `ErrorMessageExplainer` | Dịch thông báo lỗi sang lời giải thích, cách sửa | `message` | T1 |
| TED-21 | `PairProgramming` | Hướng dẫn lập trình cặp, vai trò | | T3 |
| TED-22 | `PredictThenRun` | Dự đoán đầu ra rồi chạy kiểm chứng | `code` | T0 |
| TED-23 | `LearningObjectivesCS` | Mục tiêu học tập | `items` | T0 |
| TED-24 | `KeyTakeawaysCS` | Ý chính | `items` | T1 |
| TED-25 | `CheckpointCS` | Điểm tự kiểm tra | `items` | T1 |
| TED-26 | `Pathways` | Lộ trình: nhanh, chuẩn, chuyên sâu | `tracks` | T2 |
| TED-27 | `StudyPlanCS` | Kế hoạch học theo tuần | | T3 |
| TED-28 | `TeacherNotesCS` | Ghi chú cho giáo viên, đáp án, lưu ý lớp học | | T3 |
| TED-29 | `ProjectRubricCS` | Thang chấm dự án | | T2 |
| TED-30 | `PortfolioPrompt` | Gợi ý lưu bài vào hồ sơ | | T3 |
| TED-31 | `ProgressTrackerCS` | Theo dõi tiến độ | | T2 |
| TED-32 | `GamifiedBadges` | Huy hiệu, điểm tích lũy (tùy chọn, có thể tắt) | | T3 |
| TED-33 | `BlindCoderTips` | Hướng dẫn lập trình với trình đọc màn hình | | T3 |
| TED-34 | `PythonFirstSteps` | Bước đầu với Python: biến, vào ra, rẽ nhánh, vòng lặp | | T0 |
| TED-35 | `CodeReadingGuide` | Cách đọc mã của người khác | | T2 |
| TED-36 | `ThinkAloud` | Nói to quá trình giải bài | | T3 |
| TED-37 | `ProblemSolvingSteps` | Quy trình giải bài: hiểu, lập kế hoạch, làm, kiểm tra | | T1 |
| TED-38 | `TraceByHand` | Chạy tay chương trình trên giấy | `code` | T1 |
| TED-39 | `ExamPrepCS` | Ôn thi: dạng bài, mẹo, đề mẫu | `exam` | T2 |
| TED-40 | `GradeLevelMap` | Bản đồ nội dung theo lớp, cấp học | `curriculum` | T3 |

---

## 27. TLT: Tin học ứng dụng và năng lực số

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TLT-01 | `ComputerBasics` | Các bộ phận máy tính, cách hoạt động ở mức phổ thông | | T0 |
| TLT-02 | `InputOutputDevices` | Thiết bị vào ra, lưu trữ | | T0 |
| TLT-03 | `FileManagement` | Tệp, thư mục, đường dẫn, đặt tên, sao lưu | | T0 |
| TLT-04 | `KeyboardShortcuts` | Phím tắt theo hệ điều hành và ứng dụng | `os`, `app` | T1 |
| TLT-05 | `TypingTutor` | Luyện gõ phím (có tiếng Việt: Telex, VNI) | `layout` | T1 |
| TLT-06 | `VietnameseInput` | Bộ gõ tiếng Việt, mẹo, lỗi thường gặp | | T1 |
| TLT-07 | `WordProcessingTips` | Soạn thảo văn bản: định dạng, mẫu, mục lục tự động | | T1 |
| TLT-08 | `SpreadsheetBasics` | Bảng tính: ô, công thức, tham chiếu tương đối, tuyệt đối | `sheet` | T0 |
| TLT-09 | `SpreadsheetSim` | Bảng tính nhỏ chạy được trong trang | `cells` | T1 |
| TLT-10 | `ExcelFunctionRef` | Tra cứu hàm (SUM, IF, VLOOKUP, XLOOKUP, SUMIFS…) | `fn` | T1 |
| TLT-11 | `FormulaDebugger` | Gỡ lỗi công thức bảng tính, giải thích lỗi (#REF!, #VALUE!) | `formula` | T2 |
| TLT-12 | `PivotTableSim` | Bảng tổng hợp pivot tương tác | `data` | T2 |
| TLT-13 | `ChartsInSheets` | Chọn và dựng biểu đồ trong bảng tính | `data` | T1 |
| TLT-14 | `DataValidation` | Kiểm tra dữ liệu nhập, định dạng có điều kiện | | T2 |
| TLT-15 | `MacroIntro` | Macro, tự động hóa việc lặp lại (khái niệm) | | T3 |
| TLT-16 | `PresentationDesign` | Thiết kế bài trình chiếu: bố cục, màu, chữ, hình | | T1 |
| TLT-17 | `SlideDoDont` | Nên và không nên trên slide, trước và sau | `examples` | T1 |
| TLT-18 | `ImageEditingBasics` | Chỉnh ảnh cơ bản: cắt, độ sáng, nén | | T2 |
| TLT-19 | `AudioVideoBasics` | Âm thanh, video: định dạng, nén, cắt ghép | | T2 |
| TLT-20 | `FileFormats` | Định dạng tệp: văn bản, ảnh, âm thanh, nén, khi nào dùng | | T1 |
| TLT-21 | `CompressionDemo` | Nén tệp: có mất dữ liệu và không | | T2 |
| TLT-22 | `SearchSkills` | Kỹ năng tìm kiếm: từ khóa, toán tử, đánh giá kết quả | | T0 |
| TLT-23 | `EvaluateSources` | Đánh giá nguồn tin: tác giả, bằng chứng, ngày, thiên lệch | `example` | T0 |
| TLT-24 | `FakeNewsCheck` | Kiểm chứng thông tin giả, ảnh giả, tin sai lệch | `examples` | T0 |
| TLT-25 | `EmailEtiquette` | Thư điện tử: cấu trúc, lịch sự, đính kèm | | T1 |
| TLT-26 | `OnlineCollaboration` | Làm việc nhóm trực tuyến: tài liệu chung, quyền, phiên bản | | T1 |
| TLT-27 | `CloudStorage` | Lưu trữ đám mây, đồng bộ, chia sẻ, quyền | | T1 |
| TLT-28 | `DigitalCitizenship` | Công dân số: quyền, trách nhiệm, ứng xử trực tuyến | | T0 |
| TLT-29 | `OnlineSafetyKids` | An toàn trực tuyến cho học sinh | | T0 |
| TLT-30 | `Cyberbullying` | Bắt nạt trực tuyến: nhận biết, ứng phó | | T1 |
| TLT-31 | `DigitalFootprint` | Dấu chân số, quyền riêng tư mạng xã hội | | T1 |
| TLT-32 | `CopyrightPlagiarism` | Bản quyền, đạo văn, giấy phép Creative Commons | | T0 |
| TLT-33 | `CitingSources` | Cách trích dẫn nguồn | `style` | T1 |
| TLT-34 | `DeviceHealth` | Sức khỏe khi dùng thiết bị: tư thế, mắt, thời gian | | T1 |
| TLT-35 | `ScreenTimeBalance` | Cân bằng thời gian dùng thiết bị | | T2 |
| TLT-36 | `MobileApps` | Ứng dụng di động: quyền, cập nhật, gỡ cài đặt | | T1 |
| TLT-37 | `Troubleshooting` | Xử lý sự cố cơ bản (không mở được, chậm, mất kết nối) | `issue` | T1 |
| TLT-38 | `SoftwareTypes` | Phần mềm hệ thống, ứng dụng, mã nguồn mở, thương mại | | T0 |
| TLT-39 | `InstallUpdate` | Cài đặt, cập nhật, bản quyền phần mềm | | T1 |
| TLT-40 | `AIToolsUse` | Dùng công cụ AI có trách nhiệm: kiểm chứng, ghi nguồn | | T0 |
| TLT-41 | `ICTCareers` | Nghề nghiệp trong công nghệ thông tin | `tracks` | T2 |
| TLT-42 | `EGovernment` | Dịch vụ công trực tuyến, định danh điện tử (Việt Nam) | | T2 |
| TLT-43 | `DigitalPayments` | Thanh toán điện tử: an toàn, phí, lừa đảo | | T1 |
| TLT-44 | `OnlineShoppingSafe` | Mua sắm trực tuyến an toàn | | T1 |
| TLT-45 | `AccessibilityTools` | Công cụ hỗ trợ tiếp cận: phóng to, đọc màn hình, phụ đề | | T2 |
| TLT-46 | `ProductivityHabits` | Quản lý thời gian, ghi chú, thư mục, lịch số | | T2 |
| TLT-47 | `InfoOrganization` | Sắp xếp thông tin: thư mục, thẻ, tìm kiếm cá nhân | | T1 |
| TLT-48 | `DataPrivacyLaw` | Bảo vệ dữ liệu cá nhân và quy định liên quan (tham khảo) | | T2 |

---

## 28. TPJ: Dự án và thực hành

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| TPJ-01 | `ProjectBrief` | Mô tả dự án: mục tiêu, kết quả, yêu cầu, thời lượng | `goals`, `deliverables` | T0 |
| TPJ-02 | `Milestones` | Các mốc, kiểm thử đạt từng mốc | `items[]` | T0 |
| TPJ-03 | `StepByStepBuild` | Xây dựng từng bước, mỗi bước có diff mã | `steps[]` | T0 |
| TPJ-04 | `RepoViewer` | Xem repo dự án, cây thư mục, tệp | `repo` | T1 |
| TPJ-05 | `StarterRepo` | Liên kết kho khởi đầu, hướng dẫn clone | `url` | T1 |
| TPJ-06 | `CheckpointTests` | Kiểm thử cho từng mốc | `tests` | T1 |
| TPJ-07 | `ArchitectureOverview` | Sơ đồ kiến trúc của dự án | | T1 |
| TPJ-08 | `DeploymentGuide` | Hướng dẫn triển khai (host tĩnh, máy chủ nhỏ) | | T2 |
| TPJ-09 | `DemoEmbed` | Nhúng bản demo chạy được | `src` | T1 |
| TPJ-10 | `ProjectRubric` | Thang chấm dự án | `criteria` | T2 |
| TPJ-11 | `ShowcaseGallery` | Trưng bày bài của người học | | T3 |
| TPJ-12 | `ProjectCodeReview` | Review mã dự án, nhận xét mẫu | | T2 |
| TPJ-13 | `Retrospective` | Nhìn lại: điều tốt, khó, bài học | | T3 |
| TPJ-14 | `ProjectIdeas` | Gợi ý dự án theo mức độ, chủ đề | `level` | T1 |
| TPJ-15 | `ExtensionChallenges` | Thử thách mở rộng sau khi xong | | T2 |
| TPJ-16 | `ProjectChecklist` | Danh sách kiểm tra hoàn thành, tài liệu, kiểm thử | | T1 |
| TPJ-17 | `TeamRoles` | Vai trò nhóm, phân công, quy trình | | T2 |
| TPJ-18 | `ProjectTimeline` | Kế hoạch, ước lượng, theo dõi | | T2 |
| TPJ-19 | `ReadmeTemplate` | Mẫu README cho dự án | | T1 |
| TPJ-20 | `Capstone` | Dự án tổng hợp cuối khóa | `brief` | T3 |

---

## 29. THS: Lịch sử, đạo đức và nghề nghiệp

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| THS-01 | `ComputingTimeline` | Dòng thời gian lịch sử tính toán và máy tính | `events` | T1 |
| THS-02 | `Biography` | Tiểu sử (Turing, Lovelace, Dijkstra, Knuth, Hopper…) | `name`, `years`, `portrait` | T1 |
| THS-03 | `HistoricalMachine` | Máy tính lịch sử (máy sai phân, ENIAC), mô phỏng nhỏ | `machine` | T3 |
| THS-04 | `LanguageGenealogyHist` | Cây phả hệ ngôn ngữ lập trình | | T3 |
| THS-05 | `InternetHistory` | Lịch sử Internet và web | | T2 |
| THS-06 | `VietnamICT` | Tin học Việt Nam: lịch sử, thành tựu, doanh nghiệp, Olympic | | T2 |
| THS-07 | `EthicsCards` | Thẻ tình huống đạo đức nghề nghiệp | `cases` | T1 |
| THS-08 | `PrivacyEthics` | Quyền riêng tư và giám sát | | T1 |
| THS-09 | `OpenSourceCulture` | Văn hóa nguồn mở, giấy phép | | T2 |
| THS-10 | `DigitalDivide` | Khoảng cách số, tiếp cận công nghệ | | T2 |
| THS-11 | `EnvironmentalCost` | Tác động môi trường của tính toán, trung tâm dữ liệu | | T2 |
| THS-12 | `AccessibilityEthics` | Tiếp cận, thiết kế bao trùm | | T2 |
| THS-13 | `ResponsibleAI` | AI có trách nhiệm: minh bạch, công bằng, giám sát con người | | T1 |
| THS-14 | `StandardsBodies` | ISO, IEEE, IETF, W3C: vai trò | | T3 |
| THS-15 | `CareerPaths` | Con đường nghề nghiệp, kỹ năng, lộ trình | `tracks` | T2 |
| THS-16 | `ProfessionalCodes` | Quy tắc đạo đức nghề nghiệp (ACM, IEEE) | | T3 |
| THS-17 | `LegalBasics` | Luật liên quan: bản quyền, dữ liệu cá nhân, an ninh mạng (tham khảo) | | T2 |
| THS-18 | `FutureOfComputing` | Hướng phát triển: lượng tử, sinh học, thần kinh (thận trọng, có dẫn nguồn) | | T3 |
| THS-19 | `QuotesCS` | Trích dẫn có nguồn của các nhà tiên phong | `source` | T3 |
| THS-20 | `WomenInComputing` | Phụ nữ trong lịch sử tin học | | T2 |

---

## 30. Ví dụ MDX hoàn chỉnh

```mdx
import {
  LearningObjectivesCS, AlgorithmBox, CodeTabs, CodeFile, TracePlayer,
  Complexity, ComplexityTable, Invariant, CSQuiz, ProgrammingExercise,
  HintLadder, Solution, SortRace, Pitfall, Misconception, SecurityNote
} from '@/components/cs';

<LearningObjectivesCS items={[
  "Mô tả được cách sắp xếp nổi bọt hoạt động.",
  "Chứng minh được bất biến của vòng lặp ngoài.",
  "Phân tích được độ phức tạp thời gian và so sánh với sắp xếp trộn."
]} />

<AlgorithmBox name="Sắp xếp nổi bọt" input="mảng $a[0..n-1]$" output="mảng đã sắp tăng dần" complexity="$O(n^2)$">

Lặp lại việc so sánh hai phần tử kề nhau và hoán đổi nếu sai thứ tự, cho tới khi không còn hoán đổi.

</AlgorithmBox>

<CodeTabs sync="lang">
  <CodeFile lang="python" src="examples/sorting/bubble_sort.py" region="core" />
  <CodeFile lang="cpp" src="examples/sorting/bubble_sort.cpp" region="core" />
</CodeTabs>

<TracePlayer src="traces/bubble_sort_example.json" showArrays showCounters pseudocode />

<Invariant statement="Sau lượt thứ $k$, $k$ phần tử lớn nhất đã về đúng vị trí cuối.">

Điều này suy ra từ việc phần tử lớn nhất trong đoạn chưa sắp luôn được đẩy tới cuối đoạn sau mỗi lượt.

</Invariant>

<Complexity time="$O(n^2)$ trường hợp xấu nhất và trung bình, $O(n)$ nếu đã sắp và dừng sớm" space="$O(1)$" />

<SortRace algs={["bubble", "insertion", "merge"]} n={50} seed={7} />

<Pitfall wrong="Quên điều kiện dừng sớm nên luôn chạy $n^2$ bước." right="Dùng cờ `swapped`, nếu một lượt không hoán đổi thì dừng." />

<ProgrammingExercise lang="python" starter="exercises/bubble_starter.py" tests="exercises/bubble_tests.json" timeout={2000}>
Viết hàm `bubble_sort(a)` sắp xếp mảng tăng dần và trả về số lần hoán đổi.

<HintLadder hints={[
  "Hai vòng lặp lồng nhau, vòng ngoài đếm lượt.",
  "Mỗi lượt, so sánh `a[j]` và `a[j+1]` với `j` từ 0 đến `n-1-i`.",
  "Đếm hoán đổi bằng một biến, tăng khi `a[j] > a[j+1]`."
]} />

<Solution>

<CodeFile lang="python" src="exercises/bubble_solution.py" region="core" />

</Solution>
</ProgrammingExercise>

<CSQuiz questions={[
  { q: "Bubble sort có ổn định không?",
    options: ["Có", "Không"], answer: 0,
    why: "Nó chỉ hoán đổi khi `a[j] > a[j+1]` chặt, nên các phần tử bằng nhau giữ nguyên thứ tự." }
]} />
```

---

## 31. Bảng theo dõi tiến độ

Sao chép mẫu vào bảng tính hoặc Notion, mỗi dòng ứng với một mã component.

| ID | Component | Nhóm | Tầng | Trạng thái | Lõi tính / trace | Trình vẽ | Mã mẫu có kiểm thử | A11y | In ấn | Rà soát chuyên gia | Phụ trách | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TAL-02 | `BubbleSort` | TAL | T0 | `design` | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | | |

**Giá trị Trạng thái:** `idea` → `spec` → `design` → `core` → `render` → `tested` → `reviewed` → `docs` → `published` (hoặc `deprecated`).

**Định nghĩa "xong" cho component tin học:**
1. Mã mẫu lấy từ file nguồn, được biên dịch và chạy trong CI.
2. Trình xem sinh từ vệt thực thi thật, có tiến, lùi, nhảy, đổi tốc độ.
3. Có phương án tĩnh (ảnh các bước, bảng thực thi) và bản in.
4. Điều khiển bằng bàn phím; trình đọc màn hình đọc được mã và mô tả từng bước.
5. Tôn trọng giảm chuyển động.
6. Chạy mã của độc giả trong hộp cát có giới hạn thời gian, bộ nhớ, không mạng.
7. Phiên bản ngôn ngữ, thư viện được ghim và ghi rõ.
8. Có trang tài liệu: mục đích, giả thiết, độ phức tạp, ví dụ MDX, ảnh chụp.
9. Nội dung bảo mật có `SecurityNote` và đã qua rà soát an toàn.
10. Đã được người có chuyên môn rà soát.

---

## 32. Kiểm thử và đảm bảo chất lượng cho tin học

| Loại kiểm thử | Mô tả | Ví dụ |
|---|---|---|
| Mã mẫu chạy được | Biên dịch và chạy mọi đoạn mã trong sách ở CI | Lỗi build khi mã mẫu sai |
| Đầu ra đã ghi | So đầu ra thực với đầu ra hiển thị trong sách | `OutputBlock` kiểm tra tự động |
| Vệt thực thi xác định | Cùng đầu vào cho cùng vệt | So sánh JSON, cố định hạt giống |
| Đối chiếu nghiệm chuẩn | Thuật toán so với bản chuẩn, vét cạn nhỏ | Sắp xếp so với sắp xếp thư viện |
| Thuộc tính ngẫu nhiên | Kiểm tra tính chất trên nhiều đầu vào | Kết quả sắp xếp luôn tăng dần |
| Biên | Trường hợp rỗng, một phần tử, lặp, lớn | Mảng rỗng, đồ thị không liên thông |
| Hộp cát | Mã độc hại không thoát ra ngoài | Thử vòng lặp vô hạn, cấp phát lớn, truy cập mạng |
| Giới hạn thời gian, bộ nhớ | Ngắt đúng, thông báo rõ | `TimeoutGuard` |
| Tương thích trình duyệt | Chạy trên các trình duyệt chính và điện thoại | Kiểm thử WASM, Worker |
| Phiên bản ghim | Bản Pyodide, trình biên dịch, thư viện cố định | Cảnh báo khi lệch phiên bản |
| Tiếp cận | Trình xem mã, điều khiển, mô tả bước | Kiểm tra tự động và thủ công |
| Hiệu năng | Hoạt hình mượt trên máy tầm trung | Đo khung hình, bộ nhớ |
| Liên kết và tham chiếu | Mọi `Ref`, liên kết, `CodeFile` phân giải được | Lỗi build khi thiếu |
| Giấy phép | Mã, dữ liệu, đề, hình có giấy phép và nguồn | Quét tự động, rà soát thủ công |
| An toàn nội dung | Không có mã khai thác vận hành trong nội dung bảo mật | Rà soát nội dung bắt buộc |
| Rà soát chuyên gia | Người có chuyên môn kiểm tra thuật toán, độ phức tạp, số liệu | Bắt buộc trước khi xuất bản |

---

## 33. Thư viện hỗ trợ gợi ý

Danh sách chỉ để định hướng; hãy kiểm tra phiên bản, giấy phép và mức duy trì trước khi chọn.

| Mục đích | Gợi ý |
|---|---|
| Tô sáng cú pháp | `Shiki`, `Prism`, `CodeMirror 6` |
| Soạn mã trong trang | `CodeMirror 6` (nhẹ), `Monaco` (nặng hơn) |
| Chạy Python | `Pyodide` (WASM) |
| Chạy JavaScript | Web Worker, iframe sandbox, trình thông dịch JS tự dựng nếu cần kiểm soát |
| Chạy C, C++, Rust | Biên dịch sang WASM (Emscripten, wasm-pack), hoặc máy chủ chấm bài |
| Chấm bài | `Judge0`, `Piston`, hoặc tự dựng môi trường cô lập |
| SQL trong trình duyệt | `sql.js` (SQLite), `PGlite` (Postgres), `DuckDB-WASM` |
| Dòng lệnh | `xterm.js` cho giao diện terminal |
| Môi trường Node trong trình duyệt | `WebContainers` (kiểm tra điều khoản), `Sandpack` |
| Sơ đồ | `Mermaid`, `D2`, `PlantUML` (dựng lúc build) |
| Trực quan hóa | `D3`, `Cytoscape.js`, `Observable Plot`, `Three.js`, Canvas, SVG |
| Vệt thực thi Python | `sys.settrace`, hoặc tham khảo ý tưởng của các công cụ trực quan hóa mã mã nguồn mở |
| Vệt thực thi JS | Phân tích bằng `Acorn` và chèn mã theo dõi, hoặc trình thông dịch có hook |
| AST | `Acorn`, `tree-sitter`, `Babel parser` |
| Lập trình khối | `Blockly` |
| Đồ họa sáng tạo | `p5.js`, `Processing`, `PixiJS` |
| Âm thanh | Web Audio API |
| Git | `isomorphic-git` cho mô phỏng, `gitgraph.js` để vẽ |
| Học máy trong trình duyệt | `TensorFlow.js`, `ONNX Runtime Web`, `Transformers.js` (cần xem xét kích thước mô hình, giấy phép) |
| Biểu thức chính quy | Engine của trình duyệt, kèm trình giải thích (railroad diagram) |
| Hiển thị diff | `jsdiff`, `diff2html` |
| Dữ liệu | `Papa Parse` (CSV), `Arquero` hoặc `danfo.js` (bảng dữ liệu), `Plotly` |
| Mật mã học (giáo dục) | `Web Crypto API` cho ví dụ thật, thư viện số lớn cho ví dụ giáo dục |
| Mô phỏng mạng, hệ điều hành | tự viết lõi mô phỏng, Canvas hoặc SVG để vẽ |
| Công cụ nội dung | `Astro`, `MDX`, `remark`, `rehype`, `Zod` cho schema frontmatter |

---

## 34. Gợi ý kế hoạch triển khai

**Giai đoạn A (nền tảng):** TCD-01…04, 11…16, 25, 26, 29; TSM-01…03, 11, 14, 15, 21, 24, 25, 28, 32; TRN-01, 20, 23, 29; TPR-01…05, 09, 24, 25; TVZ-01…05, 24, 25; TED-23.
**Giai đoạn B (lập trình và cấu trúc dữ liệu cốt lõi):** TDS-01, 03…06, 09, 10, 14, 23, 24; TAL-01…06, 13, 20…22, 26, 27, 50…54, 72, 73; TCX-01, 03, 04; TPL-01, 03, 06…08, 13…15; TED-01, 05…07, 11…13, 22.
**Giai đoạn C (nền tảng hệ thống):** TAR-01…03, 06, 08, 09; TOS-01, 02, 04, 05, 11, 13, 15, 18, 22; TNW-01, 02, 07, 08, 14, 15, 18, 20, 42; TDB-01, 02, 04, 06, 07, 38; TWB-01…03, 35, 38, 41; TLT-01…03, 08, 22…24, 28, 29, 32, 40.
**Giai đoạn D (kỹ thuật, bảo mật, AI, dữ liệu):** TSE-01, 02, 10, 11, 27, 37, 50; TSC-01, 03, 07, 16, 17, 26, 44, 47; TAI-01…03, 27, 29, 48, 50; TDA-01, 03, 06, 26; TPJ-01…03.
**Giai đoạn E (nâng cao, Olympic, mở rộng):** nhóm TOL, TTH, TCP, TDI, TGF, TSM T2, T3 và các mục T2, T3 theo nhu cầu từng khóa.

Một chương tin học điển hình nên có: `LearningObjectivesCS` → `Motivation` → `Concept` → `AlgorithmBox` → `CodeTabs` + `TracePlayer` → `Invariant` hoặc `Complexity` → `Pitfall` + `Misconception` → `PredictThenRun` → `ProgrammingExercise` với `HintLadder` + `Solution` → `CSQuiz` → `KeyTakeawaysCS`.

---

## 35. Cập nhật về sau

- Khi thêm component mới, cấp mã mới theo nhóm (ví dụ `TAL-116`), không dùng lại mã đã bỏ.
- Khi bỏ component, đánh dấu `deprecated` trong bảng theo dõi.
- Các tên và props ở đây là **đề xuất**; hãy chốt bản cuối trong tài liệu thiết kế của bạn trước khi viết nội dung hàng loạt.
- Phiên bản ngôn ngữ, thư viện, giao thức thay đổi nhanh, nên cần rà soát định kỳ mã mẫu, ảnh chụp màn hình và thông tin phiên bản.
- Nội dung dạy học, đặc biệt phần bảo mật và đạo đức, nên được người có chuyên môn rà soát trước khi xuất bản.
