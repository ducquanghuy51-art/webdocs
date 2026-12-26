# rev-122: Nghiệm thu plan-087, vòng 2 (26/12/2026)

**Kết luận: KHÔNG ĐẠT.** Bốn người nghiệm thu độc lập, commit `74adf0d`, không sửa mã. Ảnh bằng chứng không lưu vào kho.

| Phạm vi | Kết quả |
|---|---|
| N1 cổng và test | Cổng và test đạt; không thấy nới ngưỡng hay xóa test. Điều kiện đóng plan chưa đạt (sổ chưa rỗng, lệch khung 0,89–0,90%) |
| N2 khung ba studio | Không đạt |
| N3 mẫu và thẩm mỹ | Không đạt (87 / 89 / 86, ngưỡng 90) |
| N4 khoa học | Không đạt |

## Lỗi phải sửa trước

1. Video bảng xét dấu sai (`fromFastCalcSignTable`, đã xác nhận lại bằng cách chạy hàm). Có từ trước plan-087.
2. 6/11 bộ slide ví dụ chỉ hiện hộp lỗi (vượt sức chứa `visual-spotlight`); slide showcase hỏng slide 10–12.
3. SlideKit cắt mất một phần hình chuyên ngành ở 390 px và 1025 px khi mở bảng thông tin.
4. Tên trang trên thanh trên bị cắt ở cả ba studio.
5. Mã MDX cho sao chép ở Remotion, SlideKit trỏ đường nhập không có trong `package.json` (chưa chạy thử).
6. Sách showcase nền tối mất chữ trong hình SceneIR.
7. Video IMO 2024, IMO 2025, TangentSlope lỗi hình/công thức.
8. Giản đồ năng lượng `chemistry-reaction` bị ép dẹt ở 9:16; công thức bị cắt ở slide `visual-spotlight` 4:3; chữ đè ở chỗ ngắt trang A4 (`timeline-evolution`).

## Phụ lục: bốn báo cáo nguyên văn

## Phụ lục N1

### Nghiệm thu độc lập plan-087, vòng 2 — N1 (cổng, test, soát cách đo)

Ngày 26/12/2026. Bản sạch `/tmp/claude-0/s/344311948378/scratchpad/wt/N1` (HEAD `74adf0d`, so với `b94112c`). Không sửa mã, không commit, không `--prune`. Nhật ký: `/tmp/claude-0/s/344311948378/scratchpad/tmp/N1/` (`summary.txt`, `*.log`, `reports*/`).

#### Kết luận

| Phần | Kết luận |
| --- | --- |
| Cổng và lệnh được giao chạy | **Đạt** (mọi lệnh exit 0) |
| Soát nới ngưỡng, ngoại lệ, đổi cách đo, đổi test | **Đạt** (không thấy che lỗi; còn 1 ghi chú thấp) |
| Điều kiện đóng plan-087 trong phạm vi cổng (mục 4 và 6) | **Không đạt** (sổ lỗi chưa rỗng, APP-1, axe) |

#### 1. Kết quả chạy

| Lệnh | Kết quả |
| --- | --- |
| scene-renderer build, lint, test | đạt; 48/48 |
| domain-visuals build, lint, test | đạt; 453/453 |
| studio-shell build, lint, test | đạt; 24/24 |
| remotion-studio lint, test, build | đạt; 447/447 |
| slidekit-studio lint, test, build, verify:lib | đạt; 254/254 |
| mdx-book-studio typecheck, test, build | đạt; 1582/1582 |
| mdx-book-studio verify:geometry | 1152/1152 (bước đỏ của Z4 vòng 1 đã hết) |
| interface:check / interface:test | XANH, còn **2325 lỗi cũ** trong sổ / 31/31 |
| verify-lists-shrink --base b94112c | đạt |
| `scripts/fastdocs-lock.test.mjs` | 2/2 |
| interface-gates source | XANH, 0 |
| open (dev) / open (build) | XANH, 0 / XANH, 0 |
| shell | XANH, **4 lỗi đã ghi sổ** |
| a11y | XANH, **6 lỗi đã ghi sổ** |
| theme | XANH, 0 |
| geometry | XANH, 0 |
| mutations | XANH, 12/12 bị bắt đúng lý do (gồm M5, M6) |

