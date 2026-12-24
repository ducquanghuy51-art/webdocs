# Danh mục component MDX cho Toán học

Tài liệu này là phần mở rộng chuyên sâu cho Toán học, tách riêng khỏi `mdx-component-catalogue.md`, cùng khuôn với `mdx-physics-components.md` và `mdx-chemistry-components.md`. Nó bao quát toán từ phổ thông đến đại học và Olympic: logic, số học, đại số, giải tích, hình học và tô-pô, xác suất thống kê, toán rời rạc, giải tích số, toán ứng dụng, cùng các công cụ chứng minh, bài tập và sư phạm.

---

## 0. Cách dùng tài liệu này

**Mã định danh.** Mỗi component có mã theo nhóm, ví dụ `MPF-03`. Mã không đổi khi bạn đổi tên component, nên dùng làm khóa cho bảng theo dõi (mục 26).

**Cột "Tầng"** dùng cùng thang với tài liệu chính:
- **T0**: nền tảng, chốt trước khi viết nội dung.
- **T1**: nên có sau 2 đến 3 chương thật.
- **T2**: tạo khác biệt, giá trị cao.
- **T3**: mở rộng, tinh chỉnh.

**Cột "Props chính"** chỉ liệt kê tham số cốt lõi. Tham số chung (`id`, `title`, `caption`, `fallback`, `lang`) theo mục 17 của tài liệu chính.

**Danh mục các nhóm mã:**

| Mã | Nhóm | Mã | Nhóm |
|---|---|---|---|
| MFN | Công thức và ký hiệu | MGE | Hình học và tô-pô |
| MSM | Khối ngữ nghĩa toán học | MPB | Xác suất và thống kê |
| MPF | Chứng minh và lập luận | MDM | Toán rời rạc, tổ hợp, đồ thị |
| MPR | Bài tập và bài toán | MNM | Giải tích số và tính toán |
| MRF | Tham chiếu, chỉ mục, trích dẫn | MAP | Toán ứng dụng |
| MLG | Logic, tập hợp, nền tảng | MOL | Toán Olympic và kỹ thuật |
| MNT | Số học và lý thuyết số | MIN | Công cụ tính toán, CAS, hình thức |
| MAL | Đại số | MVZ | Trực quan hóa |
| MCL | Giải tích | MPD | Sư phạm toán |
| MHS | Lịch sử và văn hóa toán | MFM | Hình thức hóa (Lean) |

---

## 1. Nguyên tắc riêng cho component toán học

1. **Minh họa không phải chứng minh.** Mọi widget tương tác mang nhãn "minh họa" khi nó chỉ cho thấy ví dụ cụ thể, và dẫn tới chứng minh tương ứng. Điều này tránh ngộ nhận "thử nhiều trường hợp là đủ".
2. **Một nguồn sự thật cho mỗi mệnh đề.** Phát biểu định lý nằm trong **kho định lý** (id, phát biểu, trạng thái, phụ thuộc). Mọi chỗ nhắc lại đều lấy từ kho, không gõ lại.
3. **Ký hiệu nhất quán toàn sách.** Một **bảng ký hiệu** (notation registry) quy định $\mathbb{N}$ có chứa $0$ hay không, $\log$ là cơ số nào, $\subset$ hay $\subseteq$, và kiểm tra trùng lặp lúc build.
4. **Chính xác trước, đẹp sau.** Tính toán dùng số hữu tỉ chính xác (BigInt) hoặc độ chính xác tùy ý khi cần; hiển thị số thực dấu phẩy động kèm cảnh báo sai số.
5. **Mỗi lập luận có cấu trúc.** Chứng minh có nhãn rõ (phản chứng, quy nạp, xét trường hợp), mỗi bước có lý do, tách trực giác khỏi chặt chẽ.
6. **Đánh số và tham chiếu tự động** cho định lý, công thức, hình, bài tập; liên kết sai làm build thất bại.
7. **Công thức đọc được bằng trình đọc màn hình** (MathML, mô tả thay thế cho hình và đồ thị).
8. **Mọi hình có phương án tĩnh** (SVG, bảng số) cho in ấn và tiếp cận.
9. **Giảm chuyển động**: hoạt hình không tự phát khi `prefers-reduced-motion`.
10. **Kiểm thử số học**: mỗi widget có kiểm thử đối chiếu nghiệm đã biết và các trường hợp biên.
11. **Tách mức độ chặt chẽ.** Người đọc có thể chuyển giữa "trực giác", "chứng minh đầy đủ" và "hình thức hóa" cho cùng một định lý.

---

## 2. Kiến trúc và chuẩn dữ liệu

**Kho định lý** (một nguồn, nhiều chương dùng):

```json
// data/theorems/euclid-infinitude.json
{
  "id": "thm-euclid",
  "kind": "theorem",
  "name": { "vi": "Định lý Euclid", "en": "Euclid's theorem" },
  "statement": "Có vô hạn số nguyên tố.",
  "tex": "\\#\\{p \\text{ nguyên tố}\\}=\\infty",
  "status": "proved",
  "dependsOn": ["def-prime", "thm-fta"],
  "tags": ["số học", "số nguyên tố"],
  "history": { "who": "Euclid", "when": "c. 300 TCN" }
}
```

Gọi trong MDX: `<TheoremRef id="thm-euclid" />` hoặc `<Theorem id="thm-euclid" />` (lấy phát biểu từ kho).

**Bảng ký hiệu:**

```yaml
# data/notation.yaml
N: { tex: "\\mathbb{N}", meaning: "tập số tự nhiên", includesZero: false }
log: { tex: "\\log", meaning: "logarit tự nhiên", base: e }
```

**Lõi tính toán `mathkit`** (thuần logic, chạy lúc build hoặc ở Worker):

```
packages/mathkit/src/
  numeric/    rational (BigInt), decimal (độ chính xác tùy ý), interval, complex
  symbolic/   parse, simplify, expand, solve, derive, integrate  (CAS)
  linalg/     matrix, rref, eigen, svd
  geometry/   points, lines, circles, constructions, transforms
  combinatorics/ counting, partitions, graphs
  numbertheory/ gcd, modular, primes, factor
  plot/       function sampler, contour, parametric, implicit
  proof/      induction, tree, dependency graph
  tests/      known-values/, property-based/
```

**Cấu trúc thư mục component:**

```
apps/reader/src/components/math/
  foundation/ semantic/ proofs/ problems/ visual/ widgets/ pedagogy/ formal/
```

**Lưu ý về KaTeX:** KaTeX hỗ trợ phần lớn ký hiệu, `align`, `cases`, `\begin{CD}` (amscd). Nó không hỗ trợ trực tiếp `tikz-cd`, TikZ hay các gói tùy chỉnh. Giản đồ phức tạp nên xuất SVG từ LaTeX lúc build hoặc dùng công cụ như quiver.

---

## 3. MFN: Công thức và ký hiệu

| ID | Component | Hiển thị / chức năng | Props chính | Tầng |
|---|---|---|---|---|
| MFN-01 | `Equation` | Công thức đứng riêng có số, nhãn, nút sao chép LaTeX | `id`, `tag?`, `copy?` | T0 |
| MFN-02 | `EquationGroup` | Nhiều dòng căn thẳng (`align`), số từng dòng hoặc cả nhóm | `rows[]`, `numbered` | T0 |
| MFN-03 | `InlineMath` | Công thức trong dòng, có chú giải khi rê chuột | `tex`, `explain?` | T0 |
| MFN-04 | `Derivation` | Biến đổi từng bước có lý do ở bên phải | `steps[]` (`tex`, `why`) | T0 |
| MFN-05 | `AlgebraSteps` | Biến đổi đại số có hiển thị phép làm ở mỗi dòng (cộng hai vế…) | `expr`, `ops[]` | T1 |
| MFN-06 | `Annotate` | Mũi tên, ngoặc chú thích trên công thức | `targets[]` | T1 |
| MFN-07 | `Highlight` | Tô nổi một phần công thức đồng bộ với đoạn văn | `id`, `color` | T1 |
| MFN-08 | `ColorTerms` | Tô màu từng đại lượng nhất quán (cùng ký hiệu, cùng màu) | `map` | T1 |
| MFN-09 | `Underbrace` | Ngoặc dưới có nhãn, giải thích từng nhóm hạng tử | `tex`, `labels[]` | T1 |
| MFN-10 | `ExpandSum` | Khai triển $\sum$, $\prod$, $\int$ thành vài số hạng đầu, "…", số hạng cuối | `expr`, `terms` | T1 |
| MFN-11 | `Matrix` | Ma trận với tô sáng hàng, cột, ô | `data`, `highlight` | T0 |
| MFN-12 | `Cases` | Hàm từng khúc, hệ điều kiện | `rows[]` | T0 |
| MFN-13 | `CommutativeDiagram` | Giản đồ giao hoán (amscd hoặc SVG từ tikz-cd, quiver) | `src` | T2 |
| MFN-14 | `EquationDiff` | So sánh hai dạng công thức, tô khác biệt | `a`, `b` | T3 |
| MFN-15 | `Boxed` | Khung kết quả cuối cùng | `tex` | T1 |
| MFN-16 | `CancelTerms` | Gạch bỏ các hạng tử triệt tiêu | `tex`, `cancel[]` | T2 |
| MFN-17 | `Symbol` | Ký hiệu có định nghĩa, liên kết tới bảng ký hiệu | `name` | T0 |
| MFN-18 | `NotationTable` | Bảng ký hiệu của chương hoặc cả sách | `scope` | T1 |
| MFN-19 | `SetBuilder` | Ký hiệu tập hợp $\{x\mid P(x)\}$, hiển thị mô tả | `tex` | T1 |
| MFN-20 | `IntervalNotation` | Khoảng, đoạn, nửa khoảng, kèm trục số | `a`, `b`, `closed` | T1 |
| MFN-21 | `Fraction` | Phân số trực quan (thanh, hình tròn) | `p`, `q` | T1 |
| MFN-22 | `LongDivision` | Phép chia đặt tính, chia đa thức | `a`, `b`, `kind` | T2 |
| MFN-23 | `ColumnArithmetic` | Cộng, trừ, nhân đặt tính | `a`, `b`, `op` | T2 |
| MFN-24 | `PlaceValue` | Giá trị theo vị trí, cơ số bất kỳ | `n`, `base` | T2 |
| MFN-25 | `NumberLine` | Trục số, điểm, khoảng, phép tính | `marks[]`, `range` | T1 |
| MFN-26 | `ScientificNotation` | Ký hiệu khoa học, làm tròn | `value`, `sig` | T2 |
| MFN-27 | `RoundingDemo` | Làm tròn và sai số | `value`, `places` | T2 |
| MFN-28 | `Radical` | Căn thức: rút gọn, trục căn | `expr` | T2 |
| MFN-29 | `Binomial` | Hệ số nhị thức, tam giác Pascal | `n`, `k` | T1 |
| MFN-30 | `MathSpeak` | Chuỗi đọc công thức cho trình đọc màn hình | `tex`, `lang` | T1 |
| MFN-31 | `LaTeXSource` | Mã LaTeX gốc cạnh kết quả, nút sao chép | `tex` | T1 |
| MFN-32 | `EquationRefPreview` | Xem trước công thức khi rê chuột vào tham chiếu | `to` | T2 |
| MFN-33 | `FormulaSheet` | Bảng công thức cần nhớ, nhóm theo chủ đề | `topic` | T1 |
| MFN-34 | `Tag` | Nhãn riêng cho công thức, ví dụ $(\star)$, $(\dagger)$ | `symbol` | T2 |
| MFN-35 | `Tensor` | Ký hiệu chỉ số, quy ước Einstein | `symbol`, `indices` | T3 |

---

## 4. MSM: Khối ngữ nghĩa toán học

Tất cả chia sẻ chung `title?`, `id?`, `number?` (tự động), `tone?`. Khi có `id` khớp kho định lý, phát biểu có thể lấy từ kho.

