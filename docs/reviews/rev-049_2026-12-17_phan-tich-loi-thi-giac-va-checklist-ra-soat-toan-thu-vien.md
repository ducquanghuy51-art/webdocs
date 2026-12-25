# Phân tích Lỗi Thị giác Thực tế & Danh mục Rà soát Thống nhất Nguyên lý Thiết kế (`rev-049`)

- **Ngày đánh giá:** 2026-12-17
- **Đối tượng phân tích:** Ảnh render thực tế `VideoConceptDefinitionScene` (bọc bởi `VideoSceneScaffold` / `VideoSceneShell`) và hệ lụy trên toàn thư viện `remotion-studio` (296 tệp `.tsx`)
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md)
- **Tiền nhiệm (Trước đó):** [rev-048](rev-048_2026-12-17_hau-kiem-tuan-thu-design-001-sau-plan-048.md) · [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-049](../plans/plan-049_2026-12-17_sua-loi-thi-giac-28-templates-va-kiem-dinh-bounding-box.md) *(Kế hoạch sửa triệt để 28 templates & bổ sung kiểm định bounding-box trên trình duyệt)*

---

## 1. Phân tích 6 Vấn đề Cụ thể trong Ảnh Chụp Component

Ảnh chụp là kết quả render thực tế của `VideoConceptDefinitionScene` (*"Đại lượng Bất biến Vòng lặp (Loop Invariant)"*) bọc trong `VideoSceneScaffold`. Dù quét tĩnh & unit test đều pass, khi render thật trên trình duyệt bộc lộ **6 lỗi nghiêm trọng về bố cục và thị giác**:

