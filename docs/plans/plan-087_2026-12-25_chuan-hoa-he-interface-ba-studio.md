# Kế hoạch `plan-087`: Chuẩn hóa hệ Interface ba studio, chạy song song tối đa

- **Trạng thái:** 🔵 Đã nghiệm thu, chưa đạt (69 trên 69 gói đã làm; nghiệm thu chưa đạt). Chủ dự án cho phép bắt đầu với 8 subagent và đồng ý Q1–Q3 ngày 25/12/2026
- **Ngày tạo:** 2026-12-25
- **Phạm vi:** `remotion-studio` · `slidekit-studio` · `mdx-book-studio` · `studio-shell` · `scene-renderer` · `domain-visuals` · `fastdocs` (chỉ gói `mdx-books` và lockfile) · `scripts/`, `.github/`, `docs/` ở gốc
- **Tiền nhiệm (Trước đó):** [guide-008 — Mô tả chuẩn hóa](../guide/guide-008_2026-12-25_mo-ta-chuan-hoa-he-interface-ba-studio.md) (đã duyệt) · [rev-118 — Kiểm toán ba studio](../reviews/rev-118_2026-12-25_kiem-toan-toan-dien-ba-studio.md) · [plan-086](plan-086_2026-12-25_xu-ly-rev-118-ba-studio.md) (đã đóng, nhập vào kế hoạch này)
- **Kế nhiệm (Tiếp theo):** Chưa có. Báo cáo nghiệm thu được viết ở Giai đoạn 8

## 1. Mục tiêu

Đưa ba studio về đúng mô tả ở guide-008: **một hệ thiết kế, ba phương tiện**. 26 lỗi của rev-118 được sửa trong cùng lượt với phần chúng thuộc về, để không phải sửa hai lần.

**Ngoài phạm vi:** dùng chung dữ liệu template giữa ba studio, viết chung mã layout, sửa mã 12 gói `fast*`, thêm hình hoặc template mới, phát hành gói. Lỗi mới gặp ngoài danh sách thì ghi lại và báo.

**Không giữ đường cũ:** tên, bảng màu và thuộc tính bị thay thì xóa hẳn trong cùng gói việc; có phép kiểm khẳng định đường cũ không còn.

## 2. Song song được bao nhiêu

Công việc chia thành **69 gói**. Gói nào đủ điều kiện là chạy ngay, không chờ cả giai đoạn xong.

| Số subagent cùng lúc | 1 | 4 | 6 | **8** | 12 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Số lượt để xong | 69 | 18 | 13 | 11 | 9 |

Chuỗi việc bắt buộc nối tiếp dài 8 lượt, nên dù có bao nhiêu agent cũng không thể nhanh hơn thế. **Chọn 8**: từ 69 lượt còn 11, còn thêm agent nữa lợi rất ít. Phép tính coi các gói nặng như nhau; thực tế sẽ lệch, nên dùng để xếp thứ tự, không dùng để hứa thời gian.

### Lịch dự kiến với 8 agent

| Lượt | Gói chạy cùng lúc | Số agent |
| ---: | --- | ---: |
| 1 | N1 · N2 · N3 · N4 · N5 · N6 · N7 · N8 | 8 |
| 2 | C2 · N9 · T1 | 3 |
| 3 | A1 · C1 · T2 · T3 · T4 · T5 | 6 |
| 4 | D1 · D2 · D3 · D4 · D5 · G1 · G2 · G3 | 8 |
| 5 | D6 · D7 · D8 · D9 · K1 · P1 · P2 · P3 | 8 |
| 6 | A2 · A3 · A4 · K2 · P4 · P5 · P6 · R1 | 8 |
| 7 | R2 · R3 · R4 · R5 · S1 · S2 · S3 · S4 | 8 |
| 8 | B1 · B2 · B3 · B4 · B5 · S5 · V1 · V2 | 8 |
| 9 | E4 · V3 · V4 · V5 · V6 | 5 |
| 10 | E1 · E2 · E3 | 3 |
| 11 | Z1 · Z2 · Z3 · Z4 | 4 |

Đây là lịch mô phỏng. Khi chạy thật, chỗ trống được lấp ngay bằng gói kế tiếp trên đường dài nhất.

## 3. Điều kiện để chạy song song mà không giẫm nhau

1. **Mỗi agent một bản làm việc riêng** (git worktree). Đã thử: tạo mất 0,6 giây; lint và test của SlideKit chạy được trong đó.
   - `node_modules` dùng liên kết cứng nên gần như không tốn đĩa; bỏ thư mục cache `.vite`.
   - `dist` của gói dùng chung phải **chép thật**: nếu dùng liên kết cứng, một agent build sẽ ghi đè bản của agent khác.
2. **Mỗi tệp chỉ có một gói sở hữu** tại một thời điểm, theo cột "Sở hữu". Cần đổi ngoài phần của mình thì báo điều phối.
3. **Hợp đồng trước, mã sau.** Gói N1 viết kiểu dữ liệu và từ điển tên thành mã. Mọi gói sau dựa vào đó, không phải chờ nhau hoàn thành. Đổi hợp đồng sau khi khóa phải qua điều phối.
4. **Hàng đợi việc nặng.** Máy có 4 nhân, 15 GB RAM: tối đa 3 việc nặng cùng lúc (build, bộ test đầy đủ), trong đó tối đa 2 trình duyệt. Agent đọc và viết mã thì không phải xếp hàng. Nếu lượt đầu cho thấy hàng đợi tắc, giảm số agent.
5. **Chỉ điều phối được ghép và push.** Agent commit trong bản của mình; điều phối chạy lại phép kiểm rồi mới ghép vào nhánh làm việc. Lockfile, cài thư viện và nhật ký `mdx-book-studio/docs/project/progress.md` chỉ do điều phối làm.
6. **Ghép liên tục.** Gói xong là ghép ngay, chạy kiểm nhanh các gói phụ thuộc. Không để dồn tới cuối giai đoạn.