#### 2. Soát cách đo (`git diff b94112c..HEAD`)

Lưu ý: commit đổi cách đo theme và bỏ fade-out là **`81d20a5`**, không phải `b58425e`. `b58425e` chỉ bỏ 39 dòng sổ đã hết; cổng chạy lại xanh nên việc bỏ là đúng.

- **Ngưỡng:** `MIN_CONTRAST`, `MIN_FONT`, `MAX_SHELL_DIFF` không đổi.
- **Ngoại lệ mới `DIMMED_EXEMPT`** (hai khối đèn rọi): có quyết định chủ dự án ghi ở plan. Đã kiểm bằng bản sao cổng in ra mọi chữ được miễn (`tmp/N1/gcopy`): chỉ chữ ngoài tiêu điểm (nhãn bước, công thức, ô sơ đồ không soi); không có tiêu đề hay nhãn chú thích. Ở Editorial là 1,23–3,90, đúng với phần đã quyết. Đạt.
- **`data-theme-background` cho tấm mã:** nền hình được so với `codeBackground`/`surfaceElevated` thay vì nền trang. Đúng bản chất. Chỉ `CodeFrame` dùng. Lưu ý: đây là cơ chế do thành phần tự khai, hình khác thêm vào sau cần được duyệt.
- **MDX `contentRoot` của template lấy `[data-style]`:** bỏ lề khung app ra khỏi vùng đo, hợp lý.
- **Bỏ `outFrames`/`totalFrames` ở demo VideoTitleCard và LowerThird** (demo và đoạn mã mẫu): **không che lỗi sản phẩm**. Số 3,34 là do đo ở 97% thời lượng, đúng lúc chữ đang mờ dần khi thoát; thành phần không đổi. Đổi lại (mức Thấp): demo không còn trình diễn hiệu ứng thoát, chỉ còn trong bảng thuộc tính; plan đợt 3 ghi là "cần đổi thời điểm đo" nhưng đã đổi demo.
- **Đổi cổng khác:** công thức bị ẩn (`katex-hidden`) và kẹp `zoom` 1–1,21 đều **chặt hơn**. `mutations` sửa tên Venn, thêm M5/M6, không bỏ phép nào.
- **Ngoại lệ tĩnh:** `small-text.json` chỉ ngắn đi.
- **Test:** 4 tệp mới; `videoCatalog.test.tsx` chỉ truyền thêm `samples.typical` (hệ quả của việc bỏ lấp dữ liệu mẫu), không bỏ khẳng định nào. Không xóa test.

#### 3. Lỗi và khoảng trống còn lại

| Mức | Nội dung | Bằng chứng |
| --- | --- | --- |
| Cao (chặn đóng) | Sổ lỗi mở chưa rỗng: `known-issues.json` 10 dòng; sổ cổng tĩnh 2325 chỗ (`hard-coded-colors` 2195 ở 108 tệp, `small-text` 100, `reverse-imports` 20, và vài chỗ khác). Plan yêu cầu rỗng trước Giai đoạn 8 | `interface-check.log`, `scripts/verify-interface/exceptions/` |
| Trung bình | **APP-1 không đạt:** màn Examples lệch 0,90% (remotion~slidekit) và 0,89% (remotion~mdx), ngưỡng 0,5%; chip lọc lệch hộp ở slidekit và mdx | `reports/shell.json` |
| Trung bình | **APP-4 / THM-4 không đạt (axe còn lỗi):** remotion color-contrast ở lab, template, example-detail; slidekit `aria-required-parent` (lab), `button-name` (example-detail), color-contrast (lab) | 6 dòng a11y trong sổ |
| Trung bình | **THM-3 mới đo một phần:** cổng XANH nhưng 9–11 vai trò màu "chưa đo được" vì thiếu `data-theme-role` | `gate-theme.log` |
| Trung bình | `npm run verify:geometry` của SlideKit **đạt giả**: không thấy Playwright thì rơi về 2 phép tĩnh, vẫn in PASS ("75 audit items"). `cloud:check` gọi lệnh này không có `--require-browser`. Nạp Playwright tạm thời thì bản trình duyệt cũng đạt | `sk-geometry.log`, `skg-browser.log` |
| Thấp | Bản trình duyệt nói trên đo `domains: 0/0` mà vẫn PASS (cổng `interface-gates geometry` có đo 48 hình nên không mất phủ) | `skg-browser.log` |
| Thấp | M2, M8 của vòng 1 còn nguyên: `verify:export` và `fastdocs-lock.test` không được CI hay `cloud:check` gọi | grep workflow, `package.json`, `cloud-workspace.mjs` |