| ID | Component | Mục đích | Props riêng | Tầng |
|---|---|---|---|---|
| MSM-01 | `Definition` | Định nghĩa | `term`, `en?` | T0 |
| MSM-02 | `Axiom` / `Postulate` | Tiên đề | | T0 |
| MSM-03 | `Theorem` | Định lý | `name?` (tên người) | T0 |
| MSM-04 | `Lemma` | Bổ đề | | T0 |
| MSM-05 | `Proposition` | Mệnh đề | | T0 |
| MSM-06 | `Corollary` | Hệ quả | `of?` | T0 |
| MSM-07 | `Conjecture` | Giả thuyết | `status` (`open`/`proved`/`disproved`) | T1 |
| MSM-08 | `Claim` | Khẳng định phụ trong chứng minh | | T1 |
| MSM-09 | `Fact` | Sự kiện đã biết, dẫn nguồn, không chứng minh | `cite?` | T1 |
| MSM-10 | `Property` | Tính chất | | T1 |
| MSM-11 | `Identity` | Đồng nhất thức đáng nhớ | | T1 |
| MSM-12 | `Remark` / `Note` | Nhận xét, lưu ý | | T0 |
| MSM-13 | `Example` | Ví dụ | `solved?` | T0 |
| MSM-14 | `NonExample` | Phản ví dụ nhẹ, trường hợp không thỏa định nghĩa | | T1 |
| MSM-15 | `Counterexample` | Phản ví dụ bác bỏ mệnh đề | `of` | T1 |
| MSM-16 | `Notation` | Quy ước ký hiệu (tự thêm vào bảng ký hiệu) | `symbol` | T0 |
| MSM-17 | `Convention` | Quy ước | | T1 |
| MSM-18 | `Terminology` | Thuật ngữ, tên gọi khác, tên tiếng Anh | `terms[]` | T2 |
| MSM-19 | `Construction` | Phép dựng (hình học, đại số) có các bước | `steps[]` | T1 |
| MSM-20 | `Algorithm` | Thuật toán có tên, đầu vào, đầu ra, độ phức tạp | `name`, `complexity` | T1 |
| MSM-21 | `Strategy` | Phương pháp, chiến lược giải một lớp bài | `name` | T1 |
| MSM-22 | `Intuition` | Giải thích trực giác | | T0 |
| MSM-23 | `Motivation` | Dẫn dắt: vì sao cần khái niệm này | | T1 |
| MSM-24 | `Overview` | Tổng quan chương, bản đồ ý tưởng | | T1 |
| MSM-25 | `Roadmap` | Lộ trình các bước của một chứng minh dài | `steps[]` | T2 |
| MSM-26 | `Summary` | Tóm tắt kết quả | `items[]` | T1 |
| MSM-27 | `Pitfall` | Cạm bẫy, lỗi thường gặp | `wrong`, `right` | T1 |
| MSM-28 | `Warning` | Cảnh báo về điều kiện, ngoại lệ | | T1 |
| MSM-29 | `SpecialCase` | Trường hợp đặc biệt của định lý | `of` | T2 |
| MSM-30 | `Generalization` | Mở rộng, tổng quát hóa | `of` | T2 |
| MSM-31 | `Application` | Ứng dụng | `field` | T2 |
| MSM-32 | `OpenProblem` | Bài toán mở | `status`, `since` | T3 |
| MSM-33 | `Observation` | Quan sát dẫn tới giả thuyết | | T2 |
| MSM-34 | `Question` | Câu hỏi suy ngẫm | | T2 |
| MSM-35 | `AsideProof` | Chứng minh phụ đặt ngoài mạch chính | `of` | T3 |

---

## 5. MPF: Chứng minh và lập luận

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MPF-01 | `Proof` | Chứng minh, dấu ■ tự thêm, thu gọn được | `of?`, `intuition?`, `collapsible?`, `defaultOpen?` | T0 |
| MPF-02 | `ProofSketch` | Phác thảo chứng minh | | T1 |
| MPF-03 | `ProofIdea` | Ý tưởng chính trước khi vào chi tiết | | T1 |
| MPF-04 | `Step` / `Case` | Bước hoặc trường hợp có nhãn tự đánh số | `label` | T0 |
| MPF-05 | `ByContradiction` | Chứng minh phản chứng có khung giả sử và mâu thuẫn | `assume`, `contradiction` | T1 |
| MPF-06 | `ByInduction` | Quy nạp: cơ sở, giả thiết, bước quy nạp | `base`, `hyp`, `step` | T0 |
| MPF-07 | `StrongInduction` | Quy nạp mạnh | `base`, `step` | T1 |
| MPF-08 | `ByCases` | Xét các trường hợp loại trừ lẫn nhau, đầy đủ | `cases[]` | T1 |
| MPF-09 | `Contrapositive` | Chứng minh bằng phản đảo | | T1 |
| MPF-10 | `Constructive` / `NonConstructive` | Nhãn loại chứng minh tồn tại | | T2 |
| MPF-11 | `WLOG` | "Không mất tính tổng quát" kèm lý do | `why` | T1 |
| MPF-12 | `Pigeonhole` | Khung nguyên lý Dirichlet, xác định chuồng, bồ câu | `pigeons`, `holes` | T2 |
| MPF-13 | `DoubleCounting` | Đếm hai cách | `ways[]` | T2 |
| MPF-14 | `Extremal` | Nguyên lý cực hạn | | T2 |
| MPF-15 | `Invariant` | Bất biến, đơn biến | `quantity` | T2 |
| MPF-16 | `Descent` | Phương pháp lùi vô hạn | | T2 |
| MPF-17 | `ProbabilisticMethod` | Phương pháp xác suất | | T3 |
| MPF-18 | `ProofDependencyGraph` | Đồ thị phụ thuộc giữa các kết quả (từ kho định lý) | `root` | T2 |
| MPF-19 | `ProofTree` | Cây suy diễn, khối lập luận | `nodes` | T3 |
| MPF-20 | `ProofOrdering` | Sắp xếp các bước thành chứng minh đúng (Parsons) | `steps[]` | T2 |
| MPF-21 | `ProofFillGap` | Điền khoảng trống trong chứng minh | `template`, `answers` | T2 |
| MPF-22 | `FindTheError` | Tìm lỗi trong chứng minh sai | `proof`, `error` | T2 |
| MPF-23 | `Fallacy` | Ngụy biện nổi tiếng ($1=2$, mọi tam giác cân…) | `name` | T2 |
| MPF-24 | `ProofComparison` | Nhiều cách chứng minh cùng định lý | `proofs[]` | T2 |
| MPF-25 | `VisualProof` | Chứng minh không lời, ảnh động từng bước | `figure` | T2 |
| MPF-26 | `InductionDominoes` | Hoạt hình quân cờ domino cho quy nạp | `n` | T2 |
| MPF-27 | `EpsilonDeltaGame` | Trò chơi $\varepsilon$–$\delta$ với người đối thoại | `limit` | T2 |
| MPF-28 | `Quantifiers` | Cấu trúc $\forall\exists$ và phủ định từng bước | `statement` | T1 |
| MPF-29 | `ProofChecklist` | Danh sách kiểm tra tính chặt chẽ | `items[]` | T3 |
| MPF-30 | `FormalProofBlock` | Chứng minh hình thức (liên kết Lean) | `lean` | T3 |
| MPF-31 | `Remark On Proof` | Bình luận sau chứng minh (điều kiện nào cần thiết) | | T2 |
| MPF-32 | `KeyLemma` | Đánh dấu bổ đề then chốt của chứng minh | `id` | T2 |
| MPF-33 | `Gap` | Đánh dấu bước còn bỏ ngỏ (chứng minh chưa đầy đủ) | `reason` | T3 |
| MPF-34 | `QED` | Dấu kết thúc (■, □) tùy chọn | `style` | T0 |
| MPF-35 | `Rigor Toggle` | Chuyển mức: trực giác, chứng minh, hình thức | `levels` | T3 |

---

## 6. MPR: Bài tập và bài toán

| ID | Component | Mục đích | Props chính | Tầng |
|---|---|---|---|---|
| MPR-01 | `Exercise` | Bài tập | `n`, `level`, `source?`, `tags?` | T0 |
| MPR-02 | `Solution` | Lời giải thu gọn, tách khỏi đề | `defaultOpen?` | T0 |
| MPR-03 | `Hint` / `HintLadder` | Gợi ý từng bậc, không lộ đáp án | `hints[]` | T0 |
| MPR-04 | `Problem` | Bài toán lớn, có tên | `title`, `level` | T1 |
| MPR-05 | `Challenge` | Thử thách nâng cao | `reward?` | T2 |
| MPR-06 | `WorkedExample` | Ví dụ giải từng bước, hiện dần | `steps[]` | T0 |
| MPR-07 | `MultiPart` | Bài nhiều ý (a), (b), (c) | `parts[]` | T1 |
| MPR-08 | `ProblemSet` | Bộ bài tập theo mức độ, chủ đề | `problems[]`, `filter` | T1 |
| MPR-09 | `AlternativeSolution` | Cách giải khác | `method` | T2 |
| MPR-10 | `CommonError` | Lỗi sai điển hình | `wrong`, `why` | T1 |
| MPR-11 | `Generalize` | Mở rộng sau lời giải | | T2 |
| MPR-12 | `Quiz` | Trắc nghiệm nhiều câu, có giải thích | `questions[]` | T1 |
| MPR-13 | `NumericAnswer` | Ô đáp số, chấm theo dung sai | `answer`, `tol` | T1 |
| MPR-14 | `SymbolicAnswer` | Đáp số là biểu thức, kiểm tra tương đương bằng CAS | `answer`, `vars` | T2 |
| MPR-15 | `MatrixAnswer` | Nhập ma trận, vector | `answer` | T2 |
| MPR-16 | `SetAnswer` | Nhập tập hợp, khoảng | `answer` | T2 |
| MPR-17 | `IntervalAnswer` | Nhập khoảng nghiệm bất phương trình | `answer` | T2 |
| MPR-18 | `ProofAnswer` | Nhập chứng minh có cấu trúc, tự chấm cấu trúc | `rubric` | T3 |
| MPR-19 | `GraphAnswer` | Vẽ đồ thị bằng điểm kéo thả, so khớp | `target` | T3 |
| MPR-20 | `FillBlank` | Điền chỗ trống trong công thức, chứng minh | `template`, `answers` | T1 |
| MPR-21 | `MatchPairs` | Ghép đôi (công thức với tên, đồ thị với hàm số) | `pairs[]` | T2 |
| MPR-22 | `RandomizedProblem` | Bài tham số hóa, sinh số liệu ngẫu nhiên có hạt giống | `template`, `seed` | T2 |
| MPR-23 | `AnswerChecker` | Kiểm tra đáp số tức thì, báo kiểu sai | `check` | T2 |
| MPR-24 | `Rubric` | Thang chấm mô tả theo mức | `levels[]` | T2 |
| MPR-25 | `MarkingScheme` | Thang điểm (barem) từng ý, từng bước | `items[]` (`desc`, `pts`) | T1 |
| MPR-26 | `OlympiadProblem` | Bài Olympic có nguồn, năm, điểm | `source`, `year`, `points` | T1 |
| MPR-27 | `CompetitionArchive` | Kho đề thi (IMO, VMO, APMO, USAMO…) có bộ lọc | `contest`, `year`, `topic` | T3 |
| MPR-28 | `ProblemSeries` | Chuỗi bài dẫn dắt từ dễ tới khó quanh một ý tưởng | `problems[]` | T2 |
| MPR-29 | `DiagnosticTest` | Bài kiểm tra chẩn đoán điểm mạnh yếu | `items[]` | T3 |
| MPR-30 | `DifficultyBadge` | Nhãn độ khó (cơ bản, trung bình, nâng cao, Olympic) | `level` | T1 |
| MPR-31 | `ProblemOfTheWeek` | Bài toán định kỳ | `date` | T3 |
| MPR-32 | `SourceTag` | Nguồn của bài | `source` | T1 |
| MPR-33 | `Estimation` | Bài ước lượng, cỡ độ lớn | `steps[]` | T3 |
| MPR-34 | `ProofExercise` | Bài chứng minh có hướng dẫn cấu trúc | `claim`, `hints[]` | T2 |
| MPR-35 | `SelfCheck` | Danh sách tự kiểm tra bài làm | `items[]` | T2 |

---

## 7. MRF: Tham chiếu, chỉ mục, trích dẫn

| ID | Component | Mục đích | Props chính | Tầng |
|---|---|---|---|---|
| MRF-01 | `Ref` | Tham chiếu định lý, công thức, hình, bài tập, mục | `to`, `form?` | T0 |
| MRF-02 | `TheoremRef` | Trích dẫn nguyên phát biểu định lý từ kho | `id`, `inline?` | T1 |
| MRF-03 | `Cite` | Trích dẫn tài liệu | `key`, `page?` | T0 |
| MRF-04 | `Bibliography` | Tài liệu tham khảo | `style`, `source` | T1 |
| MRF-05 | `Footnote` | Chú thích cuối, liên kết hai chiều | `id` | T0 |
| MRF-06 | `Sidenote` | Ghi chú bên lề đánh số (Tufte) | `title?` | T0 |
| MRF-07 | `Marginnote` | Ghi chú lề không đánh số | | T1 |
| MRF-08 | `Term` | Thuật ngữ có định nghĩa khi rê chuột | `of` | T1 |
| MRF-09 | `Glossary` | Bảng thuật ngữ Việt–Anh | `terms` | T1 |
| MRF-10 | `IndexEntry` | Đánh dấu mục chỉ mục | `term`, `sub?` | T2 |
| MRF-11 | `Index` | Chỉ mục tự sinh | | T2 |
| MRF-12 | `Backlinks` | "Chương nào dùng kết quả này" | `id` | T2 |
| MRF-13 | `TheoremIndex` | Danh sách mọi định lý, bổ đề của sách, lọc theo chủ đề | `filter` | T2 |
| MRF-14 | `NotationIndex` | Danh sách ký hiệu và trang đầu xuất hiện | | T2 |
| MRF-15 | `PrerequisiteGraph` | Đồ thị kiến thức cần có giữa các mục | `from` | T2 |
| MRF-16 | `ConceptMap` | Bản đồ khái niệm liên kết | `nodes`, `edges` | T2 |
| MRF-17 | `DependencyTable` | Bảng "kết quả nào dùng kết quả nào" | `scope` | T3 |
| MRF-18 | `Permalink` | Liên kết cố định tới đoạn | `id` | T1 |
| MRF-19 | `FurtherReading` | Đọc thêm có chú thích | `items[]` | T1 |
| MRF-20 | `CrossBookLink` | Liên kết sang sách, chương khác | `book`, `chapter` | T2 |
| MRF-21 | `CiteThis` | "Trích dẫn trang này" (BibTeX, APA) | `formats` | T2 |
| MRF-22 | `Errata` | Đính chính có ngày, mức độ | `items[]` | T2 |
| MRF-23 | `ChangeNote` | Ghi chú phiên bản của một mục | `since` | T3 |
| MRF-24 | `QuickReference` | Thẻ tra nhanh (công thức, bảng) | `topic` | T2 |