**Khuôn giao việc cho mỗi agent:** mã gói · tệp được sửa · tài liệu phải đọc (guide-008, AGENTS.md của dự án, hợp đồng N1) · tiêu chuẩn phải đạt · lệnh nghiệm thu · báo cáo gồm đã đổi gì, kết quả trước và sau, chưa kiểm gì.

**Luật chất lượng**
- Viết phép kiểm cho thấy lỗi trước, rồi mới sửa.
- Không hạ ngưỡng, không tắt test để đạt.
- Người sửa không tự chấm khoa học và thẩm mỹ.
- Lời báo "xong" không phải bằng chứng; điều phối tự chạy lại.

## 4. Các giai đoạn và gói việc

Giai đoạn để theo dõi và nghiệm thu. Thứ tự chạy thật theo cột "Chờ gói".

### Giai đoạn 1 — Mở khóa — ✅ Đã ghép đủ gói, chờ nghiệm thu

Khôi phục phần đang hỏng, chốt hợp đồng và **tách các tệp mà nhiều việc cùng chạm vào**. Mọi gói đều độc lập, chạy hết công suất ngay từ đầu.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ N1 | `scene-renderer/src/theme/`, tệp kiểu ở `domain-visuals/src/contracts/` | Viết hợp đồng dạng mã: kiểu theme và vai trò màu, hồ sơ hình, kiểu gốc 3 bộ template, vùng layout, 18 primitives lõi, từ điển tên thuộc tính, danh mục tên hiển thị | – | mọi mã |
| ✅ N2 | `scripts/interface-gates/` (mới) | Bộ đo trên trình duyệt thật: so khung app, đo màu theo vai trò, hình học, dữ liệu sai, lỗi cài thử; script tạo bản làm việc và hàng đợi việc nặng | – | F-04 |
| ✅ N3 | `scene-renderer`, `domain-visuals` | Import có đuôi tệp để Node và Webpack đọc được; tách mỗi hình một thư mục (hiện 9 tệp chứa 48 hình), tách danh mục và kiểu theo hình | – | F-02 |
| ✅ N4 | `mdx-book-studio`: cấu hình Vite, `scripts/` | Bản build hết trắng trang; ảnh và mô phỏng hiện đủ; `preview:lan` đọc được sách | – | F-01, F-07 |
| ✅ N5 | `remotion-studio`: `remotion.config.js`, tài liệu xuất | Xuất video theo đúng tài liệu, đủ 12 gói tính toán | – | F-02 |
| ✅ N6 | `remotion-studio/src/app` | Tách `registry.tsx` (20.470 dòng) và `App.tsx` theo nhóm, tải theo nhu cầu | – | F-18 |
| ✅ N7 | `slidekit-studio`: `src/app`, `templates/registry.ts`, `primitives/shared` | Tách hai registry (3.234 và 1.508 dòng) về cạnh từng thành phần; tách `CatalogApp` | – | F-18 |
| ✅ N8 | `mdx-book-studio/src/app` | Tách `BookStudioApp` theo màn hình | – | F-18 |
| ✅ N9 | `fastdocs` lockfile, `scripts/sync-mdx-books.mjs` | Cài đặt sạch chạy được; đồng bộ gói và lockfile cùng lúc | – | F-06 |

**Tiến độ (25/12/2026):** ✅ là gói đã được điều phối kiểm lại và ghép. Mẫu vàng (G1–G3) đã ghép, **đã được duyệt** (xem cuối tài liệu). Đã sửa và ghép các phát hiện của rev-119 và rev-120 (chưa kiểm độc lập lại nên DOM-2 chưa đánh dấu đạt; K1-17 sửa một phần, K1-24 và câu hỏi t½ chờ chủ dự án). Bộ đo trình duyệt (`npm run interface-gates`) đã ghép, sổ lỗi còn mở 682 dòng. Ngoài 69 gói đã làm thêm hai việc chuyển hết sang tên màu chuẩn (Remotion, sách). Chờ chủ dự án: màu đổi so với bảng 4.3 của guide-008 (T5), câu thay thế cho hai AGENTS.md (mục 8 design-005).
- `interface:check` xanh, nghĩa là **không có lỗi mới**. Danh sách lỗi cũ còn 3.818 chỗ (ban đầu 5.801); chỉ được ngắn đi và phải rỗng trước Giai đoạn 8.
- Năm demo Remotion hỏng sẵn, gồm `charts-continuous-dist-explorer` mới phát hiện (D3/P1).
- Bộ hình học của MDX-Book nay chạy thật: 1.096/1.128 đạt. 32 mục hỏng thuộc `worked-example`, `closing-qa` (dòng quá dài; B4) và `BohrAtomView`, `PeriodicTableHighlightView` (chữ quá nhỏ; D7).
- Từ N5: chữ chú giải của `ThermoCarnotCycle` tối trên nền tối; `VerticalPythagoreShorts` bỏ trống nửa dưới và nhãn A đè ký hiệu góc vuông (nhóm V).
- Qua `preview:lan`, máy khác trong mạng chỉ đọc được phần đọc thử (15/46 bài).

**Nghiệm thu**
- [ ] Bản sao sạch: `cloud:setup` và `cloud:smoke` exit 0.
- [ ] Bản build ba studio mở được mọi mục chính; xuất trọn một video MP4 bằng lệnh trong tài liệu.
- [ ] Ảnh chụp trước và sau khi tách tệp giống hệt nhau (N3, N6, N7, N8 không được đổi hành vi).
- [ ] Hợp đồng N1 được một agent khác phản biện trước khi khóa.

### Giai đoạn 2 — Theme và khung app — ✅ Đã ghép đủ gói, chờ nghiệm thu

