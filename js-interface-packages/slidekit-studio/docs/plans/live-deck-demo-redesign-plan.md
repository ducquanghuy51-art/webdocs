# Kế hoạch Thiết kế lại Giao diện Live Deck Demo — SlideKit Studio

**Trạng thái:** ✅ Hoàn thành toàn bộ (Giai đoạn 1–4)  
**Ngày lập:** 2026-12-11  
**Phạm vi:** `src/catalog/` trong `js-interface-packages/slidekit-studio` (tuân thủ `AGENTS.md` Mục 5)

---

## 1. Bối cảnh & Vấn đề của Giao diện Cũ

Các ví dụ Live Deck Demo cũ đã được gỡ bỏ khỏi `src/catalog/data/`. Khi rà soát lại trải nghiệm kiểm tra thực tế trên giao diện cũ, có 3 hạn chế chính cần giải quyết triệt để trước khi nạp các ví dụ mới:

1. **Thanh chuyển deck (`tablist`) bị chật khi mở rộng số lượng ví dụ:** Đặt toàn bộ tên deck thành các pill ngang trên header dễ gây tràn hoặc phải cuộn ngang, thiếu phân loại theo môn học / gói `js-compute-packages` sử dụng.
2. **Chưa thuận tiện để đối chiếu Slide đang chạy với toàn bộ code tạo ra nó:** Chế độ `Trình chiếu / Chia đôi / Mã MDX` trước đây đặt nặng về `Mã MDX`, còn phần tách lớp `js-compute-packages` và `js-interface-packages` chỉ là tab phụ bên trong `LiveDeckMdxPanel`, chưa thể hiện rõ luồng dữ liệu từ tính toán → giao diện → MDX.
3. **Thiếu cơ chế kiểm tra đầu ra thực tế (Runtime Compute Inspection):** Người kiểm tra cần nhìn thấy không chỉ code viết tay mà cả **dữ liệu đầu ra thật** (`SceneIR`, giá trị tích phân, thống kê, tọa độ...) do `js-compute-packages` sinh ra ngay lúc slide đang render, để xác minh ví dụ dùng tính toán thật chứ không hardcode.

---

## 2. Mục tiêu Thiết kế Mới

- **Kiểm chứng thực tế 100% (Single Source of Truth):** Mọi đoạn code hiển thị trong thẻ kiểm tra phải phản ánh chính xác code đang thực thi để dựng slide (ưu tiên import `?raw` trực tiếp từ file `.compute.ts` / `.interface.tsx` thật, tránh chuỗi string viết trùng lặp).
- **Tách biệt rõ 3 lớp kiến trúc theo `AGENTS.md` Mục 5:**
  1. Lớp tính toán thuần túy: `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`).
  2. Lớp giao diện React: `js-interface-packages` (`Slidekit-Studio` / `@slide-kit`).
  3. Lớp tài liệu trình chiếu: `Mã MDX` (`*.mdx`).
- **Trải nghiệm duyệt & kiểm tra mượt mà trên màn hình desktop (`≥ 1280px`) và responsive.**

---

## 3. Đề xuất Kiến trúc Giao diện Live Deck Demo Mới

### 3.1. Bố cục Tổng thể (3 Vùng Rõ ràng)

```text
+-----------------------------------------------------------------------------------+
| TOP BAR: [Deck Selector Dropdown (Nhóm môn + Badge gói)]  [Chế độ: Chia đôi|Stage|Code] |
|          [Transition] [PDF ?print=1] [Mở MDX Compiler]                            |
+-----------------------------------------+-----------------------------------------+
|                                         |  CODE & RUNTIME INSPECTOR               |
|         STAGE VIEWPORT (1280×720)       |  +-----------------------------------+  |
|                                         |  | [js-compute] [js-interface] [MDX] |  |
|   - SlideDeck chạy thật (keyboard ←/→)  |  | [Dữ liệu đầu ra (SceneIR/JSON)]   |  |
|   - Thanh điều hướng slide + step       |  +-----------------------------------+  |
|   - Badge cho biết gói đang chạy thật   |  |  Scope: [Slide hiện tại] [Cả Deck] |  |
|                                         |  |  Filename + Copy + Line count     |  |
|                                         |  |  <CodeBlock ... />                |  |
+-----------------------------------------+-----------------------------------------+
| FOOTER: Môn học · Tiêu đề Deck · Số Slide (01/01) · Phím tắt (←/→, Space, O)      |
+-----------------------------------------------------------------------------------+
```

