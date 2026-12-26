# `rev-121` — Nghiệm thu độc lập plan-087 (Z1–Z4)

- **Ngày:** 2026-12-26
- **Trạng thái:** 🔴 Không đạt, chưa đóng được plan-087
- **Phạm vi:** commit `4894c6e`; ba studio và gói dùng chung. Chỉ đọc và đo, không sửa mã
- **Tiền nhiệm (Trước đó):** [rev-118](rev-118_2026-12-25_kiem-toan-toan-dien-ba-studio.md) · [plan-087](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Chưa có
- **Giới hạn:** số liệu do bốn subagent đo và chấm; người điều phối chưa kiểm lại từng mục

## Kết luận

| Gói | Phần kiểm | Kết quả |
|---|---|---|
| Z1 | App trình diễn và theme | Chưa đạt: cả bốn cổng shell, theme, a11y, open đỏ |
| Z2 | 48 hình và khối lõi | Không đạt |
| Z3 | 28 mẫu × 3 studio | Chưa đạt để đóng (video 90, slide 89, sách 85 trên 100) |
| Z4 | Xuất bản và cài sạch | Không đạt: `cloud:check` đỏ, 2 lỗi cài thử lọt cổng |

## Đợt sửa đề xuất

1. **Cổng đo trước:** `mutations` sập ở `venn-empty`; thiếu dữ liệu đo 8 hình ở slide và sách; công thức ẩn hoặc 6 px lọt cổng; `verify:geometry` của sách đo 0/0 khi cài sạch; chưa đo mẫu dài nhất, ngắn nhất, khổ 1:1 và 4:5.
2. **Đúng nội dung:** mẫu video trong registry lấp trường thiếu bằng dữ liệu ví dụ.
3. **Hiển thị:** mẫu tràn hoặc đè chữ khi nội dung dài; chữ dưới sàn; 37/48 hình sách có nhãn dưới 11 px trên điện thoại; tương phản thấp.
4. **App:** khung ba studio lệch nhau; thứ tự và số đếm danh mục; theme chỉ sách nhớ sau khi tải lại.
5. **Dọn sổ:** prune `known-issues.json`; mã màu viết cứng còn lại.
6. Nghiệm thu lại.

---

## Phụ lục Z1 — báo cáo nguyên văn

### Nghiệm thu Z1 — plan-087: app trình diễn và theme ở ba studio

Ngày 26/12/2026. Bản sạch `wt/Z1` tại commit `4894c6e`. Không sửa mã, không commit, không `--prune`, không npm install. Đã build lại scene-renderer, domain-visuals, studio-shell (đều exit 0).

**Kết luận: CHƯA ĐẠT.** Cả bốn cổng đỏ (`shell`, `theme`, `a11y`, `open`).

| Tiêu chí | Kết quả | Mức độ | Bằng chứng |
| --- | --- | --- | --- |
| APP-1 (ảnh lệch ≤ 0,5%) | **Không đạt** | Cao | Cổng shell: 21 cặp ảnh đều vượt, 0,75–4,76% (overview 0,92–1,05; examples 2,72–4,76; template 1,84–1,89; primitives 1,97–2,09). Remotion lệch khung: dải lọc examples cao 121 px so với 49; thẻ primitives/layouts 188 px so với 170; thừa dải lọc ở layouts; trang template có thêm dòng mô tả |
| APP-2 (nhãn, thứ tự, số đếm) | **Không đạt** | Cao | Lỗi mới: SlideKit primitives lõi sai thứ tự (thẻ đầu là KaTeX Formula Block, khối đặc thù); MDX Examples lúc đầu không có số hoặc ghi 0, mở ra mới là 7. Remotion Layouts 12 mục (chuẩn 5 nhóm). Templates 28 và Domains 48 khớp ở ba app |
| APP-3 (bàn phím) | **Đạt** (phạm vi đã thử) | – | Ba app cùng thứ tự Tab; Ctrl+K mở ô tìm, mũi tên chọn kết quả, Esc đóng và trả tiêu điểm. ArrowRight/Esc trên sân khấu không làm gì ở cả ba |
| APP-4 (axe, 1440 và 390 px) | **Không đạt** | Trung bình | 7 lỗi (6 đã ghi, 1 mới): Remotion color-contrast ở template, example-detail, lab (`#62748e` 4,18); SlideKit button-name ở example-detail, aria-required-parent và color-contrast ở lab; MDX scrollable-region-focusable ở lab 390 px (mới) |
| APP-5 (không trang trống, không lỗi console) | **Không đạt** (1 lỗi) | Trung bình | Dev và build, mọi mục đã mở: chỉ `remotion lab:player-timeline` hiện khung "Dữ liệu của cảnh chưa đúng" (subtitle 98 ký tự, tối đa 72; courseLabel cũng quá dài). Lỗi này chưa ghi trong sổ. 0 trang trống, 0 lỗi console khác |
| THM-1 (đúng 1 bảng màu gốc) | **Không đạt** (sát đạt) | Thấp | Nguồn ở `scene-renderer/src/theme/sources`, tệp CSS sinh tự động. Sổ ngoại lệ `palettes.json` còn `mdx-book-studio/src/lib/book/compiler/assets/bundle-simulation.ts` (tự khai bảng màu) và `src/app/reference/original-co-dien.css` (chép editorial) |
| THM-2 (0 mã màu trong component) | **Không đạt** | Trung bình | `hard-coded-colors.json`: 108 tệp, 2195 chỗ; 51 tệp nằm trong `src/lib` hoặc domain-visuals. Chưa phân loại màu khoa học được phép. `interface:check` xanh nhưng còn 2360 lỗi cũ trong sổ |
| THM-3 (màu đo trùng bảng gốc) | **Không đạt** / phần lớn **chưa kiểm** | Trung bình | role-background: 3/48 domain ở cả ba studio khác nền; MDX 28/28 template đo ra chủ yếu `#f0f0f3` (đã ghi sổ, chưa xác định lỗi app hay lỗi phép đo); SlideKit 1/28 template sai textPrimary (mới). 12 vai trò (surface, textSecondary, accent…) chưa đo được vì thiếu `data-theme-role` |
| THM-4 (chữ ≥ 4,5; nét ≥ 3,0) | **Không đạt** | Cao (SlideKit Spotlight), còn lại trung bình | SlideKit `SlideFocusSpotlightLens` 1,23 (mới); Remotion VideoSpotlightMask KaTeX 2,17, chữ mờ VideoEquationSweep 1,77, BulletRevealList 1,91, TitleCard 3,34; RadarChart 4,31 và PhaseDiagram 4,30 ở cả ba. Nét và bản giấy: chưa kiểm |
| THM-5 (đổi theme thì đổi theo) | **Đạt** (theo cổng và ảnh) | – | Cổng không báo ảnh trùng giữa hai theme; ảnh ghép mẫu LessonIntro đổi đủ 4 theme ở ba studio |

#### Phát hiện thêm ngoài cổng

- Trung bình: MDX nhớ theme sau khi tải lại trang (chọn Modern, tải lại vẫn Modern); Remotion và SlideKit quay về Editorial. Hành vi ba app không giống nhau.
- Thấp: MDX mất khoảng 4,7 giây mới hiện Tổng quan ở lần mở đầu bản dev (hai studio kia dưới 0,5 giây).
- Thấp: mô tả ví dụ Remotion còn lẫn tiếng Anh ("Complete 7-slide…"), đúng loại lệch guide-008 mục 3.1 đã nêu.
- Sổ `known-issues.json` lỗi thời: shell 38 dòng, theme 4, a11y 8, open (build) 22 dòng đã hết lỗi. Vì vậy cổng đỏ cả ở phần đã sửa xong. Sổ còn 306 dòng, điều kiện đóng kế hoạch là phải rỗng.
- Kế hoạch đánh dấu xong A1–A4, T1–T5 nhưng tiêu chí ở Giai đoạn APP/THM chưa đạt.

#### Bằng chứng

- Log cổng: `review/z1-gate-{shell,theme,a11y,open,open-build}.log`; JSON: `review/z1-ig-*/`.
- Ảnh ghép (trái sang phải: Remotion, SlideKit, MDX): `review/z1-shots/A-start.jpg`, `B-catalog.jpg`, `C-theme.jpg`, `D-mobile.jpg` (390 px, không tràn ngang). Trong `A-start.jpg` cột MDX còn "Đang tải" do chụp sớm; đo lại thì tải xong.

---

## Phụ lục Z2 — báo cáo nguyên văn

### Nghiệm thu độc lập Z2 (plan-087): 48 hình và 18 primitives lõi

Cây kiểm: `wt/Z2` tại commit 4894c6e. Không sửa mã, không commit. Kết luận chung: **KHÔNG ĐẠT, chưa đóng được Z2.**

#### Không đạt

| Mức | Phát hiện | Bằng chứng |
| --- | --- | --- |
| Cao | Cổng `mutations` chạy trọn bị sập (`TypeError ... Received null`, exit 1). Phép thử `venn-empty` còn tìm tên cũ `VennOverlapDiagram`, nay là `SlideVennOverlapDiagram` (`scripts/interface-gates/gates/mutations.mjs`, mục đầu của MUTATIONS). | `--only venn-empty` sập; 9/10 phép còn lại chạy riêng đều bắt đúng |
| Cao | Trang đo của SlideKit và MDX thiếu dữ liệu cho 8 hình: ProbabilityTree, VennProbability, HeatmapMatrix, RadarChart, PieDonutChart, PhasorDiagram, NuclearDecayCurve, HessCycle. Cổng geometry chỉ đo khung báo lỗi, nên 8 hình này chưa hề được đo ở hai studio (16 dòng `error-state` nằm trong known-issues). Tệp: `slidekit-studio/src/app/audit/domain-audit-samples.ts`, `mdx-book-studio/src/app/audit/domain-samples/`. | Ảnh ghép hai studio; khi bơm dữ liệu `typical` từ hồ sơ thì cả 8 vẽ được |
| Cao | MDX khổ `mobile`: 37/48 hình có nhãn dưới 11 px (nhỏ nhất 5,6 px). Trái DOM-4 và mục 4.4. | `geometry --only domain:*`: 37 `mdx font-label` |
| Vừa | `geometry --only domain:*` ĐỎ: 36 dòng trong known-issues đã hết lỗi mà chưa prune (0 lỗi mới, 53 lỗi đang có). | `z2/g-domain.log` |
| Vừa | Sổ lỗi mở chưa rỗng (điều kiện đóng kế hoạch): known-issues 306 dòng (geometry 153, shell 97, open 22, theme 20, a11y 14). `interface:check` XANH nhưng còn 2360 lỗi cũ (gồm cả phần ngoài phạm vi Z2). | tệp sổ, `z2/ic.log` |
| Vừa | 9 khối SlideKit đặc thù (ngoài 18 lõi: BarChartBlock, DiffCodeBlock, KpiMetricTile...) có chữ 9–11,5 px, dưới 12/14 px. | `geometry --only primitive:*` XANH vì đã ghi sổ |
| Thấp | ScientificNumber dùng dấu chấm thập phân ("6.022 × 10²³", "6.67430 ± 0.00015") trong khi hình dùng dấu phẩy. Thấy trên MDX; mã Remotion và MDX đều dùng `toFixed`. SlideKit chưa kiểm. | ảnh ghép primitives MDX |
| Thấp | SlideConnectorAnnotation: nhãn "Điểm cực trị" nằm đè lên đường cong. | ảnh ghép SlideKit, dữ liệu mẫu |
| Thấp | Dữ liệu biên: RadarChart 6 chuỗi 8 trục rất khó đọc, nhãn thang đè dữ liệu; DiscretePMF nhãn trị đè đường F(x). | ảnh `edge2.png`, `edgeslidekit-editorial-DiscretePMFChartView.png` |
| Thấp | Thiếu đơn vị ở dữ liệu mẫu typical: CollisionTrack (m, v), EnergyProfile (Ea, ΔH). Dữ liệu biên của cùng hình có đơn vị. | ảnh ghép |

#### Đạt

- `source`: XANH, 0 lỗi (597 + 415 + 271 tệp).
- `geometry --only primitive:*`: XANH, 9 lỗi đã ghi sổ, 0 lỗi mới.
- DOM-3: dữ liệu `invalid` của hồ sơ, 48/48 hình hiện thông báo (đo trên SlideKit).
- Dữ liệu `edge`: 48/48 vẽ được. `typical`: 46/48; RiemannSum và VectorField2D không kiểm được bằng cách bơm JSON (dữ liệu là hàm), nhưng vẽ được bằng mẫu của trang đo.
- Tính đúng khoa học, đối chiếu bằng mắt và tính tay các hình có số: không thấy sai. Đã tính lại: bảng biến thiên, bảng xét dấu, tổng Riemann, tích phân sin, R², p-value (z = 2,3), bảng chéo, thấu kính (ảnh thật và ảo), va chạm (p, K), chu kỳ lò xo, bước sóng Lyman/Balmer, pin Daniell, chu trình Hess, chu kỳ bán rã bậc 1.
- PRI-1: đủ 18 khối ở ba studio (đếm export, `interface:check`). LAY-1: đủ 5 nhóm đúng tên vùng (`interface:check`).
- Ảnh ghép không thấy chữ bị cắt ở 1280×720.

#### Chưa kiểm

- DOM-4 đủ 3 studio × 4 theme bằng mắt: chỉ xem SlideKit editorial, MDX chalkboard, sơ đồ SlideKit blueprint, primitives MDX modern. Không xem ảnh Remotion.
- Hình Remotion ở khổ video: cổng geometry chỉ đo hình Remotion trong app (48 mục), không đo ở 16:9/9:16.
- DOM-1 (đủ 9 phần hồ sơ), DOM-6, DOM-7 (chấm điểm ≥ 90).
- PRI-2 (cùng dữ liệu ở ba studio): dữ liệu demo mỗi studio khác nhau nên không so được. PRI-3, PRI-4; LAY-2, LAY-3.
- Cổng `open`, `theme`, `a11y`, `shell` không chạy riêng.

#### Tái lập

Thư mục `/tmp/claude-0/s/344311948378/scratchpad/z2/`: `sheet.mjs <studio> <scope> <theme>`, `sheet2.mjs ... typical|edge|invalid` (sau `dump.mjs`), ảnh ghép `sheet-*.png`, `eight.png`, `edge1.png`, `edge2.png`, nhật ký `g-*.log`, `m-*.log`, báo cáo `rep-*`.

---

## Phụ lục Z3 — báo cáo nguyên văn

### Nghiệm thu Z3, plan-087: 28 template × 3 studio

Bản kiểm: worktree `wt/Z3` tại 4894c6e. Không sửa mã, không commit. Cổng 6370–6372.

#### Kết luận

**Chưa đạt để đóng Z3.** Nền rất tốt, nhưng còn lỗi TPL-2, TPL-3 và điểm TPL-5 chưa đều trên 90.

| Studio | Đúng khoa học /25 | Thứ bậc /20 | Chữ /15 | Bố cục /15 | Theme /15 | Chi tiết /10 | Tổng |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Remotion | 25 | 18 | 13 | 13 | 12 | 9 | **90** |
| SlideKit | 25 | 18 | 12 | 13 | 12 | 9 | **89** |
| MDX-Book | 25 | 16 | 13 | 12 | 11 | 8 | **85** |

Điểm là đánh giá của một người chấm trên ảnh tĩnh, mức studio (không chấm từng ô 84).

#### Cách kiểm và giới hạn

- Tự dựng trang đo (Vite, ngoài worktree) từ registry và `profile.samples` (typical, shortest, longest), 4 theme.
- Khổ: Remotion 1920×1080, 1080×1920, 1080×1080, 1080×1350; SlideKit 1280×720, 1024×768; Book 920, 390, 794 (paper).
- Máy đo: lỗi dựng, chữ bị cắt, đè chữ, cỡ chữ nhỏ nhất. **0 lỗi dựng.**
- Đã xem bằng mắt: đủ 84 mẫu typical Editorial; một phần shortest, longest và theme khác.
- Chưa kiểm: chuyển động video (chỉ xem một khung giữa đoạn giữ), tương phản đo bằng số, bản in PDF thật, khoa học của toàn bộ mẫu dài (chỉ soát điểm), đè nhãn bên trong hình SVG.
- Số liệu soát điểm ở mẫu typical (quãng phanh, Bayes, 2^42 tờ giấy, lực trên mặt nghiêng, chu kỳ con lắc, vết tìm nhị phân): đúng.
- Remotion shortest/longest ở theme ngoài Editorial đo qua component xem thử (xem lỗi 4).

#### Lỗi phải sửa

| # | Lỗi | Mẫu, khổ | Tiêu chuẩn |
| ---: | --- | --- | --- |
| 1 | Công thức tràn mép phải, bị cắt (μ, N) | Remotion `physics-force-diagram`, longest, 4:5 | TPL-2, lỗi nặng |
| 2 | Hai cột "Bất biến" và "Thời gian" đè chữ lên nhau | Remotion `algorithm-trace`, longest, 4:5 | TPL-2, lỗi nặng |
| 3 | Dòng 1 của mã bị cắt ngang (mất kiểu trả về) | SlideKit `algorithm-trace`, longest và typical, 4:3 | TPL-2, lỗi nặng |
| 4 | `VIDEO_TEMPLATE_REGISTRY[].component` bọc `withSample`: trường không truyền bị lấp bằng mẫu typical. H₂ hiện "góc O–C–O 180°, 44,01 g/mol"; bài vận tốc hiện lời giải Bayes; trích dẫn mới ghi tên Dijkstra. Export tên `Video*Scene` thì sạch. Trong app hiện chỉ trang đo dùng registry, nhưng ai lấy component từ registry sẽ ra video sai | `templates/shared/withSample.ts`, `registry.ts` | API nguy hiểm |
| 5 | Nhãn đồ thị 9,9 px (16:9) và 7,4 px (4:3), ngưỡng 12 | SlideKit `physics-experiment-lab`, typical | TPL-3 |
| 6 | Chữ trong giản đồ năng lượng 9,8 px (SlideKit, ngưỡng 12) và 15 px (Remotion 1:1, ngưỡng 16) | `chemistry-reaction`, longest | TPL-3 |

Ghi nhẹ: Book 390 px, bảng biến thiên `function-analysis` phải cuộn ngang, không có dấu hiệu còn nội dung. Remotion `code-walkthrough` hiện dấu backtick thô quanh `a`.

**Cổng hiện có không bắt được lỗi 1–3, 5, 6:** `verify-template-geometry.mjs` chỉ có 3 khổ (thiếu 1:1, 4:5), 2 theme; trang đo Remotion dùng khung 60 trong khi đoạn vào dài tới khoảng 250 khung; các trang đo không chạy mẫu longest/shortest (đề nghị bổ sung).

#### Nhận xét thẩm mỹ

**Chung.** Sạch, nghiêm túc, một điểm nhấn, tiếng Việt và công thức đẹp, không trang trí thừa. Nội dung là bài thật, đây là điểm bán tốt nhất. Ba bộ nhìn ra cùng một gia đình.

**Theme.** Bốn theme khác màu, nền và phông tiêu đề; bố cục, nét, chất liệu gần như giống nhau. "Cá tính thật" (9.1 mục 4) mới đạt một phần. "Công thức sống" (9.2) hầu như chưa thấy trong template.

**Dữ liệu ngắn là điểm yếu lớn nhất về mỹ quan** (SlideKit, Remotion): khung trống 60–80%, chữ giữ cỡ nhỏ, không phóng to. SlideKit `step-derivation`, `summary-checklist`, `closing-qa`, `code-walkthrough` chỉ còn một dòng nhỏ giữa màn; Remotion `physics-experiment-lab` shortest gần như trống. Không tràn nên qua cổng, nhưng người mua sẽ thấy là "slide dở dang".

**Dữ liệu dài.** SlideKit chịu tốt nhưng chữ phụ rất nhỏ khi chiếu xa (`concept-definition`, `theorem-corollary-edge`, `property-axioms`, `data-story-chart`). Book ở 390 px thành cột rất dài, chấp nhận được với sách.

**Remotion.** Gọn và có nhịp nhất. Dòng đầu (eyebrow) và chú thích quá nhỏ so với khung 1920; xem trên điện thoại sẽ khó đọc. Khổ 9:16 bỏ trống nửa dưới.

**SlideKit.** Phong phú nhất, nhiều mẫu dùng được ngay. Nhiều thẻ hộp hơn Remotion; chú thích nguồn và hình nhúng nhỏ.

**MDX-Book.** Đúng chất tài liệu đọc, nhưng 28 mẫu quá giống nhau: cùng một thẻ, vạch trên, hộp hồng nhạt, danh sách dọc. Hộp công thức chỉ chứa "CO₂" với phân tử bé giữa ô lớn; `pillar-grid` chia 2+1 lẻ ở mẫu typical; mã dài bẻ dòng giữa lệnh.

#### Mẫu yếu nhất

1. SlideKit `algorithm-trace` (cắt mã ở 4:3).
2. Remotion `algorithm-trace` và `physics-force-diagram` (vỡ ở 4:5).
3. SlideKit `physics-experiment-lab` (chữ đồ thị không đọc được).
4. Book `chemistry-molecular` (hình bé, trống, hộp công thức thừa).
5. Book `section-divider`, `key-takeaway-quote` (không có nhịp mở phần, thẻ chữ đơn điệu).
6. Book `pillar-grid` (lưới 2+1).
7. SlideKit `chemistry-reaction` (giản đồ chữ li ti).
8. SlideKit và Remotion khi ít dữ liệu: `step-derivation`, `summary-checklist`, `closing-qa`.

#### Giá trị thương mại (thẳng thắn)

- **Bán được ngay (sau lỗi 1–4):** bộ bài giảng Toán, Lý, Hóa, Tin tiếng Việt cho giáo viên và trung tâm. Độ đúng và đồng bộ ba định dạng là lợi thế thật.
- **Chưa đủ để bán như thư viện template cao cấp:** bốn theme chủ yếu đổi da, sách nhìn đơn điệu, ít dữ liệu thì trống. So với sản phẩm trả phí còn thiếu một hai bố cục "đáng nhớ" và hình minh họa giàu hơn ở mẫu mở đầu.
- Thứ tự nên làm: lỗi 1–3, 5, 6; đổi tên hoặc bỏ `withSample` khỏi registry; phóng chữ và canh giữa khi ít dữ liệu; làm Book khác nhịp giữa 5 nhóm; mở rộng cổng đo.

---

## Phụ lục Z4 — báo cáo nguyên văn

### Nghiệm thu độc lập Z4, plan-087 (26/12/2026)

Bản kiểm: `/tmp/claude-0/s/344311948378/scratchpad/z/clean`, commit 4894c6e5. Nhật ký và sản phẩm xuất: `/tmp/claude-0/s/344311948378/scratchpad/z/z4log`. Lỗi thử đã hoàn nguyên, `git status` sạch. Không sửa mã kho, không commit, không push.

**Kết luận: Không đạt** (2/9 lỗi mới lọt; `cloud:check` đỏ trên bản sạch).

#### 1. Cài sạch và kiểm toàn bộ

| Mục | Kết quả | Bằng chứng | Mức độ |
| --- | --- | --- | --- |
| `cloud:doctor`, `cloud:setup` (F-06) | Đạt | `SETUP_EXIT=0` (`setup.log`) | |
| `cloud:check` | Không đạt | `CHECK_EXIT=1`, 1 bước đỏ: `mdx-book-studio: verify:geometry`. Phạm vi `domains` báo "0/0, trang không có mục nào" ở cả 10 cấu hình; templates và primitives đạt (`mdxgeo.log`) | Cao |

Cùng trang `?audit=geometry&scope=domains` mở bằng Playwright trên bản preview, chờ 4 giây, thì có 48 mục. Suy đoán (chưa thử sửa): `verify-book-geometry.mjs` đo ngay sau `networkidle`, khi hình tải lười chưa hiện.

#### 2. Xuất sản phẩm

| Mục | Kết quả | Bằng chứng |
| --- | --- | --- |
| MP4 (F-02) | Đạt | `npm run render -- VerticalPythagoreShorts`: h264, 2160×3840, 30 fps, 180 khung, 6 giây. `verify:export` đạt 3 ảnh |
| PDF sách (trang đọc `block-samples/core-blocks`) | Đạt | 3 trang A4, 28 công thức, 0 lỗi KaTeX |
| PDF slide (`?print=1`) | Đạt | 1 trang 960×540 pt (bộ mặc định có 1 slide) |
| Trang đọc trên bản build (`preview:lan`: build rồi preview) | Đạt | `/api/library` trả sách; 0 lỗi console, 0 phản hồi từ 400 trở lên |

Chỉ thử mỗi loại một mẫu. Nhìn bằng mắt: ảnh `ThermoCarnotCycle` có đồ thị và chữ rất nhỏ so với khung 1920×1080 (trung bình); PDF sách in cả nền xám (thấp).

#### 3. Chín lỗi mới

Mỗi lỗi chạy phép kiểm trên bản lành rồi bản hỏng (`mut.mjs`).

| # | Lỗi cài | Bị bắt bởi | Kết quả | Mức độ |
| --- | --- | --- | --- | --- |
| M1 | F-01: MDX `main.tsx` ném lỗi chỉ ở bản production | cổng `open --mode build`: `app-blank`, đúng lý do (`build` vẫn đạt) | Đạt | |
| M2 | F-02: gỡ alias gói nội bộ khỏi `remotion.config.js` | chỉ `verify:export`; `lint`, `test`, `build` đều xanh | Đạt một phần | Trung bình |
| M3 | F-03: đảo chiều mũi tên bảng biến thiên | test domain-visuals đúng lý do (cổng `open`, `geometry` xanh) | Đạt | |
| M4 | F-03: cung φ giản đồ pha vẽ tới 90° | test domain-visuals đúng lý do (cổng `open` xanh) | Đạt | |
| M5 | F-04: `.katex { visibility: hidden }` ở MDX | không: `theme`, `open`, `geometry` trên `concept-definition` đều xanh; đã xác nhận công thức thật sự ẩn | **Không đạt** | Cao |
| M6 | F-04: `.katex { font-size: 6px }` ở SlideKit | không: `geometry` trên `concept-definition` xanh; đã xác nhận cỡ tính được là 6px | **Không đạt** | Cao |
| M7 | F-05: thêm dòng vào `known-issues.json` | `verify-lists-shrink --base HEAD` | Đạt | |
| M8 | F-06: tệp `mdx-books-*.tgz` đổi, mã băm lockfile cũ | chỉ `node --test scripts/fastdocs-lock.test.mjs`; `cloud:doctor` xanh, `npm ci` (cache đã có) xanh | Đạt một phần | Trung bình |
| M9 | F-07: máy chủ sách tìm sai tên tệp ảnh, mô phỏng | test MDX (6 test đỏ) và cổng `open` (5 lỗi 404) | Đạt | |

Nguyên nhân của M6: `scripts/interface-gates/lib/probes.js` dòng 135–137 chia cỡ công thức cho tỉ lệ so với chữ cha, nên công thức bị thu nhỏ riêng không bao giờ bị tính là chữ nhỏ.

M2, M8: phép kiểm có nhưng không chạy tự động. Không thấy `verify:export` hay `fastdocs-lock.test` trong workflow `interface-gates.yml`, `cloud:check` hay script npm gọi chúng (ngoài khai báo `verify:export`). Q3 của plan-087 nêu mục đích để CI kiểm việc xuất video.

#### 4. Chưa kiểm

- 9 lỗi cũ (cổng `mutations`): không chạy trong gói này.
- CI trên GitHub (F-05): chưa chạy.
- Toàn bộ các cổng trình duyệt trên cả ba studio: chỉ chạy `--only` ở mục liên quan.
- M5 với test vitest của MDX, M6 với cổng `theme` và `open`: chưa chạy.
- Xuất video dài, MP4 có âm thanh, in bằng hộp thoại in thật, PDF 7 sách và 28 mẫu.