Một nguồn màu, một khung app.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ T1 | `scene-renderer/src/theme/` | Nguồn màu duy nhất: 4 theme × 2 bản (màn hình, giấy), phông, nét, giới hạn tinh chỉnh; bảng dữ liệu đọc từ nguồn này | N1, N3 | THM-1 |
| ✅ T2 | `remotion-studio`: `core/tokens`, `video/themes` | Xóa bảng màu chép tay, đọc từ nguồn; khai báo tinh chỉnh video | T1 | THM-2, 3 |
| ✅ T3 | `slidekit-studio`: `core/tokens`, `slide/themes`, `primitives/shared/tokens.ts` | Xóa bảng màu chép tay và bản Blueprint nền sáng; xóa thuộc tính `surface` | T1, N7 | F-08, F-09 |
| ✅ T4 | `mdx-book-studio`: `core/tokens`, `book/themes`, `compute/theme` | Sách mở nền tối đúng theme (D1), nút chuyển giấy, in bằng bản giấy; bỏ bảng `classic`, `notebook` | T1, N4 | F-16, THM-4 |
| ✅ T5 | `domain-visuals/src/theme.ts`, khung SVG | Đọc từ nguồn duy nhất, theo bảng màu design-003 | T1 | THM-1, 3 |
| ✅ A1 | `studio-shell` | Giải phẫu khung, danh mục tên chung, bộ lọc, ô chọn theme, trạng thái lỗi, tương phản, màn hẹp | T1 | F-14, F-25, APP-3, 4 |
| ✅ A2 | `remotion-studio/src/app` | Áp khung chung, tên từ danh mục, số đếm thật, mở bằng Editorial | A1, N6 | APP-1, 2, 5 |
| ✅ A3 | `slidekit-studio/src/app` | Áp khung chung, tên từ danh mục, số đếm thật, mở bằng Editorial | A1, N7 | APP-1, 2, 5 |
| ✅ A4 | `mdx-book-studio/src/app` | Áp khung chung, tên từ danh mục, số đếm thật, mở bằng Editorial, chọn template cuộn đúng chỗ | A1, N8 | APP-1, 2, 5, F-13 |

**Nghiệm thu**
- [ ] THM-1 đến THM-5 đạt trên trang thật.
- [ ] APP-1 đến APP-5 đạt; ảnh ba app đặt cạnh nhau gửi chủ dự án.

### Giai đoạn 3 — Mẫu vàng — ✅ Chủ dự án đã duyệt mẫu vàng

Làm trọn vẹn **một** template, **một** primitive và một hình ở chất lượng cuối cùng, trước khi nhân ra hàng loạt. Đây là điểm chủ dự án duyệt thẩm mỹ. Trong lúc chờ duyệt, nhóm D và A vẫn chạy.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ G1 | `remotion-studio`: `layouts`, `templates/shared`, một template, một primitive | 5 nhóm layout và kiểu gốc template; làm **mẫu vàng**: template Định nghĩa khái niệm và Callout ở 4 theme | T2, T5 | LAY-1 đến 3 |
| ✅ G2 | `slidekit-studio`: `layouts`, `templates/shared`, một template, một primitive | 5 nhóm layout và kiểu gốc template; làm **mẫu vàng**: template Định nghĩa khái niệm và Callout ở 4 theme; bảng biến thiên | T3, T5 | LAY-1 đến 3 |
| ✅ G3 | `mdx-book-studio`: `layouts`, `templates/shared`, một template, một primitive | 5 nhóm layout và kiểu gốc template; làm **mẫu vàng**: template Định nghĩa khái niệm và Callout ở 4 theme | T4, T5 | LAY-1 đến 3 |

**Nghiệm thu**
- [ ] Chủ dự án duyệt bảng ảnh: Định nghĩa khái niệm × 3 studio × 4 theme, Callout và bảng biến thiên.

### Giai đoạn 4 — 48 hình chuyên ngành — ✅ Đã ghép đủ gói, chờ nghiệm thu

Chín gói theo môn, không chung tệp. Người kiểm khoa học không phải người sửa.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ D1 | Thư mục 6 hình đầu, môn Toán | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D2 | Thư mục 6 hình sau, môn Toán | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D3 | Thư mục 7 hình, môn Thống kê | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D4 | Thư mục 6 hình, môn Thống kê | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D5 | Thư mục 5 hình đầu, môn Vật lý | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D6 | Thư mục 5 hình sau, môn Vật lý | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D7 | Thư mục 5 hình đầu, môn Hóa học | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D8 | Thư mục 5 hình sau, môn Hóa học | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ D9 | Thư mục 3 hình, môn Lập trình | Đủ 9 phần hồ sơ; kiểm dữ liệu; sửa lỗi khoa học; bỏ màu viết cứng | T5 | DOM-1 đến 6 |
| ✅ K1 | Không sửa mã | Kiểm khoa học độc lập: Toán và Thống kê | D1–D4 | DOM-2, 7 |
| ✅ K2 | Không sửa mã | Kiểm khoa học độc lập: Vật lý, Hóa học, Lập trình | D5–D9 | DOM-2, 7 |

**Nghiệm thu**
- [ ] DOM-1 đến DOM-7 đạt 48/48.

### Giai đoạn 5 — Primitives — ✅ Đã ghép đủ gói, chờ nghiệm thu

