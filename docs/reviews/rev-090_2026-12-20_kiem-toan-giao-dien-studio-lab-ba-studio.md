# Kiểm toán Chuyên sâu `rev-090`: Đánh giá Thẳng thắn Giao diện & Bản chất 100% Thành phần `Studio Lab` trên 3 Studio

- **Ngày tạo:** 2026-12-20
- **Phạm vi:** Rà soát không bỏ sót toàn bộ `Studio Lab` (mã nguồn + **9/9 ảnh chụp thực tế `1440×900`**) trên `slidekit-studio` (`:3101`), `remotion-studio` (`:3100`), và `mdx-book-studio` (`:3102`)
- **Tiền nhiệm (Trước đó):** [rev-089_2026-12-20_hau-kiem-dong-bo-studio-lab-plan-071.md](rev-089_2026-12-20_hau-kiem-dong-bo-studio-lab-plan-071.md) · [plan-071_2026-12-20_dong-bo-studio-lab-va-motion-lab-ba-studio.md](../plans/plan-071_2026-12-20_dong-bo-studio-lab-va-motion-lab-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-072_2026-12-20_nang-cap-studio-lab-that-va-va-loi-p0-ba-studio.md](../plans/plan-072_2026-12-20_nang-cap-studio-lab-that-va-va-loi-p0-ba-studio.md)

> **Kết luận thẳng thắn:** `plan-071` mới đạt mức **đóng khung CI và tạo chỗ đứng 3 tab** (Mục 24 PASS), nhưng **chưa đạt chuẩn sản phẩm thật** ở `Remotion` và `MDX-Book`. Khi chụp thực tế `1440×900`, lộ rõ **lỗi hồi quy giao diện nghiêm trọng (`FilterRibbon` HSG lòi lên đầu cả 3 Lab Remotion)** và sự chênh lệch đẳng cấp một trời một vực giữa **`SlideKit` (3 Lab thật)** so với **`Remotion` / `MDX-Book` (phần lớn vẫn là mockup tĩnh)**.

---

## 1. Kiểm kê Toàn bộ Thành phần `Studio Lab` (Không bỏ sót tệp nào)

### 1.1. Phân loại Bản chất Thực tế

| Studio | Tên hiển thị trên Sidebar | Tệp / Thư mục chính | Phân loại trung thực | Điểm thực tế (`/10`) |
| :--- | :--- | :--- | :--- | :---: |
| **`slidekit`** | `Transitions Gallery` | `src/app/components/TransitionGallery/` (**8 files**) | **✅ LAB THẬT (Workbench chuẩn)** | **9.2** |
| **`slidekit`** | `Animation Gallery` | `src/app/components/AnimationGallery/` (**8 files**) | **✅ LAB THẬT (Workbench chuẩn)** | **9.0** |
| **`slidekit`** | `MDX Deck Compiler` | `src/app/components/MdxCompilerLab.tsx` | **✅ LAB THẬT (Live Compiler)** | **8.5** |
| **`slidekit`** | *(Không gắn lên Sidebar)* | `src/app/components/PrimitivesLab.tsx` + `PrimitivesLab/` (**8 files**) | **⚠️ MÃ MỒ CÔI (Orphan Lab)** — chỉ có `PrimitiveRenderer` được import lại | **—** |
| **`remotion`** | `Video Transitions Lab` | `src/app/lab/VideoTransitionsLab.tsx` + `motionRegistry.ts` | **🟡 MOCKUP TƯƠNG TÁC** (chưa render `Video*Scene` thật) | **4.5** |
| **`remotion`** | `Video Motion Lab` | `src/app/lab/VideoAnimationsLab.tsx` + `motionRegistry.ts` | **🟡 MOCKUP TƯƠNG TÁC** (grid chỉ có chữ, KaTeX giả Unicode) | **4.0** |
| **`remotion`** | `Player & Frame Timeline Lab` | `src/app/lab/PlayerTimelineLab.tsx` | **🔴 MOCKUP RỖNG** (hình chữ nhật `F0120`, không có `<Player>` thật) | **2.5** |
| **`remotion`** | *(Chưa có)* | — | **❌ THIẾU `Video MDX/TSX Compiler Lab` THẬT** | **0.0** |
| **`mdx-book`** | `Page Turn & Flow Lab` | `src/app/lab/PageTurnFlowLab.tsx` | **🟡 MOCKUP TƯƠNG TÁC** (hardcode 3 trang giả, không dùng `BookPageTurner` thật) | **4.5** |
| **`mdx-book`** | `Reader & Print A4 Lab` | `src/app/lab/ReaderPrintA4Lab.tsx` | **🟡 MOCKUP + TRÙNG LẶP** (trùng theme với Header, vỡ dòng nút `chalkboard`) | **5.0** |
| **`mdx-book`** | `MDX Book TOC & Compiler Lab` | `src/app/lab/BookTocCompilerLab.tsx` | **🔴 ĐẶT TÊN SAI ("Compiler giả")** (chỉ list sách + copy snippet tĩnh, **không compile MDX**) | **3.0** |

