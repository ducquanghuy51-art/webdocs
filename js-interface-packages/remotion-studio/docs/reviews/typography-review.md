# Đánh giá Typography của Hệ thống Thư viện Component (`src/libs/*`)

**Ngày đánh giá:** 2026-12-02  
**Phạm vi:** Hệ thống token `typography` (`src/libs/core/tokens.ts`, `ThemeContext.tsx`), renderer LaTeX (`src/libs/core/Latex.tsx`, `katex.css`), cấu hình font của Showcase App (`index.html`, `src/index.css`) và toàn bộ 37 component trong 7 thư viện (`core`, `general`, `math`, `physics`, `chemistry`, `charts`, `code`).

---

## 1. Tóm tắt đánh giá (Executive Summary)

| Tiêu chí | Mức độ hiện tại | Đánh giá nhanh |
| :--- | :--- | :--- |
| **Độ dễ đọc (Readability)** | **Tốt trên 1080p (8/10)** | Cỡ chữ, độ tương phản và `tabular-nums` tối ưu cho video Full HD; một số bảng/code hơi lớn nếu nhúng vào web card hẹp. |
| **Hỗ trợ Tiếng Việt** | **Trung bình (6.5/10)** | UI (`Plus Jakarta Sans`) & Code (`JetBrains Mono`) hỗ trợ tiếng Việt đầy đủ, nhưng **chữ tiếng Việt bên trong KaTeX (`\text{...}`) bị vỡ đồng bộ font**. |
| **Hài hòa Font Toán & Font Chữ** | **Khá (7/10)** | Phối *Geometric Sans* + *Computer Modern Serif* rất chuẩn STEM, nhưng công thức inline bị **phóng to 1.21×** bởi CSS mặc định của KaTeX. |
| **Tích hợp Font bất kỳ** | **Khá tốt cho UI/Code (7.5/10), Hạn chế cho Toán (3/10)** | Đổi font UI và Mono dễ dàng qua `VideoThemeProvider`, nhưng font toán bị khóa cứng vào `KaTeX_Main`/`KaTeX_Math` và thiếu cơ chế tự load font. |

---

## 2. Đánh giá chi tiết theo 3 câu hỏi trọng tâm

### 2.1. Có dễ đọc và hỗ trợ Tiếng Việt tốt không?

#### Điểm mạnh về độ dễ đọc
- **Phân cấp thị giác rõ ràng cho màn hình `1920×1080`**:
  - Tiêu đề lớn: `TitleCard` tự scale theo chiều rộng canvas (`width * 0.05` = `96px`, `lineHeight: 1.1`), phụ đề `width * 0.02` = `38px` (`lineHeight: 1.4`).
  - Thẻ thông tin & giảng dạy: `StepBadge` (`38px` / `24px`, `lineHeight: 1.2` / `1.4`), `LowerThird` (`34px` / `22px`, `lineHeight: 1.2` / `1.3`), `CalloutBox` (`22px` nhãn / `30px` nội dung, `lineHeight: 1.45`).
  - Khối mã nguồn (`@lib/code`): `fontSize = 24px`, `lineHeight = 40px` (tỷ lệ `1.67`), giúp các dòng code và mũi tên chỉ dẫn của `CodeAnnotation` đọc rõ ràng ngay cả khi xem trên điện thoại.
- **Số liệu thẳng hàng (`tabular-nums`)**: `BarChart`, `LineChart`, `PieDonutChart`, `DataTable`, `CodeReveal`, `LineHighlighter` và `CodeDiff` đều bật `fontVariantNumeric: 'tabular-nums'`, đảm bảo số đếm khi animate (ví dụ giá trị tăng dần trên đầu cột `BarChart`) không bị rung ngang.