Sáu gói, mỗi studio hai. Bắt đầu khi mẫu vàng được duyệt.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ P1 | `remotion-studio`: `primitives/typography`, `code`, `media`, `surfaces` | Khối lõi về chữ, công thức, vật chứa; đổi tên theo hợp đồng; sửa công thức thừa dấu | G1, **duyệt mẫu vàng** | PRI-1 đến 4, F-11 |
| ✅ P2 | `remotion-studio`: `primitives/diagrams`, `overlays`, phần đặc thù | 7 sơ đồ và nhóm nhấn mạnh; thêm khối còn thiếu | G1, **duyệt mẫu vàng** | PRI-1 đến 4 |
| ✅ P3 | `slidekit-studio`: `primitives/typography`, `code`, `media`, `surfaces` | Khối lõi về chữ, công thức, vật chứa; đổi tên theo hợp đồng | G2, **duyệt mẫu vàng** | PRI-1 đến 4 |
| ✅ P4 | `slidekit-studio`: `primitives/diagrams`, `overlays`, phần đặc thù | 7 sơ đồ và nhóm nhấn mạnh; thêm khối còn thiếu | G2, **duyệt mẫu vàng** | PRI-1 đến 4 |
| ✅ P5 | `mdx-book-studio`: `primitives/typography`, `code`, `media`, `surfaces` | Khối lõi về chữ, công thức, vật chứa; đổi tên theo hợp đồng | G3, **duyệt mẫu vàng** | PRI-1 đến 4 |
| ✅ P6 | `mdx-book-studio`: `primitives/diagrams`, `overlays`, phần đặc thù | 7 sơ đồ và nhóm nhấn mạnh; thêm khối còn thiếu | G3, **duyệt mẫu vàng** | PRI-1 đến 4 |

**Nghiệm thu**
- [ ] PRI-1 đến PRI-4 đạt, 18/18 khối lõi ở ba studio.

### Giai đoạn 6 — 28 template và ví dụ — ✅ Đã ghép đủ gói, chờ sửa theo rev-121

Phần rộng nhất: 15 gói template và 6 gói ví dụ, không chung tệp.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ R1 | `remotion-studio`: `templates/opening` | Mở đầu 4 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P1, P2 | TPL-1 đến 5 |
| ✅ R2 | `remotion-studio`: `templates/theory` | Lý thuyết 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P1, P2 | TPL-1 đến 5 |
| ✅ R3 | `remotion-studio`: `templates/analysis` | Phân tích 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P1, P2 | TPL-1 đến 5 |
| ✅ R4 | `remotion-studio`: `templates/practice` | Luyện tập 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P1, P2 | TPL-1 đến 5 |
| ✅ R5 | `remotion-studio`: `templates/stem` | Chuyên ngành 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P1, P2, K1, K2 | TPL-1 đến 5 |
| ✅ S1 | `slidekit-studio`: `templates/opening` | Mở đầu 4 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P3, P4 | TPL-1 đến 5 |
| ✅ S2 | `slidekit-studio`: `templates/theory` | Lý thuyết 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P3, P4 | TPL-1 đến 5 |
| ✅ S3 | `slidekit-studio`: `templates/analysis` | Phân tích 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P3, P4 | TPL-1 đến 5 |
| ✅ S4 | `slidekit-studio`: `templates/practice` | Luyện tập 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P3, P4 | TPL-1 đến 5 |
| ✅ S5 | `slidekit-studio`: `templates/stem` | Chuyên ngành 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P3, P4, K1, K2 | TPL-1 đến 5 |
| ✅ B1 | `mdx-book-studio`: `templates/opening` | Mở đầu 4 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P5, P6 | TPL-1 đến 5 |
| ✅ B2 | `mdx-book-studio`: `templates/theory` | Lý thuyết 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P5, P6 | TPL-1 đến 5 |
| ✅ B3 | `mdx-book-studio`: `templates/analysis` | Phân tích 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P5, P6 | TPL-1 đến 5 |
| ✅ B4 | `mdx-book-studio`: `templates/practice` | Luyện tập 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P5, P6 | TPL-1 đến 5 |
| ✅ B5 | `mdx-book-studio`: `templates/stem` | Chuyên ngành 6 template: hồ sơ 9 phần, 3 dữ liệu mẫu, 4 theme, mọi khổ | P5, P6, K1, K2 | TPL-1 đến 5 |
| ✅ V1 | `remotion-studio/examples`: nhóm THCS | Sửa video trống, công thức, nhãn chồng, hình quá nhỏ | P1, P2 | F-10, F-11, F-12 |
| ✅ V2 | `remotion-studio/examples`: nhóm THPT | Sửa video trống, công thức, nhãn chồng, hình quá nhỏ | P1, P2 | F-10, F-11, F-12 |
| ✅ V3 | `remotion-studio/examples`: nhóm HSG và Olympiad | Sửa video trống, công thức, nhãn chồng, hình quá nhỏ | P1, P2 | F-10, F-11, F-12 |
| ✅ V4 | `remotion-studio/examples`: nhóm Giải tích, đồ thị, thống kê | Sửa video trống, công thức, nhãn chồng, hình quá nhỏ | P1, P2 | F-10, F-11, F-12 |
| ✅ V5 | `slidekit-studio/examples` | 5 bộ slide theo chuẩn mới; in PDF | P3, P4 | APP-5 |
| ✅ V6 | `mdx-book-studio/examples` | 7 sách theo theme mới, công thức A4 không bị cắt | P5, P6 | F-13, APP-5 |

**Nghiệm thu**
- [ ] TPL-1 đến TPL-5 đạt 28/28 ở mỗi studio.
- [ ] 97 video, 5 bộ slide, 7 sách mở được, không lỗi công thức.

### Giai đoạn 7 — Cổng kiểm tra, cấu trúc, tài liệu — ✅ Đã ghép đủ gói, chờ sửa theo rev-121