---

## 2. Ma trận Đối chiếu Đa tiêu chí (9 Tab Đang chạy)

| Tiêu chí | `SlideKit` (3 Lab) | `Remotion` (3 Lab) | `MDX-Book` (3 Lab) |
| :--- | :--- | :--- | :--- |
| **Render component / template thật của thư viện?** | **Có (3/3)**: Slide `1280×720` thật, `Kinetic` typography thật, MDX compiler thật | **Không (0/3)**: toàn `<div>` gradient giả và chữ `F0120` | **Không (0/3)**: hardcode `SAMPLE_PAGES` giả & text tĩnh |
| **Biên dịch MDX/JSX trực tiếp (Live Compiler)?** | **Có** (`@mdx-js/mdx + remark-gfm + remark-math + rehype-katex`) | **Không** | **Không** (dù tên chứa chữ `Compiler`) |
| **Bố cục chuẩn Workbench (Split-pane)?** | **Có** (Stage trái + Inspector/Thư viện cuộn phải full height) | **Không** (stacked cards cuộn dọc, chật ô code) | **Không** (stacked cards, dư khoảng trắng) |
| **Rò rỉ FilterRibbon sai ngữ cảnh?** | **Không** | **CÓ (P0 — NGHIÊM TRỌNG):** cả 3 tab dính nguyên thanh `FastCalc / THCS / THPT / HSG / Olympiad / 100% fast*`! | **Không** |
| **KaTeX / Toán học thật?** | **Có** | **Không** (dùng chuỗi Unicode `∫ f(x) dx`) | **Không** (dùng chuỗi Unicode `∫ₐᵇ f(x) dx`) |
| **Độ chất lượng Grid Preview** | **Cao**: thẻ có preview trực quan, mô tả, origin badge (`Keynote / PPT / Signature`) | **Thấp**: `Transitions` cắt đáy viewport; `Motion` là ô chữ trắng trơn | Không áp dụng (chỉ 1 view mỗi Lab) |
| **Đồng bộ Breadcrumb** | **Slug thô** (`transitions`, `animations`, `mdx-compiler`) | Title Case (`Video Transitions Lab`, `Player & Timeline`) | Title Case (`Page Turn & Flow`, `Reader & Print A4`, `TOC & Compiler`) |
| **Trùng lặp điều khiển** | Thấp | Cao (`16:9 / 9:16 / 4:5 / 1:1` lặp ở cả Header, `FilterRibbon` rò rỉ, và thân `PlayerTimelineLab`) | Cao (`Editorial / Modern / Blueprint / Chalkboard` lặp ở cả Header và `ReaderPrintA4Lab`) |

---

## 3. Danh sách Lỗi Cụ thể Chụp được trên 9 Ảnh `1440×900`