#### 4. Chưa kiểm

- CI trên GitHub (chưa chạy). `cloud:setup`/`cloud:smoke` từ cài sạch (dùng `node_modules` có sẵn).
- `verify:export`, xuất MP4; test/build của `fastdocs`, `js-compute-packages`, JSAtlas (không đổi so với `b94112c`; fastdocs không có `node_modules` trong bản này).
- Chấm ảnh bằng mắt; mẫu dài nhất và ngắn nhất (cổng `geometry` không đo các mẫu này).
- Cổng `geometry` chỉ đo hình chuyên ngành Remotion trong app, không đo ở khổ video.


## Phụ lục N2

### N2 — Nghiệm thu độc lập vòng 2: khung và trải nghiệm ba studio (plan-087)

- Bản kiểm: `wt/N2`, commit 74adf0d. Không sửa mã, không commit. Cổng mạng 6620–6632.
- Cách đo: build lại 3 gói dùng chung; chạy cổng `shell`, `open` (dev), `a11y`, `theme`; Playwright mở 11 màn x sáng/tối x 390/768/1025/1100/1280/1320/1440 ở cả ba studio (462 ảnh), thêm thử tìm kiếm, bộ lọc, tải lại, nút lui, bảng thông tin. Đã xem ảnh ghép, không xem hết từng tấm.

#### Kết luận: KHÔNG ĐẠT

Tiến bộ rõ so với rev-121: khung Tổng quan, Hình chuyên ngành, Bố cục, Khối cơ bản gần như trùng nhau; đúng 5 nhóm bố cục; số đếm và thứ tự khớp; mở bằng Editorial; theme nội dung được nhớ ở cả ba. Cả bốn cổng XANH (shell 4 lỗi ghi sổ, a11y 6, open 0, theme 0). Nhưng cổng không đo được nhiều lỗi dưới đây.

#### Lỗi

Ảnh nằm trong `/tmp/claude-0/s/344311948378/scratchpad/review/vong2/N2-anh/`.

##### Cao