---

## 8. MLG: Logic, tập hợp và nền tảng

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MLG-01 | `TruthTable` | Bảng chân trị sinh từ biểu thức, so sánh tương đương | `vars`, `expr` | T0 |
| MLG-02 | `LogicEvaluator` | Tính giá trị biểu thức logic từng bước | `expr` | T1 |
| MLG-03 | `QuantifierNegation` | Phủ định lượng từ từng bước | `statement` | T1 |
| MLG-04 | `ImplicationExplorer` | Mệnh đề thuận, đảo, phản đảo, phủ định | `p`, `q` | T1 |
| MLG-05 | `Venn` | Biểu đồ Venn 2 đến 3 tập, tô vùng | `sets`, `expr` | T0 |
| MLG-06 | `SetOperations` | Hợp, giao, hiệu, phần bù tương tác | `A`, `B` | T1 |
| MLG-07 | `Relation` | Quan hệ: đồ thị mũi tên, ma trận, các tính chất | `set`, `pairs` | T2 |
| MLG-08 | `EquivalenceClasses` | Quan hệ tương đương, phân hoạch | `relation` | T2 |
| MLG-09 | `PartialOrder` | Thứ tự riêng, sơ đồ Hasse | `poset` | T2 |
| MLG-10 | `Lattice` | Dàn, cận trên nhỏ nhất, cận dưới lớn nhất | `lattice` | T3 |
| MLG-11 | `FunctionMap` | Ánh xạ: đơn ánh, toàn ánh, song ánh (sơ đồ mũi tên) | `domain`, `codomain`, `map` | T1 |
| MLG-12 | `Composition` | Hợp của ánh xạ, hàm ngược | `f`, `g` | T2 |
| MLG-13 | `Cardinality` | So sánh lực lượng, song ánh | `A`, `B` | T2 |
| MLG-14 | `HilbertHotel` | Khách sạn Hilbert, hoạt hình | `scenario` | T2 |
| MLG-15 | `CantorDiagonal` | Đường chéo Cantor tương tác | `list` | T1 |
| MLG-16 | `CantorSet` | Tập Cantor, các bước dựng | `n` | T2 |
| MLG-17 | `Countability` | Đếm được $\mathbb{Q}$, $\mathbb{N}\times\mathbb{N}$ | `set` | T2 |
| MLG-18 | `Ordinals` | Số thứ tự, thứ tự tốt | `alpha` | T3 |
| MLG-19 | `Paradoxes` | Russell, Cantor, Burali-Forti | `name` | T3 |
| MLG-20 | `PeanoAxioms` | Tiên đề Peano và quy nạp | | T3 |
| MLG-21 | `NaturalDeduction` | Suy diễn tự nhiên, cây chứng minh | `rules`, `goal` | T3 |
| MLG-22 | `PropositionalSolver` | Giải, tối giản biểu thức logic (SAT nhỏ) | `expr` | T3 |
| MLG-23 | `BooleanAlgebra` | Đại số Boole, luật De Morgan | `expr` | T2 |
| MLG-24 | `KarnaughMap` | Bản đồ Karnaugh | `vars`, `minterms` | T3 |
| MLG-25 | `LogicGates` | Mạch cổng logic mô phỏng | `circuit` | T3 |
| MLG-26 | `ModelTheoryDemo` | Cấu trúc, phép gán, thỏa mãn (logic bậc nhất) | `structure`, `formula` | T3 |
| MLG-27 | `Computability` | Máy Turing, bài toán dừng (minh họa) | `machine` | T3 |
| MLG-28 | `AxiomaticSystem` | Trình bày hệ tiên đề, độc lập, nhất quán | `axioms[]` | T3 |
| MLG-29 | `ChoiceZorn` | Tiên đề chọn, bổ đề Zorn, phiên bản tương đương | | T3 |
| MLG-30 | `RealConstruction` | Dựng số thực: cắt Dedekind, dãy Cauchy | `method` | T3 |

---

## 9. MNT: Số học và lý thuyết số

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MNT-01 | `Sieve` | Sàng Eratosthenes, từng lượt | `upTo` | T0 |
| MNT-02 | `PrimeSpiral` | Xoắn ốc Ulam, mẫu số nguyên tố | `n` | T2 |
| MNT-03 | `PrimalityTest` | Kiểm tra nguyên tố (chia thử, Miller–Rabin) | `n`, `method` | T2 |
| MNT-04 | `FactorizationTree` | Cây phân tích thành thừa số nguyên tố | `n` | T1 |
| MNT-05 | `GCDEuclid` | Thuật toán Euclid, từng bước, minh họa hình học | `a`, `b` | T0 |
| MNT-06 | `ExtendedEuclid` | Euclid mở rộng, đẳng thức Bézout | `a`, `b` | T1 |
| MNT-07 | `ModClock` | Đồng hồ modulo, số học đồng dư | `m` | T1 |
| MNT-08 | `CongruenceSolver` | Giải đồng dư tuyến tính từng bước | `a`, `b`, `m` | T1 |
| MNT-09 | `CRT` | Định lý số dư Trung Hoa, hệ đồng dư | `system` | T1 |
| MNT-10 | `ModTable` | Bảng cộng, nhân modulo, nhóm các phần tử khả nghịch | `m`, `op` | T2 |
| MNT-11 | `EulerTotient` | Hàm $\varphi$, đồ thị, tính chất nhân tính | `n` | T1 |
| MNT-12 | `FermatEuler` | Định lý Fermat nhỏ, Euler: kiểm tra số | `a`, `n` | T1 |
| MNT-13 | `QuadraticResidue` | Thặng dư bình phương, ký hiệu Legendre, Jacobi | `p` | T2 |
| MNT-14 | `PrimitiveRoots` | Căn nguyên thủy, bậc của phần tử | `n` | T2 |
| MNT-15 | `DiscreteLog` | Logarit rời rạc | `g`, `h`, `p` | T3 |
| MNT-16 | `Diophantine` | Phương trình Diophantus tuyến tính, nghiệm tổng quát | `a`, `b`, `c` | T1 |
| MNT-17 | `PellEquation` | Phương trình Pell, nghiệm cơ bản | `d` | T3 |
| MNT-18 | `PythagoreanTriples` | Bộ ba Pythagoras, cây nguyên thủy | `depth` | T2 |
| MNT-19 | `ContinuedFraction` | Liên phân số, xấp xỉ tốt nhất | `x` | T2 |
| MNT-20 | `Farey` | Dãy Farey, cây Stern–Brocot | `n` | T3 |
| MNT-21 | `Collatz` | Dãy Collatz, quỹ đạo, cây | `n` | T2 |
| MNT-22 | `ArithmeticFunctions` | Các hàm $\tau$, $\sigma$, $\varphi$, $\mu$, đồ thị | `fn`, `range` | T2 |
| MNT-23 | `MobiusInversion` | Nghịch đảo Möbius, tích chập Dirichlet | `f` | T3 |
| MNT-24 | `PerfectNumbers` | Số hoàn hảo, số bạn bè, số hoàn hảo Mersenne | `range` | T2 |
| MNT-25 | `FibonacciLucas` | Dãy Fibonacci, Lucas, tỷ lệ vàng, công thức Binet | `n` | T1 |
| MNT-26 | `PascalMod` | Tam giác Pascal modulo $p$ (Sierpinski) | `p`, `rows` | T2 |
| MNT-27 | `BaseConverter` | Đổi cơ số, hệ nhị phân, thập lục phân | `n`, `base` | T1 |
| MNT-28 | `DivisibilityRules` | Dấu hiệu chia hết | `n` | T2 |
| MNT-29 | `RepeatingDecimal` | Số thập phân vô hạn tuần hoàn | `p`, `q` | T2 |
| MNT-30 | `PrimeCounting` | $\pi(x)$ so với $x/\ln x$, $\mathrm{Li}(x)$ | `range` | T2 |
| MNT-31 | `ZetaZeros` | Hàm zeta, không điểm, đường tới hạn | `range` | T3 |
| MNT-32 | `EulerProduct` | Tích Euler, chuỗi Dirichlet | `s` | T3 |
| MNT-33 | `PrimeGaps` | Khoảng cách giữa các số nguyên tố, cặp sinh đôi | `range` | T2 |
| MNT-34 | `SumOfSquares` | Biểu diễn thành tổng hai, bốn bình phương | `n` | T2 |
| MNT-35 | `Partitions` | Phân hoạch số nguyên, biểu đồ Young | `n` | T2 |
| MNT-36 | `RSADemo` | RSA từng bước (số nhỏ), cảnh báo chỉ để minh họa | `p`, `q`, `m` | T2 |
| MNT-37 | `EllipticCurveFp` | Đường cong elliptic trên $\mathbb{F}_p$, phép cộng điểm | `a`, `b`, `p` | T3 |
| MNT-38 | `PAdic` | Số $p$-adic, cây | `p` | T3 |
| MNT-39 | `IrrationalityProof` | Chứng minh $\sqrt2$ vô tỷ và hình học | `n` | T2 |
| MNT-40 | `EgyptianFractions` | Phân số Ai Cập, thuật toán tham lam | `p`, `q` | T3 |
| MNT-41 | `MagicSquares` | Ma phương | `n` | T3 |
| MNT-42 | `LTE` | Bổ đề nâng số mũ (LTE), kiểm tra số | `p`, `a`, `b`, `n` | T2 |
| MNT-43 | `OrderOfElement` | Cấp (order) của $a$ modulo $n$ | `a`, `n` | T2 |
| MNT-44 | `Zsigmondy` | Định lý Zsigmondy, ước nguyên tố nguyên thủy | `a`, `b`, `n` | T3 |

---

## 10. MAL: Đại số

### 10.1 Đại số sơ cấp và đa thức

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MAL-01 | `PolynomialOps` | Cộng, nhân, chia đa thức, sơ đồ Horner | `p`, `q` | T1 |
| MAL-02 | `Factoring` | Phân tích đa thức từng bước (nhóm hạng tử, hằng đẳng thức) | `expr` | T1 |
| MAL-03 | `QuadraticSolver` | Phương trình bậc hai, biệt thức, đồ thị parabol, hoàn thành bình phương | `a`, `b`, `c` | T0 |
| MAL-04 | `EquationSolver` | Giải phương trình, hiển thị phép biến đổi mỗi bước | `expr` | T1 |
| MAL-05 | `InequalitySolver` | Bất phương trình, bảng xét dấu, trục số | `expr` | T1 |
| MAL-06 | `SignChart` | Bảng xét dấu | `factors[]` | T1 |
| MAL-07 | `SystemOfEquations` | Hệ phương trình: hình học giao điểm, khử, thế | `eqs[]` | T1 |
| MAL-08 | `AbsoluteValue` | Giá trị tuyệt đối, đồ thị, phương trình | `expr` | T2 |
| MAL-09 | `ExponentsLogs` | Mũ, logarit, đồ thị, đổi cơ số | `base` | T1 |
| MAL-10 | `Sequences` | Cấp số cộng, nhân, tổng $n$ số hạng | `type`, `a`, `d` | T1 |
| MAL-11 | `RecurrenceSolver` | Giải hệ thức truy hồi tuyến tính | `rec` | T2 |
| MAL-12 | `Vieta` | Định lý Vieta, tổng và tích nghiệm | `poly` | T1 |
| MAL-13 | `PolynomialRoots` | Nghiệm đa thức trên mặt phẳng phức | `poly` | T2 |
| MAL-14 | `RationalRootTest` | Định lý nghiệm hữu tỉ | `poly` | T2 |
| MAL-15 | `LagrangeInterpolation` | Nội suy Lagrange, đa thức qua các điểm | `points[]` | T2 |
| MAL-16 | `NewtonSums` | Tổng lũy thừa Newton | `poly` | T3 |
| MAL-17 | `ChebyshevPolynomials` | Đa thức Chebyshev | `n` | T3 |
| MAL-18 | `PartialFractions` | Phân tích phân thức hữu tỉ | `expr` | T2 |
| MAL-19 | `Resultant` | Kết thức, nghiệm chung | `p`, `q` | T3 |
| MAL-20 | `AMGMVisual` | Bất đẳng thức AM-GM trực quan | `n` | T1 |
| MAL-21 | `FunctionTransform` | Phép biến đổi đồ thị (tịnh tiến, co giãn, đối xứng) | `fn` | T1 |
| MAL-22 | `FunctionProperties` | Chẵn lẻ, đơn điệu, tuần hoàn, hàm ngược | `fn` | T1 |
| MAL-23 | `Trigonometry` | Đường tròn lượng giác, công thức, đồ thị | `fn` | T0 |
| MAL-24 | `TrigIdentities` | Đồng nhất thức lượng giác, biến đổi từng bước | `identity` | T2 |