C1, C2 chạy sớm ngay khi có bộ đo. E1–E3 đổi import khắp studio nên chạy **sau cùng**, khi không còn ai sửa studio đó.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ C1 | `.github/workflows`, `scripts/` | CI ba studio chạy song song; danh sách lỗi còn mở chỉ được ngắn đi | N2, N4, N5, N9 | F-05 |
| ✅ C2 | `scripts/verify-*` | Cổng đối xứng phân tích cú pháp; bỏ nhánh dự phòng tĩnh; bắt đủ 9 lỗi cài thử cũ | N1, N2 | F-04 |
| ✅ E1 | `remotion-studio/src/lib` | Gỡ chu trình 144 tệp; gỡ thư viện thừa; làm rõ 101 và 97 | R1–R5, V1–V4, A2 | F-17, F-21, F-23 |
| ✅ E2 | `slidekit-studio/src/lib` | Gỡ 32 import ngược; gỡ thư viện thừa | S1–S5, V5, A3 | F-17, F-21 |
| ✅ E3 | `mdx-book-studio` | Lệnh chết, cảnh báo KaTeX, màu viết cứng còn lại | B1–B5, V6, A4 | F-19, F-20, F-24 |
| ✅ E4 | `docs/`, AGENTS, guide cũ | Sửa tài liệu lệch; viết hướng dẫn thêm hình và template mới | C2, K1, K2 | F-22 |

**Nghiệm thu**
- [ ] Cổng bắt đủ 9 lỗi cài thử của rev-118 đúng lý do.
- [ ] 0 chu trình, 0 import ngược; JavaScript lần đầu của Remotion và SlideKit giảm ít nhất một nửa.
- [ ] CI xanh trên GitHub; danh sách lỗi còn mở rỗng.

### Giai đoạn 8 — Nghiệm thu độc lập — 🔴 Đã nghiệm thu, chưa đạt

Bốn agent không tham gia sửa, làm từ bản sao sạch, chạy cùng lúc.

| Gói | Sở hữu | Việc | Chờ gói | Đóng |
| --- | --- | --- | --- | --- |
| ✅ Z1 | Không sửa mã | App trình diễn và theme ở ba studio, từ bản sao sạch | E1, E2, E3, E4, C1 | APP, THM |
| ✅ Z2 | Không sửa mã | 48 hình và 18 primitives lõi | E1, E2, E3, E4, C1 | DOM, PRI, LAY |
| ✅ Z3 | Không sửa mã | 28 template × 3 studio, chấm thẩm mỹ | E1, E2, E3, E4, C1 | TPL |
| ✅ Z4 | Không sửa mã | Xuất MP4, PDF, trang đọc; cài sạch; cài 9 lỗi mới để thử cổng | E1, E2, E3, E4, C1 | F-01 đến F-07 |

**Nghiệm thu**
- [ ] Đủ bằng chứng cho mọi dòng ở mục 6.
- [ ] Báo cáo nghiệm thu; kế hoạch chỉ đóng khi chủ dự án xác nhận.

## 5. Điểm chủ dự án tham gia

| Khi nào | Việc | Trong lúc chờ |
| --- | --- | --- |
| Trước khi chạy | Cho phép bắt đầu, chốt mục 7 | – |
| Hết Giai đoạn 3 | **Duyệt mẫu vàng.** Đây là lần duyệt quan trọng nhất: 84 template và mọi primitive theo mẫu này | Nhóm D và A vẫn chạy; nhóm P, R, S, B chờ |
| Hết Giai đoạn 4 | Xem ảnh các hình khoa học đã sửa, trước và sau | Các nhóm khác vẫn chạy |
| Giai đoạn 7 | Xem phần sửa `AGENTS.md` trước khi ghép | Các gói khác vẫn chạy |
| Giai đoạn 8 | Xem ba app và báo cáo, xác nhận đóng | – |

## 6. Trạng thái đích sau khi hoàn tất kế hoạch

### 6.1. Tiêu chuẩn của guide-008

| Phần | Trạng thái đích | Bằng chứng để đóng |
| --- | --- | --- |
| App (APP-1 đến 5) | Ba app giống nhau, trừ 4 chỗ được phép | So ảnh lệch ≤ 0,5%; axe 0 lỗi; 0 trang trống |
| Theme (THM-1 đến 5) | Một nguồn; tinh chỉnh có khai báo | Tìm trong mã thấy đúng 1 bảng màu gốc; đo màu trên trang |
| 48 hình (DOM-1 đến 7) | 48/48 đủ hồ sơ, đúng khoa học | Báo cáo K1, K2, Z2 |
| 28 template (TPL-1 đến 5) | 28/28 ở mỗi studio | Đo 3 dữ liệu mẫu × 4 theme × mọi khổ; Z3 chấm ≥ 90 |
| Layout (LAY-1 đến 3) | 5 nhóm, cùng tên vùng, mã riêng | Cổng hợp đồng |
| Primitives (PRI-1 đến 4) | 18/18 khối lõi; phần đặc thù có lý do | So cùng dữ liệu ở ba studio |

### 6.2. Phát hiện của rev-118

| Phát hiện | Gói đóng | Bằng chứng |
| --- | --- | --- |
| F-01 Trang trắng · F-07 Ảnh sách | N4 | Mở bản build; 0 lỗi 404 |
| F-02 Xuất video | N3, N5 | Tệp MP4 xuất bằng lệnh trong tài liệu |
| F-03 Hình sai · F-15 Im lặng khi thiếu dữ liệu | D1–D9 | So giá trị độc lập; thử dữ liệu sai |
| F-04 Cổng đạt giả | N2, C2 | 9 lỗi cũ và 9 lỗi mới bị bắt đúng lý do |
| F-05 Không có CI | C1 | Lượt CI xanh trên GitHub |
| F-06 Cài sạch | N9 | `cloud:setup` exit 0 |
| F-08 Blueprint khó đọc · F-09 Sơ đồ không theo theme | T3, P4 | Đo tương phản; so ảnh giữa các theme |
| F-10 Video trống · F-11 Công thức · F-12 Chồng nhãn | P1, V1–V4 | 97/97 mở được, 0 lỗi KaTeX |
| F-13 Giao diện sách | A4, B2, V6 | Thử thao tác; bản A4 không cắt |
| F-14 Tương phản khung · F-25 Màn hẹp | A1 | axe ở 1440 và 390 px |
| F-16 Bảng màu cũ · F-19 Màu viết cứng | T1–T5, E3 | Cổng quét màu |
| F-17 Phụ thuộc · F-18 Tệp lớn | N6–N8, E1, E2 | Cổng kiến trúc; đo bản build |
| F-20 Lệnh chết · F-24 Cảnh báo KaTeX | E3 | Chạy lệnh; `npm audit`, ngoại lệ phải có lý do |
| F-21 Thư viện thừa · F-22 Tài liệu lệch · F-23 Số đếm | E1, E2, E4, A2–A4 | Báo cáo nghiệm thu |
| F-26 Chi tiết hình vẽ | D1–D9, A1 | Ảnh và test |