### 3.1. `remotion-studio` (`:3100`) — 4 lỗi P0/P1
1. **`remotion-1/2/3` (P0 — Lỗi hồi quy cực vô duyên):** Thanh `<FilterRibbon>` của `Examples` (`Tất cả cấp độ | FastCalc | FastStats | THCS | THPT | HSG | Olympiad | Tổng hợp | Mọi tỷ lệ | 16:9 | 9:16 | 4:5 | 1:1 | Multi | 100% fast*`) **lòi thẳng lên đầu cả 3 tab `Studio Lab`**!
   - *Nguyên nhân gốc đã xác minh:* [App.tsx:557](file:///d:/webdocs/js-interface-packages/remotion-studio/src/App.tsx#L557) kiểm tra `pillar !== 'overview' && pillar !== 'examples' && pillar !== 'components' && screen === 'gallery'` (quên loại trừ `pillar !== 'lab'`). Khi `plan-071` chuyển `nextPillar === 'lab'` sang `setScreen('gallery')`, lỗi lập tức phát sinh.
2. **`remotion-1-transitions.png` (P1):** Stage chính chỉ là 2 `div` màu xanh biển mờ nhòe giả lập `SCENE A / SCENE B`; ô `Export JSX` quá hẹp phải kéo thanh cuộn ngang; dải preset phía dưới bị cắt mép dưới màn hình `1440×900`.
3. **`remotion-2-animations.png` (P1):** Toàn bộ lưới `21` thẻ `Fade`, `Spring Slide`, `Clip Wipe`... chỉ là **khối chữ trắng trơn** không có thumbnail minh họa chuyển động; ô `Export JSX` vẫn chật.
4. **`remotion-3-player-timeline.png` (P0 về mặt giá trị sản phẩm):** Chỉ hiển thị **1 hình chữ nhật xanh đen có chữ `F0120`** — hoàn toàn chưa mount `<Player>` thật hoặc một composition Remotion thật. Đồng thời 4 nút tỷ lệ khung hình bị lặp 3 lần (Header + FilterRibbon + Card phải).

### 3.2. `mdx-book-studio` (`:3102`) — 4 lỗi P0/P1
1. **`mdxbook-3-toc-compiler.png` (P0 — Đặt tên gây hiểu nhầm nghiêm trọng):** Gọi là `MDX Book TOC & Compiler Lab` nhưng **không hề có Live MDX Compiler** (không có editor, không biên dịch ra HTML/KaTeX/Block sách), chỉ là 7 nút chọn sách + 1 đoạn `STARTER_MDX` tĩnh bị cắt ngang thanh cuộn.
2. **`mdxbook-3-toc-compiler.png` (P2):** Mục sách mẫu cuối cùng vẫn còn tên cũ **`notebook-sample` ("Sách mẫu giao diện notebook")**.
3. **`mdxbook-2-reader-a4.png` (P1):** Khối `2. Giao diện xem thử` **lặp lại 4 theme đã có trên Header** và nút **`chalkboard` bị rớt lẻ xuống dòng 3** trông rất cẩu thả. Công thức dùng chữ Unicode `∫ₐᵇ` thay vì KaTeX thật.
4. **`mdxbook-1-page-flow.png` (P1):** Dùng dữ liệu `SAMPLE_PAGES` giả và CSS inline, chưa gắn `BookPageTurner` thật và chưa render công thức bằng KaTeX.

### 3.3. `slidekit-studio` (`:3101`) — Chuẩn tham chiếu nhưng vẫn còn 3 điểm cần chỉnh
1. **Breadcrumb dùng slug thô** (`transitions`, `animations`, `mdx-compiler`) thay vì tên người dùng đọc (`Transitions Gallery`, `Animation Gallery`, `MDX Deck Compiler`) như 2 app kia.
2. **`slidekit-3-mdx-compiler.png`:** Vùng nền đen đặc (`#000`) trên/dưới slide preview hơi nặng mắt ở light mode.
3. **Mã mồ côi `PrimitivesLab/` (8 files):** cần quyết định rõ — hoặc gỡ bỏ (vì đã có `Components → Primitives`), hoặc tích hợp lại có kiểm soát để tránh nợ kỹ thuật.

---

## 4. Vì sao `MDX Deck Compiler` là Lab thật còn 2 studio kia chưa có tương ứng?

Bởi vì `MDX Deck Compiler` có **pipeline thật 3 bước khép kín**:
1. **Input Editor** (người dùng sửa trực tiếp MDX/frontmatter).
2. **Runtime Compiler** (`compileMdxDeck(source)` chạy thật `@mdx-js/mdx + remark-gfm + remark-math + rehype-katex` ngay trên trình duyệt, báo lỗi cú pháp thật nếu gõ sai).
3. **Live Stage Output** (render ngay thành slide `1280×720` tương tác + xuất PDF + tab Next.js App Router).

Trong khi đó ở `plan-071`, **`Remotion`** và **`MDX-Book`** mới chỉ dựng **UI khung vỏ** chứ chưa nối pipeline biên dịch/render thật:
- **`Remotion`** cần **`Video Scene / MDX Script Compiler`** (hoặc `JSON/Props → Live <Player> Remotion`) + **dùng `Video*Scene` template thật** trong `Transitions Lab` & `Motion Lab`.
- **`MDX-Book`** cần **`MDX Book Live Compiler`** (gõ Markdown/MDX + `$LaTeX$` + `<BookCallout>` / `<BookSectionHeader>` → biên dịch trực tiếp thành **trang sách thật** có KaTeX + đối chiếu A4 `794px`!).

---

## 5. Đề xuất Kế hoạch Khắc phục Tối khẩn (`plan-072`)

Nếu chủ dự án phê chuẩn, tôi đề xuất thực hiện **`plan-072`** theo 4 ưu tiên rõ ràng (sửa P0 trước, nâng cấp Lab thật sau, tuyệt đối kiểm chứng bằng ảnh chụp `1440×900` thật):

1. **GĐ 1 — Vá ngay lỗi P0 & Dọn rác kiến trúc (nhanh, tác động cực lớn):**
   - Sửa `remotion-studio/src/App.tsx:557` thêm `pillar !== 'lab'` để **triệt tiêu vĩnh viễn thanh HSG / `FilterRibbon` rò rỉ**.
   - Gỡ trùng lặp nút theme / nút aspect trong `ReaderPrintA4Lab.tsx` (sửa rớt dòng `chalkboard`) & `PlayerTimelineLab.tsx`.
   - Đồng bộ Breadcrumb `SlideKit` sang Title Case; làm dịu nền đen quanh preview `MdxCompilerLab`.
   - Quyết định dọn bỏ hoặc cô lập `PrimitivesLab/` mồ côi (giữ `PrimitiveRenderer`).
2. **GĐ 2 — Nâng `Remotion Studio Lab` lên chuẩn THẬT ngang `SlideKit`:**
   - Dùng **component `Video*Scene` template thật + KaTeX thật** thay cho `div` xanh mờ nhòe trong `VideoTransitionsLab` & `VideoMotionLab`.
   - Chuyển bố cục sang **split-pane Workbench** (Stage trái + Inspector/Thư viện cuộn phải), thêm preview trực quan cho từng card `Video Motion Lab`, bỏ scrollbar ngang ở ô JSX.
   - Mount **`<Player>` Remotion thật + `<StaticFrameProvider>` thật** trong `PlayerTimelineLab`.
   - Xây **`Video Script / JSX Compiler Lab`** (sửa JSON/props/kịch bản MDX-like trực tiếp → cập nhật live `<Player>`).
3. **GĐ 3 — Nâng `MDX-Book Studio Lab` lên chuẩn THẬT (Compiler thật):**
   - Nâng cấp `BookTocCompilerLab` thành **`MDX Book Live Compiler` thật** (gõ Markdown/MDX + `$LaTeX$` + block `<BookCallout>` → biên dịch trực tiếp ra HTML/KaTeX + đối chiếu A4 `794px`).
   - Nối **`PageTurnFlowLab`** vào bài học thật / `BookPageTurner` thật + KaTeX thật; đổi tên/dọn `notebook-sample`.
4. **GĐ 4 — Khóa CI Mục 25 & Nghiệm thu Bằng 9/9 Ảnh chụp `1440×900` THẬT:**
   - Cấm `FilterRibbon` render khi `pillar === 'lab'`; khóa **3/3 studio có Live Compiler thật** (nhận input + compile + render preview); chụp lại đủ **9/9 ảnh `1440×900`** xác nhận từng pixel.