#### Hỗ trợ Tiếng Việt: Tốt ở UI/Code, nhưng có điểm gãy ở LaTeX & Weight
1. **Font chữ UI & Code hỗ trợ tiếng Việt tốt**:
   - `tokens.ts` dùng bộ font mặc định:
     - `fontFamily`: `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif`
     - `monoFamily`: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace`
   - Cả *Plus Jakarta Sans*, *DM Sans* (dùng ở vỏ Showcase App) và *JetBrains Mono* được tải từ Google Fonts trong `index.html` **đều có đầy đủ bảng mã Unicode tiếng Việt** (dấu sắc/huyền/hỏi/ngã/nặng và nguyên âm ghép `ă, â, ê, ô, ơ, ư, đ` hiển thị mượt mà).
2. **⚠️ Lỗi fallback font nghiêm trọng khi viết Tiếng Việt trong `<Latex>` / `<SvgLatex>` (`\text{...}`)**:
   - `katex/dist/katex.min.css` quy định `.katex { font: normal 1.21em KaTeX_Main, math, Times New Roman, serif }` và `.katex .textrm { font-family: KaTeX_Main }`.
   - Bộ font `KaTeX_Main` **chỉ chứa ký tự Latin cơ bản, không có glyph tiếng Việt có dấu**. Do đó, nếu đặt chữ tiếng Việt vào `\text{...}` (ví dụ `<Latex latex="\text{Diện tích hình phẳng}" />` hoặc nhãn tiếng Việt trong `EnergyProfile`, `MoleculeDiagram`, `BeakerVessel`), trình duyệt sẽ render các chữ cái không dấu bằng *KaTeX_Main*, còn riêng chữ có dấu (`ệ, í, ẳ`) bị **rơi về `Times New Roman` hoặc font hệ thống** — gây hiện tượng **lệch nét, lệch chiều cao x-height và nhảy đường cơ sở (baseline)** ngay trong cùng một từ.
3. **⚠️ Thiếu font weight dẫn đến "Faux Bold" (giả đậm) khi render**:
   - Trong `index.html`, `Plus Jakarta Sans` chỉ tải `500;600;700` (thiếu `400`), còn `JetBrains Mono` chỉ tải `400;500` (thiếu `700`).
   - Tuy nhiên, nhiều chỗ trong thư viện dùng `fontWeight: 400` mặc định (ví dụ chữ ô bảng trong `DataTable`, `ComparisonMatrix`) hoặc dùng `fontWeight: 700` trên `monoFamily` (`CodeDiff` ở dấu `+`/`-`). Khi thiếu weight thật, trình duyệt tự bôi dày nét (*faux-bold*), làm chữ tiếng Việt có dấu (như `ộ`, `ậ`, `ữ`) dễ bị bết nét ở cỡ nhỏ.
4. **⚠️ Khoảng cách dòng khi tiêu đề tiếng Việt xuống dòng**:
   - `TitleCard` đặt `lineHeight: 1.1` và `letterSpacing: '-0.02em'`. Với tiêu đề tiếng Anh in hoa/thường 1 dòng rất đẹp, nhưng nếu tiêu đề tiếng Việt có dấu mũ cao/thấp viết 2 dòng (ví dụ `"ỨNG DỤNG ĐẠO HÀM\nTRONG VẬT LÝ"`), dấu mũ chữ hoa phía dưới dễ áp sát phần chân chữ (`g, y, p, q`) ở dòng trên. Nên nâng `lineHeight` tiêu đề lên tối thiểu `1.18–1.22`.

---

### 2.2. Font toán và font chữ có sự hài hòa không?

#### Đánh giá tổng thể: Hài hòa về cá tính, nhưng lệch tỷ lệ khi đặt chung một dòng (inline)
- **Sự tương phản phong cách có chủ đích**:
  - Văn bản UI dùng **Geometric Sans** (*Plus Jakarta Sans*) với nét đều, bo thoáng, mang cảm giác công nghệ/giáo dục hiện đại.
  - Công thức toán học dùng **Computer Modern Serif** (*KaTeX_Main* + *KaTeX_Math*) với chữ nghiêng biến số (`x`, `f`, `t`) và ký hiệu tích phân/phân số chuẩn xuất bản khoa học.
  - Cặp đôi **Geometric Sans + Computer Modern** là tiêu chuẩn rất phổ biến trong video giải thích khoa học (tương tự *3Blue1Brown*, *Brilliant*, *Khan Academy*) vì giúp mắt phân biệt ngay lập tức đâu là lời giải thích và đâu là biến số/biểu thức toán học.

#### Các điểm chưa hài hòa cần lưu ý
1. **⚠️ Lệch cỡ chữ 1.21× khi đặt `<Latex>` inline cùng văn bản thường**:
   - `katex/dist/katex.min.css` mặc định đặt `.katex { font: normal 1.21em KaTeX_Main, ... }`.
   - Khi component cha đặt cỡ chữ văn bản là `32px` (`FormulaReveal` `captionStyle.fontSize = 32` trong `DefiniteIntegral.tsx`) hoặc `30px` (`CalloutBox` `bodyStyle.fontSize = 30`), nhưng `<Latex>` lại nhận `fontSize={32}` (hoặc mặc định `32`), phần `.katex` bên trong tự nhân thêm `1.21em` → hiển thị thực tế tới **`~38.7px`**!
   - Kết quả là biểu thức inline như `Area under f(x) = x^2 on [0, 2]` có phần `f(x) = x^2` và `[0, 2]` **to và cao hơn ~21%** so với chữ `"Area under"` và `"on"` đứng ngay cạnh, làm lệch nhịp thị giác trên cùng một dòng.
2. **⚠️ Token kích thước trong `VideoTheme` chưa được kết nối**:
   - `src/libs/core/tokens.ts` đã định nghĩa 3 token `titleSize: 96`, `headingSize: 56`, `bodySize: 28`, nhưng hiện tại **không có component nào đọc 3 token này**. Toàn bộ cỡ chữ (`38`, `34`, `30`, `24`, `22`, `20`) đang nằm rải rác trong từng file component nên chưa tạo được hệ thang tỷ lệ (*typographic scale*) thống nhất giữa UI text và công thức toán.
3. **Khác biệt giữa nhãn SVG thường và `<SvgLatex>`**:
   - Trong `charts` (`BarChart`, `LineChart`), nhãn trục dùng SVG `<text>` (render bằng `Plus Jakarta Sans`), còn trong `math`, `physics`, `chemistry` (`CoordinatePlane`, `PhysicsStage`, `EnergyProfile`), nhãn trục dùng `<SvgLatex>` qua `<foreignObject>` (render bằng `KaTeX_Main`). Khi đặt `BarChart` cạnh `CoordinatePlane` trong cùng một bài giảng, chữ số trên hai trục có hai phong cách khác nhau (Sans vs Serif).
4. **Giới hạn hộp `<foreignObject>` mặc định trong `<SvgLatex>`**:
   - `SvgLatex` đặt `boxWidth = 260, boxHeight = 64`. Nếu biểu thức toán dài hoặc dùng phân số lớn (`\frac{...}{...}`) trong đồ thị mà quên tăng `boxWidth`, nội dung bị xuống dòng/cắt ngang dù `overflow: visible` vẫn giúp chữ không mất hẳn.

---

### 2.3. Có thể tích hợp một font bất kỳ vào không?

**Câu trả lời ngắn gọn:** **Có thể đổi font chữ UI và Code dễ dàng** ở cấp ứng dụng, nhưng **chưa thể đổi font Toán (KaTeX)** và **chưa tự động hóa việc tải/chờ font** khi nhúng ra ngoài.

#### Phần đã hỗ trợ tốt (Plug-and-Play qua `VideoThemeProvider`)
- Tất cả các component trong `src/libs/*` đều đọc `theme.typography.fontFamily` và `theme.typography.monoFamily` từ `useVideoTheme()`.
- Ứng dụng tích hợp chỉ cần bọc root bằng `VideoThemeProvider`:

```tsx
<VideoThemeProvider
  theme={{
    typography: {
      fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      monoFamily: '"Fira Code", monospace',
    },
  }}
>
  {/* Toàn bộ component từ @lib/general, @lib/charts, @lib/code... đều tự đổi font */}