**Kế hoạch vẫn mở nếu** còn dòng thiếu bằng chứng, còn đường cũ trong mã, danh sách lỗi còn mở chưa rỗng, hoặc chủ dự án chưa duyệt.

## 7. Ba điểm cần chốt để bắt đầu

Bốn quyết định D1–D4 của guide-008 đã được duyệt ngày 25/12/2026. Còn lại:

| # | Câu hỏi | Đề xuất |
| --- | --- | --- |
| **Q1** | AGENTS.md của MDX-Book ghi "mỗi thời điểm chỉ một công cụ sửa mã". Có cho nhiều subagent làm cùng lúc trong MDX-Book không? | Cho phép trong kế hoạch này, vì mỗi agent có bản làm việc riêng và chỉ điều phối được ghép. Không đồng ý thì MDX-Book chạy tuần tự và lịch dài hơn |
| **Q2** | Lệnh `preview:lan` của MDX-Book có đọc được sách không? | Có, dùng cùng phần cung cấp sách như bản dev, giữ nguyên luật nội dung khóa |
| **Q3** | Thêm `@remotion/cli` 4.0.548 vào công cụ phát triển? | Có, để CI kiểm được việc xuất video |

## 8. Rủi ro

| Rủi ro | Cách giữ |
| --- | --- |
| Hợp đồng N1 sai thì mọi gói sau sai theo | Agent khác phản biện; mẫu vàng thử hợp đồng trên thành phẩm thật trước khi nhân rộng |
| Nhiều agent cùng ghép gây xung đột | Tách tệp ở Giai đoạn 1; mỗi tệp một chủ; ghép liên tục |
| Mỗi agent một kiểu thẩm mỹ | Mẫu vàng là chuẩn so sánh; một agent chấm toàn bộ ở Z3 |
| Đổi nền sách sang tối ảnh hưởng `fastdocs` | N9 và T4 kiểm lại gói `mdx-books` trong `fastdocs`; muốn đổi mã `fastdocs` thì hỏi trước |
| Phiên cloud bị thu hồi | Ghép và push sau mỗi gói; mục 4 đánh dấu tiến độ để phiên khác làm tiếp |
| Tốn hạn mức sử dụng | 8 agent dùng hạn mức nhanh hơn nhiều so với làm tuần tự; có thể hạ xuống 4 (18 lượt) mà không đổi kế hoạch |

Không mở pull request, không merge vào `master` khi chủ dự án chưa yêu cầu.

## Quyết định của chủ dự án khi duyệt mẫu vàng (25/12/2026)

Chủ dự án đồng ý cả mười đề xuất.

1. Duyệt ba mẫu vàng; sửa kèm: màu cảnh báo Editorial, một bộ biểu tượng hộp ghi chú chung cho ba studio, chữ công thức trong bảng biến thiên trên slide.
2. Giữ màu mới của T5, riêng màu cảnh báo của Editorial chuyển sang hổ phách đậm; cập nhật bảng 4.3 của `guide-008`.
3. Áp câu thay thế vào `AGENTS.md` của Remotion và SlideKit (đã làm).
4. `KineticText`, `TopicPillBar` là khối đặc thù.
5. Template chuyên ngành đang vẽ hình cố định chuyển sang nhận dữ liệu (làm ở R5, S5, B5).
6. Tứ phân vị tính theo trung vị của hai nửa, như sách giáo khoa.
7. Phản ứng bậc 2 (2NO₂): chu kì bán rã 10 phút theo định nghĩa tốc độ của sách giáo khoa.
8. Trục số dùng ngoặc `[ ]`, `( )`.
9. Biểu đồ tròn ba phần bằng nhau ghi 33,3% cả ba (được đổi test).
10. Cặp dicromat: mẫu giữ 1,33 V, phép kiểm nhận cả 1,33 V và 1,36 V.

Giai đoạn sau mẫu vàng được bắt đầu.

**Bổ sung (25/12/2026): tứ phân vị trong `faststats`.** Chủ dự án đồng ý sửa `js-compute-packages/faststats`; đã sửa và ghép (`statSummary`, `statIQR`, `statOutliers`, biểu đồ hộp của `faststats/ir`). `statQuantile` (phân vị bất kì) giữ nội suy. Việc còn lại: bỏ đoạn tự tính thay thế trong `remotion-studio/src/lib/compute/engines/math/faststats.ts` (làm ở E1); hai bản cùng định nghĩa ở `remotion-studio` và `domain-visuals` chưa gộp về `faststats`.

**Sửa sau duyệt mẫu vàng (đã ghép 25/12/2026):** bộ biểu tượng hộp ghi chú chung cho ba studio; chữ công thức trong hình đặc thù; SlideCallout xem thử đã tô nền theme; `guide-008` mục 4.3 chép đúng nguồn. Màu cảnh báo Editorial đã đổi thành `#874b08`; chủ dự án duyệt thêm ngoại lệ cho hai cặp (cảnh báo với nhấn chính, với nổi bật) trong phép kiểm khoảng cách màu. Lỗi đã biết từ bộ đo, giao E1: 6 template Remotion không mở ở bản dev do vòng import; `PeriodicTableHighlightView` bị cắt trong app.