### 10.2 Đại số tuyến tính

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MAL-30 | `VectorPlayground` | Vector 2D, 3D: cộng, nhân vô hướng, tích vô hướng, có hướng | `vectors[]` | T0 |
| MAL-31 | `MatrixOps` | Phép toán ma trận, hiển thị từng phần tử tích | `A`, `B`, `op` | T0 |
| MAL-32 | `RowReduction` | Khử Gauss, RREF từng bước | `A` | T0 |
| MAL-33 | `LinearSystemGeometry` | Hệ tuyến tính: giao của các đường, mặt phẳng | `system` | T1 |
| MAL-34 | `Determinant` | Định thức: diện tích, thể tích, khai triển | `A` | T1 |
| MAL-35 | `Inverse` | Ma trận nghịch đảo bằng khử Gauss–Jordan | `A` | T1 |
| MAL-36 | `SpanBasis` | Không gian sinh, độc lập tuyến tính, cơ sở | `vectors[]` | T1 |
| MAL-37 | `LinearTransform2D` | Biến đổi tuyến tính lên lưới và hình mẫu | `A`, `shape` | T0 |
| MAL-38 | `LinearTransform3D` | Biến đổi tuyến tính 3D | `A` | T2 |
| MAL-39 | `Eigen` | Vector riêng, giá trị riêng, hướng không đổi | `A` | T1 |
| MAL-40 | `Diagonalization` | Chéo hóa, lũy thừa ma trận | `A` | T2 |
| MAL-41 | `SVDViz` | Phân tích SVD, hình học | `A` | T2 |
| MAL-42 | `Projection` | Chiếu trực giao lên đường, mặt phẳng | `v`, `subspace` | T1 |
| MAL-43 | `GramSchmidt` | Trực giao hóa Gram–Schmidt | `vectors[]` | T2 |
| MAL-44 | `LeastSquares` | Bình phương tối thiểu, hồi quy | `data` | T1 |
| MAL-45 | `QuadraticForm` | Dạng toàn phương, mặt bậc hai | `A` | T3 |
| MAL-46 | `NullspaceColumnspace` | Không gian nghiệm, không gian cột, hạng | `A` | T2 |
| MAL-47 | `Norms` | Chuẩn $L^1$, $L^2$, $L^\infty$, quả cầu đơn vị | `p` | T2 |
| MAL-48 | `ChangeOfBasis` | Đổi cơ sở | `B1`, `B2` | T2 |
| MAL-49 | `JordanForm` | Dạng chuẩn Jordan | `A` | T3 |
| MAL-50 | `DualSpace` | Không gian đối ngẫu, tensor (minh họa) | `V` | T3 |
| MAL-51 | `MarkovMatrix` | Ma trận Markov, trạng thái dừng | `P` | T2 |
| MAL-52 | `PCAIntro` | PCA như bài toán giá trị riêng | `data` | T3 |

### 10.3 Đại số trừu tượng

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MAL-60 | `GroupTable` | Bảng Cayley, kiểm tra tiên đề nhóm | `group` | T1 |
| MAL-61 | `CayleyGraph` | Đồ thị Cayley | `group`, `generators` | T2 |
| MAL-62 | `Permutation` | Hoán vị: ký hiệu hai dòng, chu trình, dấu | `perm` | T1 |
| MAL-63 | `DihedralSymmetry` | Phép đối xứng của đa giác đều | `n` | T1 |
| MAL-64 | `SubgroupLattice` | Dàn nhóm con | `group` | T3 |
| MAL-65 | `Cosets` | Lớp ghép, định lý Lagrange | `group`, `H` | T2 |
| MAL-66 | `Homomorphism` | Đồng cấu: nhân, ảnh, định lý đẳng cấu | `f` | T2 |
| MAL-67 | `QuotientGroup` | Nhóm thương | `G`, `N` | T3 |
| MAL-68 | `CyclicGroups` | Nhóm cyclic, căn đơn vị | `n` | T1 |
| MAL-69 | `RubikGroup` | Nhóm Rubik, khối Rubik tương tác | `moves` | T3 |
| MAL-70 | `RingFieldTable` | Vành, trường: bảng phép toán | `structure` | T2 |
| MAL-71 | `FiniteField` | Trường hữu hạn $\mathbb{F}_{p^n}$ | `p`, `n` | T3 |
| MAL-72 | `PolynomialRings` | Vành đa thức, ước, đa thức bất khả quy | `ring` | T3 |
| MAL-73 | `Ideals` | Iđêan, vành thương | `ring` | T3 |
| MAL-74 | `FieldExtension` | Mở rộng trường, bậc | `F`, `alpha` | T3 |
| MAL-75 | `GaloisCorrespondence` | Tương ứng Galois, nhóm Galois | `poly` | T3 |
| MAL-76 | `Representation` | Biểu diễn nhóm | `group` | T3 |
| MAL-77 | `CategoryDiagram` | Phạm trù, hàm tử, giản đồ | `diagram` | T3 |
| MAL-78 | `Symmetry` | Đối xứng, nhóm hoa văn tường (wallpaper groups) | `group` | T3 |
| MAL-79 | `Modules` | Mô-đun, dãy khớp | `diagram` | T3 |
| MAL-80 | `LieGroupViz` | Nhóm Lie đơn giản ($SO(2)$, $SO(3)$) | `group` | T3 |

---

## 11. MCL: Giải tích

### 11.1 Dãy, chuỗi, giới hạn

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MCL-01 | `SequencePlot` | Dãy số: các số hạng, hội tụ | `a_n`, `N` | T0 |
| MCL-02 | `LimitEpsilonN` | Định nghĩa giới hạn dãy $\varepsilon$–$N$ | `seq`, `L` | T1 |
| MCL-03 | `LimitEpsilonDelta` | Giới hạn hàm $\varepsilon$–$\delta$ | `f`, `a`, `L` | T0 |
| MCL-04 | `Squeeze` | Nguyên lý kẹp | `f`, `g`, `h` | T1 |
| MCL-05 | `MonotoneBounded` | Dãy đơn điệu bị chặn | `seq` | T2 |
| MCL-06 | `CauchySequence` | Dãy Cauchy | `seq` | T3 |
| MCL-07 | `SeriesPartialSums` | Tổng riêng của chuỗi, hội tụ | `series` | T0 |
| MCL-08 | `ConvergenceTests` | Các tiêu chuẩn hội tụ (so sánh, tỉ số, căn, tích phân) | `series` | T1 |
| MCL-09 | `SeriesConvergence` | Hội tụ của chuỗi lũy thừa trên miền | `coeffs`, `x` | T1 |
| MCL-10 | `RadiusOfConvergence` | Bán kính hội tụ | `series` | T2 |
| MCL-11 | `TaylorApprox` | Khai triển Taylor, sai số, bậc | `f`, `a`, `n` | T0 |
| MCL-12 | `FourierSeries` | Chuỗi Fourier, hiện tượng Gibbs | `fn`, `N` | T1 |
| MCL-13 | `GeometricSeries` | Chuỗi hình học trực quan | `r` | T1 |
| MCL-14 | `HarmonicSeries` | Chuỗi điều hòa, phân kỳ chậm | `N` | T2 |
| MCL-15 | `AlternatingSeries` | Chuỗi đan dấu, sắp xếp lại (Riemann) | `series` | T2 |
| MCL-16 | `InfiniteProduct` | Tích vô hạn | `terms` | T3 |
| MCL-17 | `EulerNumber` | Số $e$ qua các định nghĩa khác nhau | `method` | T1 |

### 11.2 Hàm một biến

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MCL-20 | `FunctionGrapher` | Đồ thị hàm số, phóng to, đọc giá trị | `fn[]`, `domain` | T0 |
| MCL-21 | `Continuity` | Liên tục, gián đoạn, phân loại | `f`, `a` | T1 |
| MCL-22 | `IVT` | Định lý giá trị trung gian | `f`, `[a,b]` | T1 |
| MCL-23 | `DerivativeTangent` | Đạo hàm, cát tuyến thành tiếp tuyến | `f`, `x0` | T0 |
| MCL-24 | `DerivativeGraph` | Đồ thị đạo hàm bên cạnh đồ thị hàm số | `f` | T1 |
| MCL-25 | `MVT` / `Rolle` | Định lý giá trị trung bình, Rolle | `f`, `[a,b]` | T1 |
| MCL-26 | `LHopital` | Quy tắc L'Hôpital, kiểm tra điều kiện | `f`, `g` | T2 |
| MCL-27 | `CurveSketching` | Khảo sát hàm số: tập xác định, đơn điệu, cực trị, lồi, tiệm cận | `f` | T1 |
| MCL-28 | `Optimization` | Bài toán cực trị thực tế | `scenario` | T1 |
| MCL-29 | `RelatedRates` | Biến thiên liên đới | `scenario` | T2 |
| MCL-30 | `LinearApprox` | Xấp xỉ tuyến tính, vi phân | `f`, `a` | T1 |
| MCL-31 | `NewtonMethod` | Phương pháp Newton, hội tụ | `f`, `x0` | T1 |
| MCL-32 | `RiemannSum` | Tổng Riemann (trái, phải, giữa, trên, dưới) | `f`, `n`, `rule` | T0 |
| MCL-33 | `DefiniteIntegral` | Tích phân xác định như diện tích có dấu | `f`, `[a,b]` | T0 |
| MCL-34 | `FTC` | Định lý cơ bản của giải tích, hàm tích lũy | `f` | T1 |
| MCL-35 | `Antiderivative` | Họ nguyên hàm, trường hướng | `f` | T1 |
| MCL-36 | `IntegrationTechniques` | Đổi biến, từng phần, phân thức: từng bước | `expr` | T2 |
| MCL-37 | `ImproperIntegral` | Tích phân suy rộng | `f` | T2 |
| MCL-38 | `AreaBetweenCurves` | Diện tích giữa hai đường cong | `f`, `g` | T1 |
| MCL-39 | `SolidOfRevolution` | Thể tích tròn xoay (đĩa, vỏ trụ) 3D | `f`, `axis`, `method` | T1 |
| MCL-40 | `ArcLength` | Độ dài cung | `f` | T2 |
| MCL-41 | `SurfaceArea` | Diện tích mặt tròn xoay | `f` | T3 |
| MCL-42 | `ParametricCurve` | Đường cong tham số, vận tốc | `x(t)`, `y(t)` | T1 |
| MCL-43 | `PolarCurve` | Đường cong cực, diện tích | `r(θ)` | T1 |
| MCL-44 | `Curvature` | Độ cong, đường tròn mật tiếp | `curve` | T3 |
| MCL-45 | `Inequalities Calculus` | Bất đẳng thức qua giải tích (Jensen, Bernoulli) | `f` | T2 |
| MCL-46 | `SpecialLimits` | Các giới hạn đặc biệt $\sin x/x$, $(1+1/n)^n$ | `which` | T1 |
| MCL-47 | `WeierstrassFunction` | Hàm liên tục khắp nơi, không khả vi ở đâu | `N` | T3 |
| MCL-48 | `Convexity` | Hàm lồi, bất đẳng thức Jensen | `f` | T2 |

### 11.3 Giải tích nhiều biến và vectơ

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MCL-60 | `Surface3D` | Mặt $z=f(x,y)$ xoay, cắt | `f`, `domain` | T0 |
| MCL-61 | `ContourMap` | Đường mức và gradient | `f` | T1 |
| MCL-62 | `PartialDerivatives` | Đạo hàm riêng, mặt cắt | `f`, `point` | T1 |
| MCL-63 | `Gradient` | Gradient, hướng tăng nhanh nhất | `f`, `point` | T1 |
| MCL-64 | `DirectionalDerivative` | Đạo hàm theo hướng | `f`, `u` | T2 |
| MCL-65 | `TangentPlane` | Mặt phẳng tiếp xúc | `f`, `point` | T2 |
| MCL-66 | `LagrangeMultipliers` | Nhân tử Lagrange, ràng buộc | `f`, `g` | T2 |
| MCL-67 | `CriticalPoints` | Cực trị nhiều biến, ma trận Hessian | `f` | T2 |
| MCL-68 | `DoubleIntegral` | Tích phân kép, thể tích | `f`, `region` | T1 |
| MCL-69 | `TripleIntegral` | Tích phân bội ba | `f`, `region` | T2 |
| MCL-70 | `ChangeOfVariables` | Đổi biến, Jacobian | `map` | T2 |
| MCL-71 | `VectorField` | Trường vectơ, đường dòng | `F`, `domain` | T1 |
| MCL-72 | `LineIntegral` | Tích phân đường, công | `F`, `curve` | T2 |
| MCL-73 | `GreenTheorem` | Công thức Green | `F`, `region` | T2 |
| MCL-74 | `DivergenceCurl` | Div và curl trực quan | `F` | T2 |
| MCL-75 | `StokesGauss` | Định lý Stokes, Gauss | `F`, `surface` | T3 |
| MCL-76 | `DifferentialForms` | Dạng vi phân | `form` | T3 |
| MCL-77 | `ImplicitFunction` | Hàm ẩn, định lý hàm ngược | `F` | T3 |
| MCL-78 | `Jacobian` | Ma trận Jacobi, biến đổi cục bộ | `map` | T2 |

