# Hiến pháp Thiết kế `JSAtlas Examples` — Orbital Editorial

- **Phiên bản:** 1.2 — GĐ1 spec; breakpoint được căn chỉnh theo triển khai GĐ2
- **Ngày:** 2026-12-21
- **Trạng thái:** Chuẩn thiết kế đề xuất — áp dụng khi thực thi `plan-078`
- **Sản phẩm:** `js-compute-packages/JSAtlas`, route Examples
- **Tiền nhiệm (Trước đó):** [rev-103 — Đánh giá giao diện Examples của JSAtlas](../reviews/rev-103_2026-12-21_danh-gia-giao-dien-examples-jsatlas.md) · [plan-037 — Bổ sung mục Examples đa góc nhìn cho JSAtlas](../plans/plan-037_2026-12-16_bo-sung-muc-examples-da-goc-nhin-cho-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [plan-078 — Đại tu Giao diện Examples của JSAtlas](../plans/plan-078_2026-12-21_dai-tu-giao-dien-examples-jsatlas.md)

---

## Mục lục

1. [Lời thề thiết kế](#1-lời-thề-thiết-kế)
2. [Phạm vi và đối tượng](#2-phạm-vi-và-đối-tượng)
3. [Năm định luật trải nghiệm](#3-năm-định-luật-trải-nghiệm)
4. [Ngôn ngữ thị giác Orbital Editorial](#4-ngôn-ngữ-thị-giác-orbital-editorial)
5. [Kiến trúc thông tin và bố cục](#5-kiến-trúc-thông-tin-và-bố-cục)
6. [Token và quy tắc trình bày](#6-token-và-quy-tắc-trình-bày)
7. [Hợp đồng tương tác và trạng thái](#7-hợp-đồng-tương-tác-và-trạng-thái)
8. [Responsive và khả năng tiếp cận](#8-responsive-và-khả-năng-tiếp-cận)
9. [Hiệu năng là một phần của thiết kế](#9-hiệu-năng-là-một-phần-của-thiết-kế)
10. [Anti-pattern không được chấp nhận](#10-anti-pattern-không-được-chấp-nhận)
11. [Craft Gate và nghiệm thu](#11-craft-gate-và-nghiệm-thu)
12. [Ranh giới quyết định](#12-ranh-giới-quyết-định)
13. [Bản thiết kế GĐ1 — Sáu artboard chuẩn](#13-bản-thiết-kế-gđ1--sáu-artboard-chuẩn)
14. [Token đã khóa và kiểm chứng](#14-token-đã-khóa-và-kiểm-chứng)

---

## 1. Lời thề thiết kế

`JSAtlas Examples` phải khiến một kỹ sư, người học và người đang khám phá API cùng hiểu một điều: **bài toán nào đang được giải, kết quả nào chứng minh lời giải, và code nối hai điều đó với nhau ra sao**.

Đây là một không gian biên tập kỹ thuật tương tác, không phải bảng điều khiển khoe tính năng. Cảm giác cao cấp đến từ độ chính xác của lưới, nhịp đọc, chất lượng chữ, trạng thái được chăm chút và phản hồi nhanh. Mỗi hiệu ứng đều phải phục vụ hiểu biết hoặc thao tác.

### Tuyên ngôn “Orbital Editorial”

- **Editorial:** cấu trúc giống một ấn phẩm kỹ thuật được biên tập có chủ đích — tiêu đề có trọng lượng, nội dung có bề rộng đọc, metadata được thu nhỏ đúng vai trò.
- **Orbital:** một motif đường quỹ đạo mảnh gợi định hướng và quan hệ giữa bài toán, bước giải, kết quả. Motif chỉ đóng vai trò chỉ dẫn thị giác, không biến trang thành poster khoa học viễn tưởng.
- **Technical:** code, API, worker status và dữ liệu trực quan dùng cách trình bày nhất quán, có thể kiểm tra và sao chép.
- **Quiet confidence:** palette trung tính, mực xanh sâu, một accent lạnh rõ ràng và sắc đồng ấm rất tiết chế. Không dùng neon, blur, glass hay gradient làm ngôn ngữ mặc định.

## 2. Phạm vi và đối tượng

### 2.1 Phạm vi

Hiến pháp này chi phối giao diện Examples: chọn ví dụ, phần đặt vấn đề, kết quả trực quan, lời giải theo bước, code workspace, so sánh, sandbox, API liên quan và trạng thái trống/lỗi. Nó không đặt lại kiến trúc phân nhóm API của JSAtlas, không thay đổi hợp đồng API của các package và không định nghĩa lại shell toàn ứng dụng.

### 2.2 Ba ý định người dùng

| Ý định | Câu hỏi người dùng cần được trả lời | Trọng tâm giao diện |
| --- | --- | --- |
| **Đọc hiểu** | Bài toán là gì và kết quả ra sao? | Đề bài ngắn, đầu vào/đầu ra, preview dễ thấy |
| **Học cách làm** | Vì sao lời giải đi theo các bước này? | Dẫn giải từng bước gắn với API và code |
| **Thử nghiệm** | Nếu đổi code hoặc cách tính thì chuyện gì xảy ra? | Editor nhẹ, chạy lại, trạng thái worker và output rõ |

Người dùng có thể chuyển ý định, nhưng giao diện không bắt họ chọn một trong bốn tab code trước khi hiểu trang.

## 3. Năm định luật trải nghiệm

### Luật 1 — Kết quả trước, cơ chế sau

Trong lượt nhìn đầu, người dùng phải nhận biết được kết quả của ví dụ và tình trạng kiểm chứng. Kết quả là một đối tượng nội dung, không phải phụ kiện nằm dưới một khối code dài.

### Luật 2 — Dẫn đường trước khi đưa lựa chọn

Trang mở bằng một cách đọc mặc định: bài toán → kết quả → giải thích → code. Các biến thể code và công cụ nâng cao luôn sẵn có nhưng là lựa chọn thứ cấp.

### Luật 3 — Code được cấp không gian xứng đáng

Code không bị thu nhỏ để vừa với layout trang trí. Bề rộng, cỡ chữ, line-height, cuộn và thao tác focus đều phải hỗ trợ đọc lâu. Một cột code rộng hữu ích hơn hai pane nhỏ không thể đối chiếu.

### Luật 4 — Số liệu không được giả làm bằng chứng

Line count, thời gian chạy và trạng thái sandbox chỉ được trình bày như dữ kiện có phạm vi. Không suy ra “tốt hơn”, “tiết kiệm hơn” hoặc “nhanh hơn” nếu giao diện không giải thích được điều kiện so sánh.

### Luật 5 — Mỗi trạng thái đều phải có hình hài

Selected, focus, loading, success, warning, error, empty và modified phải phân biệt được bằng hình dạng/nhãn/vị trí, không phụ thuộc màu duy nhất. Không trạng thái nào làm nội dung nhảy bất ngờ.

## 4. Ngôn ngữ thị giác Orbital Editorial

### 4.1 Bản sắc màu

Màu nền ưu tiên bề mặt đọc ổn định. Xanh sâu tạo khung kỹ thuật ở điều hướng/chrome; cobalt hoặc xanh quang phổ dành cho hành động chính và điểm chọn; màu đồng chỉ dành cho metadata hoặc dấu biên tập nhỏ. Thành công/lỗi sử dụng semantic green/red độc lập với accent thương hiệu.

| Vai trò | Sáng | Tối | Dùng ở đâu |
| --- | --- | --- | --- |
| `canvas` | `#F5F4F0` | `#0A111B` | Nền trang đọc |
| `surface` | `#FFFFFF` | `#111B29` | Bề mặt nội dung chính |
| `surfaceRaised` | `#F8FAFC` | `#162334` | Toolbar, menu, lớp nổi |
| `navy` | `#101B2A` | `#070D15` | Chrome/điều hướng đậm |
| `ink` | `#172235` | `#E8EEF7` | Nội dung chính |
| `muted` | `#5B687B` | `#A3B0C2` | Metadata và mô tả phụ |
| `border` | `#D9E0E8` | `#2A394B` | Biên, phân cách |
| `accent` | `#245FE6` | `#78A4FF` | CTA, selected, focus |
| `orbitWarm` | `#95603E` | `#D3A17A` | Nhấn editorial giới hạn |
| `success` | `#18794E` trên `#EAF7EF` | `#5DD39E` trên `#12271F` | Kết quả hợp lệ/đã kiểm chứng |
| `warning` | `#8A5A00` trên `#FFF6DE` | `#F2C46D` trên `#2A2416` | Cảnh báo không chặn |
| `error` | `#B42318` trên `#FFF0EE` | `#FF8A80` trên `#301A1D` | Runtime/validation error |

Các giá trị là palette nền để triển khai, không thay thế kiểm tra độ tương phản trên cặp foreground/background thực. Trước nghiệm thu, focus, text phụ, chip, status và code theme đều phải qua kiểm tra tương phản.

### 4.2 Chữ và nhịp đọc

- Dùng font stack hệ thống sans có fallback Unicode tiếng Việt ổn định; không yêu cầu tải font ngoài để trang mới hiển thị.
- Code/API dùng stack monospace rõ ràng, có fallback `Cascadia Code`/`Consolas`.
- Tiêu đề bài là điểm neo thị giác. Mô tả dùng line-height thoáng và độ dài dòng có giới hạn. Metadata thấp hơn tối thiểu một bậc phân cấp.
- Không dùng chữ siêu nhỏ để nhét nhiều công cụ; nếu toolbar không vừa, gom hành động phụ vào menu có tên.
- Nhãn uppercase/letter spacing chỉ dùng ở metadata ngắn, không dùng cho đoạn giải thích.

### 4.3 Hình học giao diện

- Lưới căn theo cùng một trục trái; baseline tiêu đề, code và preview phải có quan hệ rõ.
- Dùng thang khoảng cách nhất quán theo bội 4/8; card chỉ xuất hiện khi nó gom một tác vụ hoặc nội dung có ranh giới thực.
- Border mảnh xác định biên và vùng focus; shadow chỉ dành cho lớp nổi thật như popover/fullscreen, không phải mọi card.
- Motif orbital chỉ xuất hiện tối đa ở một điểm định hướng trong viewport đầu tiên; không cắt ngang code, nhãn hình học hoặc nội dung dài.

### 4.4 Ngôn ngữ icon và chuyển động

- Dùng một bộ icon outline thống nhất đang có trong JSAtlas; icon trang trí ẩn khỏi accessibility tree.
- Chuyển mode có fade/color transition nhẹ, không scale panel hoặc đẩy nội dung.
- Tôn trọng `prefers-reduced-motion`; không autoplay, parallax, animation loop hoặc hiệu ứng xuất hiện theo scroll.

## 5. Kiến trúc thông tin và bố cục

### 5.1 Thứ tự chuẩn

```text
Ngữ cảnh package / breadcrumb
└── Tiêu đề ví dụ + metadata thiết yếu
    ├── Bài toán và đầu vào/đầu ra
    ├── Kết quả trực quan + trạng thái kiểm chứng
    ├── Lời giải theo bước (nếu ví dụ có nội dung)
    ├── Code workspace / compare
    └── API liên quan và thao tác phụ
```

### 5.2 Viewport rộng

- Giữ breadcrumb và shell hiện tại; nội dung Examples nằm trong container có max width thống nhất.
- Header ngắn, tối đa hai tầng; tiêu đề, tóm tắt và selector ví dụ không chồng cùng một hàng khi gây wrap bất thường.
- Problem/result dùng hai cột khi panel khả dụng từ khoảng `880px` trở lên: problem khoảng `54%`, expected output `46%`; nếu không, xếp dọc.
- Code và runner dùng hai cột khi content container đạt `864px` trở lên (`500px` code + `340px` runner + `24px` gap). Dưới ngưỡng, xếp thành một cột; runner không sticky.
- Compare dùng hai code pane khi content container đạt `984px` trở lên (`480px` mỗi pane + `24px` gap). Trong compare mode runner chuyển xuống dưới hai pane để code có đủ chiều rộng.
- Sticky chỉ dùng cho preview hoặc toolbar khi người dùng đang làm việc với code; vùng sticky không che focus, heading hoặc nội dung cuộn.

### 5.3 Viewport hẹp

- Xếp theo thứ tự ngữ nghĩa: tiêu đề → bài toán → kết quả → lời giải/code → API phụ.
- Compare mặc định xếp dọc dưới `1040px` panel khả dụng; không dựa thuần vào viewport vì sidebar/topbar làm giảm vùng thật.
- Selector ví dụ dùng dropdown/list có label khi chip không còn đủ chỗ.
- Toolbar wrap có chủ đích hoặc gom vào overflow menu; không để tiêu đề code hoặc nút chính bị co thành ký hiệu khó hiểu.
- Code chỉ cuộn ngang bên trong code pane; trang tổng thể không được có horizontal overflow.

### 5.4 Kết quả trực quan

- Dành vùng preview có tỷ lệ/kích thước ổn định trước khi render; giữ placeholder cùng kích thước khi đang chạy.
- Preview có trạng thái rõ: idle, running, valid result, empty result, runtime error.
- Phóng to, tải SVG/PNG và đổi SVG/Canvas nằm trong menu/action bar của preview. Hành động chính là chạy lại; thao tác xuất là phụ.
- Có chú giải text hoặc thông tin kết quả thay thế khi hình là nguồn thông tin quan trọng.

## 6. Token và quy tắc trình bày

### 6.1 Token ngữ nghĩa bắt buộc

```text
--examples-canvas
--examples-surface
--examples-surface-raised
--examples-nav
--examples-ink
--examples-muted
--examples-border
--examples-accent
--examples-accent-contrast
--examples-success / --examples-warning / --examples-error
--examples-code-bg / --examples-code-ink / --examples-code-muted
--examples-focus-ring
```

Component dùng token theo vai trò, không gắn trực tiếp màu tùy tiện cho từng route/state. Theme sáng và tối phải định nghĩa đủ token.

### 6.2 Type scale

| Vai trò | Dải khởi điểm | Yêu cầu |
| --- | --- | --- |
| H1 ví dụ | `30–36px` desktop, `26–30px` hẹp | Tối đa 2–3 dòng ở title dài phổ biến |
| H2 vùng | `20–24px` | Phân biệt rõ với body |
| Body chính | `15–17px` | Line-height `1.55–1.7`, line length đọc được |
| Metadata | `12–13px` | Không dùng cho hướng dẫn cốt lõi |
| Code | `13–14px` | Line-height khoảng `1.55–1.7`, tương phản rõ |

Đây là dải token ban đầu; kiểm tra trực quan với zoom 200% và nội dung tiếng Việt trước khi chốt.

### 6.3 Thành phần và trạng thái

- **Primary button:** chạy lại hoặc một hành động dẫn dắt; mỗi vùng chỉ có một CTA chính.
- **Secondary button:** chỉnh sửa, xem compare, phóng to; có outline/hover/focus nhất quán.
- **Chip API:** nền nhẹ, border/focus rõ, tên đầy đủ, không nhồi quá nhiều chip ở đầu trang.
- **Callout:** phân biệt output/notice/error bằng icon + nhãn + màu; không dùng khối xanh giống nhau cho mọi tình huống.
- **Code pane:** header có tiêu đề rõ, nội dung mono, copy state ngắn, editable state có border/focus riêng, modified state có thể khôi phục.
- **Runner:** báo đang chạy, thời gian khi có, thành công và lỗi qua text cùng trạng thái ngữ nghĩa; tránh chỉ đổi chấm xanh/đỏ.

## 7. Hợp đồng tương tác và trạng thái

### 7.1 Tabs code

- Nếu các lựa chọn điều khiển panel nội dung, dùng semantic `tablist` / `tab` / `tabpanel` và `aria-selected`.
- Hỗ trợ `Tab` để vào/ra cụm, `ArrowLeft`/`ArrowRight` để đổi tab, `Home`/`End` để đến đầu/cuối theo pattern tab chuẩn.
- Tab ẩn không làm mất code đang sửa ngoài ý muốn. Khi đổi example, nếu thay đổi chưa chạy/lưu thì hành vi phải rõ hoặc có prompt theo đúng mức rủi ro.
- Tab được chọn thể hiện bằng ít nhất hai dấu hiệu: accent/underline cùng trạng thái semantic, không chỉ màu nền.

### 7.2 Compare

- Nút compare thông báo trạng thái on/off (`aria-pressed`) hoặc được thiết kế thành tab/mode navigation rõ ràng.
- Khi bật, tên hai pane có phạm vi cụ thể; trạng thái chạy từng pane được gắn với đúng output.
- Không tự đưa ra lời khuyên “tiết kiệm” hoặc đánh giá chất lượng từ chênh lệch dòng.

### 7.3 Edit, copy, run

- Edit có label cụ thể và trạng thái đang sửa; textarea có tên truy cập được, focus ring rõ, không khóa thao tác copy/run.
- Copy xác nhận qua live region/text ngắn, không chỉ icon đổi màu tạm thời.
- Run giữ `Ctrl/Meta+Enter` như lối tắt nhưng luôn có nút. Khi chạy nhiều lần liên tiếp, chỉ kết quả của lượt mới nhất được đánh dấu active.
- Error hiện gần vùng tạo lỗi, giữ nội dung code và cho phép sửa/chạy lại.

### 7.4 Fullscreen preview

- Mở/đóng bằng nút có label, Escape đóng, focus được đưa vào và trả về trigger.
- Overlay không che lỗi hoặc output, có nền/scrim đủ tách bạch, tôn trọng reduced motion.

## 8. Responsive và khả năng tiếp cận

- Reflow tại ngưỡng khiến nội dung có nguy cơ mất khả năng đọc, không cố định theo danh sách thiết bị.
- Ở mọi kích thước, thứ tự DOM và thứ tự đọc phải khớp thứ bậc thị giác.
- Tất cả thao tác có thể hoàn thành bằng bàn phím; focus không bị sticky bar, preview hoặc dialog che.
- Text thường đạt contrast tối thiểu `4.5:1`; text lớn và thành phần giao diện đạt yêu cầu tương ứng. Kiểm tra trên màu đã render, không suy đoán từ mã hex.
- Không dựa màu một mình; chart/output có label, status có text, icon quan trọng có accessible name.
- Kiểm tra zoom 200%, reflow hẹp, tên dài, tiếng Việt có dấu, nội dung code dài và reduced-motion.
- Target điều khiển cảm ứng nên đạt ít nhất `44×44 CSS px` khi không làm hỏng mật độ toolbar; nút nhỏ cần vùng hit rộng hơn biểu tượng hiển thị.

## 9. Hiệu năng là một phần của thiết kế

- Người dùng phải đọc được đề bài và metadata trước khi worker/editor/highlighter phụ tải xong.
- Không tạo editor framework hoặc typography dependency mới trừ khi baseline chứng minh DOM hiện tại không đủ.
- Chỉ mount panel code đang chọn; preview fullscreen, export và mode phụ chỉ tải khi gọi.
- Giữ worker execution không chặn giao diện. Khi worker chạy, điều hướng/select/copy vẫn phản hồi.
- Giữ chiều cao preview và header ổn định khi output đến; không bật/tắt toolbar làm layout nhảy.
- Baseline tải ban đầu, size JS/CSS, thời gian hiển thị nội dung và layout shift phải được ghi trước/sau ở plan triển khai. Chấp nhận tăng payload chỉ khi có lý do và đo lường minh bạch.
- Mọi animation phải compositor-friendly, ngắn và bỏ qua khi reduced motion bật.

## 10. Anti-pattern không được chấp nhận

1. Dồn mô tả, chip API, bốn tab, compare và toolbar vào cùng tầng thị giác.
2. Hai code pane đặt cạnh nhau khi người đọc phải cuộn ngang trong cả hai để hiểu một dòng.
3. “Tiết kiệm N dòng” hoặc metric quảng cáo suy ra từ format code.
4. Neon/gradient/glass/shadow lặp khắp nơi để giả cảm giác “vũ trụ” hoặc “cao cấp”.
5. Code/output chỉ có màu theme mà không có label/trạng thái văn bản.
6. Empty state hướng người sử dụng cuối tới đường dẫn script nội bộ.
7. Tab chỉ thay màu nhưng không thông báo trạng thái selected và không hỗ trợ bàn phím.
8. Sticky/fixed panel che code, focus hoặc nội dung cuối trang.
9. Thêm package editor/highlight/font nặng mà chưa đo baseline và chưa chứng minh giá trị.
10. Motif trang trí cắt qua hình học, code hoặc nội dung học tập.

## 11. Craft Gate và nghiệm thu

Mỗi hạng mục dưới đây được chấm `0–2`: `0` chưa đạt, `1` một phần, `2` đạt nhất quán. Tổng tối đa `20`.

| Gate | Câu hỏi nghiệm thu |
| --- | --- |
| 1. Hierarchy | Có biết bắt đầu ở đâu và thấy ngay bài toán/kết quả không? |
| 2. Editorial rhythm | Tiêu đề, body, metadata và code có phân cấp/nhịp đọc khác nhau đúng mức không? |
| 3. Preview | Kết quả đủ rõ, có trạng thái, không nhảy layout không? |
| 4. Code | Code pane giữ bề rộng và typography phù hợp, đọc được đoạn dài không? |
| 5. Compare | Hai cách làm cùng phạm vi, không tạo kết luận sai lệch không? |
| 6. Responsive | Không tràn/cắt/đè khi sidebar, header và nội dung dài cùng hiện diện không? |
| 7. Accessibility | Keyboard, focus, name, state, contrast, zoom và reduced motion đạt không? |
| 8. Performance | Lần mở đầu nhẹ, worker không khóa UI, output không gây shift không? |
| 9. Consistency | Light/dark và các mode dùng cùng hệ token/component không? |
| 10. Craft | Từng border, khoảng cách, icon, wrap và trạng thái có lý do không? |

**Pass:** tổng `>=18/20`, không gate nào `0`, không lỗi P0/P1 về cắt nội dung, điều khiển không dùng được, sai trạng thái hoặc tương phản. Chụp/kiểm tra tối thiểu: desktop rộng, 1280px có sidebar, panel hẹp, mobile; light/dark; normal, compare, loading/error, empty và fullscreen.

## 12. Ranh giới quyết định

- `plan-078` là tài liệu triển khai: chia giai đoạn, file, bước và tiêu chí hoàn thành.
- `design-004` là chuẩn: quy định nguyên lý, ngôn ngữ thị giác, cấu trúc, trạng thái và pass/fail. Khi thực thi, plan phải tuân chuẩn design này.
- Mọi nới lỏng nguyên tắc phải được ghi thành quyết định có lý do trong hậu kiểm; không âm thầm bỏ qua gate vì breakpoint hoặc tiện lợi component.
- Phạm vi sản phẩm chỉ là JSAtlas Examples. Không tự sửa tích hợp ở `fastdocs`, `js-interface-packages` hoặc API các package trong kế hoạch này.

## 13. Bản thiết kế GĐ1 — Sáu artboard chuẩn

Các artboard sau là layout contract cho `plan-078`, không phải bản vẽ tùy ý. Kích thước viewport tính cả shell JSAtlas; mọi tỉ lệ cột áp dụng cho vùng nội dung sau khi trừ sidebar/topbar/gutter. Nội dung dùng ví dụ FastGeo “Bài toán Hình học IMO 2025 (Bài 2)” — title, mô tả dài, đầu ra, 7 API, code đầy đủ 80 dòng và bản JS thuần 97 dòng — làm bài kiểm tra wrap và độ dài.

### 13.1 Artboard A — Ví dụ thường, desktop rộng (`1600×1000`)

```text
┌─ Sidebar 300 ─┬─ Topbar: breadcrumb · Public/Dev · theme ───────────────────┐
│               ├─ Example header: FastGeo · 1 / 1                             │
│               │  Bài toán Hình học IMO 2025 (Bài 2)   [tag] [tag]            │
│               │  Summary tối đa 2 dòng · “Xem đầy đủ đề bài”                 │
│               ├─ BÀI TOÁN + INPUT  508px ─┬─ KẾT QUẢ  508px ────────────────┤
│               │  Statement                 │  Preview SVG/Canvas             │
│               │  Output mong đợi           │  ✓ isTangent = true             │
│               ├─ 01 Dựng → 02 Tính → 03 Kiểm chứng → 04 Kết xuất ───────────┤
│               ├─ CODE WORKSPACE (min-width 984px) ────────────────────────────┤
│               │  [Đầy đủ] [Dùng fast*] [JS thuần] [Kết xuất]   [So sánh]     │
│               │  Code 62%: 630px                        │ Runner 38%: 386px   │
│               │  Toolbar + code pane                    │ Output / actions    │
└───────────────┴──────────────────────────────────────────────────────────────┘
```

- Content canvas khoảng `1240px`; vùng hero và workspace căn cùng trục trái.
- Header không nhắc lại “Examples” ở nhiều vị trí; package và số thứ tự là metadata nhẹ.
- Result preview hiện trong nếp gấp đầu tiên; code pane vẫn đạt bề rộng đọc và runner không tranh CTA với mode chọn.
- Code hiển thị line wrap tắt; dòng dài cuộn trong pane. Runner output không làm đổi chiều cao workspace sau khi hoàn tất.

### 13.2 Artboard B — Ví dụ thường, viewport hẹp (`820×900`)

```text
┌─ Topbar 56: [menu] [12 gói / FastGeo / Examples] [theme] ──────┐
│ Content gutter 20px                                            │
│ FastGeo · 1 ví dụ                                               │
│ Bài toán Hình học IMO 2025                                      │
│ (Bài 2)  [IMO 2025]                                             │
│ Summary 2–3 dòng · Mở toàn bộ đề                                │
│ ┌ BÀI TOÁN ───────────────────────────────────────────────────┐ │
│ │ Mô tả + input/output; không còn dải API chen giữa           │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ ┌ KẾT QUẢ ────────────────────────────────────────────────────┐ │
│ │ Preview SVG ổn định · ✓ isTangent = true                    │ │
│ │ [SVG] [Canvas] [Kết quả] [⋯]                                │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ [01 Dựng] [02 Tính]                                             │
│ [03 Kiểm chứng] [04 Kết xuất]                                   │
│ [Chọn phần code: Đầy đủ ▾]                    [So sánh]         │
│ ┌ CODE: 80 dòng · Sửa · Sao chép ─────────────────────────────┐ │
│ │ Code cuộn dọc; cuộn ngang chỉ bên trong code pane           │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ ┌ Sandbox · Chạy lại · SVG/PNG ────────────────────────────────┐ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

- Tất cả vùng chuyển thành một cột theo thứ tự ý nghĩa; không dùng sticky runner ở hẹp.
- Chọn code chuyển thành selector có label; các bước giải xếp 2×2, mỗi bước có số và tên.
- API sử dụng thu gọn sau code thành “7 API trong ví dụ”; không tạo hàng chip buộc người đọc cuộn ngang.
- Chú thích dài có affordance mở rộng, không bị cắt bằng line-clamp mà thiếu thông báo.

### 13.3 Artboard C — So sánh, desktop cực rộng (`1720×1000`)

```text
┌─ Context + title + problem/result summary ──────────────────────────────────┐
│ SO SÁNH CÁCH CÀI ĐẶT     Cùng bài toán · cùng đầu ra · cùng phạm vi logic   │
│ [Trở lại một pane]       Không xếp hạng bằng số dòng                        │
│ ┌ DÙNG FASTGEO · 56 dòng ───────────┐ ┌ JS THUẦN · 97 dòng ────────────────┐│
│ │ Chỉ rõ import / thuật toán /       │ │ Chỉ rõ phần hiện thực thuật toán   ││
│ │ phần render nằm ngoài so sánh      │ │ và phần input/output đang đối chiếu││
│ │                                    │ │                                     ││
│ │ Code pane min-width 480px          │ │ Code pane min-width 480px           ││
│ │ [Chạy bản dùng fastgeo]            │ │ [Chạy bản JS thuần]                 ││
│ └────────────────────────────────────┘ └─────────────────────────────────────┘│
│ Kết quả của từng bản được gắn nhãn riêng; status không nhập nhằng            │
└───────────────────────────────────────────────────────────────────────────────┘
```

- Hai pane chỉ song song khi bề rộng nội dung thực sau gutter đạt `≥984px` (`480px × 2 + 24px gap`). Mọi viewport dưới ngưỡng chuyển về stack.
- Bỏ hoàn toàn dòng “Tiết kiệm 41 dòng”. Line count có thể hiện trong tiêu đề trung tính, với phạm vi đếm được định nghĩa.
- Chạy bản nào thì output ghi rõ bản đó; không đổi màu cả compare banner như thể một bên đã thắng.
- Bản code dài 97 dòng phải được xem ở cột tối thiểu 480px; không cắt title pane hoặc đè nút run.

### 13.4 Artboard D — So sánh, viewport hẹp (`820×900`)

```text
┌─ So sánh cách cài đặt ─────────────────────────────────────────┐
│ Cùng bài toán / đầu ra · Phạm vi logic được ghi rõ             │
│ [Trở lại một pane]                                              │
│ ┌ Bản dùng fastgeo · 56 dòng ─────────────────────────────────┐ │
│ │ Code pane rộng toàn cột                                     │ │
│ │ [Chạy bản dùng fastgeo]                                     │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ ┌ Bản JS thuần · 97 dòng ────────────────────────────────────┐ │
│ │ Code pane rộng toàn cột                                     │ │
│ │ [Chạy bản JS thuần]                                         │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ Kết quả được chia thành hai khối có tên tương ứng              │
└─────────────────────────────────────────────────────────────────┘
```

- Stack là mặc định dưới ngưỡng `984px`; người dùng không phải xoay máy để hiểu code.
- Các nút chạy nằm trong tiêu đề pane tương ứng; thứ tự tab bàn phím đi pane 1 → pane 2 → kết quả.
- Không đồng bộ cuộn ở mobile; cho phép cuộn từng pane độc lập.

### 13.5 Artboard E — Empty state, desktop

```text
┌─ Header package / route ────────────────────────────────────────────────┐
│ FastOrganicChemistry · Examples                                         │
│ Ví dụ ứng dụng chưa có                                                   │
│ Chưa có bài minh họa được biên tập cho package này.                      │
│ [Mở API của package]   [Đọc hướng dẫn bắt đầu]                           │
│                                                                          │
│ Trạng thái nội dung: Ví dụ chưa được xuất bản                            │
└──────────────────────────────────────────────────────────────────────────┘
```

- Dùng một empty state gọn trong vùng nội dung, không card lớn lặp lại giải thích về kho file nội bộ.
- Hành động dẫn tới trang overview/API/guide đã tồn tại; chỉ hiển thị liên kết nếu route đích hợp lệ.
- Không mô phỏng output hay nút run khi không có dữ liệu ví dụ.

### 13.6 Artboard F — Empty state và runner error, viewport hẹp

```text
┌─ FastOrganicChemistry · Examples ──────────────────────┐
│ Chưa có ví dụ ứng dụng                                 │
│ Bài minh họa cho package này chưa được xuất bản.        │
│ [Mở API]                                                │
│ [Hướng dẫn bắt đầu]                                     │
└────────────────────────────────────────────────────────┘

┌─ Lỗi khi chạy FastGeo ─────────────────────────────────┐
│ Không thể hoàn thành đoạn code.                         │
│ [Chi tiết lỗi ▾]                                        │
│ Code vẫn được giữ nguyên. [Sửa code] [Chạy lại]         │
└────────────────────────────────────────────────────────┘
```

- Trên hẹp, empty/error dùng một cột, action full-width khi cần; không ép button cạnh nhau dưới `360px`.
- Runtime error có label “Lỗi khi chạy”, detail mở rộng và hành động phục hồi; không trình bày stack trace như đoạn văn mặc định.
- Trạng thái `running` dùng spinner nhẹ + text “Đang chạy…” và giữ chỗ preview; trạng thái success dùng icon + text kết quả.

## 14. Token đã khóa và kiểm chứng

### 14.1 Palette v1.1

| Token | Sáng | Tối | Foreground/background đã kiểm |
| --- | --- | --- | --- |
| `canvas` | `#F5F4F0` | `#0A111B` | Nền |
| `surface` | `#FFFFFF` | `#111B29` | Nền nội dung |
| `surfaceRaised` | `#F8FAFC` | `#162334` | Nền toolbar/menu |
| `navy` | `#101B2A` | `#070D15` | Chrome |
| `ink` | `#172235` | `#E8EEF7` | Body/H1 |
| `muted` | `#5B687B` | `#A3B0C2` | Body phụ/metadata |
| `border` | `#D9E0E8` | `#2A394B` | Border/divider |
| `accent` | `#245FE6` | `#78A4FF` | CTA/selected/focus |
| `orbitWarm` | `#95603E` | `#D3A17A` | Metadata nhấn mạnh |
| `success` | `#18794E` / `#EAF7EF` | `#5DD39E` / `#12271F` | Kết quả hợp lệ |
| `warning` | `#8A5A00` / `#FFF6DE` | `#F2C46D` / `#2A2416` | Cảnh báo |
| `error` | `#B42318` / `#FFF0EE` | `#FF8A80` / `#301A1D` | Lỗi |

### 14.2 Kết quả contrast sơ bộ

Tính theo relative luminance WCAG trên các cặp foreground/bề mặt chính:

| Cặp | Tỉ lệ | Kết luận |
| --- | ---: | --- |
| Light `ink #172235` / `canvas #F5F4F0` | `14.49:1` | Đạt AA/AAA |
| Light `muted #5B687B` / `canvas #F5F4F0` | `5.14:1` | Đạt AA text thường |
| Light `muted #5B687B` / `surface #FFFFFF` | `5.66:1` | Đạt AA text thường |
| Light `orbitWarm #95603E` / `surface #FFFFFF` | `5.22:1` | Đạt AA text thường |
| Light `accent #245FE6` / `surface #FFFFFF` | `5.45:1` | Đạt AA text thường |
| Dark `muted #A3B0C2` / `canvas #0A111B` | `8.61:1` | Đạt AA/AAA |
| Dark `accent #78A4FF` / `surface #111B29` | `7.05:1` | Đạt AA/AAA |
| Dark `orbitWarm #D3A17A` / `surface #111B29` | `7.54:1` | Đạt AA/AAA |
| Light `success #18794E` / `#EAF7EF` | `4.90:1` | Đạt AA text thường |
| Light `warning #8A5A00` / `#FFF6DE` | `5.50:1` | Đạt AA text thường |
| Light `error #B42318` / `#FFF0EE` | `5.93:1` | Đạt AA text thường |
| Dark `success #5DD39E` / `#12271F` | `8.44:1` | Đạt AA/AAA |
| Dark `warning #F2C46D` / `#2A2416` | `9.46:1` | Đạt AA/AAA |
| Dark `error #FF8A80` / `#301A1D` | `7.12:1` | Đạt AA/AAA |

Palette ban đầu `muted #647286` đạt `4.44:1` trên canvas sáng và `orbitWarm #A96C45` đạt `4.27:1` trên surface trắng; cả hai chưa đạt AA cho text thường. Đã đổi thành token v1.1 ở trên. Accent button cần dùng foreground trắng/ink được kiểm riêng khi chốt variant; focus ring kiểm trên cả canvas lẫn surface.

### 14.3 Font và spacing đã chốt cho prototype

- UI/body: `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (Inter chỉ dùng nếu đã có sẵn; không thêm tải font ngoài trong GĐ1).
- Code: `ui-monospace, "Cascadia Code", "SFMono-Regular", Consolas, monospace`.
- Spacing: `4, 8, 12, 16, 24, 32, 40, 48, 64px`.
- Radius: `8px` control, `12px` pane, `16px` hero/preview; overlay dùng `16px`.
- Border mặc định `1px`; shadow chỉ cho menu/modal/fullscreen, không gắn đồng loạt cho các pane.
- Desktop artboard cơ sở `1600×1000`; hẹp `820×900`; viewport tối thiểu soát thêm `360×800`.

**Trạng thái GĐ1:** art direction, ba trạng thái, desktop/hẹp, palette và bộ type/spacing đã được đặc tả; ngưỡng so sánh đã tính theo bề rộng pane tối thiểu. GĐ2 sẽ chuyển các artboard này sang component/layout thật.

### 14.4 Stress check với nội dung thật

- **Title:** “Bài toán Hình học IMO 2025 (Bài 2)” được cho phép wrap tối đa hai dòng ở desktop và ba dòng ở hẹp; metadata/tag đứng thành hàng riêng khi cần.
- **Summary:** mô tả hình học nhiều mệnh đề được rút gọn ở phần nhìn đầu và mở toàn văn bằng disclosure; không ép nội dung thành một dòng hay đặt cạnh dải API.
- **API dài:** `createCircleFromPoints` và `intersectLineCircle` là đại diện tên API dài; chip được wrap theo hàng, không cắt chữ.
- **Code dài:** 80 dòng code đầy đủ, 56 dòng phần dùng fastgeo, 97 dòng JS thuần; mỗi pane cho cuộn dọc riêng và giữ scroll ngang bên trong code.
- **Breakpoint:** content `820px` với gutter `20px` cho một cột; content lớn đạt từ `984px` mới chia compare thành hai pane `480px` + gap `24px`. Vì vậy breakpoint bám bề rộng content, không bám mỗi con số viewport.

Đây là stress check trên nội dung thực và phép tính kích thước của artboard; xác nhận rendering pixel thực tế, wrap CSS và focus sẽ thuộc craft pass ở GĐ6 sau khi có component triển khai.