| # | Lỗi | Bằng chứng |
| --- | --- | --- |
| C1 | SlideKit, sân khấu Hình chuyên ngành: hình rộng cố định 720 px bị cắt hai bên khi sân khấu hẹp. Ở 390 px mất cột x, f(x), ±∞; phần trái không cuộn tới được (svg x = -165, flex căn giữa). 7/8 hình đầu có chữ ngoài khung. Cũng xảy ra ở 1025 px khi mở bảng thông tin. Remotion và Sách co hình đúng | `slidekit-domstage-390-l.png`, `dom390.png`, `slidekit-dom1025-insp.png` |
| C2 | Thanh trên cắt tên trang hiện tại, cả ba studio. Mẫu "Định nghĩa khái niệm": 1025 px còn 0/142 px (mất hẳn), 1100: 55, 1366: 58, 1440: 132/142. Chỉ đủ ở 1200–1320 và 1920. Ở 1025 px có bảng thông tin, ô theme đè lên đường dẫn | `crumb.png`, `slidekit-dom1025-insp.png`, `c-template-1440.png` |
| C3 | Đoạn mã "sao chép" ở thẻ MDX và ví dụ dùng đường nhập không tồn tại: `@webdocs/remotion-studio/video` (tên gói là `remotion-studio`, không có exports), `@webdocs/slidekit-studio/slide` (exports chỉ có `.` và `./fonts.css`). Thẻ JSX của Remotion lại dùng alias nội bộ `@lib/video`. Kết luận từ đọc package.json, chưa chạy thử biên dịch | `prim.png`; `TemplateDetailScreen.tsx:15`, `TemplatesScreen.tsx:41`, `ExampleDetailScreen.tsx:28` |
| C4 | Bảng thông tin ba studio là ba thứ khác nhau. Props: trình sửa biểu mẫu (SlideKit) so với đoạn mã. Cú pháp của Sách chỉ có `<BookConceptDefinitionSection />`. Thẻ MDX của Sách không có ví dụ ("không nhận thẻ template"), trái chuẩn đủ Preview · MDX · JSX. JSX Remotion dùng dữ liệu "Gia tốc trung bình" trong khi xem trước là "Đạo hàm" | `insp.png`, `prim.png` |
| C5 | Remotion còn tiếng Anh và tên kỹ thuật làm tên chính: 36/60 khối cơ bản mô tả tiếng Anh, 42/60 tên không phải tiếng Việt; 97/97 ví dụ đặt tên theo mã. Tìm nhanh hiện `VideoCallout`, `VideoVariationTable — Bảng...` (đảo thứ tự so với hai app). SlideKit cũng còn 22/44 tên khối tiếng Anh; Sách 0 | số đo DOM; `search.png`, `c-examples-1440.png` |

##### Trung bình

| # | Lỗi | Bằng chứng |
| --- | --- | --- |
| T1 | Khung tối còn mảng sáng: chip lọc, ô tìm, thẻ thư viện hiệu ứng trắng ở Studio Lab (Remotion, SlideKit); chip "Tất cả" đang chọn gần chìm vào nền; mô tả thẻ đang chọn (Blur Dissolve) gần như không đọc được; nút Static React/Replay, "Slides:" trắng; nền sân khấu template SlideKit vẫn sáng, hai app kia tối | `slidekit-lab-1440-d.png`, `remotion-lab-1440-d.png`, `dA.png` |
| T2 | Sáng/tối không được nhớ sau tải lại (cả ba) và không theo cài đặt hệ điều hành | đo: `ws-dark` = false sau reload |
| T3 | Điều hướng khác nhau: tải lại, Sách giữ trang (hash), Remotion và SlideKit quay về Ví dụ; nút lui của trình duyệt không dùng được ở hai app này | `inter.mjs` |
| T4 | Bộ lọc Ví dụ mỗi app một nghĩa: theo gói tính toán (Remotion, 12 chip), theo môn (SlideKit), theo theme (Sách) | `c-examples-1440.png`; cổng shell đang ghi sổ `examples` |
| T5 | Thẻ Tính toán: Remotion tên `FastSceneView`, `FastTableView`; hai app kia tên tiếng Việt, và khác nhau ("Hình dựng..." với "Cảnh vẽ...") | ảnh Tính toán, số đo DOM |
| T6 | Tìm nhanh của Remotion trả thêm mục thô `HeatmapMatrix`, `ComparisonMatrix`, `StatVennDiagram` dưới "Hình chuyên ngành", ngoài 48 hình của danh mục (trùng `VideoHeatmapMatrix`). Chưa thử mở | đầu ra tìm "matrix", "Venn" |
| T7 | Sách ở 390 px: cụm khổ xem tràn, "A4" bị xén mép (cuộn ngang được, không có dấu hiệu) | `n390a.png` |

##### Thấp

- Mô tả thẻ bị cắt "…" hàng loạt từ 1025 px trở lên (Remotion nhiều nhất); tên hiệu ứng trong thư viện Studio Lab của SlideKit cũng bị cắt.
- Ô tìm đang focus có viền vuông nằm trong viền bo tròn (cả ba).
- Khoảng cách sau dấu "/" trong đường dẫn khác giữa Sách và hai app kia.
- Nhãn lọc Studio Lab tiếng Anh hoặc trộn ("Tinh tế (Subtle)", "Mechanical").

#### Đạt