</VideoThemeProvider>
```

#### 4 rào cản khi tích hợp một font bất kỳ
1. **Font Toán học bị khóa cứng bởi KaTeX CSS**:
   - Không có token `mathFontFamily` hay `mathScale` trong `VideoTheme`. Kể cả khi người dùng đổi `fontFamily` sang *Inter*, *Be Vietnam Pro* hay *Times New Roman*, KaTeX vẫn ép `.katex` dùng `KaTeX_Main` / `KaTeX_Math` (kèm hệ số `1.21em`), và `\text{...}` bên trong LaTeX vẫn bỏ qua `theme.typography.fontFamily`.
2. **Thư viện không tự nạp file font (No Bundled/Auto-Loaded Fonts)**:
   - Font `Plus Jakarta Sans` và `JetBrains Mono` hiện chỉ được nhúng qua thẻ `<link>` trong `index.html` của Showcase App. Nếu một dự án Remotion hoặc Next.js khác cài `@lib/core`, `@lib/charts` mà không tự load font tương ứng, hệ thống sẽ tự động rơi về `system-ui` / `ui-monospace` (trên Linux server render MP4 thường rơi về *DejaVu Sans* hoặc *Liberation Sans*, làm sai lệch layout/width so với thiết kế).
3. **Thiếu cơ chế chờ font sẵn sàng cho Remotion Render (`delayRender` / `@remotion/google-fonts`)**:
   - Khi tích hợp một font custom (Google Fonts mới hoặc `.woff2` nội bộ qua `@font-face`), nếu ứng dụng không gọi `document.fonts.ready` + `delayRender()` (hoặc `loadFont()` của `@remotion/google-fonts`), Remotion render các frame đầu tiên có thể chụp nhầm trạng thái FOUT (chưa kịp tải font).
4. **Đổi font nhưng chưa đổi được thang cỡ chữ toàn cục**:
   - Vì `theme.typography.titleSize`, `headingSize`, `bodySize` chưa được nối vào component, khi thay một font mới có chiều rộng hoặc x-height lớn hơn (ví dụ *Montserrat* hoặc *Space Grotesk* rộng hơn *Plus Jakarta Sans*), người dùng không thể thu nhỏ cỡ chữ đồng loạt qua theme mà phải chỉnh prop từng component (hoặc scale container).

---

## 3. Đề xuất cải tiến (Actionable Recommendations)

| Ưu tiên | Hạng mục | Giải pháp cụ thể |
| :--- | :--- | :--- |
| **Cao** | **Sửa tỷ lệ `1.21em` khi dùng `<Latex>` inline** | Thêm prop `inlineScale?: number` hoặc tự động set `fontSize` mặc định trong `Latex.tsx` khi `!displayMode` (ví dụ scale `0.85` so với `fontSize` truyền vào, hoặc cho phép `fontSize: 'inherit'`) để công thức inline khớp hoàn toàn chiều cao chữ văn bản xung quanh. |
| **Cao** | **Khắc phục lỗi tiếng Việt trong `\text{...}` của KaTeX** | (1) Tránh bọc văn bản tiếng Việt thuần trong `<SvgLatex latex="\text{...}" />`; dùng SVG `<text>` hoặc HTML với `theme.typography.fontFamily` cho nhãn mô tả (như `"Năng lượng thế"`, `"Chất tham gia"`). (2) Bổ sung rule CSS tuỳ chọn trong `@lib/core/katex.css` hoặc hướng dẫn cho `.katex .text` kế thừa font hỗ trợ tiếng Việt khi cần hiển thị chữ Việt lẫn trong công thức. |
| **Trung bình** | **Bổ sung đủ font weight & `vietnamese` trong Showcase + Docs** | Cập nhật `index.html` tải đủ weights `400;500;600;700` cho cả `Plus Jakarta Sans` và `JetBrains Mono` để tránh faux-bold trên tiếng Việt có dấu; nâng `lineHeight` mặc định của `TitleCard` từ `1.1` lên `1.18`. |
| **Trung bình** | **Kết nối `titleSize`, `headingSize`, `bodySize` & thêm `mathScale`** | Cho các component đọc `theme.typography.bodySize` / `headingSize` làm giá trị mặc định thay vì hardcode số; bổ sung `mathScale?: number` (mặc định `1`) trong `VideoTheme['typography']` để consumer dễ cân chỉnh bất kỳ font UI nào với KaTeX. |
| **Thấp** | **Tài liệu hướng dẫn tích hợp font cho Remotion & Web** | Bổ sung ví dụ mẫu sử dụng `@remotion/google-fonts` (hoặc `next/font`) kết hợp `<VideoThemeProvider>` để đảm bảo không bị FOUT khi render video hoặc SSR. |
