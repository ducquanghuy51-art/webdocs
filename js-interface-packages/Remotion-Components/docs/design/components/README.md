# Kiến trúc Thư viện Component Tái sử dụng cho Remotion

Tài liệu này mô tả cơ chế thiết kế và tổ chức **nhiều thư viện component độc lập** cho Remotion v4, ưu tiên **inline `React.CSSProperties` + inline SVG thuần**, dễ ghép nối vào video và dễ cô lập khi debug.

## 1. Mục tiêu thiết kế

- **Đa thư viện theo miền (Multi-library)**: Tách biệt phần lõi chuyển động với từng thư viện chuyên biệt (`math-science`, `general`, v.v.) để không làm phình to một thư viện chung.
- **Độc lập timeline**: Component chạy theo frame tương đối (`0`-based) khi đặt trong `<Sequence>`, không hardcode frame tuyệt đối của video.
- **Inline Style & Inline SVG thuần**: Không phụ thuộc file CSS ngoài hay class runtime, đảm bảo render 100% nhất quán khi xuất video headless.
- **Deterministic**: Mọi phép tính dựa trên `frame`, `fps`, `width`, `height`. Tuyệt đối không dùng `Math.random()`.
- **Dễ debug từng mảnh**: Mỗi component hoặc sub-layer có thể mount riêng vào một `<Composition>` test trong `Root.tsx` để kiểm tra độc lập.

## 2. Cấu trúc các file thiết kế

| File | Nội dung chính |
| :--- | :--- |
| [`01-core-contract.md`](./01-core-contract.md) | Quy ước timeline (`<Sequence>`), static inline style tokens, interface chuẩn và nguyên tắc deterministic. |
| [`02-lib-primitives.md`](./02-lib-primitives.md) | Thư viện lõi `@lib/core`: motion primitives (`Fade`, `SpringSlide`, `ClipWipe`), layout và `geometry` helpers. |
| [`03-lib-math-science.md`](./03-lib-math-science.md) | Thư viện `@lib/math`: hệ tọa độ SVG (`CoordinatePlane`), đồ thị hàm số, tô diện tích và công thức. |
| [`04-lib-general.md`](./04-lib-general.md) | Thư viện `@lib/general`: `TitleCard`, `SplitFrame`, `LowerThird`, `Callout` cho video trình bày chung. |
| [`05-composition-and-debug.md`](./05-composition-and-debug.md) | Cách ghép nhiều thư viện vào một video và quy trình cô lập lỗi theo từng lớp. |
| [`06-lib-physics.md`](./06-lib-physics.md) | Thư viện `@lib/physics`: hệ quy chiếu vật lý, vector lực, quỹ đạo chuyển động, lò xo và sóng. |
| [`07-lib-chemistry.md`](./07-lib-chemistry.md) | Thư viện `@lib/chemistry`: cấu trúc phân tử 2D, mô hình Bohr, phương trình phản ứng, giản đồ năng lượng. |
| [`08-lib-charts-tables.md`](./08-lib-charts-tables.md) | Thư viện `@lib/charts`: bảng số liệu (`DataTable`), biểu đồ cột, đường, tròn/donut và ma trận so sánh. |
| [`09-lib-code-walkthrough.md`](./09-lib-code-walkthrough.md) | Thư viện `@lib/code`: khung code, gõ/hiện từng dòng, thanh highlight, chú thích SVG và diff. |
| [`10-lib-math-vietnam-thpt-hsg.md`](./10-lib-math-vietnam-thpt-hsg.md) | Đánh giá & thiết kế nâng cấp toàn diện `@lib/math` cho Toán THPT và HSG Việt Nam. |
| [`11-lib-physics-vietnam-thpt-hsg.md`](./11-lib-physics-vietnam-thpt-hsg.md) | Đánh giá & thiết kế nâng cấp toàn diện `@lib/physics` cho Vật lý THPT (GDPT 2018) và HSG Việt Nam. |
| [`12-lib-chemistry-vietnam-thpt-hsg.md`](./12-lib-chemistry-vietnam-thpt-hsg.md) | Đánh giá & thiết kế nâng cấp toàn diện `@lib/chemistry` cho Hóa học THPT (GDPT 2018), Hóa Lý – Vật lý và HSG Việt Nam. |

## 3. Sơ đồ phụ thuộc giữa các thư viện

```text
                    ┌───────────────────────────────────┐
                    │             @lib/core             │
                    │ Tokens, Timing, Motion, Geometry  │
                    └─────────────────┬─────────────────┘
                                      │
    ┌────────────┬────────────┬───────┴───────┬────────────┬────────────┐
    ▼            ▼            ▼               ▼            ▼            ▼
@lib/math   @lib/general  @lib/physics  @lib/chemistry  @lib/charts  @lib/code
    │            │            │               │            │            │
    └────────────┴────────────┴───────┬───────┴────────────┴────────────┘
                                      ▼
                    ┌───────────────────────────────────┐
                    │         Video Compositions        │
                    │        (ghép qua <Sequence>)      │
                    └───────────────────────────────────┘
```

**Quy tắc phụ thuộc bắt buộc**:
- Các thư viện domain (`@lib/math`, `@lib/general`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`) **chỉ được import từ `@lib/core`**, tuyệt đối không import chéo lẫn nhau.
- Các hàm thuần dùng chung cho SVG (ánh xạ domain → pixel, tính độ dài polyline) đặt tại `@lib/core/geometry` để `@lib/math`, `@lib/physics` và `@lib/charts` tái sử dụng mà không tạo phụ thuộc chéo.