- 0 trang trắng, 0 lỗi console khi đi 462 trạng thái (chỉ một cảnh báo giấy phép Remotion); cổng `open` dev 0 lỗi.
- 0 tràn ngang cả trang ở mọi bề rộng đã đo.
- Theme nội dung nhớ sau tải lại ở cả ba.
- Ctrl+K, tìm không dấu ("bang bien thien"), Enter mở đúng mục, trạng thái không có kết quả: chạy ở cả ba.
- Lọc trống hiện thông báo rõ; chip Hình và Khối cơ bản cùng nhóm, cùng thứ tự.

#### Chưa kiểm

- Cổng `open` ở bản build; bàn phím Tab và mũi tên (ngoài Ctrl+K, Enter); trình duyệt khác Chromium.
- Theme Modern, Blueprint, Chalkboard chỉ qua cổng `theme`, không xem ảnh từng màn.
- Màn Biên dịch MDX, Hiệu ứng, Chuyển động, Đọc và in A4 chưa xem.
- Nút chuyển studio: liên kết cứng localhost:3100–3102, chưa bấm thử.


## Phụ lục N3

### Nghiệm thu độc lập plan-087, vòng 2, gói N3: 28 mẫu × 3 studio

- Bản kiểm: `wt/N3`, commit 74adf0d. Không sửa mã, không commit.
- **Kết luận: KHÔNG ĐẠT.** Còn 3 lỗi nặng (hình không đọc được, chữ đè, chữ bị cắt).

#### Đã kiểm

- 72 cấu hình, 2016 lượt dựng: 4 theme × (ngắn, điển hình, dài) × video 16:9 và 9:16, slide 1280×720 và 1024×768, sách 390 px và giả lập in 794 px.
- Thêm PDF A4 thật (editorial, dữ liệu dài và điển hình).
- Máy đo: 0 lỗi dựng, 0 cặp chữ HTML đè nhau trên màn hình. Cảnh báo "KaTeX tràn 4–12 px" đã xem ảnh, không thấy cắt, coi là báo nhầm.
- Mắt: khoảng 20 ảnh ghép toàn bộ 28 mẫu, cộng ảnh phóng ở các chỗ nghi. **Không xem hết cả 72 tấm.**

#### Lỗi

| Mức | # | Lỗi | Nơi | Bằng chứng |
| --- | --- | --- | --- | --- |
| Nặng | 1 | Giản đồ năng lượng bị ép dẹt: đường phản ứng gần như phẳng, mũi tên Ea thu thành một chấm, không đọc ra rào năng lượng. Cùng dữ liệu ở 16:9 thì đúng. Lặp ở nhiều khung hình (600, 1200) | Video `chemistry-reaction` 9:16, dữ liệu điển hình và dài | ảnh A (ô cuối là 16:9 để so) |
| Nặng | 2 | In A4: ngắt trang giữa mốc thời gian làm năm "1927" in đè lên dòng "…orbital"; mốc "1926" nằm trơ ở cuối trang trước, thẻ sang trang sau | Sách `timeline-evolution`, dài, PDF trang 16 | ảnh B |
| Nặng | 3 | Dòng công thức trong sơ đồ quy hoạch động bị cắt: "…Khử chiều bộ nhớ O(W" (vượt khung SVG 9 px) | Slide `visual-spotlight`, dài, 4:3 | ảnh C, giữa |
| Vừa | 4 | Số dùng dấu phẩy ngăn hàng nghìn ("2,016", "2,000", "4,000"), trong tiếng Việt đọc thành 2,016; ngay cạnh lại ghi "2016". Nguồn: `toLocaleString('en-US')` ở `slidekit-studio/src/lib/primitives/shared/charts/utils.ts:200` | Slide `data-story-chart`, dài | ảnh C, phải |
| Vừa | 5 | Bảng biến thiên bị cắt mép phải (mất cột +∞), phải cuộn ngang 44 px mà không có dấu hiệu | Sách `function-analysis`, dài, 390 px | ảnh C, trái |
| Vừa | 6 | Chữ dưới sàn: nhãn điện tích 10,1 px (sàn 12) và 15,1 px (sàn 16) | Slide và video 9:16 `chemistry-molecular`, dài | số đo |
| Vừa | 7 | Dữ liệu ngắn trông như slide dở dang: thẻ lớn trống 60–70%; tiêu đề nhỏ hơn hoặc bằng chữ thân, mất thứ bậc | Slide `pillar-grid`, `summary-checklist`, `closing-qa`, `process-framework`; video `lesson-intro`, `physics-experiment-lab` | ảnh D |
| Vừa | 8 | 9:16 dồn nội dung lên trên, bỏ trống 30–45% đáy; dòng đầu và chú thích rất nhỏ khi xem trên điện thoại | Phần lớn mẫu video 9:16 | ảnh A |
| Nhẹ | 9 | In A4: `pillar-grid` chia 2+1, ô thứ ba sang trang; nhiều trang mở đầu bằng vài dòng chân mục còn sót | Sách | PDF editorial |
| Nhẹ | 10 | Sách 390 px, dữ liệu ngắn: đầu bảng đối chiếu thành hai dòng "BFS", "DFS" đứng trơ giữa hai đường kẻ | `split-comparison` | ảnh D, cuối |
| Nhẹ | 11 | Đồ thị gradient: nhãn "∇f(x*) = 0" đè đường cong. URL bị bẻ giữa từ ("healt/h") ở slide 4:3 chalkboard. Dấu backtick thô quanh `a` ở video `code-walkthrough` | | ảnh D và ảnh ghép |