**Còn mở sau C1 (để đến đợt dọn cuối E/Z):** cổng trình duyệt trên CI đang đỏ (khoảng 30 lỗi mới ở shell, theme, geometry và các dòng đã hết cần `--prune`); cổng `mutations` chưa bắt được lỗi hai bản React của sách; `domain-visuals/package-lock.json` trỏ `react` sang thư mục của SlideKit; CI chưa chạy trên GitHub (chỉ chạy khi push vào `master` hoặc mở PR).

## Bàn giao ngày 26/12/2026 (dừng vì hết quota)

**Tiến độ:** 65/69 gói (thêm S1–S5, R1–R5, V1–V5, E1–E4) đã ghép và push lên `claude/trusting-volta-enuo1k`. Chưa mở pull request.

**Làm tiếp theo thứ tự:**

1. S3–S5: mẫu slide. S5 phải vẽ hình chuyên ngành theo dữ liệu truyền vào.
2. R1–R5: mẫu Remotion. R5 như S5.
3. V1–V5: ví dụ còn lại (V6, bảy sách, đã xong).
4. E1–E4: cổng kiểm tra, dọn thư viện, tài liệu.
5. Z1–Z4: nghiệm thu độc lập.

**Chờ chủ dự án:** duyệt phong cách 28 mẫu sách và 7 sách A4; xác nhận “Đạt” cho phông của fastdocs.

**Còn nợ:**

- `CLAUDE.md` gốc còn trỏ plan-081/083.
- Sau E1: cổng `open` đỏ 1 mục (`compiler-sample.ts` của domain-visuals có subtitle 98 ký tự, tối đa 72); cổng `geometry` đỏ 6 mục, chưa đối chứng với bản trước; `adaptDatasetToBoxGroup` còn định nghĩa tứ phân vị riêng.
- Tám video `Fast*` khoa học (hóa, lý, nhiệt, hạt nhân) và `examples/fast-compute-showcase` chưa gói nào nhận (theo báo cáo V4).
- `faststats` ném `TypeError` thô khi kiểm định z thiếu `sample` (dự án js-compute-packages, hỏi trước khi sửa).
- Sơ đồ lực: truyền `quantities` mà bỏ `vectors` thì hình vẫn tính với 5 kg và μ = 0,20, có thể lệch số người soạn ghi.
- Hình đường tròn ngoại tiếp và đường thẳng Euler (fastGeo) vẽ đường tròn không đi qua ba đỉnh (deck `imo-2025-p2`), theo báo cáo S3, chưa kiểm lại (E1).
- Chữ dưới sàn: mẫu video luyện tập khi nội dung dài (19–24 px); sơ đồ kiến trúc slide 13,8 px; trục `BarChartBlock`, `TerminalBlock`.
- S2: chưa chạy cổng trình duyệt cho slide; hình `cube-3d` trên slide chỉ hiện ghi chú chưa vẽ được.
- Slide: chân trang không dựng công thức `$…$`; cổng a11y của mẫu mở đầu chưa kiểm.
- Cổng trình duyệt còn đỏ (khoảng 30 lỗi mới, dòng cũ cần `--prune`); CI chưa chạy trên GitHub.
- Sáu mẫu Remotion lỗi khi chạy dev do vòng import; `PeriodicTableHighlightView` bị cắt (E1).
- Phần sửa faststats tạm trong remotion nay thừa và có hai định nghĩa tứ phân vị (E1).
- `domain-visuals/package-lock.json` trỏ react vào thư mục slidekit; cổng mutations bỏ sót lỗi sách nạp hai React.
- Câu trích Pólya và Gauss trong mẫu sách ghi theo trí nhớ, chưa đối chiếu nguồn.
- `slidekit-studio/AGENTS.md` còn ghi số khối cũ (nay 44), cần chủ dự án cho phép sửa.
- `fastdocs` `MdxReaderShell.tsx` (khoảng dòng 42, 287): hỏi trước khi sửa.
- Sách: “Gợi ý”, “Lời giải” đang đóng không được in; theme chalkboard và hộp thoại in thật chưa kiểm; PDF 28 mẫu chưa xuất lại sau khi đổi sang giấy trắng.
- `mdx-book-studio/docs/project/progress.md` chưa ghi các gói B.

**Cập nhật V5 (26/12/2026):** đã ghép. 5 bộ slide ví dụ theo mẫu mới; `fastgeo` vẽ đường tròn theo đơn vị toán và `fitViewport` giữ tỉ lệ 1:1 (mục đường tròn ngoại tiếp/đường thẳng Euler ở trên đã hết: so ảnh trước/sau hình slide và sách đều đúng hơn). Video hình học dùng `GeometryCanvas` riêng nên không đổi. Bản ghi biên dịch của `fast-compute-showcase` cập nhật theo hình mới. Chưa dựng lại ảnh video `FastComputeShowcase`; chưa in PDF sách.

## Kết quả nghiệm thu (26/12/2026)

Đủ 69 gói đã làm. [rev-121](../reviews/rev-121_2026-12-26_nghiem-thu-plan-087.md) kết luận **chưa đạt**; kế hoạch còn mở cho tới khi sửa và nghiệm thu lại.

**Đợt sửa 1 (26/12/2026):** đã ghép F1 (vá cổng: `mutations`, dữ liệu đo 8 hình, công thức ẩn hoặc quá nhỏ, `verify:geometry` của sách). Sổ `known-issues.json` có thêm 16 lỗi chưa sửa nên `verify-lists-shrink --base b94112c` đỏ; cần sửa hết trước khi qua CI. F2 (bỏ lấp dữ liệu mẫu ở registry video) đã ghép.

**Làm tiếp:** (1) sửa 16 lỗi trong sổ và các lỗi hiển thị của rev-121 (tràn hoặc đè chữ ở mẫu dài nhất, chữ dưới sàn, nhãn hình sách trên điện thoại, tương phản); (2) khung app ba studio lệch nhau, thứ tự và số đếm danh mục, nhớ theme; (3) prune sổ, mã màu còn lại; (4) nghiệm thu lại.