### 3.2. Chi tiết Hệ thống Thẻ Xem Toàn bộ Code (Bắt buộc)

Trong khu vực **Code & Runtime Inspector**, thiết kế tối thiểu **4 thẻ (tabs)** cố định để người dùng kiểm tra toàn diện cách tạo ví dụ:

| Thẻ (Tab) | Tên tệp đại diện | Nội dung hiển thị bắt buộc | Mục đích kiểm tra |
| :--- | :--- | :--- | :--- |
| **1. `js-compute`** | `<deck-id>.compute.ts` | Toàn bộ code import và gọi hàm từ `fastcalc`, `fastgeo`, `fastgraph`, `faststats` (khởi tạo đối tượng toán/hình/đồ thị, tính toán, sinh `SceneIR`). | Kiểm tra ví dụ có thực sự dùng `js-compute-packages` hay không, không trộn JSX/CSS. |
| **2. `js-interface`** | `<deck-id>.interface.tsx` | Toàn bộ code React component (`SlideDeck`, `FunctionAnalysisEditorial`, `FastSceneInteractive`...) nhận dữ liệu từ lớp compute và render lên sân khấu `1280×720`. | Kiểm tra cách truyền props, cấu hình `StepContext` / `AnimationSequence`, và tách biệt khỏi logic toán học. |
| **3. `Mã MDX`** | `<deck-id>.mdx` | Mã MDX đầy đủ (có YAML frontmatter + phân tách `---`) hoặc theo từng slide, kèm nút **Mở trong MDX Compiler**. | Kiểm tra khả năng biên dịch qua `@mdx-js/mdx` và tái sử dụng cho tác giả viết bài giảng. |
| **4. `Đầu ra Runtime`** | `<deck-id>.output.json` | Snapshot JSON thực tế trả về từ hàm compute tại runtime (ví dụ: kết quả `computeIntegral`, `statMean`, danh sách `nodes`/`edges` trong `SceneIR`). | Đối chiếu trực tiếp giá trị số học & hình học đang vẽ trên Stage với kết quả tính từ `js-compute-packages`. |

### 3.3. Các Chế độ Hiển thị (View Modes)

- **Chia đôi (`split` — Mặc định mới):** Bên trái là sân khấu `SlideDeck` (`~58%`), bên phải là `Code & Runtime Inspector` (`~42%`) để vừa bấm chuyển slide/bước vừa kiểm tra ngay code & số liệu tương ứng.
- **Trình chiếu (`stage`):** Toàn bộ vùng chính dành cho `SlideDeck` (tập trung trình bày/thuyết trình).
- **Toàn bộ Code (`code`):** Mở rộng `Code & Runtime Inspector` toàn màn hình để đọc code dài, kiểm tra import đầy đủ hoặc copy nguyên file.

### 3.4. Deck Selector (Bộ chọn Ví dụ)