### 11.4 Phương trình vi phân

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MCL-90 | `SlopeField` | Trường hướng, đường tích phân | `f` | T0 |
| MCL-91 | `EulerMethod` | Phương pháp Euler, so với nghiệm đúng | `f`, `h` | T1 |
| MCL-92 | `RK4Method` | Runge–Kutta bậc 4 | `f`, `h` | T2 |
| MCL-93 | `PhasePortrait` | Mặt phẳng pha của hệ hai phương trình | `system` | T1 |
| MCL-94 | `LinearSystemODE` | Hệ tuyến tính: điểm nút, yên ngựa, xoáy | `A` | T2 |
| MCL-95 | `LogisticModel` | Mô hình logistic, phân nhánh | `r`, `K` | T1 |
| MCL-96 | `LotkaVolterra` | Mô hình săn mồi–con mồi | `params` | T2 |
| MCL-97 | `Lorenz` | Hệ Lorenz, hỗn loạn | `params` | T3 |
| MCL-98 | `HarmonicODE` | Dao động điều hòa, tắt dần | `params` | T1 |
| MCL-99 | `Bifurcation` | Sơ đồ phân nhánh | `map` | T3 |
| MCL-100 | `HeatEquation` | Phương trình nhiệt, tách biến | `u0`, `k` | T2 |
| MCL-101 | `WaveEquation` | Phương trình sóng, nghiệm d'Alembert | `c` | T2 |
| MCL-102 | `LaplaceEquation` | Phương trình Laplace, hàm điều hòa | `boundary` | T3 |
| MCL-103 | `LaplaceTransform` | Biến đổi Laplace | `f` | T3 |
| MCL-104 | `FourierTransform` | Biến đổi Fourier, phổ | `f` | T2 |
| MCL-105 | `IntegratingFactor` | Thừa số tích phân, từng bước | `ode` | T2 |
| MCL-106 | `SeparableODE` | ODE tách biến | `ode` | T1 |
| MCL-107 | `ExistenceUniqueness` | Định lý tồn tại, duy nhất, phản ví dụ | `ode` | T3 |

### 11.5 Giải tích thực, phức và hàm đặc biệt

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MCL-110 | `MetricBall` | Quả cầu trong không gian mêtric khác nhau | `metric` | T2 |
| MCL-111 | `Compactness` | Compact, phủ mở | `set` | T3 |
| MCL-112 | `UniformConvergence` | Hội tụ đều và hội tụ điểm | `fn_n` | T2 |
| MCL-113 | `FixedPoint` | Điểm bất động, Banach | `f`, `x0` | T2 |
| MCL-114 | `Measure` | Độ đo Lebesgue, tập đo được | `set` | T3 |
| MCL-115 | `CantorFunction` | Hàm Cantor | `n` | T3 |
| MCL-116 | `ComplexPlane` | Mặt phẳng phức, phép toán | `z` | T0 |
| MCL-117 | `ConformalMap` | Ánh xạ bảo giác lên lưới | `f` | T2 |
| MCL-118 | `DomainColoring` | Tô màu miền cho hàm phức | `f` | T2 |
| MCL-119 | `RiemannSphere` | Mặt cầu Riemann | `z` | T3 |
| MCL-120 | `RootsOfUnity` | Căn của đơn vị | `n` | T1 |
| MCL-121 | `ContourIntegral` | Tích phân đường phức, thặng dư | `f`, `contour` | T3 |
| MCL-122 | `MobiusTransform` | Biến đổi Möbius | `abcd` | T3 |
| MCL-123 | `MandelbrotJulia` | Tập Mandelbrot, Julia | `c`, `zoom` | T2 |
| MCL-124 | `EulerFormula` | Công thức Euler, đường tròn đơn vị | `θ` | T0 |
| MCL-125 | `GammaFunction` | Hàm Gamma, Beta | `x` | T3 |
| MCL-126 | `SpecialFunctions` | Bessel, elliptic, zeta | `fn` | T3 |
| MCL-127 | `Distribution Theory` | Hàm Dirac, phân bố (minh họa) | | T3 |

---

## 12. MGE: Hình học và tô-pô

### 12.1 Hình học Euclid và phẳng

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MGE-01 | `Construction` | Dựng thước và compa, phát lại từng bước | `steps[]` | T0 |
| MGE-02 | `GeometryCanvas` | Bảng hình học động (kéo điểm, giữ ràng buộc) | `objects[]`, `constraints[]` | T0 |
| MGE-03 | `TriangleCenters` | Trọng tâm, trực tâm, tâm nội, ngoại tiếp, đường thẳng Euler | `triangle` | T1 |
| MGE-04 | `CircleTheorems` | Định lý đường tròn (góc nội tiếp, tiếp tuyến) | `theorem` | T1 |
| MGE-05 | `PowerOfPoint` | Phương tích, trục đẳng phương | `circles[]` | T2 |
| MGE-06 | `Inversion` | Phép nghịch đảo, ảnh của đường tròn, đường thẳng | `center`, `r` | T2 |
| MGE-07 | `Homothety` | Phép vị tự, tâm vị tự | `center`, `k` | T2 |
| MGE-08 | `Isometries` | Phép dời hình: tịnh tiến, quay, đối xứng | `kind` | T1 |
| MGE-09 | `Similarity` | Tam giác đồng dạng, tỷ lệ | `t1`, `t2` | T1 |
| MGE-10 | `PythagorasProofs` | Các chứng minh trực quan định lý Pythagoras | `which` | T1 |
| MGE-11 | `MenelausCeva` | Menelaus, Ceva | `triangle` | T2 |
| MGE-12 | `SimsonLine` | Đường thẳng Simson | `triangle`, `P` | T3 |
| MGE-13 | `NinePointCircle` | Đường tròn Euler (chín điểm) | `triangle` | T2 |
| MGE-14 | `DesarguesPascal` | Định lý Desargues, Pascal, Pappus | `theorem` | T3 |
| MGE-15 | `Conics` | Elip, hypebol, parabol: tiêu điểm, đường chuẩn | `type`, `e` | T1 |
| MGE-16 | `Locus` | Quỹ tích khi điểm di chuyển | `construction` | T2 |
| MGE-17 | `Tessellation` | Lát mặt phẳng | `tile` | T2 |
| MGE-18 | `AreaFormulas` | Công thức diện tích, cắt ghép | `shape` | T1 |
| MGE-19 | `PickTheorem` | Định lý Pick, lưới điểm | `polygon` | T2 |
| MGE-20 | `TrigGeometry` | Định lý sin, cosin, giải tam giác | `triangle` | T1 |
| MGE-21 | `GeometricInequalities` | Bất đẳng thức hình học (Euler, Erdős–Mordell) | `ineq` | T3 |
| MGE-22 | `Isoperimetric` | Bất đẳng thức đẳng chu | `shapes` | T3 |
| MGE-23 | `CirclePacking` | Xếp chặt hình tròn | `n` | T3 |
| MGE-24 | `GoldenRatio` | Tỷ lệ vàng, hình chữ nhật vàng, xoắn ốc | `n` | T1 |
| MGE-25 | `Origami` | Gấp giấy, tiên đề Huzita–Hatori | `axiom` | T3 |
| MGE-26 | `ComplexGeometry` | Số phức cho hình học (complex bash) | `points` | T3 |
| MGE-27 | `Barycentric` | Tọa độ trọng tâm | `triangle`, `P` | T3 |
| MGE-28 | `VectorGeometry` | Chứng minh hình học bằng vector | `problem` | T2 |
| MGE-29 | `CoordinateGeometry` | Hình học giải tích: đường thẳng, đường tròn, khoảng cách | `objects[]` | T0 |
| MGE-30 | `TikZFigure` | Hình dựng từ TikZ/Asymptote chuyển thành SVG lúc build | `src` | T1 |

### 12.2 Hình học không gian, khối đa diện

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MGE-40 | `Solid3D` | Khối đa diện và tròn xoay, xoay và cắt | `solid` | T1 |
| MGE-41 | `PlatonicSolids` | Năm khối Platon, công thức Euler $V-E+F=2$ | `solid` | T1 |
| MGE-42 | `CrossSection` | Thiết diện | `solid`, `plane` | T1 |
| MGE-43 | `Net` | Khai triển khối thành hình phẳng | `solid` | T2 |
| MGE-44 | `Projection3D` | Hình chiếu, phép chiếu | `scene` | T2 |
| MGE-45 | `ConicSections3D` | Mặt nón cắt cho các conic | `angle` | T1 |
| MGE-46 | `QuadricSurfaces` | Mặt bậc hai | `type` | T2 |
| MGE-47 | `Polytope` | Đa diện lồi, bao lồi | `points` | T3 |
| MGE-48 | `Voronoi` / `Delaunay` | Biểu đồ Voronoi, tam giác Delaunay | `points` | T3 |
| MGE-49 | `SpaceVectors` | Đường thẳng, mặt phẳng trong không gian, khoảng cách | `objects[]` | T1 |

### 12.3 Hình học phi Euclid và vi phân

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MGE-60 | `SphericalGeometry` | Tam giác cầu, tổng góc, đường trắc địa | `points` | T2 |
| MGE-61 | `HyperbolicDisk` | Đĩa Poincaré, lát hypebol | `tiling` | T2 |
| MGE-62 | `NonEuclidean` | So sánh các hình học (Euclid, cầu, hypebol) | `curvature` | T2 |
| MGE-63 | `ProjectiveGeometry` | Hình học xạ ảnh, tỷ số kép | `points` | T3 |
| MGE-64 | `DiffGeoCurves` | Đường cong: khung Frenet, độ cong, xoắn | `curve` | T3 |
| MGE-65 | `GaussCurvature` | Độ cong Gauss trên mặt | `surface` | T3 |
| MGE-66 | `Geodesics` | Đường trắc địa | `surface` | T3 |
| MGE-67 | `MinimalSurface` | Mặt cực tiểu (màng xà phòng) | `type` | T3 |
| MGE-68 | `MapProjections` | Phép chiếu bản đồ, méo dạng | `projection` | T2 |
| MGE-69 | `RiemannMetric` | Mêtric Riemann, độ dài đo bằng $g$ | `g` | T3 |

### 12.4 Tô-pô, fractal, nút

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MGE-80 | `MobiusStrip` | Dải Möbius, một mặt | `n` | T1 |
| MGE-81 | `KleinBottle` / `Torus` | Chai Klein, xuyến | `surface` | T2 |
| MGE-82 | `EulerCharacteristic` | Đặc trưng Euler của các mặt | `surface` | T2 |
| MGE-83 | `SurfaceClassification` | Phân loại mặt, đa giác dán | `word` | T3 |
| MGE-84 | `Homotopy` | Đồng luân, đường cong biến dạng | `paths` | T3 |
| MGE-85 | `FundamentalGroup` | Nhóm cơ bản của vòng tròn, xuyến | `space` | T3 |
| MGE-86 | `Simplicial` | Phức đơn hình, nhóm đồng điều | `complex` | T3 |
| MGE-87 | `PersistentHomology` | Đồng điều bền vững, barcode | `points` | T3 |
| MGE-88 | `Knots` | Nút, bất biến, di chuyển Reidemeister | `knot` | T3 |
| MGE-89 | `Fractals` | Koch, Sierpinski, Cantor, chiều Hausdorff | `type`, `depth` | T1 |
| MGE-90 | `LSystem` | Hệ L, cây fractal | `rules` | T2 |
| MGE-91 | `BoxCounting` | Đếm hộp, chiều fractal | `set` | T3 |
| MGE-92 | `SpaceFillingCurves` | Đường cong lấp đầy không gian (Peano, Hilbert) | `n` | T3 |
| MGE-93 | `TopologicalSpaces` | Tô-pô tập hợp: mở, đóng, lân cận, liên thông | `space` | T3 |
| MGE-94 | `Manifolds` | Đa tạp, bản đồ (atlas) | `manifold` | T3 |
| MGE-95 | `BrouwerFixedPoint` | Điểm bất động Brouwer (minh họa) | `dim` | T3 |
| MGE-96 | `HairyBall` | Định lý quả bóng có lông | | T3 |
| MGE-97 | `FourColor` | Định lý bốn màu, tô màu bản đồ | `map` | T2 |

---