#### Thẩm mỹ (một người chấm, ảnh tĩnh, mức studio)

| Studio | Điểm /100 | Ghi chú |
| --- | ---: | --- |
| Remotion | 87 | 16:9 sạch, gọn; 9:16 yếu (lỗi 1, 8) |
| SlideKit | 89 | Điển hình và dài tốt; ngắn yếu (lỗi 7) |
| MDX-Book | 86 | 390 px đọc tốt; in A4 còn vỡ; 28 mẫu khá giống nhau |

Chưa studio nào đạt ngưỡng 90 của guide-008. Bốn theme khác rõ về màu và phông, bố cục gần như giống nhau.

#### Chưa kiểm

- Chuyển động video (chỉ một khung giữa đoạn giữ), khổ 4:5 và 1:1, tương phản bằng số.
- PDF thật của ba theme còn lại. Trang đo tự dựng từ registry, không phải trang đọc của sách; lỗi 2 nên tái lập thêm trên trang đọc thật.

#### Bằng chứng

- Ảnh ghép cùng thư mục: `N3-A-phan-do-nang-luong-9x16.jpg`, `N3-B-in-A4-de-chu.jpg`, `N3-C-sach390-slide-cat-so.jpg`, `N3-D-du-lieu-ngan.jpg`.
- Số đo, ảnh từng mẫu, PDF: `scratchpad/tmp/N3/v2/` (`data-*.json`, `s/`, `sh/`, `pdf-*.pdf`).


## Phụ lục N4

### Nghiệm thu độc lập plan-087, vòng 2 — N4: đúng khoa học

Bản kiểm: worktree wt/N4, HEAD 74adf0d. Không sửa mã, không commit (git status sạch).
Đường dẫn bằng chứng tính từ `/tmp/claude-0/s/344311948378/scratchpad/tmp/N4/`.

#### Kết luận: KHÔNG ĐẠT

Lý do chính: một video ví dụ cho bảng xét dấu SAI toán học; 6/11 bộ slide ví dụ và 3 trang của bộ showcase không vẽ được (chỉ hiện hộp lỗi); sách showcase mất chữ trong hình.
Phần lõi 48 hình chuyên ngành phần lớn đúng.

#### Nghiêm trọng