Thay dãy tab ngang dài bằng **Deck Selector Dropdown / Drawer** có thông tin cô đọng cho mỗi ví dụ:
- Tên ví dụ & môn học (`Toán`, `Lý`, `Hóa`, `Tin`, `Tổng hợp`).
- Số lượng slide (`1 slide`, `4 slides`...).
- **Package Chips**: Hiển thị rõ ví dụ đó sử dụng gói nào (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`, `SlideKit`).
- Khi chưa có ví dụ nào (trạng thái trống hiện tại), hiển thị Empty State hướng dẫn rõ ràng và nút điều hướng sang `Slide Catalog` / `MDX Compiler`.

---

## 4. Hợp đồng Dữ liệu Đề xuất (`LiveDeckExample`)

```ts
export interface LiveDeckExample {
  id: string;
  title: string;
  subject: 'math' | 'physics' | 'chemistry' | 'cs' | 'general';
  packagesUsed: Array<'fastcalc' | 'fastgeo' | 'fastgraph' | 'faststats' | 'slide-kit'>;
  summary: string;
  slideCount: number;
  /** Hàm tạo các ReactNode slide thực tế từ compute + interface */
  createSlides: () => ReactNode[];
  /** Nguồn code thật (khuyến nghị import qua ?raw từ file nguồn thực thi) */
  sources: {
    computeTs: string;
    interfaceTsx: string;
    mdxDocument: string;
  };
  /** Dữ liệu đầu ra tính toán tại runtime theo từng slide để đối chiếu */
  getRuntimeOutput: (slideIndex: number) => unknown;
}
```

---

## 5. Lộ trình Triển khai Đề xuất

- **✅ Giai đoạn 1 — Chuẩn hóa Contract & Empty State (Hoàn thành 2026-12-11):**
  - [x] Định nghĩa hợp đồng `LiveDeckExample`, `LiveDeckSources`, `LIVE_DECK_EXAMPLES`, `getLiveDeckById`, `getLiveDeckMdxData` trong `src/catalog/data/live-decks.ts` và giữ tương thích qua `src/catalog/data/stem-decks.ts`.
  - [x] Đảm bảo trạng thái trống (`CatalogApp.tsx` + `deck-mdx.test.ts`) hoạt động sạch sẽ, không lỗi runtime.
- **✅ Giai đoạn 2 — Xây dựng `LiveDeckInspector` (4 thẻ Code & Runtime Output) (Hoàn thành 2026-12-11):**
  - [x] Xây dựng `LiveDeckCodeInspector.tsx` và `liveDeckInspectorUtils.ts` với đủ 4 thẻ: `js-compute`, `js-interface`, `Mã MDX`, `Đầu ra Runtime`.
  - [x] Hỗ trợ tìm kiếm nhanh (highlight dòng khớp), sao chép từng thẻ, chuyển phạm vi `Slide i/N` ↔ `Toàn bộ Deck`, hiển thị badge gói sử dụng và nút mở thẳng sang `MdxCompilerLab`.
  - [x] Bổ sung unit test `liveDeckInspectorUtils.test.ts`.
- **✅ Giai đoạn 3 — Thiết kế lại `LiveDeckWorkspace` trong `CatalogApp.tsx` (Hoàn thành 2026-12-11):**
  - [x] Xây dựng `DeckSelector.tsx` phân nhóm theo môn học, hiển thị số slide và badge các gói sử dụng (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`, `slide-kit`).
  - [x] Tách `LiveDeckWorkspace.tsx` với chế độ mặc định `Chia đôi` (`split`), hỗ trợ `Trình chiếu` (`stage`) và `Toàn bộ Code` (`code`), tích hợp gọn vào `CatalogApp.tsx`.
- **✅ Giai đoạn 4 — Nạp lại Ví dụ Mẫu Chuẩn mực & Kiểm thử (Hoàn thành 2026-12-11):**
  - [x] Tạo 2 ví dụ mẫu chuẩn mực dùng `?raw` từ file `.compute.ts`, `.interface.tsx` và `.mdx` thật: `tich-phan-gauss` (`fastcalc` + `faststats`) và `dijkstra-fastgraph` (`fastgraph`), đăng ký qua `src/catalog/data/live-deck-registry.ts`.
  - [x] Bổ sung unit test trong `deck-mdx.test.ts` xác minh gọi thật `js-compute-packages`, biên dịch MDX `0` lỗi và kiểm tra UI trực tiếp trên trình duyệt.