**Đợt sửa 2 (26/12/2026):** G1 đã sửa năm lỗi mẫu nặng của rev-121 (đo ở theme Editorial). G2 đã sửa nhãn hình sách trên điện thoại (45 hình còn 0). Còn: khung trống khi ít nội dung; khung app ba studio; tương phản thấp; 5 dòng `font-caption` của layout và các mục còn lại trong sổ; bảng tuần hoàn khó đọc trên điện thoại; chạy lại cổng theme, a11y, shell; nghiệm thu lại.

**Đợt sửa 3 và bàn giao (26/12/2026):** H1 đã sửa chữ mờ ở ba khối Remotion (bỏ prop `dimInactive`, `dimBaseOpacity`). **Chờ chủ dự án quyết:** chữ ngoài tiêu điểm của `SlideFocusSpotlightLens` (1,23) và `VideoSpotlightMask` (3,90; KaTeX 2,17) không thể đạt 4,5 trên theme Editorial; `TitleCard` 3,34 do đo lúc đang mờ dần khi thoát, cần đổi thời điểm đo. **Còn mở:** `role-textPrimary` 1/28 mẫu slide (#a1a1aa); `RadarChart` 4,31 và `PhaseDiagram` 4,30; khung trống khi ít nội dung; khung app ba studio; các mục còn lại trong sổ; bảng tuần hoàn trên điện thoại; chạy lại cổng a11y, shell; nghiệm thu lại. Làm tiếp: gõ “tiếp tục plan-087”.

**Quyết định của chủ dự án (26/12/2026):** chữ nằm ngoài tiêu điểm của `SlideFocusSpotlightLens` và `VideoSpotlightMask` là phần làm tối để trang trí, được miễn ngưỡng tương phản; không đổi mã.

**Đợt sửa 4 và bàn giao (26/12/2026):** I1 đã sửa thứ tự khối lõi ở slide, đưa 7 mục đặc thù video từ Layouts sang Primitives (nhóm “Đặc thù”), số đếm Examples của sách, và nhớ theme ở cả ba studio (`useStudioTheme`). **Còn mở:** khung ba studio vẫn 21 cặp vượt 0,5% (0,75–3,23%, chủ yếu do nội dung khác nhau); cổng `shell` đỏ 1 lỗi có từ trước (thẻ Primitives của Remotion cao 188 px so với 170 vì dòng gói · kích thước, mà test `studio-shell-integration` đang đòi dòng đó); các mục còn mở ở đợt 3 (trừ nhớ theme); nghiệm thu lại. Làm tiếp: gõ “tiếp tục plan-087”.

**Đợt sửa 5 và bàn giao (26/12/2026):** J1, J2 phóng to mẫu ít nội dung ở slide và video (slide hai dòng vẫn thưa, cần bố cục riêng nếu muốn hơn); J3 sửa tương phản còn lại, chữ nhỏ ở layout và 9 khối slide, gỡ 26 dòng sổ (còn 124). **Còn mở:** 16 dòng geometry của Remotion (DOM-4, F-12); chữ 9 px ở `VideoSafeAreaBox`; `VideoEquationSweep` báo đè chữ (chưa có trong sổ); thẻ Primitives Remotion 188/170 (test `studio-shell-integration` chặn, cần gộp nhãn hoặc cho phép sửa test); khung ba studio lệch; bảng tuần hoàn trên điện thoại; chạy lại đủ các cổng trình duyệt; nghiệm thu lại.

**Đợt sửa 6 (26/12/2026):** K1 đưa geometry Remotion từ 17 lỗi về 0 và thẻ Primitives về 170 px (bỏ tên nhóm khỏi thẻ và đầu trang chi tiết). K2 chạy đủ bảy cổng tại `ed22a61` (trước khi ghép K1): `source`, `open` (dev), `mutations` xanh; `open` (build) chỉ đỏ vì 22 dòng sổ đã hết; `shell`, `a11y`, `theme`, `geometry` đỏ. Ngoài phần K1 đã sửa, còn 4 lỗi mới ngoài sổ: mdx `screen:lab` (a11y, 390 px), `VideoLowerThird` tương phản 3,35, `SlideFocusSpotlightLens` 1,23 (đã được miễn, cần ghi vào sổ), slidekit `property-axioms` 4:3 chữ 17,7 px.

**Nghiệm thu vòng 2 (26/12/2026):** KHÔNG ĐẠT, xem [rev-122](../reviews/rev-122_2026-12-26_nghiem-thu-plan-087-vong-2.md). plan-087 chưa đóng.

**Quyết định của chủ dự án (26/12/2026):** màn Ví dụ của ba studio lệch khung 0,89–0,90% (trên ngưỡng 0,5%) được giữ nguyên, là ngoại lệ, vì mỗi studio phân nhóm ví dụ theo một kiểu riêng.

**Đợt sửa 7 và bàn giao (26/12/2026):** P1, P2, P3 sửa các lỗi nặng và cao của rev-122 (bảng xét dấu, bộ slide ví dụ, video IMO và tiếp tuyến, hình trên nền tối, hình bị cắt ở SlideKit, tên trang bị cắt, đường nhập MDX, nhớ sáng/tối, sáu lỗi mẫu). Sau khi ghép: build và test sáu gói đạt, `interface:check` xanh; không chạy lại `interface-gates` sau khi ghép; chưa nghiệm thu lại. **Còn mở:** lỗi trung bình và thấp của rev-122; số rút gọn vẫn dùng dấu chấm (`14.5k`, test cũ đang đòi, chờ chủ dự án quyết); thẻ JSX của Remotion còn alias `@lib/...`; sổ lỗi chưa rỗng.