## 13. MPB: Xác suất và thống kê

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MPB-01 | `SampleSpace` | Không gian mẫu, biến cố, Venn | `outcomes` | T0 |
| MPB-02 | `ProbabilityTree` | Cây xác suất, xác suất có điều kiện | `branches` | T0 |
| MPB-03 | `BayesTheorem` | Định lý Bayes, bảng và biểu đồ tần suất tự nhiên | `prior`, `lik` | T0 |
| MPB-04 | `Independence` | Độc lập và phụ thuộc | `A`, `B` | T1 |
| MPB-05 | `RandomVariable` | Biến ngẫu nhiên: pmf, pdf, cdf | `dist` | T0 |
| MPB-06 | `DistributionExplorer` | Nhị thức, Poisson, chuẩn, mũ, đều, Gamma, Beta… | `dist`, `params` | T0 |
| MPB-07 | `ExpectationVariance` | Kỳ vọng, phương sai, minh họa trọng tâm | `dist` | T1 |
| MPB-08 | `LawLargeNumbers` | Luật số lớn mô phỏng | `dist`, `N`, `seed` | T0 |
| MPB-09 | `CLT` | Định lý giới hạn trung tâm | `dist`, `n` | T0 |
| MPB-10 | `MonteCarlo` | Monte Carlo ($\pi$, tích phân) | `N`, `seed` | T1 |
| MPB-11 | `RandomWalk` | Bước đi ngẫu nhiên 1D, 2D | `N`, `seed` | T1 |
| MPB-12 | `MarkovChain` | Xích Markov: đồ thị trạng thái, phân bố dừng | `P` | T1 |
| MPB-13 | `BirthdayParadox` | Nghịch lý ngày sinh | `n` | T1 |
| MPB-14 | `MontyHall` | Bài Monty Hall mô phỏng | `trials` | T1 |
| MPB-15 | `GamblersRuin` | Bài toán phá sản | `p`, `a`, `b` | T2 |
| MPB-16 | `CouponCollector` | Sưu tập phiếu | `n` | T2 |
| MPB-17 | `PoissonProcess` | Quá trình Poisson | `rate` | T2 |
| MPB-18 | `BrownianMotion` | Chuyển động Brown | `T`, `seed` | T2 |
| MPB-19 | `Martingale` | Martingale, thời điểm dừng | `process` | T3 |
| MPB-20 | `GeneratingFunction` | Hàm sinh xác suất, mômen | `dist` | T3 |
| MPB-21 | `Inequalities` | Markov, Chebyshev, Hoeffding | `which` | T2 |
| MPB-22 | `JointDistribution` | Phân phối đồng thời, biên, hiệp phương sai | `joint` | T2 |
| MPB-23 | `Conditioning` | Kỳ vọng có điều kiện | `X`, `Y` | T3 |
| MPB-24 | `Convergence` | Hội tụ của biến ngẫu nhiên (xác suất, hầu chắc chắn, phân phối) | `seq` | T3 |
| MPB-25 | `GeometricProbability` | Xác suất hình học (kim Buffon, bài toán đoạn gãy) | `scenario` | T2 |
| MPB-26 | `CombinatorialProbability` | Xác suất tổ hợp (bài bài, xúc xắc) | `scenario` | T1 |
| MPB-27 | `Descriptive` | Thống kê mô tả: histogram, boxplot, trung vị | `data` | T0 |
| MPB-28 | `Regression` | Hồi quy tuyến tính, hệ số tương quan, phần dư | `data` | T1 |
| MPB-29 | `ConfidenceInterval` | Khoảng tin cậy, mô phỏng lặp lại | `n`, `level` | T1 |
| MPB-30 | `HypothesisTest` | Kiểm định giả thuyết, vùng bác bỏ, sai lầm loại I, II | `test` | T1 |
| MPB-31 | `PValueDemo` | Ý nghĩa p-value | `data` | T2 |
| MPB-32 | `Power` | Lực kiểm định, cỡ mẫu | `effect`, `n` | T3 |
| MPB-33 | `Bootstrap` | Bootstrap | `data`, `B` | T2 |
| MPB-34 | `BayesInference` | Suy luận Bayes: tiên nghiệm, hậu nghiệm | `prior`, `data` | T2 |
| MPB-35 | `MLE` | Ước lượng hợp lý cực đại | `model`, `data` | T2 |
| MPB-36 | `SimpsonParadox` | Nghịch lý Simpson | `data` | T2 |
| MPB-37 | `Sampling` | Phương pháp lấy mẫu, sai lệch | `method` | T2 |
| MPB-38 | `ChiSquareTest` | Kiểm định chi bình phương | `table` | T2 |
| MPB-39 | `ANOVA` | Phân tích phương sai | `groups` | T3 |
| MPB-40 | `InformationEntropy` | Entropy Shannon, thông tin tương hỗ | `dist` | T2 |
| MPB-41 | `TimeSeries` | Chuỗi thời gian, tự tương quan | `series` | T3 |
| MPB-42 | `RandomGraphs` | Đồ thị ngẫu nhiên, ngưỡng | `n`, `p` | T3 |
| MPB-43 | `StatisticalGraphics` | Biểu đồ thống kê đúng chuẩn, tránh sai lầm đồ họa | `kind` | T1 |
| MPB-44 | `ExpectedValueGame` | Trò chơi kỳ vọng (bài toán St. Petersburg…) | `game` | T2 |

---

## 14. MDM: Toán rời rạc, tổ hợp, đồ thị

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MDM-01 | `CountingBasics` | Quy tắc cộng, nhân, hoán vị, tổ hợp (minh họa trực quan) | `scenario` | T0 |
| MDM-02 | `PascalTriangle` | Tam giác Pascal, tính chất | `rows` | T0 |
| MDM-03 | `BinomialTheorem` | Khai triển nhị thức | `n` | T1 |
| MDM-04 | `InclusionExclusion` | Bao hàm–loại trừ có Venn | `sets` | T1 |
| MDM-05 | `PigeonholeDemo` | Nguyên lý chuồng bồ câu tương tác | `pigeons`, `holes` | T1 |
| MDM-06 | `GeneratingFunctions` | Hàm sinh, khai triển chuỗi | `gf` | T2 |
| MDM-07 | `RecurrenceViz` | Hệ thức truy hồi, cây đệ quy | `rec` | T1 |
| MDM-08 | `CatalanNumbers` | Số Catalan và các cách hiểu | `n` | T2 |
| MDM-09 | `StirlingBell` | Số Stirling, Bell | `n`, `k` | T3 |
| MDM-10 | `YoungDiagram` | Biểu đồ Young, phân hoạch | `partition` | T2 |
| MDM-11 | `Derangements` | Hoán vị không điểm bất động | `n` | T2 |
| MDM-12 | `PermutationViz` | Hoán vị: dạng chu trình, nghịch thế | `perm` | T1 |
| MDM-13 | `GraphEditor` | Trình dựng đồ thị: đỉnh, cạnh, trọng số | `graph` | T0 |
| MDM-14 | `GraphProperties` | Bậc, liên thông, chu trình, cây | `graph` | T1 |
| MDM-15 | `BFSDFS` | Duyệt đồ thị từng bước | `graph`, `start` | T1 |
| MDM-16 | `Dijkstra` | Đường đi ngắn nhất | `graph`, `s`, `t` | T1 |
| MDM-17 | `MST` | Cây khung nhỏ nhất (Kruskal, Prim) | `graph`, `alg` | T1 |
| MDM-18 | `MaxFlow` | Luồng cực đại, lát cắt nhỏ nhất | `network` | T2 |
| MDM-19 | `BipartiteMatching` | Ghép cặp, định lý Hall | `graph` | T2 |
| MDM-20 | `GraphColoring` | Tô màu đồ thị, số sắc độ | `graph` | T1 |
| MDM-21 | `PlanarGraph` | Đồ thị phẳng, công thức Euler, Kuratowski | `graph` | T2 |
| MDM-22 | `EulerHamilton` | Đường đi Euler, Hamilton | `graph` | T1 |
| MDM-23 | `Trees` | Cây, mã Prüfer, cây nhị phân | `tree` | T1 |
| MDM-24 | `Ramsey` | Ramsey nhỏ ($R(3,3)=6$) | `k` | T2 |
| MDM-25 | `NimGame` | Trò chơi Nim, Sprague–Grundy | `piles` | T2 |
| MDM-26 | `CombinatorialGames` | Trò chơi tổ hợp, chiến lược thắng | `game` | T2 |
| MDM-27 | `LatinSquares` | Hình vuông Latin, Sudoku | `n` | T3 |
| MDM-28 | `Designs` | Thiết kế tổ hợp, mặt phẳng Fano | `type` | T3 |
| MDM-29 | `CodingTheory` | Mã sửa lỗi Hamming | `message` | T3 |
| MDM-30 | `Sorting` | Thuật toán sắp xếp trực quan | `alg`, `data` | T1 |
| MDM-31 | `BigO` | Độ phức tạp, đồ thị tăng trưởng | `fns[]` | T1 |
| MDM-32 | `DFA` / `NFA` | Ôtômát hữu hạn | `automaton` | T2 |
| MDM-33 | `RegexViz` | Biểu thức chính quy và ôtômát | `regex` | T3 |
| MDM-34 | `Grammar` | Văn phạm phi ngữ cảnh, cây suy dẫn | `grammar` | T3 |
| MDM-35 | `CellularAutomata` | Trò chơi Sự sống, luật 30, 110 | `rule` | T2 |
| MDM-36 | `TowerOfHanoi` | Tháp Hà Nội | `n` | T1 |
| MDM-37 | `Josephus` | Bài toán Josephus | `n`, `k` | T3 |
| MDM-38 | `NQueens` | Bài toán $N$ quân hậu | `n` | T2 |
| MDM-39 | `KnightsTour` | Đường đi quân mã | `n` | T3 |
| MDM-40 | `DynamicProgramming` | Quy hoạch động: bảng điền từng bước | `problem` | T2 |
| MDM-41 | `NPComplete` | Bài toán NP-đầy đủ (SAT, tô màu) minh họa | `problem` | T3 |
| MDM-42 | `NetworkMetrics` | Độ trung tâm, PageRank | `graph` | T3 |
| MDM-43 | `HypercubeGraph` | Siêu lập phương và mã Gray | `n` | T3 |
| MDM-44 | `BooleanFunctions` | Hàm Boole, dạng chuẩn tắc | `f` | T3 |

---

## 15. MNM: Giải tích số và tính toán

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MNM-01 | `FloatingPoint` | Biểu diễn số thực dấu phẩy động, sai số làm tròn | `x`, `precision` | T1 |
| MNM-02 | `RootFinding` | Chia đôi, Newton, cát tuyến, so sánh hội tụ | `f`, `method` | T1 |
| MNM-03 | `Interpolation` | Nội suy, hiện tượng Runge | `points`, `degree` | T2 |
| MNM-04 | `SplineBezier` | Spline, đường cong Bézier | `control` | T2 |
| MNM-05 | `NumericalIntegration` | Hình thang, Simpson, sai số | `f`, `n`, `rule` | T1 |
| MNM-06 | `NumericalODE` | Euler, RK2, RK4, ổn định | `f`, `h` | T2 |
| MNM-07 | `LinearSolvers` | Gauss, LU, lặp (Jacobi, Gauss–Seidel) | `A`, `b`, `method` | T2 |
| MNM-08 | `ConditionNumber` | Số điều kiện, hệ ill-conditioned | `A` | T3 |
| MNM-09 | `PowerIteration` | Lặp lũy thừa tìm giá trị riêng | `A` | T3 |
| MNM-10 | `FFT` | Biến đổi Fourier nhanh | `signal` | T2 |
| MNM-11 | `GradientDescent` | Hạ gradient: bước, tốc độ học, đường đồng mức | `f`, `lr` | T1 |
| MNM-12 | `ConvexOptimization` | Tối ưu lồi, tập lồi | `problem` | T3 |
| MNM-13 | `LinearProgramming` | Quy hoạch tuyến tính 2D, simplex | `constraints`, `obj` | T1 |
| MNM-14 | `IntegerProgramming` | Quy hoạch nguyên | `problem` | T3 |
| MNM-15 | `AutomaticDifferentiation` | Vi phân tự động, đồ thị tính toán | `expr` | T3 |
| MNM-16 | `FiniteDifferences` | Sai phân hữu hạn | `f`, `h` | T2 |
| MNM-17 | `FiniteElementMini` | Phần tử hữu hạn 1D | `problem` | T3 |
| MNM-18 | `IntervalArithmetic` | Số học khoảng, sai số bao | `expr` | T3 |
| MNM-19 | `ArbitraryPrecision` | Số có độ chính xác tùy ý ($\pi$, $e$, $\sqrt2$) | `const`, `digits` | T2 |
| MNM-20 | `ErrorAnalysis` | Phân tích sai số: tuyệt đối, tương đối, lan truyền | `expr` | T1 |

---

