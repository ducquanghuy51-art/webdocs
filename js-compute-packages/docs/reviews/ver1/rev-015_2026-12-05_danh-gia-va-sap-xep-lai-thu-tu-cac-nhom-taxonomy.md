# Đánh giá & Đề xuất Sắp xếp lại Thứ tự Các Nhóm Taxonomy trong JSAtlas

- **Ngày:** 2026-12-05
- **Phạm vi:** 17 nhóm hiện tại trong `JSAtlas/scripts/sync-js-libraries.mjs` và cấu trúc `JsMajorGroup` trong `JSAtlas/src/types/atlas.ts`
- **Trạng thái:** Đề xuất kiến trúc

---

## 1. Đánh giá thứ tự 17 nhóm hiện tại

Hiện tại `TAXONOMY_GROUPS` đi theo thứ tự:
`1` (Config/Context) → `2a/2b/2c` (Data & Transform) → `3a/3b/3c` (Query & Compute) → `4a/4b/4c` (Graphics & Exports) → `5a/5b/5c` (Themes & Styling) → `6` (Errors & Serialization) → `7a/7b/7c` (TypeScript Contracts).

Dù đã theo khá sát luồng xử lý, cấu trúc này vẫn còn **3 điểm bất hợp lý rõ rệt**:

1. **Theme (`5a/5b/5c`) đứng SAU Đồ họa (`4a/4b/4c`):** Trong thực tế, người dùng cấu hình/chọn Theme (`5`) *trước khi* hoặc *cùng lúc* dựng SceneIR và Render SVG/Canvas (`4`). Đặt `5` sau `4` là ngược luồng tư duy sử dụng.
2. **Nhóm `6` (`Lỗi, Kiểm tra & Tuần tự hóa`) trộn 2 tầng khác bản chất:**
   - *Lỗi, Mã lỗi & Kiểm định (`Error`, `ERROR_CODES`, `validate*`, `assert*`)* thuộc tầng **Nền tảng & Chẩn đoán** (dùng xuyên suốt từ `1`–`3`).
   - *Tuần tự hóa & Định dạng (`serialize`, `deserialize`, `encodeJson`, `format*`)* thuộc tầng **I/O & Xuất dữ liệu** (cùng bản chất với `4c` Xuất dữ liệu).
3. **17 nhóm hiển thị phẳng ở cấp 1 gây dài sidebar và lệch mật độ:** Một số nhóm rất nhỏ (`4c: 1–2` mục ở `fastgeo`/`fastcalc`, `3c: 2` mục ở `fastgraph`) nằm ngang hàng với nhóm lớn (`3b: 51` mục, `7b: 54` mục). Trong khi `JSAtlas/src/types/atlas.ts` đã có sẵn kiểu `JsMajorGroup` (nhóm cha chứa các `JsGroup` con) nhưng chưa tận dụng để phân tầng rõ ràng.

---

## 2. Đề xuất sắp xếp lại (7 Trụ cột `JsMajorGroup` theo vòng đời sử dụng)

Tận dụng cấu trúc 2 tầng `JsMajorGroup` → `JsGroup` có sẵn trong `atlas.ts`:

| Trụ cột (`JsMajorGroup`) | Nhóm con (`JsGroup`) | Lý do sắp xếp |
|---|---|---|
| **1. Nền tảng, Cấu hình & Ngữ cảnh** | `1. Cấu hình, Phiên bản & Ngữ cảnh` | Điểm khởi đầu bắt buộc (`VERSION`, `createContext`, `configureGlobal`). |
| **2. Dữ liệu & Biến đổi Đối tượng** | `2a` Khởi tạo Lõi · `2b` Đối tượng Đặc biệt · `2c` Biến đổi & Metadata | Tạo và chuẩn bị đối tượng/dataset trước khi tính toán. |
| **3. Tính toán, Giải thuật & Phân tích** | `3a` Thuộc tính & Truy vấn · `3b` Giải thuật Lõi · `3c` Tối ưu & Mô phỏng | Xử lý toán học/giải thuật trên dữ liệu đã tạo. |
| **4. Giao diện, Theme & Màu sắc** *(đưa lên trước Đồ họa)* | `5a` Bộ Theme chuẩn · `5b` Tùy biến & Scope · `5c` Màu sắc & WCAG | Chuẩn bị phong cách hiển thị trước khi dựng SceneIR/Render. |
| **5. Đồ họa, Bảng biểu & Tuần tự hóa** *(gom đầu ra về 1 nơi)* | `4a` SceneIR & Viewport · `4b` Render SVG & Canvas · `4c` Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu | Hợp nhất toàn bộ tầng Output (đồ họa, bảng, JSON/CSV serialization). |
| **6. Lỗi, Kiểm định & Chẩn đoán** | `6. Lỗi, Mã lỗi & Kiểm định` | Tách phần Errors/Validation/Diagnostics gọn gàng, không lẫn Serialization. |
| **7. Hợp đồng TypeScript** | `7a` Options & Config · `7b` Models & Results · `7c` Graphics & Theme Types | Tài liệu tham chiếu kiểu tĩnh đặt cuối cho lập trình viên TS. |

*(Lưu ý: Nếu muốn giữ số thứ tự `4`/`5` quen thuộc để không đổi ID nhóm con quá nhiều, có thể giữ mã `key` nội bộ và chỉ đổi thứ tự hiển thị trong `TAXONOMY_GROUPS` + bổ sung `JsMajorGroup` cho 7 trụ cột).*
