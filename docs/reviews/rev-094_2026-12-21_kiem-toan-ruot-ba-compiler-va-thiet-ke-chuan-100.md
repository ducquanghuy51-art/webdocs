# Kiểm toán & Chuẩn hóa Ruột `rev-094`: 6 Điểm Bất nhất Bên trong 3 `Compiler` & Thiết kế Chuẩn 100%

- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `Remotion Compiler` (`:3100`) · `SlideKit Compiler` (`:3101`) · `MDX-Book Compiler` (`:3102`) — **cả Tab 1 (`Biên dịch trực tiếp`) lẫn Tab 2 (`Export Spec` / `Next.js App Router` / `Sách mẫu`)**
- **Tiền nhiệm (Trước đó):** [rev-093_2026-12-20_hau-kiem-studio-lab-va-compiler-workbench-plan-073.md](rev-093_2026-12-20_hau-kiem-studio-lab-va-compiler-workbench-plan-073.md)
- **Kế nhiệm (Tiếp theo):** [rev-095_2026-12-21_vach-tran-su-khac-biet-ruot-3-compiler-va-giai-phap-100.md](rev-095_2026-12-21_vach-tran-su-khac-biet-ruot-3-compiler-va-giai-phap-100.md)

---

## 1. Chẩn đoán từ 6/6 Ảnh chụp Trực tiếp `1440×900` (Cả Tab 1 & Tab 2)

Dù phần vỏ ngoài `<StudioCompilerWorkbench />` đã đồng bộ ở `plan-073`, khi soi sâu **ruột bên trong cả 2 tab** của 3 Compiler vẫn lộ rõ **6 điểm thiếu nhất quán**:

| # | Vị trí | Bất nhất phát hiện trực tiếp trên ảnh chụp | Mức độ | Giải pháp chuẩn hóa 100% |
| :---: | :--- | :--- | :---: | :--- |
| **1** | `Remotion Compiler` (Tab 1) | Khung **`Safe Area` vàng đứt nét bật mặc định** đè thẳng lên tiêu đề `"Nguyên lý Bất biến & Ứng dụng Giải thuật"` của `<Player>`! | **P0** | Đặt `showSafeArea = false` mặc định (chỉ hiện khi người dùng chủ động bật). |
| **2** | `Remotion Compiler` (Tab 2: `Export Spec`) | • Thanh lệnh CLI dùng **nền đen đặc `#020617` + thanh cuộn ngang** giữa giao diện sáng.<br>• Toolbar vẫn giữ nút `Mẫu gốc` & `Copy JSON` dù đang ở tab Export Spec. | **P1** | Dùng **khối code sáng đồng bộ (`var(--ws-bg-muted)` + `pre-wrap break-all`)**, ẩn `Mẫu gốc` ở tab 2 và đổi nút copy thành **`Copy CLI`**. |
| **3** | `SlideKit Compiler` (Tab 2: `Next.js App Router`) | **Trùng 2 nút Copy sát nhau** (`Sao chép` trên toolbar + `Sao chép hướng dẫn` trong header card bên dưới). | **P1** | Gỡ nút copy trùng bên trong card, chỉ giữ duy nhất 1 nút chuẩn trên toolbar. |
| **4** | `SlideKit Compiler` (Tab 1 & 2) | **Thanh cuộn dọc lồng đôi** (wrapper ngoài `overflow-auto` + main shell scroll). | **P1** | Đổi wrapper `MdxCompilerLab` sang `overflow-hidden` & `min-h-0` chuẩn để chỉ cuộn bên trong pane. |
| **5** | `MDX-Book Compiler` (Tab 1 & 2) | Đáy Preview & Editor + Status pill `6 blocks · LIVE` vẫn hiện cứng cả khi chuyển sang `Sách mẫu (7)`. | **P2** | Đổi status pill theo đúng tab (`7 sách mẫu · READY` khi xem TOC), thống nhất style card nội bộ bằng token `var(--ws-*)`. |
| **6** | **Cả 3 `Compiler`** | Thiếu quy chuẩn chiều cao/độ thoáng đồng bộ giữa Editor footer, Preview alignment & Tab 2 card padding. | **P2** | Đồng bộ `min-height: 36px` cho footer 2 cột, căn giữa stage (`display: flex; justify-content: center`), dùng chung viền/padding `16px–20px`. |

---

## 2. Kết quả Chuẩn hóa Áp dụng Trực tiếp

Toàn bộ 6 mục trên đã được khắc phục đồng bộ ngay trong phiên này tại:
- [PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx) (`Remotion Compiler`)
- [MdxCompilerLab.tsx](../../js-interface-packages/slidekit-studio/src/app/components/MdxCompilerLab.tsx) (`SlideKit Compiler`)
- [BookTocCompilerLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx) (`MDX-Book Compiler`)

*(Bằng chứng ảnh chụp lại 6/6 và kiểm tra `tsc` / `verify-interface-symmetry.mjs` ghi nhận trực tiếp ở phần tóm tắt trả lời.)*