**C1. Bảng xét dấu sai.** `SignTableQuadraticFastCalc`, x² − 4x + 3 trên −2, 1, 3, 6: bảng hiện `+ 0 (trống) 0 −`, đúng phải là `+ 0 − 0 +`; dòng kết luận lại ghi g(x) ≤ 0 khi x ∈ [1; 3]. Đáy bảng còn bị cắt.
Bằng chứng: `hi/SignTableQuadraticFastCalc@100.jpg`.
Nguyên nhân: `remotion-studio/src/lib/compute/engines/math/fastcalc.ts:164` `fromFastCalcSignTable` coi mọi hàng là một khoảng, trong khi `buildSignTable` trả xen kẽ hàng khoảng và hàng điểm. Cách gọi này còn được in làm mã mẫu ở `src/app/showcase/catalog/examples/fastcalc.data.ts:261`. Lỗi có trước plan-087 (từ eac5798), không có test nào tham chiếu.

**C2. 6/11 bộ slide ví dụ không vẽ được.** chu-trinh-carnot, chuan-do-va-pin-dien-hoa, este-etyl-axetat, nem-xien-co-hoc, phuc-chat-bat-dien, song-dien-tu chỉ hiện "Không vẽ được template visual-spotlight": `figureCaption` / `annotations` vượt sức chứa 96 / 62 ký tự (`visual-spotlight/profile.ts:35-37`). Bộ fast-compute-showcase hỏng slide 10–12 vì `figureNumber` "Hình SC.10" dài 10 > 9.
Bằng chứng: `deck/<tên>.png`, `deckA.jpg`, `deckB.jpg`, `fcs.jpg`. Sáu bộ này không nằm trong `LIVE_DECK_REGISTRY` (chỉ 5 bộ), và test chỉ so dữ liệu MDX nên không phát hiện. Cách kiểm: dựng `SlideDeck` ở chế độ in trên vite dev với đúng hàm `create…Slides()` của từng file.

#### Cao

**H1. Sách fast-compute-showcase (theme modern, nền tối): chữ và nét trong hình SceneIR gần như vô hình** — "y (m)", "x (m)", "Nhóm 1–4", tiêu đề giản đồ Bohr và CFT, nhãn K/L/M, "Phân bố lớp: 2/8/2", "Ion trung tâm: Cu(+2)", vài liên kết của ethyl acetate. Các hình domain-visuals (1.13–1.16) trong cùng trang thì đọc tốt. Bằng chứng: `fcsb0.jpg`, `fcsb1.jpg`.

**H2. IMO2025Geometry (video):** công thức dính nhau ("Γ(N,3)MN=3", "E,F∈APA,E∈Ω", phải là E,F ∈ AP; A,E ∈ Ω). Bộ số r=2, R=3, MN=3 suy biến: P nằm trên Γ nên F ≡ P, một chấm mang hai nhãn (tính tay: |PN| = 3 = R; MN=4 thì |PN| = 6). Nhãn E bị H đè. Xem `vid/`.

**H3. IMO2024Geometry:** "AB<AC<BCI, ω" thiếu dấu ngăn; "XY ∥ AC, AB" sai nghĩa (X, Y trên BC; phải là các đường qua X, Y song song AC, AB). Hiện số rác "2.84e-14".

**H4. TangentSlopeFastCalc:** "y = x³ − 3x ∥ d: y = 9x − 1" (đường bậc ba không "song song" với đường thẳng); hai tiếp tuyến y = 9x ± 16 chỉ là mẩu rất ngắn, hình không thể hiện được nội dung (TangentAtPoint cũng vậy).

**H5. Showcase (bộ slide):** slide 1 fastcalc chỉ có hệ trục, không có đồ thị dù chú thích nói kết xuất; slide 3 hai trọng số đè nhau thành "3 4"; slide 4 bảng thống kê và trục y bị cắt; mọi slide lộ `Metrics: {"columns":3}` và `<FastSceneView />` cho người xem (guide-008 mục 9.3). `fcs-z.jpg`.

#### Trung bình