## 16. MAP: Toán ứng dụng

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MAP-01 | `CaesarVigenere` | Mã Caesar, Vigenère, phân tích tần suất | `text`, `key` | T2 |
| MAP-02 | `RSAFull` | RSA đầy đủ với số nhỏ (minh họa, không bảo mật) | `p`, `q` | T2 |
| MAP-03 | `DiffieHellman` | Trao đổi khóa Diffie–Hellman | `p`, `g` | T3 |
| MAP-04 | `Huffman` | Mã Huffman, cây | `text` | T2 |
| MAP-05 | `InformationTheory` | Entropy, dung lượng kênh | `dist` | T3 |
| MAP-06 | `CompoundInterest` | Lãi kép, trái phiếu, trả góp | `P`, `r`, `n` | T1 |
| MAP-07 | `Annuity` | Niên kim, giá trị hiện tại | `payment`, `r` | T2 |
| MAP-08 | `BlackScholes` | Định giá quyền chọn (giáo dục) | `S`, `K`, `T`, `sigma` | T3 |
| MAP-09 | `PopulationModels` | Mô hình tăng trưởng dân số, logistic | `r`, `K` | T1 |
| MAP-10 | `SIRModel` | Mô hình dịch bệnh SIR | `beta`, `gamma` | T2 |
| MAP-11 | `GameTheory` | Ma trận lợi ích, cân bằng Nash, tù nhân | `payoff` | T2 |
| MAP-12 | `SocialChoice` | Bầu cử, nghịch lý Condorcet, định lý Arrow | `ballots` | T3 |
| MAP-13 | `FairDivision` | Chia công bằng (bánh, tài sản) | `method` | T3 |
| MAP-14 | `SupplyDemand` | Cung–cầu, điểm cân bằng, độ co giãn | `curves` | T2 |
| MAP-15 | `PerceptronGD` | Perceptron, hồi quy logistic | `data` | T3 |
| MAP-16 | `NeuralNetPlayground` | Mạng nơ-ron nhỏ, ranh giới quyết định | `layers` | T3 |
| MAP-17 | `PCADemo` | PCA trên dữ liệu 2D | `data` | T3 |
| MAP-18 | `Clustering` | Phân cụm $k$-means | `data`, `k` | T3 |
| MAP-19 | `SignalProcessing` | Lọc, Fourier, lấy mẫu (Nyquist) | `signal` | T2 |
| MAP-20 | `ImageConvolution` | Tích chập ảnh, bộ lọc | `kernel` | T3 |
| MAP-21 | `GraphicsTransforms` | Ma trận biến đổi trong đồ họa | `matrix` | T2 |
| MAP-22 | `MusicMath` | Tần số, âm giai, tỷ lệ hòa âm | `tuning` | T3 |
| MAP-23 | `ArtSymmetry` | Đối xứng, lát mặt phẳng trong nghệ thuật | `pattern` | T3 |
| MAP-24 | `Phyllotaxis` | Xoắn ốc Fibonacci trong tự nhiên | `n`, `angle` | T2 |
| MAP-25 | `PageRank` | PageRank, ma trận Google | `graph` | T3 |
| MAP-26 | `Scheduling` | Lập lịch, đồ thị xung đột | `tasks` | T3 |
| MAP-27 | `TransportProblem` | Bài toán vận tải, phân công | `costs` | T3 |
| MAP-28 | `ModelingCycle` | Quy trình mô hình hóa toán học | `problem` | T2 |
| MAP-29 | `Cartography` | Phép chiếu bản đồ ứng dụng | `projection` | T3 |
| MAP-30 | `CryptoSafetyNote` | Cảnh báo "chỉ để học, không dùng thực tế" | | T2 |

---

## 17. MOL: Toán Olympic và kỹ thuật chuyên sâu

Nhóm này dành cho các bài giảng Olympic (bất đẳng thức, số học, tổ hợp, hình học, phương trình hàm, đa thức).

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MOL-01 | `TechniqueCard` | Thẻ kỹ thuật: ý tưởng, điều kiện, ví dụ điển hình, bẫy | `name`, `topic` | T0 |
| MOL-02 | `OlympiadSyllabus` | Bản đồ chương trình Olympic, các mô-đun | `track` | T2 |
| MOL-03 | `IdeaTags` | Nhãn ý tưởng (đổi biến, đại lượng bất biến, cực hạn…) | `tags[]` | T1 |
| MOL-04 | `ContestSimulator` | Phòng thi giả lập có đồng hồ, bài, nộp bài | `contest` | T3 |
| MOL-05 | `ProblemDifficultyScale` | Thang độ khó (ví dụ MOHS), đánh giá bài | `level` | T2 |
| MOL-06 | `WriteUpGuide` | Hướng dẫn trình bày lời giải, thang chất lượng | `rubric` | T2 |
| MOL-07 | `SolutionSketches` | Phác thảo lời giải nhiều cấp độ | `levels[]` | T2 |
| MOL-08 | `AMGM` | AM-GM có trọng số, điều kiện xảy ra dấu bằng | `weights` | T1 |
| MOL-09 | `CauchySchwarz` | Cauchy–Schwarz, Hölder, dạng Engel (Titu) | `vectors` | T1 |
| MOL-10 | `JensenKaramata` | Jensen, Karamata, hàm lồi | `f` | T2 |
| MOL-11 | `MuirheadSchur` | Muirhead, Schur, đối xứng hóa | `degree` | T2 |
| MOL-12 | `SOS` | Phương pháp SOS (tổng bình phương), ma trận Gram | `poly` | T3 |
| MOL-13 | `PQRMethod` | Kỹ thuật $p,q,r$ cho đa thức đối xứng ba biến | `expr` | T2 |
| MOL-14 | `MixingVariables` | Dồn biến, SMV, EV | `f` | T3 |
| MOL-15 | `TangentLineTrick` | Tiếp tuyến, kỹ thuật SOS-Schur | `f`, `x0` | T2 |
| MOL-16 | `EqualityCases` | Liệt kê và kiểm tra trường hợp dấu bằng | `ineq` | T1 |
| MOL-17 | `NumericInequalityCheck` | Kiểm tra bất đẳng thức bằng số (tìm phản ví dụ ngẫu nhiên) | `ineq`, `domain`, `seed` | T2 |
| MOL-18 | `InequalityTable` | Bảng bất đẳng thức kinh điển và hệ quả | `topic` | T1 |
| MOL-19 | `ModularTechniques` | Kỹ thuật đồng dư (kiểm tra mod nhỏ, bậc, bổ đề) | `problem` | T2 |
| MOL-20 | `VietaJumping` | Vieta jumping, cây nghiệm | `eq` | T2 |
| MOL-21 | `HenselLift` | Nâng nghiệm Hensel | `poly`, `p` | T3 |
| MOL-22 | `PolynomialInNT` | Đa thức trong lý thuyết số (giá trị nguyên, ước nguyên tố) | `poly` | T3 |
| MOL-23 | `PrimeDivisorsSeq` | Ước nguyên tố của dãy số | `seq` | T3 |
| MOL-24 | `FunctionalEquation` | Phương trình hàm: bảng thế, cây thế, các lớp (Cauchy, Jensen) | `eq` | T2 |
| MOL-25 | `CombinatorialToolkit` | Kỹ thuật tổ hợp: tô màu, bất biến, cực hạn, đếm hai cách | `topic` | T1 |
| MOL-26 | `ExtremalPrinciple` | Nguyên lý cực hạn, ví dụ tương tác | `scenario` | T2 |
| MOL-27 | `ColoringArgument` | Phương pháp tô màu bảng ô vuông | `board` | T2 |
| MOL-28 | `GameStrategy` | Chiến lược trò chơi, đối xứng, vị trí thắng thua | `game` | T2 |
| MOL-29 | `InversionToolkit` | Bộ công cụ nghịch đảo cho hình học Olympic | `problem` | T3 |
| MOL-30 | `RadicalAxis` | Trục đẳng phương, tâm đẳng phương | `circles` | T2 |
| MOL-31 | `ProjectiveOlympiad` | Hàng điều hòa, cực đối cực, Brocard | `config` | T3 |
| MOL-32 | `TrigBash` / `ComplexBash` / `BaryBash` | Giải hình học bằng lượng giác, số phức, tọa độ trọng tâm | `method` | T3 |
| MOL-33 | `GeometryProblemFigure` | Hình đề có dựng chuẩn, kéo thử các trường hợp | `construction` | T2 |
| MOL-34 | `SequencesOlympiad` | Dãy số: truy hồi, tính chia hết, giới hạn | `seq` | T2 |
| MOL-35 | `OlympiadArchive` | Lưu trữ đề, lời giải, thảo luận theo chủ đề | `filter` | T3 |

---

## 18. MIN: Công cụ tính toán, CAS và hình thức

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MIN-01 | `ScientificCalculator` | Máy tính khoa học nhúng | `mode` | T1 |
| MIN-02 | `GraphingCalculator` | Máy vẽ đồ thị nhúng (Desmos hoặc tự dựng) | `expressions[]` | T1 |
| MIN-03 | `GeoGebraEmbed` | Nhúng GeoGebra | `materialId` | T1 |
| MIN-04 | `CASCell` | Ô tính ký hiệu (rút gọn, khai triển, giải, đạo hàm, tích phân) | `code`, `engine` | T2 |
| MIN-05 | `PythonCell` | Ô Python chạy trong trình duyệt (NumPy, SymPy) | `code` | T2 |
| MIN-06 | `SageCell` | Ô SageMath (qua máy chủ) | `code` | T3 |
| MIN-07 | `MathInput` | Nhập công thức bằng bàn phím toán học (MathLive) | `onChange` | T1 |
| MIN-08 | `ExpressionSimplifier` | Rút gọn biểu thức và hiển thị bước | `expr` | T2 |
| MIN-09 | `EquationSolverTool` | Giải phương trình cho độc giả nhập | `mode` | T2 |
| MIN-10 | `MatrixCalculator` | Máy tính ma trận | `ops` | T1 |
| MIN-11 | `NumberTheoryCalc` | Máy tính số học (gcd, mod, phân tích thừa số) | `ops` | T1 |
| MIN-12 | `StatCalculator` | Máy tính thống kê, xác suất | `dist` | T2 |
| MIN-13 | `ProofAssistantWidget` | Nhúng trợ lý chứng minh (Lean, Coq) | `src` | T3 |
| MIN-14 | `Scratchpad` | Giấy nháp tự do (vẽ, viết) | | T3 |
| MIN-15 | `HandwritingInput` | Nhận dạng chữ viết tay toán (tùy chọn) | | T3 |
| MIN-16 | `UnitTestCell` | Ô kiểm thử đáp án, ví dụ cho bài lập trình toán | `tests` | T3 |
| MIN-17 | `SymbolPalette` | Bảng ký hiệu để nhập | `groups` | T2 |
| MIN-18 | `FormulaLookup` | Tìm công thức theo từ khóa | `index` | T3 |

---

## 19. MVZ: Trực quan hóa

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MVZ-01 | `Plot2D` | Đồ thị hàm số, nhiều đường, trục, chú giải | `fns[]`, `domain`, `range` | T0 |
| MVZ-02 | `ParametricPlot` | Đồ thị tham số | `x`, `y`, `t` | T1 |
| MVZ-03 | `PolarPlot` | Đồ thị tọa độ cực | `r` | T1 |
| MVZ-04 | `ImplicitPlot` | Đường cong ẩn $F(x,y)=0$ | `F` | T2 |
| MVZ-05 | `InequalityRegion` | Miền nghiệm bất phương trình hai biến | `ineqs[]` | T1 |
| MVZ-06 | `Surface3DPlot` | Mặt $z=f(x,y)$ | `f` | T1 |
| MVZ-07 | `ParametricSurface` | Mặt tham số | `x`, `y`, `z` | T2 |
| MVZ-08 | `VectorFieldPlot` | Trường vectơ 2D, 3D | `F` | T1 |
| MVZ-09 | `ContourPlot` | Đường mức | `f`, `levels` | T1 |
| MVZ-10 | `SlideAnimation` | Hoạt hình điều khiển bằng thanh trượt | `param`, `frames` | T1 |
| MVZ-11 | `Slider` | Thanh trượt tham số có nhãn, bước | `min`, `max`, `step` | T0 |
| MVZ-12 | `DomainColoringPlot` | Tô màu miền cho hàm phức | `f` | T2 |
| MVZ-13 | `NumberLinePlot` | Trục số có khoảng, điểm | `marks` | T1 |
| MVZ-14 | `TreeDiagram` | Sơ đồ cây | `tree` | T1 |
| MVZ-15 | `GraphDiagram` | Sơ đồ đồ thị | `graph` | T1 |
| MVZ-16 | `MermaidDiagram` | Sơ đồ khối, quy trình | `code` | T1 |
| MVZ-17 | `TikZAsymptote` | Hình TikZ, Asymptote chuyển SVG lúc build | `src` | T1 |
| MVZ-18 | `ManimVideo` | Video hoạt hình kiểu Manim có phụ đề | `src`, `captions` | T2 |
| MVZ-19 | `Scrollytelling` | Hình thay đổi theo đoạn văn đang đọc | `steps[]` | T3 |
| MVZ-20 | `ZoomPan` | Phóng to, kéo hình lớn | `figure` | T1 |
| MVZ-21 | `AnnotatedFigure` | Hình có chú thích mũi tên, nhãn liên kết với văn bản | `figure`, `labels` | T1 |
| MVZ-22 | `ColormapLegend` | Chú giải màu | `range`, `map` | T1 |
| MVZ-23 | `DataTablePlot` | Bảng số cạnh đồ thị | `data` | T1 |
| MVZ-24 | `StaticFigure` | Ảnh tĩnh thay thế cho in, tiếp cận | `src`, `alt` | T0 |
| MVZ-25 | `ColorBlindSafe` | Bảng màu an toàn cho người mù màu | `palette` | T2 |

---