### 1.1. Tràn ngược lên đỉnh & đè vỡ viền khung chứa (`Overflow / Z-Overlap` — Nghiêm trọng nhất)
- **Hiện tượng trên ảnh:** Khối định nghĩa (`borderLeft: 4px` xanh dương) nhô xuyên lên trên viền `borderTop: 3px` của `VideoSceneScaffold`, làm lộ 2 góc bo viền của khung ngoài lòi ra hai bên.
- **Nguyên nhân gốc trong code:** Tại [VideoSceneScaffold.tsx:213-231](../../js-interface-packages/remotion-studio/src/lib/video/templates/shared/VideoSceneScaffold.tsx#L213-L231), khối thân đặt `height: '100%'` và `justifyContent: 'center'` nhưng không có `minHeight: 0` / `overflow` / co giãn theo chiều cao còn lại. Khi header 2 dòng chiếm nhiều chiều cao, nội dung bên trong cao hơn khung chứa và bị `justifyContent: 'center'` đẩy tràn đều ra cả **hai đầu trên và dưới** — đẩy khối đầu tiên xuyên qua viền trên của card cha.

### 1.2. Tiêu đề quá khổ phá vỡ tỷ lệ khung hình (`Typography Oversizing`)
- **Hiện tượng trên ảnh:** Tiêu đề 2 dòng chiếm ~35–40% chiều cao khung, ép dồn toàn bộ phần định nghĩa, công thức và 3 thẻ ký hiệu xuống phần đáy chật hẹp.
- **Nguyên nhân gốc trong code:** [VideoSceneScaffold.tsx:102](../../js-interface-packages/remotion-studio/src/lib/video/templates/shared/VideoSceneScaffold.tsx#L102) dùng `theme.typography.titleSize` = **`96px`** ([tokens.ts:141](../../js-interface-packages/remotion-studio/src/lib/core/tokens/tokens.ts#L141)). Cỡ chữ `96px` chỉ phù hợp cho slide bìa mở đầu (`TitleCard`), không phù hợp cho scene nội dung học thuật vốn có nhiều khối thông tin bên dưới.

### 1.3. Lồng hộp nhiều tầng & lặp vạch nhấn (`Box-in-Box / Double Accent Bar`)
- **Hiện tượng trên ảnh:** Có tới **4 lớp hộp bo góc lồng nhau**: Stage tối → Scaffold card (có `borderTop: 3px` xanh) → Hộp định nghĩa (có `borderLeft: 4px` xanh) → Hộp công thức & 3 hộp ký hiệu ở đáy. Hai vạch nhấn xanh (`borderTop` của cha và `borderLeft` của con) chồng lên nhau ngay góc trên bên trái, tạo cảm giác "SaaS-card kit" nặng nề.

### 1.4. Tương phản kém trên công thức toán trọng tâm (`Accent-on-AccentSoft Contrast Failure`)
- **Hiện tượng trên ảnh:** Công thức cốt lõi $P(s_0) \land \forall k \ge 0 \dots$ bị mờ, yếu thị giác hơn cả đoạn văn bản mô tả phía trên.
- **Nguyên nhân gốc trong code:** [VideoConceptDefinitionScene.tsx:56,64](../../js-interface-packages/remotion-studio/src/lib/video/templates/theory/VideoConceptDefinitionScene.tsx#L56-L64) đặt chữ `theme.colors.accent` (`#38bdf8`) trực tiếp lên nền `theme.colors.accentSoft` (`rgba(56, 189, 248, 0.28)`). Chữ xanh trên nền xanh làm giảm độ tương phản nghiêm trọng.
- **Mức độ lan rộng qua quét toàn thư viện:** Phát hiện **19 tệp** trong `src/lib/` có mẫu `accentSoft` kết hợp `color: theme.colors.accent` (riêng `video/templates/` có **17 tệp** dùng `accentSoft`).

### 1.5. Rò rỉ metadata nội bộ của dev ra màn hình người học (`Dev Metadata Leak`)
- **Hiện tượng trên ảnh:** Nhãn `THEORY · 01` nằm ngay cạnh pill eyebrow `"ĐỊNH NGHĨA HÌNH THỨC"`. Đây là mã phân loại nội bộ dành cho dev/catalog, không mang giá trị cho người học xem video.
- **Mức độ lan rộng:** Qua quét `src/lib/video/templates/`, **28/28 template** đều đang truyền `groupTag="..."` vào `VideoSceneScaffold`.

### 1.6. Thiếu khoảng thở ở đáy & thiếu tự co theo kích thước viewport (`Viewport-Unaware Sizing`)
- **Hiện tượng trên ảnh:** 3 thẻ ký hiệu ở đáy nằm sát đường kẻ footer/progress bar; kích thước font/padding cố định theo khung 1920×1080 nên khi render ở khung nhỏ hơn (1280×720 hoặc preview trong Showcase) sẽ bị tràn dọc tức thì.

---

## 2. 8 Điểm Phải Rà soát Toàn Bộ 296 Component để Thống nhất Nguyên lý Thiết kế

1. **Cấm `justifyContent: 'center'` không an toàn trong container bị giới hạn chiều cao:**
   - Khi nội dung có thể vượt quá chiều cao khung, không dùng `justifyContent: 'center'` trực tiếp trên flex container có `height: '100%'` (vì sẽ đẩy tràn ngược lên đỉnh). Dùng `justifyContent: 'flex-start'` kết hợp `marginBlock: 'auto'` an toàn hoặc `minHeight: 0` + tính toán ngân sách chiều cao rõ ràng.
2. **Phân tách `titleSize` (Hero bìa) và `sceneTitleSize` / `headingSize` (Scene nội dung) + co theo `stage`:**
   - Scene có nội dung không được dùng `96px` cho tiêu đề; giới hạn vùng header tối đa ~18–22% chiều cao stage và co tỷ lệ theo `stage.height` / `stage.width`.
3. **Quy tắc Tối đa 2 Lớp Bề mặt (`Max 2 Surface Layers`):**
   - Cấm card-in-card 3–4 tầng. Mặc định với scene học thuật (`surfaceMode='read'`), khung thân của `VideoSceneScaffold` nên là **frameless** (không bọc card ngoài nếu bên trong đã chứa các khối card/định nghĩa/ký hiệu), và chỉ giữ **tối đa 1 vạch nhấn** trên toàn cảnh.
4. **Cấm đặt chữ `theme.colors.accent` lên nền `theme.colors.accentSoft` cho nội dung chính/công thức:**
   - Công thức toán học hoặc kết luận trọng tâm nằm trên nền `accentSoft` bắt buộc dùng `theme.colors.textPrimary` (hoặc độ tương phản ≥ 7:1 trên nền tối/sáng) để người học đọc rõ ngay lập tức.
5. **Tách bạch metadata nội bộ (`groupTag`) khỏi UI phát video:**
   - `groupTag` (`THEORY · 01`, `STEM · 02`, v.v.) chỉ được phép hiển thị khi có prop `showDevMeta === true` (mặc định `false`).
6. **Ngân sách mật độ & khoảng thở (`Vertical Rhythm & Safe Margins`):**
   - Đảm bảo khoảng trống tối thiểu giữa Header – Body – Footer/Progress bar; kiểm tra cả 1920×1080, 1280×720 (16:9) và 1080×1920 (9:16).
7. **Kiểm tra đồng thời trên 4 `CanonicalThemeId` (Dark + Light):**
   - Vì `accentSoft` có alpha khác nhau giữa Dark (`0.28`) và Light (`0.18`), mọi component dùng `accentSoft` phải kiểm tra tương phản thực tế trên cả 2 chế độ sáng/tối.
8. **Bổ sung Cổng Kiểm định Thị giác / Hình học Thực tế (`Visual Geometry Gate`):**
   - Lý do `rev-041`..`rev-048` bỏ sót lỗi này là vì chỉ quét tĩnh code & SSR HTML (`renderToStaticMarkup`), chưa render trên trình duyệt thật để đo bounding-box. Cần bổ sung test tự động render từng template trên trình duyệt (Playwright) ở 1920×1080, 1280×720, 1080×1920 để kiểm tra: `childRect.top >= parentRect.top`, `childRect.bottom <= parentRect.bottom`, không có hai khối anh em chồng lấn nhau.