- M1. AppliedChemistryCft (video và sách): [Fe(CN)6]4− ghi "Không màu / Trắng"; dung dịch thực tế vàng nhạt. Lộ chuỗi thô "CFSE: -2.40 Δ_o", "t₂g^6 eg^0".
- M2. OrganicMoleculeBuilder: "Số nguyên tử: 6 · Liên kết: 5" cho ethyl acetate (14 nguyên tử); "C4H8O2", "CH3", "CH2" không chỉ số dưới (ở sách hiện kiểu biến in nghiêng); liên kết vẽ xuyên nhãn CH2.
- M3. Công thức hóa dạng thô ở InorganicComplexGeometry, sách showcase, tiêu đề slide: "[Cu(NH3)4(H2O)2]2+", "[Fe(CN)6]4-"; "octahedral" tiếng Anh. Slide quang-dien-bohr hiện "K_max", "U_h". Trái DOM-5.
- M4. Video hình học dùng dấu chấm thập phân ("0.72", "100.4°") trong khi 48 hình dùng dấu phẩy; ThptPlaneTransformations trộn. Slide tích phân Gauss cũng dùng dấu chấm.
- M5. ThcsThalesTheorem (65%): "DE/BC = 0.480 = 0.479".
- M6. SimsonLine, EulerLine, MiquelPoint: chữ bước chứng minh trước mờ gần không đọc được; lộ mã `projectPointOnLine`, `fastgeo: isConcyclic(...) = true`.
- M7. 4 video ví dụ không đăng ký trong `Root.tsx` (ChemistryBohrAtom, NuclearBohrQuantum, FastStatsHypothesisTest, FastStatsJointRV) nên `npm run render` không gọi được. Khi tự đăng ký để kiểm: Bohr và Quantum chữ/hình rất nhỏ trên khung 1920×1080, quá nửa khung trống; JointRV ghi "Phân phối biên của Y" nhưng trục là P(X = k), nhãn E[X] = 2,15 (đúng phải là Y, E[Y]). `vx-*.jpg`.
- M8. PhaseDiagramPT biên (CO2): nhãn điểm tới hạn đè "Siêu tới hạn" (`z-ph.png`).

#### Thấp

- RiemannSum biên: nhãn "y = sin x" chen sát trục. CollisionTrack biên: thanh trước/sau không có nhãn p, dễ hiểu là ΣK không đổi. RayOptics mẫu thường thiếu đơn vị f, d, d′; ThermoCycle thiếu đơn vị trục. DiscretePMF biên: nhãn bị đường F(x) gạch qua. RadarChart biên khó đọc.
- Động học bậc hai dùng quy ước v = k[A]² nhưng không ghi quy ước.
- Slide quang-dien-bohr: hộp chú giải che một phần mức E1.
- Video khoa học (Carnot, ném xiên, sóng điện từ): hình và nhãn nhỏ trong khung 1920×1080.

#### Đã kiểm và đúng

- 48 view domain-visuals (typical + edge, theme editorial, rộng 700): 96 ảnh, 0 lỗi console (`figs/`). Tính lại tay các số chính (khoảng tin cậy, z/t, Hess, điện hóa, chuẩn độ pH, mức năng lượng, Carnot, quang hình, Riemann, R²...): khớp, trừ các mục nêu trên.
- Video: 101 composition, mỗi cái nhảy tới 30/65/100% (303 ảnh), 0 lỗi render (`vid/`, `v-00..16.jpg`). Giải tích, Fourier, bảng biến thiên, Dijkstra, Bayes, ném xiên, sóng điện từ, Carnot: đúng khi soát.
- 5 bộ slide đăng ký: hiển thị được; số liệu Dijkstra (10), tích phân 5,476, K_max 1,99 eV, dựng hình IMO 2025 đúng.
- Sách: mở 47 trang của 8 sách, không trang nào trắng; các trang đã xem (giới hạn, liên tục, Riemann, tích phân, hình thang/Simpson, cực trị, con lắc, cấp số cộng, hệ số góc, Pythagore) đúng.

#### Chưa kiểm

- 48 hình chỉ kiểm ở nguồn dùng chung với một theme và một bề rộng; chưa kiểm riêng lớp bọc ở ba studio và ba theme còn lại.
- Video: mới kiểm nhảy khung; chưa kiểm phát liên tục, chưa xuất MP4, chưa so khung khi tua ngược.
- Sách: không xem hết mọi ảnh cắt của 47 trang; chưa mở lời giải/gợi ý thu gọn, chưa bấm mô phỏng, âm thanh, video.