## 20. MPD: Sư phạm toán

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MPD-01 | `PredictThenReveal` | Che đáp án đến khi người đọc đoán | `prompt`, `answer` | T1 |
| MPD-02 | `ConceptQuestion` | Câu hỏi khái niệm, không cần tính toán | `q`, `options`, `why` | T1 |
| MPD-03 | `Flashcard` / `Deck` | Thẻ ghi nhớ định nghĩa, định lý | `front`, `back` | T2 |
| MPD-04 | `SpacedRepetition` | Ôn lặp lại theo lịch | `cards` | T3 |
| MPD-05 | `FadedExample` | Ví dụ giải mẫu giảm dần hướng dẫn | `steps[]` | T2 |
| MPD-06 | `SelfExplain` | Câu hỏi tự giải thích sau mỗi bước | `prompts[]` | T2 |
| MPD-07 | `PrereqCheck` | Kiểm tra kiến thức nền trước chương | `items[]` | T1 |
| MPD-08 | `LearningObjectives` | Mục tiêu học tập | `items[]` | T0 |
| MPD-09 | `Checkpoint` | Điểm tự kiểm tra cuối mục | `items[]` | T1 |
| MPD-10 | `KeyTakeaways` | Ý chính | `items[]` | T1 |
| MPD-11 | `Misconception` | Quan niệm sai và sửa lại | `wrong`, `right` | T1 |
| MPD-12 | `Pathways` | Lộ trình đọc theo mục tiêu (nhanh, chuẩn, nâng cao) | `tracks` | T2 |
| MPD-13 | `StudyPlan` | Kế hoạch học theo tuần | `weeks` | T3 |
| MPD-14 | `ReadingGuide` | Hướng dẫn đọc chương | `notes` | T2 |
| MPD-15 | `Mnemonic` | Mẹo nhớ công thức | `text` | T2 |
| MPD-16 | `ProgressTracker` | Theo dõi tiến độ chương, bài tập | | T2 |
| MPD-17 | `ConceptInventory` | Bộ câu hỏi chẩn đoán quan niệm | `items[]` | T3 |
| MPD-18 | `TeacherNotes` | Ghi chú cho giáo viên (ẩn với học sinh) | | T3 |
| MPD-19 | `Recap` | Nhắc lại chương trước | `chapters[]` | T1 |
| MPD-20 | `ExamStyle` | Câu hỏi kiểu đề thi (THPT, Olympic, đại học) | `exam` | T2 |
| MPD-21 | `Metacognition` | Nhắc "bạn đã hiểu vì sao chưa" | `prompt` | T3 |

---

## 21. MHS: Lịch sử và văn hóa toán

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MHS-01 | `Biography` | Tiểu sử ngắn nhà toán học | `name`, `years`, `portrait` | T1 |
| MHS-02 | `HistoricalNote` | Ghi chú lịch sử | `era` | T1 |
| MHS-03 | `Timeline` | Dòng thời gian | `events[]` | T1 |
| MHS-04 | `PrimarySource` | Trích bản gốc (ảnh bản thảo kèm phiên âm, bản dịch) | `image`, `transcript` | T2 |
| MHS-05 | `Quote` | Trích dẫn có nguồn, bản gốc và dịch | `source`, `original?` | T1 |
| MHS-06 | `Etymology` | Nguồn gốc thuật ngữ | `term`, `origin` | T2 |
| MHS-07 | `NotationHistory` | Lịch sử một ký hiệu | `symbol` | T2 |
| MHS-08 | `ProblemOrigin` | Nguồn gốc bài toán nổi tiếng | `problem` | T2 |
| MHS-09 | `MathematiciansMap` | Bản đồ nhà toán học theo địa lý, thời gian | `people` | T3 |
| MHS-10 | `Anecdote` | Giai thoại | | T2 |
| MHS-11 | `VietnameseMath` | Toán học Việt Nam: nhân vật, thành tựu | `topic` | T2 |
| MHS-12 | `Translation` | Bản dịch cạnh nhau của văn bản cổ | `original`, `translated` | T3 |
| MHS-13 | `OpenProblemHistory` | Lịch sử một bài toán mở | `problem` | T3 |
| MHS-14 | `ConceptEvolution` | Sự phát triển một khái niệm qua các thời kỳ | `concept` | T3 |

---

## 22. MFM: Hình thức hóa (Lean và trợ lý chứng minh)

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| MFM-01 | `LeanBlock` | Khối mã Lean tô sáng, có trạng thái chứng minh | `code` | T3 |
| MFM-02 | `FormalStatement` | Phát biểu hình thức cạnh phát biểu tự nhiên | `lean`, `natural` | T3 |
| MFM-03 | `ProofState` | Hiển thị mục tiêu và giả thiết từng bước | `state` | T3 |
| MFM-04 | `TacticStepper` | Duyệt từng tactic, xem trạng thái thay đổi | `steps[]` | T3 |
| MFM-05 | `MathlibLink` | Liên kết tới định lý tương ứng trong thư viện hình thức | `name` | T3 |
| MFM-06 | `VerifiedBadge` | Nhãn "đã kiểm chứng bằng máy" cho định lý | `system`, `version` | T3 |
| MFM-07 | `FormalVsInformal` | Đối chiếu chứng minh thường và hình thức | `informal`, `formal` | T3 |
| MFM-08 | `InteractiveLean` | Ô chạy Lean trong trang | `code` | T3 |
| MFM-09 | `AutoformalizeNote` | Ghi chú về phát biểu chưa hình thức hóa | | T3 |

---

## 23. Ví dụ MDX hoàn chỉnh

```mdx
import {
  Definition, Theorem, Proof, Intuition, Step, ByContradiction, Example,
  Equation, Derivation, Sidenote, Figure, Exercise, Solution, HintLadder,
  Sieve, UnitCircle, RiemannSum, MultiPart, Quiz, Ref, TheoremRef
} from '@/components/math';

<Definition id="def-prime" term="Số nguyên tố">

Số tự nhiên $p>1$ là *nguyên tố* nếu nó chỉ có đúng hai ước dương là $1$ và $p$.

</Definition>

<Theorem id="thm-euclid" name="Euclid">

Có vô hạn số nguyên tố.

</Theorem>

<Proof of="thm-euclid" intuition="Nếu danh sách đã đầy, ta luôn chế được một số nằm ngoài danh sách.">
<ByContradiction assume="chỉ có hữu hạn số nguyên tố $p_1,\dots,p_n$">

Đặt
$$N=p_1p_2\cdots p_n+1.\tag{1.1}$$

<Step label="1">Mỗi $p_i$ chia $N$ dư $1$, nên không $p_i$ nào là ước của $N$.</Step>
<Step label="2">Nhưng $N>1$ phải có ước nguyên tố, mâu thuẫn với <Ref to="def-prime" />.</Step>

</ByContradiction>
</Proof>

<Figure id="fig-sieve" caption="Sàng Eratosthenes đến 100. Đây chỉ là minh họa, không phải chứng minh.">
  <Sieve client:visible upTo={100} />
</Figure>

<Exercise n="1.1" level="cơ bản" source="Tự biên soạn">
Chứng minh rằng với mọi $n\ge1$ có $n$ số nguyên dương liên tiếp đều là hợp số.

<HintLadder hints={[
  "Hãy nghĩ tới $(n+1)!$.",
  "Xét các số $(n+1)!+2,\\dots,(n+1)!+(n+1)$."
]} />

<Solution>

Với mỗi $k=2,\dots,n+1$, số $(n+1)!+k$ chia hết cho $k$ và lớn hơn $k$, nên là hợp số.

</Solution>
</Exercise>

<Quiz questions={[
  { q: "Số 1 có phải số nguyên tố không?",
    options: ["Có", "Không"], answer: 1,
    why: "Theo định nghĩa, số nguyên tố phải lớn hơn 1." }
]} />
```

---

## 24. Kiểm thử và đảm bảo chất lượng cho toán học

| Loại kiểm thử | Mô tả | Ví dụ |
|---|---|---|
| Nghiệm đã biết | So kết quả với giá trị đã chứng minh | $\pi(100)=25$, $\varphi(36)=12$ |
| Thuộc tính ngẫu nhiên | Kiểm tra tính chất bất biến trên nhiều đầu vào | $\gcd(a,b)\cdot\mathrm{lcm}(a,b)=ab$ |
| Biên | Trường hợp biên và suy biến | $n=0$, $n=1$, ma trận kỳ dị |
| Số học chính xác | Dùng số hữu tỉ chính xác khi cần | So sánh phân số, không dùng dấu phẩy động |
| Tương đương biểu thức | `SymbolicAnswer` chấp nhận mọi dạng đúng | $2(x+1)$ và $2x+2$ |
| Tính nhất quán ký hiệu | Mọi ký hiệu khớp bảng ký hiệu | Cảnh báo khi $\mathbb{N}$ dùng khác quy ước |
| Tham chiếu | Mọi `Ref`, `TheoremRef`, `Cite` phân giải được | Lỗi build khi thiếu |
| Đồ thị phụ thuộc | Không có vòng lặp phụ thuộc giữa các kết quả | Kiểm tra DAG định lý |
| Hiển thị công thức | Không lỗi KaTeX trên mọi công thức | Báo lỗi build |
| Tiếp cận | Công thức và hình có mô tả thay thế | Kiểm tra tự động và thủ công |
| Hình ảnh | So ảnh chụp trạng thái tĩnh | Kiểm thử hồi quy giao diện |
| Rà soát chuyên gia | Người có chuyên môn kiểm tra phát biểu, chứng minh | Bắt buộc trước khi xuất bản |

---

## 25. Thư viện hỗ trợ gợi ý

Danh sách chỉ để định hướng; hãy kiểm tra phiên bản, giấy phép và mức duy trì trước khi chọn.

| Mục đích | Gợi ý |
|---|---|
| Công thức | `KaTeX` (hoặc `MathJax`), `MathLive` để nhập |
| Đồ thị 2D, hình học | `Mafs`, `JSXGraph`, `function-plot`, `Observable Plot`, `D3` |
| Đồ thị 3D | `three.js`, `Plotly` |
| Hình học động | `JSXGraph`, `GeoGebra` (nhúng), tự viết lõi dựng hình |
| Máy vẽ đồ thị | `Desmos API` (kiểm tra điều khoản), tự dựng |
| CAS (ký hiệu) | `SymPy` (Pyodide), `Nerdamer`, `Algebrite`, `mathjs` |
| Số học chính xác | `BigInt`, `fraction.js`, `decimal.js`, `big.js` |
| Đại số tuyến tính | `mathjs`, `ml-matrix`, `numeric` |
| Đồ thị (graph) | `Cytoscape.js`, `D3-force`, `vis-network` |
| Thống kê | `jStat`, `simple-statistics` |
| Giản đồ giao hoán | `quiver` (xuất), `tikz-cd` (qua LaTeX lúc build) |
| TikZ, Asymptote | biên dịch lúc build, lưu SVG |
| Hình thức hóa | `Lean 4` (máy chủ hoặc WASM), `Lean4 web editor` nhúng |
| Python trong trình duyệt | `Pyodide` (NumPy, SciPy, SymPy) |
| Tính nặng | Web Worker, WebAssembly, WebGPU |
| Hoạt hình toán | `Manim` (dựng video lúc build) |

---

## 26. Bảng theo dõi tiến độ

Sao chép mẫu vào bảng tính hoặc Notion, mỗi dòng ứng với một mã component.

| ID | Component | Nhóm | Tầng | Trạng thái | Lõi tính | Trình vẽ | Kiểm thử | A11y | In ấn | Rà soát chuyên gia | Phụ trách | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| MSM-03 | `Theorem` | MSM | T0 | `design` | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | | |

**Giá trị Trạng thái:** `idea` → `spec` → `design` → `core` → `render` → `tested` → `reviewed` → `docs` → `published` (hoặc `deprecated`).

**Định nghĩa "xong" cho component toán học:**
1. Lõi tính có kiểm thử nghiệm đã biết và thuộc tính ngẫu nhiên.
2. Có phương án tĩnh (`StaticFigure`) và bản in.
3. Điều khiển bằng bàn phím, có nhãn cho trình đọc màn hình.
4. Tôn trọng giảm chuyển động.
5. Có nhãn "minh họa, không phải chứng minh" khi cần.
6. Có trang tài liệu: mục đích, giả thiết, giới hạn, ví dụ MDX, ảnh chụp.
7. Đã đo hiệu năng trên điện thoại tầm trung.
8. Đã được người có chuyên môn toán học rà soát.

---

## 27. Gợi ý kế hoạch triển khai

**Giai đoạn A (nền tảng):** MFN-01…04, 11, 12, 17; MSM-01…06, 12, 13, 16, 22; MPF-01, 04, 05, 06, 34; MPR-01…03, 06; MRF-01, 03, 05, 06; MVZ-01, 11, 24; MPD-08.
**Giai đoạn B (số học, đại số cốt lõi):** MNT-01, 05; MLG-01, 05; MAL-03, 23, 30…32, 37; MDM-01, 02, 13.
**Giai đoạn C (giải tích và hình học cốt lõi):** MCL-01, 03, 07, 11, 20, 23, 32, 33, 60, 90, 116, 124; MGE-01, 02, 29.
**Giai đoạn D (xác suất, thống kê, chứng minh nâng cao):** MPB-01…03, 05, 06, 08, 09, 27; MPF-12…16, 20…22.
**Giai đoạn E (Olympic, hình thức hóa, mở rộng):** nhóm MOL, MFM, các mục T2, T3 theo nhu cầu từng khóa.

Một chương toán điển hình nên có: `LearningObjectives` → `Motivation` → `Definition` → `Example` + `NonExample` → `Theorem` → `Proof` (có `Intuition`) → widget minh họa → `Remark` → `WorkedExample` → `Exercise` với `HintLadder` + `Solution` → `Misconception` → `KeyTakeaways` → `ProblemSet`.

---

## 28. Cập nhật về sau

- Khi thêm component mới, cấp mã mới theo nhóm (ví dụ `MCL-128`), không dùng lại mã đã bỏ.
- Khi bỏ component, đánh dấu `deprecated` trong bảng theo dõi.
- Các tên và props ở đây là **đề xuất**; hãy chốt bản cuối trong tài liệu thiết kế của bạn trước khi viết nội dung hàng loạt.
- Nội dung toán dùng để dạy học nên được người có chuyên môn rà soát, nhất là phát biểu định lý, điều kiện và chứng minh.
