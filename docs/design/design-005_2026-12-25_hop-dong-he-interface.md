# Hợp đồng hệ interface: theme, hình, template, layout, primitives

- **Ngày:** 2026-12-25
- **Trạng thái:** Hợp đồng đã khóa (2026-12-25), đã có mã; các studio chưa chuyển sang. Đổi hợp đồng phải qua người điều phối plan-087
- **Sản phẩm:** `js-interface-packages` (`scene-renderer`, `domain-visuals` và ba studio)
- **Tiền nhiệm (Trước đó):** [guide-008](../guide/guide-008_2026-12-25_mo-ta-chuan-hoa-he-interface-ba-studio.md) · [design-003](design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-087](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md)

Tài liệu này ghi tên cũ đổi thành tên mới nào, để các gói chuyển đổi làm giống nhau. Kiểu dữ liệu, danh sách và phép kiểm nằm trong mã; khi tài liệu và mã khác nhau thì mã đúng.

| Phần | Tệp nguồn | Nhập từ |
| --- | --- | --- |
| Theme, tinh chỉnh theo studio | `scene-renderer/src/theme/contract.ts` | `@webdocs/scene-renderer/theme` |
| Hồ sơ hình chuyên ngành | `domain-visuals/src/contracts/domain-visual.ts` | `@webdocs/domain-visuals/contracts` |
| Phép kiểm khoa học dùng chung | `domain-visuals/src/contracts/science.ts` | như trên |
| Hồ sơ template và phép kiểm | `domain-visuals/src/contracts/templates.ts` | như trên |
| Kiểu và dạng dữ liệu của từng trường | `domain-visuals/src/contracts/template-content.ts` | như trên |
| Trường nào có ở studio nào | `domain-visuals/src/contracts/template-fields.ts` | như trên |
| Vùng của layout | `domain-visuals/src/contracts/layouts.ts` | như trên |
| Khối lõi và khối đặc thù | `domain-visuals/src/contracts/primitives.ts` | như trên |
| Tên hiển thị, thứ tự thanh bên | `domain-visuals/src/contracts/display-catalog.ts` | như trên |

## Mục lục

1. [Theme](#1-theme)
2. [Hình chuyên ngành](#2-hình-chuyên-ngành)
3. [Template](#3-template)
4. [Layouts](#4-layouts)
5. [Primitives](#5-primitives)
6. [Danh mục hiển thị](#6-danh-mục-hiển-thị)
7. [Quyết định cần phản biện](#7-quyết-định-cần-phản-biện)
8. [Chờ chủ dự án duyệt](#8-chờ-chủ-dự-án-duyệt)

## 1. Theme

Một theme có đúng một nguồn `ThemeSource`: phông, góc, nét, họa tiết và hai bảng màu `screen`, `paper`. Studio chỉ được chỉnh các mục trong `MediumTuning`, mỗi mục kèm lý do. Cả ba studio dùng chung biến CSS `--theme-<vai-trò>`, thay cho `--slide-*`, `--prim-*`, `--book-*` và các biến ngắn như `--bg`.

### 1.1. Màu

| Vai trò mới | Remotion | SlideKit | MDX-Book | `domain-visuals/src/theme.ts` |
| --- | --- | --- | --- | --- |
| `background` | `background` | `bg`, `canvasBg` | `background`, `--bg` | `canvas` |
| `surface` | `surface`, `effects.glassFallbackBg` | `surface`, `panelBg` | `--surface` | `surface` |
| `surfaceElevated` | `surfaceElevated`, `surfaceCodeHeader` | `surfaceElevated`, `panelElevatedBg`, `codeHeaderBg` | – | `surfaces` (L2) |
| `surfaceOverlay` | `surfaceOverlay`, `effects.glassBg` | `surfaceOverlay` | – | `surfaces` (L3) |
| `scrim` | `effects.spotlightBackdrop`, `vignetteColor`, màu của `elevationShadows` | – | – | – |
| `codeBackground` | `surfaceCode` | `codeBg` | `--code-bg` | – |
| `textPrimary` | `textPrimary` | `text`, `inkPrimary` | `textPrimary`, `--text` | `ink` |
| `textSecondary` | `textSecondary`, `textMuted` | `muted`, `inkSecondary`, `inkMuted` | `textSecondary`, `textMuted`, `--muted` | `muted` |
| `textOnAccent` | `textOnAccent` | – | `--on-accent` | – |
| `accent` | `accent`, `effects.glow`, `spotlightRing` | `accent`, `accentInk` | `--accent` | `primary` |
| `accentSoft` | `accentSoft` | `accentSoft` | – | – |
| `secondary` | `auroraPalette` (màu thứ hai) | – | `--accent-2` | `secondary` |
| `highlight` | `effects.highlightStroke` | – | – | `accent` |
| `highlightSoft` | `effects.highlightMarker` | – | `--highlight` | – |
| `border` | `border`, `effects.glassBorder` | `border` | `--line` | – |
| `borderSubtle` | `borderSubtle` | – | – | – |
| `borderStrong` | – | `borderStrong` | `--control` | – |
| `grid` | `grid` | `gridLine` | `--rule` | `grid` |
| `axis` | `axis`, `effects.calloutLineColor` | – | – | `axis` |
| `halo` | `effects.calloutHaloColor` | – | – | – |
| `series` (6 màu) | `seriesPalette` (5 màu) | `seriesPalette` | – | `palette` (4 màu) |
| `tones.success` | `success` | `positive`, `positiveSoft` | `--accent-3` | – |
| `tones.warning` | `warning` | `warning`, `warningSoft` | `--warn` | – |
| `tones.danger` | `danger` | `negative`, `negativeSoft` | `--tone-pitfall` | `highlight` |
| `tones.info` | – | – | `--tone-definition` | – |
| `tones.neutral` | – | – | – | – |

`--tone-theorem` của sách bỏ: định lý dùng `info` kèm tiêu đề "Định lý". Màu cú pháp mã (`getSyntaxPalette` của Remotion, `syntax` của SlideKit) không còn là token riêng; `resolveSyntaxColor` suy ra từ các vai trò trên.

### 1.2. Phông, cỡ chữ, góc, nét, chuyển động

| Mới | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- |
| `fonts.display` | `fontFamily` của theme | `fontDisplay` | `--font-heading` |
| `fonts.body` | `typography.fontFamily` | `fontBody` | `fontBody`, `--font-body`, `--font-ui` |
| `fonts.mono` | `typography.monoFamily` | `fontMono` | `fontMono`, `--font-code` |
| `letterSpacing` | `typography.letterSpacings` | – | – |
| `radius.sm/md/lg` | `layout.radiusSm/Md/Lg` | `radiusPx` → `md` | – |
| `stroke.*` × `strokeMultiplier` | `strokeThin/Base/Bold`, `strokeScale` | – | – |
| `SPACING_STEPS` | `layout.spacing`, `panelPadding` | `--slide-space-1..8` | – |
| `tuning.textSizes` | `titleSize`…`captionSize`, `codeSize` | cỡ chữ trong theme | `--font-size` gốc |
| `tuning.lineHeights`, `measureCh` | `lineHeights`, `measureMaxCh` | – | `--book-measure-max` |
| `tuning.density` | `densityMultipliers` | – | – |
| `tuning.grain`, `shadow`, `glow` | `grainOpacity`, `elevationShadows`, `glow` | bóng của theme | – |
| `tuning.motion.tempo` | `motion.damping`, `stiffness` | – | – |
| `tuning.readingModes`, `readingVariants` | – | – | chế độ `paper`, `sepia`, `night` |
| `MEDIUM_TUNING_LIMITS.minTextPx` | `scaleFloors` | – | – |

Hằng số lò xo (`springs`) là kỹ thuật chuyển động, giữ trong mô-đun chuyển động của Remotion. Cỡ chữ người đọc tự chọn trong sách là tùy chọn của người đọc, không phải token.

### 1.3. Bỏ hẳn

- Remotion: `mathScale`, `modularScale`, `lineHeightRatio`; các theme `DARK_THEME`, `LIGHT_THEME`, `ACADEMIC_PAPER_THEME`, `HIGH_CONTRAST_THEME`, `CHALKBOARD_THEME`.
- SlideKit: `legacyStyle`; các mã `academic-editorial`, `obsidian-kinetic`, `blueprint-studio`; thuộc tính `surface` của primitives và bản Blueprint sáng.
- MDX-Book: `BOOK_THEME_PALETTES` (`classic`, `modern`, `notebook`), `CLASSIC_THEMES`.

## 2. Hình chuyên ngành

Hồ sơ `DomainVisualProfile<TProps>` có đúng 9 phần. `TProps` chỉ gồm dữ liệu của hình; thuộc tính khung chung (`theme`, `medium`, `progress`…) nằm ở `DomainVisualBaseProps`.

Mỗi hình ở `domain-visuals/src/<môn>/<tên>/`. Ví dụ với `variation-table`:

| Phần hồ sơ | Tệp | Nội dung |
| --- | --- | --- |
| 1. `identity` | `catalog.ts` | Định danh, tên, môn, chủ đề, mục đích |
| 2. `props` | `types.ts` và `catalog.ts` | `types.ts` khai `VariationTableData` (là `TProps`) và `VariationTableViewProps extends DomainVisualBaseProps, VariationTableData`; `catalog.ts` mô tả từng trường |
| 3. `validate` | `schema.ts` | Hàm `validateVariationTable`, thay danh sách `DomainFieldSpec` |
| 4. `rules` | `schema.ts` | Mảng `variationTableRules` |
| 5. `compute` | `catalog.ts` | Gói `fast*` và đại lượng được cấp |
| 6. `samples` | `catalog.ts` | Ba bộ dữ liệu mẫu |
| 7. `reveal` | `catalog.ts` | Tên phần ở bốn mốc; `view.tsx` gắn đúng tên đó vào `data-part` |
| 8. `describe` | `describe.ts` (tệp mới) | Hàm sinh mô tả; cả `view.tsx` và `catalog.ts` cùng dùng |
| 9. `usage` | `catalog.ts` | MDX và JSX cho ba studio |

- `catalog.ts` ráp đủ 9 phần và xuất `variationTableProfile`. Tệp này, `schema.ts` và `describe.ts` không nhập React, để công cụ đọc được mà không cần vẽ.
- `view.tsx` gọi `checkDomainVisualData` trước khi vẽ. Dữ liệu sai thì hiện thông báo nêu trường sai.
- `index.ts` xuất view, kiểu và hồ sơ.
- `DomainCatalogItem` và `DomainFieldSpec` bỏ khi đủ 48 hồ sơ. `domainLabelVi` cũng bỏ vì `DOMAIN_SUBJECTS` đã có tên môn; hiện hai môn mang tên khác danh mục mới ("Thống kê & Biểu đồ" cùng "Biểu đồ & Thống kê", và "Lập trình & Thuật toán").
- Tên hình ở studio: `VariationTableView` → `VideoVariationTable`, `SlideVariationTable`, `BookVariationTable`.

### 2.1. Mô tả thuộc tính

Mỗi thuộc tính có `descriptionVi`, `validVi`, `type`, `required` và `unit` nếu là đại lượng có đơn vị. Mục con là đối tượng thì mô tả tiếp trong `fields`; cây lặp lại chính nó thì ghi `fields: 'recursive'`.

- `required` phải khớp kiểu dữ liệu, nếu không mã không biên dịch.
- Thuộc tính kiểu `unknown` hoặc `any`, ở bất kỳ tầng nào, đều không khai báo được.
- Dữ liệu mẫu có thuộc tính chưa mô tả, hoặc thiếu thuộc tính bắt buộc, thì hồ sơ không đạt.
- `validate` dùng `expectKnownKeys` để từ chối tên lạ. Nhờ vậy ghi `label` thay cho `weight` là báo lỗi, không mất chữ trong im lặng.

### 2.2. Quy tắc khoa học

| Cách kiểm | Dùng khi | Công cụ có sẵn |
| --- | --- | --- |
| `check(data)` | Sai nằm trong dữ liệu | `checkSigns`, `checkPlotSeries` |
| `checkDrawing(drawing, data)` | Sai chỉ thấy trên hình: vectơ vẽ lệch góc, nhãn đặt nhầm chỗ | `checkDrawnFigure` |

- **Bảng xét dấu:** khai biểu thức bằng các nhân tử đa thức, `{ factors: [{ coefficients: [1, -1] }, { coefficients: [1, 2], inDenominator: true }] }` là `(x − 1)/(x + 2)`. `checkSigns` tính lại dấu trên từng khoảng và tại từng mốc, kể cả khi thiếu một nghiệm. Biểu thức không phải đa thức thì tính dấu bằng `fastcalc`.
- **Đường trên đồ thị:** mỗi chuỗi ghi `kind`. `curve` là hàm trơn, cần từ 24 điểm. `data` là số đo hoặc đường gấp khúc như `y = |x|`, không đặt mức tối thiểu và vẽ bằng đoạn thẳng.
- **Hình đã vẽ:** cổng kiểm đo khung bao và đoạn thẳng của các phần tử có `data-part` rồi truyền `DrawnFigure` vào `checkDrawnFigure`. Hàm này tự kiểm mọi nhãn nằm trong khung, sau đó chạy `checkDrawing` của hình. Giản đồ pha phải có `checkDrawing` so góc vẽ với góc trong dữ liệu.

### 2.3. Hình trong sách

Trình biên dịch sách chỉ nhận thẻ có trong danh sách, không nhận `import` hay biểu thức `{…}`. Tác giả nhúng hình bằng `DomainFigure`, với `component` là định danh gốc (không có tiền tố studio):

```mdx
<DomainFigure domain="math" component="VariationTableView" data='{"xValues":["-∞","1","+∞"],"derivativeSigns":["-","0","+"],"yValues":["+∞","0","+∞"]}' alt="Bảng biến thiên" />
```

Hình lấy dữ liệu từ gói tính toán thì thay `data` bằng `engine` và `src` trỏ tới tệp `*.fig.ts`. `usage.book.mdx` phải viết theo dạng này; `usage.book.jsx` dùng `BookVariationTable`.

## 3. Template

### 3.1. Quy ước chung

**Trường**

- Bốn phần chung chỉ có một tên: `eyebrow`, `title` (bắt buộc), `subtitle`, `footer`.
- Video và Sách giữ `highlights`, `caption`, `style`, `children`. Sách thêm `anchorId` (bắt buộc).
- Slide thêm `theme`, `sectionCode` (góc trên), `sectionTag` (chân slide), `source` (nguồn trích dẫn ở chân slide) và `headings`.
- `headings` đổi nhãn từng khối, thay cho các thuộc tính rời như `objectivesHeading`, `specTitle`.
- `required` khai riêng từng studio và chỉ gồm thứ studio đó đang có. Trường bắt buộc mà thiếu, rỗng hoặc bằng `false` là lỗi; template không tự thay bằng dữ liệu mẫu.
- Thuộc tính đặc thù của một studio có lý do trong `TEMPLATE_NATIVE_REASONS`.
- **Tên dành sẵn** (`TEMPLATE_RESERVED_FIELDS`) không phải việc phải làm và không mô tả trong hồ sơ. Chúng chỉ giữ chỗ: sau này studio nào thêm nội dung đó thì phải dùng đúng tên này. Truyền vào lúc này là lỗi.

**Chữ và công thức**

- Trường chữ nhận chữ thường, xen công thức `$…$` và từ nhấn `==…==`. Lệnh LaTeX nằm ngoài `$…$` là lỗi.
- Trường có đuôi `Latex`, và `latex`, chỉ chứa mã LaTeX, không có dấu `$`. Chữ thường đặt trong `\text{…}`; dấu `%` viết `\%`, vì KaTeX coi `%` là chú thích và nuốt phần sau.
- `latex` là cả công thức của mục. `symbolLatex` là đúng một ký hiệu đang được giải thích.

**Mục con**

- Mục nội dung cần `title` hoặc `detail`, không cần cả hai. Dữ liệu cũ vốn là một chuỗi thì giữ một chuỗi: `objectives: ['Phát biểu được định nghĩa']`.
- Bước lập luận cần ít nhất một trong `title`, `latex`, `detail`, hoặc viết thành một chuỗi.
- `label` của số liệu và của chuỗi biểu đồ được bỏ khi chỉ có một mục; từ hai mục trở lên thì bắt buộc.
- Tên cũ → mới: `label`, `name`, `heading` → `title`; `description`, `summary`, `body`, `note`, `reason`, `explanation` → `detail`; `index`, `code`, `tag`, `stage`, `meta` → `badge`; `highlight`, `highlighted`, `active`, `accent` → `emphasis`; `formula`, `expression` → `latex`; `symbol` → `symbolLatex`; `colorIndex` → `seriesIndex`.
- `colorRole` → `tone`: `accent` → `info`, `positive` → `success`, `negative` → `danger`; `warning`, `neutral` giữ nguyên.
- `id` chỉ dùng làm khóa React thì bỏ; giữ ở nơi có tham chiếu như `nodes`, `atoms`, `formulaTerms`.

**Ba tên dễ nhầm**

| Tên | Nghĩa |
| --- | --- |
| `insight` | Điều nhìn ra được từ một hình hoặc bộ số liệu |
| `conclusion` | Điều chứng minh hoặc đo được sau một chuỗi bước |
| `verdict` | Nên chọn phương án nào; chỉ dùng khi so sánh |

`keyPoints` luôn là danh sách số liệu có tên và giá trị. Các điểm đánh dấu trên đồ thị là `plot.points`.

**Sức chứa và mẫu**

- `capacity` khai cho `title`, `subtitle` và mọi trường có chữ, kể cả trường tùy chọn. Danh sách khai cả `items` lẫn `characters`; `code` khai `lines`. Công thức và hình tự co nên không khai.
- Mẫu `longest` có đủ trường tùy chọn và nằm trong 20% cuối của mỗi khoảng sức chứa; `shortest` nằm trong 20% đầu. Danh sách có khoảng hẹp (dưới 6 mức) phải chạm đúng hai đầu. Ba mẫu không được giống nhau.
- `rules.steps` của slide là một số, hoặc một hàm nhận props khi số bước theo dữ liệu: `steps: ({ proofSteps }) => proofSteps.length`.

**Cách dùng thật hiện nay**

| Studio | JSX/TSX | MDX |
| --- | --- | --- |
| Video | Kịch bản là tệp TypeScript, dùng component trực tiếp | Không có trình biên dịch MDX cho cảnh; `docs.mdx` là đoạn `import` kèm JSX để chép |
| Slide | Có | Có, template đăng ký trong `mdx-components.tsx` |
| Sách | Có, `Book*Section` dùng trong TSX | Không: `Book*Section` không có trong danh sách thẻ nên trình biên dịch báo lỗi. Hồ sơ template sách chỉ có `docs.jsx` |

Đợt này không đổi cú pháp MDX.

**Kiểu gốc Video.** Giữ mọi thuộc tính có tác dụng nhìn thấy:

| Thuộc tính cũ | Mới | Ghi chú |
| --- | --- | --- |
| `highlights`, `caption`, `footer`, `showProgressBar`, `maxItems`, `chromeVariant`, `density`, `opticalCenterLift`, `delayFrames`, `staggerFrames`, `style`, `children` | giữ nguyên | |
| `surfaceMode` | giữ `read`, `operate`, `persuade` | `experience` gộp vào `read`: hai giá trị chạy cùng một nhánh mã |
| `archetype="editorial-hero"` | `headerAlign="center"` | Giá trị duy nhất làm đổi hình |
| `archetype` với năm giá trị còn lại | bỏ | Chỉ ghi vào thuộc tính `data-*` cho script kiểm; script đọc `profile.layout` thay thế |
| `showDevMeta` | bỏ | Chỉ hiện mã nhóm cho nhà phát triển |
| – | `holdFrames` | Mới, theo mục 6.4 của guide-008 |

**Slide đổi tên ở mọi template:** `kicker` → `eyebrow`; `sourceCitation` → `source`; `footerNote`, `referenceNote`, `referenceText` → `footer`. `sectionCode` và `sectionTag` giữ nguyên vì hiện ở chỗ khác.

### 3.2. Từng template

"Đổi tên" ghi nơi nội dung chuyển tới. "Chuyển đổi giá trị" ghi chỗ phải sửa cả dữ liệu; ô trống nghĩa là giữ nguyên giá trị. "Bỏ" chỉ gồm thuộc tính trùng hoặc chết, kèm chứng cứ. "Tên dành sẵn" không phải việc của đợt này.

#### 1. Mở đầu bài học (`lesson-intro`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `objectives` | – | – | `lessonNumber`, `courseLabel`, `instructor`, `objectives`, `durationLabel` | – |
| Slide | `objectives` | `seriesLabel` → `eyebrow`; `highlightKeyword` → `title`, dùng `==từ==`; `objectivesHeading` → `headings.objectives`; `duration` → `durationLabel`; `course` → `courseLabel` | `objectives[].description` → `detail` | `lessonNumber`, `subject`, `level`, `title`, `subtitle`, `objectives`, `instructor`, `theme` | `moduleCode`, `specCode` (trùng `seriesLabel`: mã viết `seriesLabel ?? moduleCode ?? specCode`); `trackLabel` (trùng `subject`: mã viết `subject ?? trackLabel`) |
| Sách | `objectives` | `summary` → `lead` | – | `courseLabel`, `instructor`, `durationLabel`, `objectives` | – |

Tên dành sẵn: Sách `lessonNumber`.

#### 2. Lộ trình & Mục tiêu (`agenda-roadmap`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `agenda` | `steps` → `agenda`; `durations` → `agenda[].durationLabel` | `steps`, `durations` ghép theo chỉ số thành từng mục | – | – |
| Slide | `agenda` | `kicker` → `eyebrow`; `totalDuration` → `durationLabel`; `items` → `agenda`; `footerNote` → `footer` | `index` → `badge`, `description` → `detail`, `duration` → `durationLabel` | `title`, `subtitle`, `theme` | – |
| Sách | `agenda` | `steps` → `agenda` | – | – | – |

Tên dành sẵn: Video `durationLabel`; Sách `durationLabel`.

#### 3. Phân tách chương mục (`section-divider`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `sectionNumber` | – | – | `sectionNumber`, `lead` | – |
| Slide | `sectionNumber` | `partLabel` → `eyebrow`; `deckTitle` → `courseLabel`; `durationHint` → `durationLabel` | – | `sectionNumber`, `title`, `lead`, `theme` | – |
| Sách | `sectionNumber` | – | – | `sectionNumber`, `lead` | – |

Tên dành sẵn: Video `durationLabel`; Sách `durationLabel`.

#### 4. Tình huống dẫn nhập (`narrative-hook`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `question` | `hookQuestion` → `question`; `statValue` → `statistic.value`; `statLabel` → `statistic.label` | `statValue` là chữ, giữ nguyên cả dấu và đơn vị | – | – |
| Slide | `question` | `headlineLead`, `headlineTail` → `title`; `headlineHighlight` → `title`, dùng `==từ==`; `paradoxStatement` → `lead`; `centralQuestion` → `question`; `statValue` → `statistic.value`; `statUnit` → `statistic.unit`; `statCaption` → `statistic.label`; `sourceCitation` → `source` | ba phần tiêu đề ghép thành một chuỗi: `đầu ==nhấn== cuối` | `eyebrow`, `sectionCode`, `sectionTag`, `theme` | – |
| Sách | `question` | `hookQuestion` → `question`; `statValue` → `statistic.value`; `statNote` → `statistic.detail` | – | – | – |

Tên dành sẵn: Video `lead`; Sách `lead`.

#### 5. Định nghĩa khái niệm (`concept-definition`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `statement` | `term` → `title`; `definition` → `statement`; `formulaText` → `formulaLatex` | `formulaText`, `notations[].symbol`: bỏ dấu `$`; `symbol` → `symbolLatex` | `notations`, `conditions`, `visual` | – |
| Slide | `statement` | `categoryLabel` → `eyebrow`; `termCode` → `sectionCode`; `formula` → `formulaLatex`; `boundaryCondition` → `conditions` | `boundaryCondition` (một chuỗi) → danh sách một phần tử | `title`, `statement`, `equationNumber`, `notations`, `theme` | – |
| Sách | `statement` | `term` → `title`; `definition` → `statement`; `formulaText` → `formulaLatex` | `formulaText`: bỏ dấu `$` nếu có | – | – |

Tên dành sẵn: Slide `visual`; Sách `notations`, `conditions`, `visual`, `equationNumber`.

#### 6. Trực giác & Tương đồng (`intuition-analogy`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `analogy`, `concept` | `formalModel` → `concept` | `mappings[].formal` → `mappings[].concept`; công thức vẫn nằm trong `$…$` | `analogy`, `mappings`, `visual` | – |
| Slide | `analogy`, `concept` | `kicker` → `eyebrow`; `analogyTitle` → `analogy.title`; `analogyDescription` → `analogy.detail`; `formalTitle` → `concept.title`; `formalDescription` → `concept.detail`; `formalFormula` → `formulaLatex`; `footerNote` → `footer` | `mappings[]` như bên | `title`, `mappings`, `theme` | – |
| Sách | `analogy`, `concept` | `formalModel` → `concept` | `formalModel` là LaTeX trần → bọc trong `$…$` | `analogy` | – |

Tên dành sẵn: Video `formulaLatex`; Slide `visual`; Sách `formulaLatex`, `mappings`, `visual`.

#### 7. Điểm nhấn cốt lõi (`key-takeaway-quote`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `quote` | `contextTag` → `context` | – | `quote`, `author`, `source`, `takeaways` | – |
| Slide | `quote` | `kicker` → `eyebrow`; `contextNote` → `context` | – | `quote`, `author`, `source`, `theme`; template này không có `title`, `subtitle` | – |
| Sách | `quote` | – | – | `quote`, `author`, `source` | – |

Tên dành sẵn: Slide `takeaways`; Sách `context`, `takeaways`.

#### 8. Định lý & Chứng minh (`theorem-proof`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `statement`, `proofSteps` | `proofSummary` → `lead`; `activeStepIndex` → `activeIndex` | – | `statement`, `proofSteps`, `proofMethod`, `corollaries`, `counterexample`, `visual` | – |
| Slide | `statement`, `proofSteps` | `theoremKind`, `theoremNumber` → `theoremLabel`; `theoremTitle` → `title`; `formula` → `formulaLatex`; `marginHeading` → `headings.marginNotes`; `sourceCitation` → `source` | `theoremKind` + `theoremNumber` ghép: "Định lý 2.1"; `marginNotes[].tag` → `badge` | `eyebrow`, `sectionCode`, `statement`, `proofSteps`, `marginNotes`, `fastGeoPreset`, `fastGeoStepIndex`, `sectionTag`, `theme` | – |
| Sách | `statement`, `proofSteps` | `proofSummary` → `lead` | – | `statement`, `proofSteps` | – |

Tên dành sẵn: Video `formulaLatex`, `theoremLabel`; Slide `lead`, `proofMethod`, `visual`; Sách `formulaLatex`, `theoremLabel`, `proofMethod`, `visual`, `marginNotes`.

#### 9. Hệ quả, Điều kiện & Phản ví dụ (`theorem-corollary-edge`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `statement`, `corollaries` | `theoremStatement` → `statement` | `corollaries[].statement` → `detail` | `conditions`, `corollaries`, `counterexample`, `visual` | – |
| Slide | `statement`, `corollaries` | `theoremTitle` → `title`; `sourceCitation` → `source` | như bên | `eyebrow`, `statement`, `conditions`, `corollaries`, `counterexample`, `sectionTag`, `theme` | – |
| Sách | `statement`, `corollaries` | `theoremStatement` → `statement` | như bên | `conditions`, `corollaries`, `counterexample` | – |

Tên dành sẵn: Video `formulaLatex`; Slide `formulaLatex`, `visual`; Sách `formulaLatex`, `visual`.

#### 10. Hệ tiên đề & Tính chất (`property-axioms`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `axioms` | `systemName` → `title`; `items` → `axioms` | `name` → `title`, `formula` → `latex`: bỏ dấu `$`, chữ thường đặt trong `\text{…}`; `note` → `detail` | `activeIndex` | – |
| Slide | `axioms` | `systemName` → `title`; `items` → `axioms`; `sourceCitation` → `source` | như bên | `eyebrow`, `sectionTag`, `theme` | – |
| Sách | `axioms` | `systemName` → `title`; `items` → `axioms` | như bên | – | – |

Tên dành sẵn: Video `statement`; Slide `statement`; Sách `statement`.

#### 11. So sánh đối chiếu (`split-comparison`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `left`, `right`, `rows` | `leftTitle` → `left.title`; `leftBody` → `left.detail`; `rightTitle` → `right.title`; `rightBody` → `right.detail` | – | `rows` | – |
| Slide | `left`, `right`, `rows` | `kicker` → `eyebrow`; `leftTitle` → `left.title`; `leftSubtitle` → `left.detail`; `rightTitle` → `right.title`; `rightSubtitle` → `right.detail`; `takeaway` → `verdict` | `leftValue`, `rightValue` → `left`, `right` | `title`, `rows`, `theme` | – |
| Sách | `left`, `right`, `rows` | `leftLabel` → `left.title`; `rightLabel` → `right.title` | nhãn là một chuỗi, giữ một chuỗi: `left: "BFS"` | `rows` | – |

Tên dành sẵn: Video `verdict`; Sách `verdict`.

#### 12. Lưới trụ cột (`pillar-grid`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `pillars` | – | `summary` → `detail` | `pillars` | – |
| Slide | `pillars` | `kicker` → `eyebrow`; `footerNote` → `footer` | `index` → `badge`, `description` → `detail` | `title`, `subtitle`, `pillars`, `theme` | – |
| Sách | `pillars` | – | – | `pillars` | – |

#### 13. Tiêu điểm trực quan (`visual-spotlight`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `annotations` | `focusLabel` → `figureCaption` | `annotations[].code` → `badge` | `annotations` | – |
| Slide | `annotations`; một trong `visual`, `diagramPreset`, `fastGeoPreset`, `fastCalcPreset` | `kicker` → `eyebrow`; `caption` → `figureCaption` | như bên | `title`, `figureNumber`, `diagramPreset`, `annotations`, `fastGeoPreset`, `fastCalcPreset`, `visual`, `theme` | – |
| Sách | `figureCaption` | `focusNote` → `figureCaption` | – | – | – |

Tên dành sẵn: Video `visual`; Sách `annotations`, `visual`, `figureNumber`.

#### 14. Dòng thời gian tiến hóa (`timeline-evolution`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `milestones` | – | `label` `"1936 · Turing"` tách tại dấu ` · `: `time`, `title`; `detail` giữ | `milestones` | – |
| Slide | `milestones` | `kicker` → `eyebrow`; `footerNote` → `footer` | `marker` → `time`; `summary` → `detail` | `title`, `subtitle`, `milestones`, `theme` | – |
| Sách | `milestones` | – | chuỗi giữ nguyên | `milestones` | – |

#### 15. Biểu đồ & Số liệu (`data-story-chart`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `chart` | `metricLabel` → `metrics[].label`; `metricValue` → `metrics[].value`; `bars` → `chart` | `metricLabel` + `metricValue` → `metrics` một phần tử; `bars[].label` → `chart.categories`, `bars[].value` → `chart.series[0].values`, không cần tên chuỗi | – | – |
| Slide | `insight`; một trong `chart`, `fastStatsValues`, `fastStatsCsv` | `chartTitle` → `chart.title`; `chartSubtitle` → `chart.subtitle`; `unit` → `chart.unit`; `categories` → `chart.categories`; `series` → `chart.series`; `baselineValue` → `chart.baseline.value`; `baselineLabel` → `chart.baseline.label`; `kpis` → `metrics`; `insightHeading` → `headings.insight`; `insightBody` → `insight`; `sourceCitation` → `source` | `kpis[]`: `value` dạng số → chữ, `caption` → `detail` | `eyebrow`, `sectionCode`, `title`, `fastStatsValues`, `fastStatsCsv`, `sectionTag`, `theme` | – |
| Sách | `insight` | `metricSummary` → `insight` | – | – | – |

Tên dành sẵn: Video `insight`, `visual`, `source`; Slide `visual`; Sách `chart`, `visual`, `metrics`, `source`.

#### 16. Quy trình & Khung phương pháp (`process-framework`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `stages` | – | – | `stages` | – |
| Slide | `stages` | `steps` → `stages`; `principleHeading` → `principle.title`; `principleBody` → `principle.detail`; `constraintHeading` → `limitation.title`; `constraintBody` → `limitation.detail`; `sourceCitation` → `source` | `steps[].meta` → `badge`; tiêu đề và nội dung của `principle`, `limitation` ghép thành một mục | `eyebrow`, `sectionCode`, `title`, `subtitle`, `sectionTag`, `theme` | – |
| Sách | `stages` | – | – | `stages` | – |

Tên dành sẵn: Video `principle`, `limitation`; Sách `principle`, `limitation`.

#### 17. Biến đổi từng bước (`step-derivation`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `steps` | – | – | `steps`, `conclusion` | – |
| Slide | `steps` | `kicker` → `eyebrow`; `problemPrompt` → `problem`; `initialFormula` → `givenLatex`; `referenceNote` → `footer` | `conclusion` là LaTeX trần → bọc `$…$`; `steps[].formula` → `latex` | `title`, `steps`, `conclusion`, `fastCalcExpression`, `theme` | – |
| Sách | `steps` | – | – | `steps`, `conclusion` | – |

Tên dành sẵn: Video `problem`, `givenLatex`; Sách `problem`, `givenLatex`.

#### 18. Giải thích mã nguồn (`code-walkthrough`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `code`, `language`, `codeNotes` | `notes` → `codeNotes` | – | `code`, `language` | – |
| Slide | `code`, `language`, `codeNotes` | `kicker` → `eyebrow`; `steps` → `codeNotes` | `steps[].explanation` → `detail` | `title`, `filename`, `language`, `code`, `complexityNote`, `theme` | – |
| Sách | `code` | – | – | `code` | – |

Tên dành sẵn: Video `filename`, `complexityNote`; Sách `language`, `codeNotes`, `filename`, `complexityNote`.

#### 19. Ví dụ minh họa có lời giải (`worked-example`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `problem`; một trong `steps`, `answer` | `solution` → `strategy` | `steps[].expr` → `latex`: chữ Unicode → LaTeX, `≈ 33.3%` → `\approx 33.3\%` | `problem`, `steps` | – |
| Slide | `problem`, `answer` | `kicker` → `eyebrow`; `problemStatement` → `problem`; `givenFormula` → `givenLatex`; `strategyTitle` → `strategy.title`; `strategySummary` → `strategy.detail`; `keyInsight` → `insight`; `finalAnswer` → `answer` | `finalAnswer` là LaTeX trần → bọc `$…$`; `steps[].expression` → `latex` | `title`, `steps`, `fastCalcExpression`, `theme` | – |
| Sách | `problem`, `steps` | `solution` → `steps` | `solution` là lời giải đầy đủ → `steps: [solution]`, không phải `answer`; có đáp số riêng thì mới ghi `answer` | `problem` | – |

Tên dành sẵn: Video `givenLatex`, `insight`, `visual`; Slide `visual`; Sách `answer`, `givenLatex`, `strategy`, `insight`, `visual`.

#### 20. Tổng kết & Checklist (`summary-checklist`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `checklist` | `items` → `checklist` | – | `nextAction` | – |
| Slide | `checklist` | `kicker` → `eyebrow`; `items` → `checklist`; `actionTitle` → `headings.nextAction`; `homeworkTask` → `nextAction`; `nextSession` → `nextLesson`; `readingReference` → `reading` | – | `title`, `theme` | – |
| Sách | `checklist` | `items` → `checklist` | – | – | – |

Tên dành sẵn: Video `nextLesson`, `reading`; Sách `nextAction`, `nextLesson`, `reading`.

#### 21. Kết thúc & Hỏi đáp (`closing-qa`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `questions` | `promptText` → `lead`; `speaker` → `instructor` | – | `questions` | – |
| Slide | `questions` | `closingThesis` → `title`; `closingNote` → `lead`; `questionsHeading` → `headings.questions`; `speakerName` → `instructor`; `speakerRole` → `instructorRole`; `contactInfo` → `contact`; `referenceText` → `footer` | `questions[].index` → `badge` | `eyebrow`, `sectionCode`, `questions`, `sectionTag`, `theme` | – |
| Sách | `questions` | `promptText` → `lead` | – | `questions` | – |

Tên dành sẵn: Video `instructorRole`, `contact`; Sách `instructor`, `instructorRole`, `contact`.

#### 22. Kiến trúc hệ thống (`system-architecture`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `layers` | `slaNotes` → `layers[].metric` | `slaNotes[i]` → `layers[i].metric`; tầng không có ghi chú thì bỏ `metric` | `layers` | – |
| Slide | `layers` | `canvasTitle` → `headings.nodes`; `layerLabels` → `layers`; `specTitle` → `headings.specs`; `specRows` → `specs`; `terminalTitle` → `headings.terminalEntries`; `sourceCitation` → `source` | `specRows[]`: `code` → `badge`, `parameter` → `label`, đơn vị `"—"` → bỏ; `nodes[]`: `label` → `title`, `subtitle` → `detail` | `eyebrow`, `sectionCode`, `title`, `nodes`, `edges`, `terminalEntries`, `sectionTag`, `theme` | – |
| Sách | `layers` | – | – | `layers` | – |

Tên dành sẵn: Video `specs`; Sách `specs`.

#### 23. Khảo sát hàm số (`function-analysis`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `formulaLatex` | `expression` → `formulaLatex`; `domain` → `domainLatex`; `extrema` → `keyPoints` | `expression`, `domain`: chữ Unicode → LaTeX (`x³/3` → `\frac{x^3}{3}`) | – | – |
| Slide | một trong `variationTable`, `plot`, `fastCalcExpression` | `formulaTitle` → `headings.formulaParts`; `equationTag` → `equationNumber`; `sourceCitation` → `source` | `plot.keyPoints` → `plot.points`; `formulaTerms[]`: `label` → `title`, `description` → `detail`, `colorIndex` → `seriesIndex` và cộng 1 (cũ đếm từ 0, mới từ 1 đến 6) | `eyebrow`, `sectionCode`, `title`, `subtitle`, `plot`, `fastCalcExpression`, `variationTable`, `formulaParts`, `formulaTerms`, `sectionTag`, `theme` | – |
| Sách | `formulaLatex` | `expression` → `formulaLatex` | `expression`: chữ Unicode → LaTeX | – | – |

Tên dành sẵn: Video `notations`, `variationTable`, `visual`; Slide `formulaLatex`, `domainLatex`, `keyPoints`, `notations`, `visual`; Sách `domainLatex`, `keyPoints`, `notations`, `variationTable`, `visual`.

#### 24. Phân tích lực Vật lý (`physics-force-diagram`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `quantities` | `forces` → `quantities`; `inclineDeg` → `forceDiagram.inclineAngleDeg` | `forces[]` giữ dạng chuỗi; `inclineDeg` không kèm vectơ, hình tự dựng bộ lực chuẩn | `maxItems` | – |
| Slide | `quantities`, `forceDiagram` | `diagramLabel` → `figureCaption`; `inclineAngleDeg` → `forceDiagram.inclineAngleDeg`; `bodyLabel` → `forceDiagram.bodyLabel`; `vectors` → `forceDiagram.vectors`; `equationTitle` → `headings.steps`; `equations` → `steps`; `sourceCitation` → `source` | `vectors[]`: `symbol` → `symbolLatex`, `label` giữ là tên lực, `colorRole` → `tone`; `quantities[]`: `symbol` → `symbolLatex`, `name` → `meaning`; `equations[]`: `lhs` + `operator` + `rhs` ghép thành `latex`, `reason` → `detail`, `highlight` → `emphasis` | `eyebrow`, `sectionCode`, `title`, `quantities`, `sectionTag`, `theme` | `useDomainVisual` (trùng: hai cách vẽ cùng `vectors` và `bodyLabel`; nay chỉ vẽ bằng hình chuyên ngành) |
| Sách | `quantities` | `forces` → `quantities` | `forces[]` giữ dạng chuỗi | – | – |

Tên dành sẵn: Video `visual`, `figureCaption`, `steps`, `conditions`; Slide `visual`, `conditions`; Sách `forceDiagram`, `visual`, `figureCaption`, `steps`, `conditions`.

#### 25. Thí nghiệm Vật lý (`physics-experiment-lab`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `measurements`, `conclusion` | `measurement` → `measurements`; `regressionNote` → `conclusion` | `measurement` (một chuỗi) → danh sách một phần tử | `hypothesis` | – |
| Slide | `conclusion`; một trong `scatterPlot`, `dataTable`, `circuit` | `apparatusSummary` → `apparatus`; `plotTitle` → `scatterPlot.title`; `plotSubtitle` → `scatterPlot.subtitle`; `xLabel` → `scatterPlot.xLabel`; `yLabel` → `scatterPlot.yLabel`; `xUnit` → `scatterPlot.xUnit`; `yUnit` → `scatterPlot.yUnit`; `points` → `scatterPlot.points`; `tableTitle` → `dataTable.title`; `columns` → `dataTable.columns`; `rows` → `dataTable.rows`; `conclusionHeading` → `headings.conclusion`; `conclusionBody` → `conclusion`; `sourceCitation` → `source` | điểm và hàng: `highlight` → `emphasis` | `eyebrow`, `sectionCode`, `title`, `circuit`, `sectionTag`, `theme` | – |
| Sách | `measurements` | `measurement` → `measurements` | `measurement` → danh sách một phần tử | – | – |

Tên dành sẵn: Video `visual`, `formulaLatex`, `apparatus`, `scatterPlot`, `dataTable`, `circuit`; Slide `visual`, `formulaLatex`, `hypothesis`, `measurements`; Sách `conclusion`, `visual`, `formulaLatex`, `hypothesis`, `apparatus`, `scatterPlot`, `dataTable`, `circuit`.

#### 26. Phản ứng & Năng lượng Hóa học (`chemistry-reaction`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `formulaLatex` | `equation` → `formulaLatex`; `enthalpy` → `enthalpyLatex`; `mechanismNote` → `mechanismSteps` | `equation`, `enthalpy`: chữ Unicode → LaTeX (dùng `\mathrm{…}`); `mechanismNote` → danh sách một phần tử | – | – |
| Slide | `formulaLatex`, `energyProfile` | `equationLatex` → `formulaLatex`; `conditionsLabel` → `conditions`; `energy` → `energyProfile`; `mechanismHeading` → `headings.mechanismSteps`; `sourceCitation` → `source` | `energy` mức tuyệt đối → Ea: xem [mục 3.3](#33-năng-lượng-hoạt-hóa); `conditionsLabel` tách tại dấu ` · ` thành danh sách; `mechanismSteps[].stage` → `badge` | `eyebrow`, `sectionCode`, `title`, `energyProfile`, `mechanismSteps`, `sectionTag`, `theme` | – |
| Sách | `formulaLatex` | `equation` → `formulaLatex` | `equation`: chữ Unicode → LaTeX | – | – |

Tên dành sẵn: Video `energyProfile`, `visual`, `conditions`; Slide `visual`, `enthalpyLatex`; Sách `energyProfile`, `visual`, `conditions`, `enthalpyLatex`, `mechanismSteps`.

#### 27. Cấu trúc phân tử & Bohr (`chemistry-molecular`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | `formulaLatex` | `formula` → `formulaLatex` | `"CO₂ (Carbon Dioxide · M = 44.01 g/mol)"` tách: `\mathrm{CO_2}` vào `formulaLatex`, tên chất vào `subtitle`, khối lượng mol vào `properties` | `geometry`, `properties` | – |
| Slide | `formulaLatex`; một trong `atoms`, `bohrAtom` | `iupacFormula` → `formulaLatex`; `geometryNote` → `geometry`; `specTitle` → `headings.properties`; `specRows` → `properties`; `polaritySummary` → `insight`; `sourceCitation` → `source` | `"C₂H₅OH · M = 46.07 g/mol"` tách: `\mathrm{C_2H_5OH}` vào `formulaLatex`, khối lượng mol vào `properties`; `atoms[].highlight` → `emphasis`; `specRows[]`: `code` → `badge`, `parameter` → `label` | `eyebrow`, `sectionCode`, `title`, `moleculeName`, `bohrAtom`, `atoms`, `bonds`, `sectionTag`, `theme` | – |
| Sách | `formulaLatex` | `formula` → `formulaLatex` | `formula`: phần công thức như bên, tên chất và khối lượng mol vào `subtitle` | – | – |

Tên dành sẵn: Video `atoms`, `bonds`, `bohrAtom`, `visual`, `moleculeName`, `insight`; Slide `visual`; Sách `atoms`, `bonds`, `bohrAtom`, `visual`, `moleculeName`, `geometry`, `properties`, `insight`.

#### 28. Vết thực thi thuật toán (`algorithm-trace`)

| Studio | Bắt buộc | Đổi tên | Chuyển đổi giá trị | Giữ nguyên | Bỏ |
| --- | --- | --- | --- | --- | --- |
| Video | – | `algorithm` → `title`; `complexity` → `timeComplexity, spaceComplexity` | `"Time O(log n) · Space O(1)"` tách: `O(log n)` và `O(1)` | `maxItems` | `values` (chết: khai báo ở `VideoAlgorithmTraceScene.tsx:15` nhưng không nơi nào đọc) |
| Slide | một trong `traceTable`, `frames`, `fastGraphDemo`, `fastGraphSource` | `sourceCitation` → `source` | `frames[]`: `codeLines` → `lines`, `explanation` → `detail`, `invariantNote` → `invariant`; `pointers[].tone`: `accent` → `info`, `positive` → `success` | `eyebrow`, `sectionCode`, `title`, `filename`, `language`, `code`, `targetLabel`, `timeComplexity`, `spaceComplexity`, `frames`, `fastGraphDemo`, `fastGraphSource`, `fastGraphTarget`, `traceTable`, `sectionTag`, `theme` | – |
| Sách | – | `algorithm` → `title` | – | – | – |

Tên dành sẵn: Video `traceTable`, `visual`, `lead`, `invariant`; Slide `visual`, `lead`, `invariant`; Sách `traceTable`, `visual`, `lead`, `timeComplexity`, `spaceComplexity`, `invariant`, `code`, `language`, `filename`.

### 3.3. Năng lượng hoạt hóa

`energyProfile.activationEnergy` là Ea, tính từ mức **chất đầu**. Đỉnh nằm ở `reactantsEnergy + activationEnergy`. Slide hiện truyền mức tuyệt đối của đỉnh nên phải trừ mức chất đầu:

| Slide hiện nay (`energy`) | `energyProfile` mới |
| --- | --- |
| `reactantsEnergy: 75` | `reactantsEnergy: 75` |
| `activationEnergy: 158` | `activationEnergy: 83` (158 − 75) |
| `catalyzedActivationEnergy: 122` | `catalyzedActivationEnergy: 47` (122 − 75) |
| `productsEnergy: 22` | `productsEnergy: 22` |
| `eaLabel: 'Ea = 83 kJ/mol'` | `activationLabel: 'Ea = 83 kJ/mol'` |

`checkTemplateProps` báo lỗi khi số trong `activationLabel` khác `activationEnergy`, hoặc khi đỉnh thấp hơn sản phẩm.

**Việc cho gói D7:** `domain-visuals/src/chemistry/energy-profile/view.tsx`, dòng 37, đang đặt đỉnh ở `Math.max(reactantsEnergy, productsEnergy) + activationEnergy`. Phải là `reactantsEnergy + activationEnergy`, nếu không mọi phản ứng thu nhiệt có đỉnh cao hơn thật.

## 4. Layouts

Tên component giữ nguyên, chỉ đổi tên vùng. Tên vùng lấy đúng bảng ở mục 7 của guide-008. Ở `split`, `primary` là vùng đứng trước (bên trái, hoặc bên trên khi xếp dọc), `secondary` là vùng đứng sau; hai tên này không nói vùng nào quan trọng hơn. Đây chỉ là đổi tên, vị trí hai vùng giữ nguyên.

| Nhóm | Vùng | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- | --- |
| `shell` | `header`, `children`, `footer` | `VideoFrame` (`kicker`, `title`, `subtitle`, `headerRight` → `header`; `footerLeft`, `footerRight` → `footer`) | `SlideLayoutShell` (`kicker` vào `header`) | `BookSectionShell` (`kicker`, `title`, `subtitle` → `header`) |
| `split` | `primary`, `secondary`, `ratio` | `SplitFrame` (`left` → `primary`, `right` → `secondary`, `ratioPreset` → `ratio`; `ratio` dạng `[số, số]` giữ nguyên) | `SplitSlideLayout` (`left`, `right` như bên; `ratio` `"60-40"` → `[60, 40]`) | `SplitBlockLayout` (`left`, `right` như bên) |
| `grid` | `items`, `columns` | `BentoGridFrame` | `GridSlideLayout` (`children` → `items`) | `GridBlockLayout` (`children` → `items`) |
| `comparison` | `left`, `right`, `others`, `verdict` | `ComparisonFrame` (`columns` → `left`, `right`, `others`; `footer` → `verdict`) | `ComparisonSlideLayout` (`columns` như bên) | `ComparisonBlockLayout` (`columns` như bên) |
| `focus` | `focus`, `aside` | `FocusInsetFrame` (`primary` → `focus`, `inset` → `aside`) | `FocusSlideLayout` (`primary` → `focus`, `secondary` → `aside`) | `FocusBlockLayout` (như bên) |

Ở Remotion, `marginaliaSide` → `side`, `marginaliaRatio` → `ratio`, `inset…` → `aside…`, `leftAlign`/`rightAlign` → `primaryAlign`/`secondaryAlign`, `surface` và `defaultSurface` → `columnSurface` và `itemSurface`, `animate…` → `animate`. Chỉ bỏ `accentColor` (ghi đè màu) và `delaySec`, `durationSec` (trùng bản tính bằng khung hình). Các tham số khác của từng studio được giữ, liệt kê cùng lý do trong `LAYOUT_NATIVE_PROPS`.

Sân khấu YouTube, khung chữ dưới (`VideoLowerThird`) và nhãn bước (`VideoStepBadge`) của Remotion không phải layout; app hiển thị chúng ở nhóm đặc thù.

## 5. Primitives

### 5.1. 18 khối lõi

Tên component là tiền tố studio cộng tên gốc: `VideoCallout`, `SlideCallout`, `BookCallout`. Mọi khối nhận thêm `className` và `style`.

| # | Tên gốc | Tên hiển thị | Bắt buộc | Tùy chọn |
| ---: | --- | --- | --- | --- |
| 1 | `RichMathText` | Văn bản kèm công thức | `content` | `align` |
| 2 | `ScientificNumber` | Số khoa học | `value` | `title`, `caption`, `mode`, `decimals`, `exponent`, `uncertainty`, `rangeEnd`, `unit` |
| 3 | `AnnotatedEquation` | Công thức có chú thích | `latex`, `annotations` | `title`, `caption` |
| 4 | `EquationDerivation` | Biến đổi công thức | `steps` | `title`, `caption` |
| 5 | `TimelineRail` | Dòng thời gian | `items` | `title`, `caption`, `orientation` |
| 6 | `ProcessChevronFlow` | Quy trình nối tiếp | `steps` | `title`, `caption`, `orientation` |
| 7 | `CycleRadialDiagram` | Chu trình | `nodes` | `title`, `caption`, `centerLabel` |
| 8 | `HierarchyTreeGraph` | Cây phân cấp | `root` | `title`, `caption` |
| 9 | `MatrixQuadrant2x2` | Ma trận 2×2 | `quadrants` | `title`, `caption`, `xAxisLabel`, `yAxisLabel` |
| 10 | `VennOverlapDiagram` | Biểu đồ Venn | `sets` | `title`, `caption`, `intersectionLabel` |
| 11 | `ConnectorAnnotation` | Mũi tên chú thích | `from`, `to` | `title`, `width`, `height`, `tone` |
| 12 | `Callout` | Hộp ghi chú | `children` | `title`, `tone` |
| 13 | `QuoteBlock` | Trích dẫn | `quote` | `author`, `source` |
| 14 | `SectionHeader` | Tiêu đề mục | `title` | `eyebrow`, `subtitle`, `badge`, `align` |
| 15 | `BeforeAfterCompare` | So sánh trước và sau | `before`, `after` | `title`, `caption`, `beforeLabel`, `afterLabel` |
| 16 | `CodeBlock` | Khối mã nguồn | `code` | `title`, `caption`, `language`, `highlightLines`, `showLineNumbers` |
| 17 | `MediaFrame` | Khung ảnh và phim | `src` + `alt`, hoặc `children` | `title`, `caption`, `src`, `alt`, `children`, `source`, `aspectRatio`, `fit` |
| 18 | `SurfaceCard` | Thẻ nội dung | `children` | `title`, `variant`, `tone` |

Thuộc tính về nhịp được thêm: Video `delayFrames`, `durationFrames`, `staggerFrames`, `animate`; Slide `stepSync`, `activeStep`, `printMode`, `morphId`; Sách không có.

### 5.2. Thuộc tính đặc thù của khối lõi

Mỗi studio giữ khả năng riêng của mình. Kiểu nằm ở `PrimitiveNativePropsMap`, lý do ở `PRIMITIVE_NATIVE_PROPS`.

| Studio | Khối | Thuộc tính |
| --- | --- | --- |
| Video | `RichMathText` | `textSize`, `lineHeight`, `animation` |
| Video | `ScientificNumber` | `textSize`, `from`, `uncertaintyFrom`, `easing` |
| Video | `AnnotatedEquation` | `textSize`, `annotations` |
| Video | `EquationDerivation` | `textSize` |
| Video | `CycleRadialDiagram` | `size` |
| Video | `VennOverlapDiagram` | `width`, `height` |
| Video | `Callout` | `variant`, `showIcon` |
| Video | `SectionHeader` | `textSize`, `showAccentRule` |
| Video | `CodeBlock` | `textSize` |
| Video | `SurfaceCard` | `material`, `elevation`, `radius`, `padding`, `intensity`, `quality`, `rimLight`, `rimIntensity`, `frostNoiseOpacity`, `sheen`, `sheenMode` |
| Slide | `RichMathText` | `textSize`, `lineHeight` |
| Slide | `EquationDerivation` | `revealMode`, `showStepIndex` |
| Slide | `CycleRadialDiagram` | `centerDetail` |
| Slide | `HierarchyTreeGraph` | `edgeStyle` |
| Slide | `MatrixQuadrant2x2` | `points` |
| Slide | `VennOverlapDiagram` | `intersectionDetail` |
| Slide | `ConnectorAnnotation` | `shape`, `labelPosition`, `arrowEnd`, `dotStart`, `step`, `children` |
| Slide | `Callout` | `reference` |
| Slide | `QuoteBlock` | `align` |
| Slide | `BeforeAfterCompare` | `initialPosition` |
| Slide | `CodeBlock` | `stepHighlightMap`, `startLine`, `dimInactiveLines`, `enableSpotlight`, `syntaxHighlight`, `headerClassName`, `highlightLineClassName` |
| Slide | `MediaFrame` | `shape`, `zoom` |
| Slide | `SurfaceCard` | `material`, `sheen`, `meta` |
| Sách | `CycleRadialDiagram` | `size` |
| Sách | `VennOverlapDiagram` | `width`, `height` |
| Sách | `SectionHeader` | `showAccentRule` |
| Sách | `MediaFrame` | `eager` |
| Sách | `SurfaceCard` | `radius`, `padding` |

### 5.3. Tên cũ và tên mới

Mục con ở mọi khối: `label` → `title`; `description`, `subtitle`, `reason` → `detail`; `phase`, `meta` → `badge`; `highlighted`, `highlight`, `active`, `accent` → `emphasis`. `latex` của khối là cả công thức, `symbolLatex` của mục là đúng một ký hiệu trong đó. Ở mọi khối, `subtitle` → `caption` (trừ `SectionHeader`), `fontSize` → `textSize`, `borderRadius` → `radius` theo bậc của theme.

| Khối | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- |
| `ScientificNumber` | `to` → `value`; `uncertaintyTo` → `uncertainty` | `label` → `title` | `label` → `title`; giá trị dạng chữ → số kèm `decimals` |
| `AnnotatedEquation` | mục: `label`, `sublabel` → `meaning`, `unit`; `symbolLatex` tùy chọn, bỏ trống khi chú thích chỉ đặt theo `offsetPercent`; `color` → `seriesIndex` | mục: `symbol` → `symbolLatex` | như SlideKit |
| `EquationDerivation` | giữ | `lhs`, `operator`, `rhs` → `latex` có `&=` | giữ |
| `TimelineRail` | giữ | `milestones` → `items`, `date` → `time` | giữ |
| `CycleRadialDiagram` | giữ | `stages` → `nodes`, `centerSubtitle` → `centerDetail` | giữ |
| `MatrixQuadrant2x2` | giữ | `xAxis`, `yAxis` → `xAxisLabel`, `yAxisLabel`; ô chữ → mục có `title`; `items` → `points` | giữ |
| `ConnectorAnnotation` | `label` → `title` | mỗi mục của `annotations` thành một khối; `kind` → `shape` | `label` → `title` |
| `Callout` | `CalloutBox`; `label` → `title`; `wipeDurationFrames` → `durationFrames`; `width` → `style` | `CalloutBox`; `kind` → `tone` | `BookCallout` |
| `QuoteBlock` | làm mới | `QuotePullBlock` | `BookQuotePullBlock` |
| `SectionHeader` | `kicker` → `eyebrow`, `stepBadge` → `badge` | làm mới | như Remotion |
| `BeforeAfterCompare` | làm mới | giữ | giữ |
| `CodeBlock` | `CodeSnippet` | `filename` → `title` | `CodeView` vẫn là lớp nối với trình biên dịch, bên trong dùng `BookCodeBlock` |
| `MediaFrame` | giữ | `MediaMaskFrame`; `credit` → `source` | `BookImage` là lớp nối: `image`, `lessonId`, `assetUrl` → `src` |
| `SurfaceCard` | `GlassSurface`; `variant` `glass` → `material`, `solid` → `surface` | `LiquidGlassPanel`; `shimmer` → `sheen`, `depth` → `variant` | `BookSurfaceCard`; `paper` → `surface`, `muted` → `elevated`, `bordered` → `outline`, `accent` → `tone="info"` |

Các thuộc tính bỏ ở khối lõi, kèm chứng cứ:

| Bỏ | Ở đâu | Chứng cứ |
| --- | --- | --- |
| `color`, `accentColor`, `backgroundColor`, `borderColor`, `highlightColor`, `mathColor`, `spotlightAccentColor`, `syntaxTheme`; `color` của từng mục | Remotion, SlideKit | Ghi đè màu tùy ý; theme, `tone` và màu chuỗi lo |
| `surface` | SlideKit, mọi khối | Chọn bảng màu và phông riêng cho một khối; theme của slide lo |
| `delaySec`, `durationSec`, `wipeDurationSec` | Remotion | Trùng `delayFrames`, `durationFrames`: chỉ được đọc khi thiếu số khung hình, rồi nhân với `fps` |
| `staticBehavior` | Remotion | Trùng cài đặt chung: mã viết `staticBehavior ?? capabilities.staticBehavior` |
| `disabled` | Remotion | Ở `ScientificNumber` trùng `animate={false}`; ở `GlassSurface` chỉ trả về nội dung trong hộp trơn, tương đương không bọc |
| `seed` | Remotion, `GlassSurface` | Chết: khối không đọc, hạt nhiễu dùng số cố định `seed={7}` |

### 5.4. Sắc thái

| `tone` | Remotion | SlideKit (`kind`) | MDX-Book |
| --- | --- | --- | --- |
| `neutral` | – | `note` | `note` |
| `info` | `info`, `theorem` | `definition`, `insight` | `important` |
| `success` | `success`, `tip` | `intuition` | `tip` |
| `warning` | `warning` | `warning` | `warning` |
| `danger` | `danger` | – | – |

Tên gọi riêng ("Định lý", "Trực giác", "Mẹo") chuyển vào `title`.

### 5.5. Khối đặc thù

Lý do của từng khối nằm ở `NATIVE_PRIMITIVES`; tên cũng thêm tiền tố studio.

**Video (34):** `TitleCard`, `Heading`, `Kicker`, `Body`, `Caption`, `KineticText`, `AnimatedNumber`, `KaraokeCaption`, `RotatingText`, `TimecodeCounter`, `EquationSweep`, `BulletRevealList`, `InlineEmphasisText`, `FloatingNotice`, `SpeechBubble`, `TopicPillBar`, `LeaderCallout`, `HighlighterSweep`, `SpotlightMask`, `PulseWave`, `MotionBlurTrail`, `CameraRig`, `DepthParallaxStack`, `TiltCard3D`, `ShimmerSheen`, `CompositeBackdrop`, `BlueprintGridBackdrop`, `DotGridBackdrop`, `AuroraMeshBackdrop`, `ConstellationBackdrop`, `ContourWaveBackdrop`, `ParticleField`, `AtmosphericVignette`, `FilmGrainOverlay`.

**Slide (17):** `StepItem`, `MotionBlock`, `KineticText`, `SvgPathDraw`, `MotionPathTrack`, `FocusSpotlightLens`, `SumiInkAnnotation`, `MathBlock`, `LiveFormulaInspector`, `TheoremCard`, `SpecSheet`, `MarginaliaLayout`, `BentoShowcaseGrid`, `ArchitectureNodeCanvas`, `DiagramFrame`, `DeviceMockupFrame`, `FootnoteReferenceBar`.

**Sách (6):** `FootnoteBar`, `TopicPillBar`, `AudioView`, `VideoView`, `VideoPlayer`, `SimulationView`.

- SlideKit đổi tên gốc: `BlueprintSpecSheet` → `SpecSheet`, `EditorialTheoremCard` → `TheoremCard`.
- Phần con, không phải khối riêng: `LeaderCalloutGroup` (của `LeaderCallout`), `ParallaxLayer` (của `DepthParallaxStack`).
- Hạ tầng nội bộ, không hiển thị trong app: `Latex`, `SvgLatex`, `CalloutToneIcon`, `AnimationOverlayLayer`, `OdometerRollContent`.

## 6. Danh mục hiển thị

- Thanh bên: Chuyển studio · Tìm nhanh · Tổng quan · Ví dụ · Mẫu dựng sẵn · Hình chuyên ngành · Khối cơ bản · Bố cục · Tính toán · Phòng thử nghiệm · Chế độ phát triển.
- Nhóm template: Mở đầu · Lý thuyết · Phân tích · Luyện tập · Chuyên ngành. Tên 28 template lấy từ `CANONICAL_TEMPLATE_PURPOSES`.
- Môn: Toán học · Thống kê · Vật lý · Hóa học · Lập trình.
- Nhóm khối cơ bản: Chữ và công thức · Sơ đồ · Nhấn mạnh · Vật chứa · Đặc thù.

## 7. Quyết định cần phản biện

1. **Hai bậc chữ thay vì ba.** `textMuted` gộp vào `textSecondary`, vì bậc thứ ba thường không đạt tương phản 4.5:1.
2. **Nền sepia và nền đêm của sách** nằm trong `ThemeSource` dưới dạng phần chênh so với `paper` hoặc `screen`, tức là nhiều hơn "hai bản" ghi trong guide-008.
3. **Một bộ phông cho mỗi theme ở cả ba studio.** Sách hiện dùng phông khác slide và video, nên bản sách sẽ đổi diện mạo.
4. **Cỡ chữ và góc theo bậc.** `fontSize` và `borderRadius` nhập số tùy ý đổi thành `textSize` và `radius` theo tên bậc của theme.
5. **`split` đổi `left`, `right` thành `primary`, `secondary`** theo guide-008. Có 98 tệp ví dụ Remotion dùng `SplitFrame`.
6. **Khối đặc thù cũng mang tiền tố studio.** `TitleCard` được 104 ví dụ dùng.
7. **`visual` nhận mọi `ReactNode`.** Kiểu dữ liệu không ép được đó là hình chuyên ngành; cổng kiểm phải làm việc này.

8. **Kiểm chữ thường trong LaTeX theo độ dài.** Ba chữ cái thường liền nhau nằm ngoài `\text{…}` bị coi là chữ, trừ chuỗi biến liên tiếp như `abc`, `xyz`. Tích biến như `mgh` bị báo; viết `m g h`.

## 8. Đã được chủ dự án duyệt (25/12/2026)

8.1: `KineticText` và `TopicPillBar` giữ là khối đặc thù, lõi vẫn 18 khối. 8.2–8.4: đã áp vào hai `AGENTS.md`; nội dung dưới đây giữ làm bản ghi.

### 8.1. Khối hai studio cùng cần

`KineticText` có ở Remotion và SlideKit, `TopicPillBar` có ở Remotion và MDX-Book. Mục 8.2 của guide-008 đưa khối hai studio cùng cần vào lõi, còn lõi đã chốt 18 khối. Hiện để cả hai là khối đặc thù.

### 8.2. AGENTS.md của Remotion Studio

Dòng 119, hiện nay:

````md
- **Thời gian theo khung hình (luôn kèm hậu tố `Frames`):** `delayFrames`, `durationFrames`, `staggerFrames`, `inFrames`, `outFrames`, `totalFrames`, `stepFrames`, `transitionFrames`, `periodFrames`, `holdFrames`. Tránh đặt tên thiếu đơn vị như `drawDuration`, `overlayDuration`, `regressionDuration`; nếu nâng cấp component cũ, giữ alias cũ kèm `@deprecated` và ưu tiên `durationFrames ?? legacyProp`.
````

Đề xuất:

````md
- **Thời gian theo khung hình (luôn kèm hậu tố `Frames`):** `delayFrames`, `durationFrames`, `staggerFrames`, `inFrames`, `outFrames`, `totalFrames`, `stepFrames`, `transitionFrames`, `periodFrames`, `holdFrames`. Tránh đặt tên thiếu đơn vị như `drawDuration`, `overlayDuration`, `regressionDuration`. Khi đổi tên một thuộc tính, sửa hết nơi dùng trong cùng lần đổi; không giữ tên cũ.
````

Dòng 122, hiện nay:

````md
- **Màu sắc & Nét vẽ:** dùng `color` (màu chính), `accentColor` (màu nhấn), `backgroundColor` (nền), `stroke` / `fill` / `strokeWidth` (primitive hình học SVG).
````

Đề xuất:

````md
- **Màu sắc & Nét vẽ:** màu lấy từ theme. Component chọn màu theo ý nghĩa bằng `tone` (`neutral`, `info`, `success`, `warning`, `danger`) hoặc theo thứ tự chuỗi dữ liệu bằng `seriesIndex`; không nhận mã màu qua props. `stroke`, `fill`, `strokeWidth` chỉ dùng ở primitive hình học SVG.
````

### 8.3. AGENTS.md của SlideKit Studio

Dòng 9, hiện nay:

````md
Thư viện được tổ chức theo cấu trúc **26 mục đích slide (`purpose`) thuộc 5 nhóm**, mỗi mục đích là **1 component thuần duy nhất (`Slide<Name>Template.tsx`)**:
````

Đề xuất:

````md
Thư viện được tổ chức theo cấu trúc **28 mục đích slide (`purpose`) thuộc 5 nhóm**, mỗi mục đích là **1 component thuần duy nhất (`Slide<Name>Template.tsx`)**:
````

Dòng 12, hiện nay:

````md
Mục đích Slide (5 nhóm · 26 purpose)  ──▶  Slide<Name>Template.tsx  ──▶  4 CanonicalThemeId
````

Đề xuất:

````md
Mục đích Slide (5 nhóm · 28 purpose)  ──▶  Slide<Name>Template.tsx  ──▶  4 CanonicalThemeId
````

Dòng 18, hiện nay:

````md
- Mỗi `purpose` là **1 component thuần duy nhất** (`Slide<Name>Template.tsx`) đọc theme hiện hoạt từ `useSlideTheme()` và CSS custom properties `--slide-*` (`buildSlideThemeCssVars(activeId)`), tương thích đồng bộ cả **4 `CanonicalThemeId`**: `editorial`, `modern`, `blueprint`, `chalkboard`.
````

Đề xuất:

````md
- Mỗi `purpose` là **1 component thuần duy nhất** (`Slide<Name>Template.tsx`) đọc theme hiện hoạt từ `useSlideTheme()` và CSS custom properties `--theme-*` do `@webdocs/scene-renderer/theme` sinh, tương thích đồng bộ cả **4 `CanonicalThemeId`**: `editorial`, `modern`, `blueprint`, `chalkboard`.
````

Dòng 64, hiện nay:

````md
templates/              # 26 Slide*Template + 5 nhóm (opening, theory, analysis, practice, stem), shared/, registry.ts
````

Đề xuất:

````md
        templates/              # 28 Slide*Template + 5 nhóm (opening, theory, analysis, practice, stem), shared/, registry.ts
````

Dòng 77, hiện nay:

````md
| Dữ liệu & Snippet đi kèm | `sampleProps`, `buildSlide*Mdx`, `buildSlide*Jsx` | Khai báo cùng component để Catalog tự động sinh preview và mã nhúng |
````

Đề xuất:

````md
| Hồ sơ template | `slide<PurposePascal>Profile` | Khai cạnh component theo `TemplateProfile`; Catalog lấy dữ liệu mẫu từ `samples`, mã nhúng từ `docs` |
````

Dòng 91, hiện nay:

````md
- Đọc `useSlideTheme()` và áp dụng `buildSlideThemeCssVars(activeId)` cùng CSS custom properties `var(--slide-*)` để hỗ trợ cả 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`).
````

Đề xuất:

````md
  - Đọc `useSlideTheme()` và dùng CSS custom properties `var(--theme-*)` để hỗ trợ cả 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`).
````

Dòng 93, hiện nay:

````md
- Kèm theo `slide<PurposePascal>SampleProps`, `buildSlide<PurposePascal>Mdx(props)`, và `buildSlide<PurposePascal>Jsx(props)`.
````

Đề xuất:

````md
  - Kèm hồ sơ `slide<PurposePascal>Profile` đủ 9 phần, đạt `validateTemplateProfile`; dữ liệu mẫu ở `samples`, đoạn MDX và JSX ở `docs`.
````

### 8.4. Theme trong hai AGENTS.md

Bốn theme nay chỉ khai báo ở `@webdocs/scene-renderer/theme`, nên các câu nhắc tên preset và thư mục đã xóa cần thay. Dòng `-` là hiện nay, dòng `+` là đề xuất.

Remotion Studio, quy tắc "Theming động qua `useVideoTheme()`": thay cụm "với preset `DARK_THEME` / `LIGHT_THEME`" bằng "`<VideoThemeProvider theme="editorial | modern | blueprint | chalkboard">`, giá trị lấy từ `@webdocs/scene-renderer/theme`".

SlideKit Studio:

````diff
-- Mỗi `purpose` là **1 component thuần duy nhất** (`Slide<Name>Template.tsx`) đọc theme hiện hoạt từ `useSlideTheme()` và CSS custom properties `--slide-*` (`buildSlideThemeCssVars(activeId)`), tương thích đồng bộ cả **4 `CanonicalThemeId`**: `editorial`, `modern`, `blueprint`, `chalkboard`.
+- Mỗi `purpose` là **1 component thuần duy nhất** (`Slide<Name>Template.tsx`) đọc theme hiện hoạt từ `useSlideTheme()` và CSS custom properties `--theme-*` (`themeCssVars(theme)` từ `@webdocs/scene-renderer/theme`, nguồn màu và phông duy nhất), tương thích đồng bộ cả **4 `CanonicalThemeId`**: `editorial`, `modern`, `blueprint`, `chalkboard`.
-      slide/                    # Ngăn đặc thù Slide (5 tiểu-ngăn phân nhóm sâu: stage, navigation, compiler, themes, templates)
+      slide/                    # Ngăn đặc thù Slide (4 tiểu-ngăn phân nhóm sâu: stage, navigation, compiler, templates)
-        themes/                 # 4 CanonicalThemeId: editorial/, modern/, blueprint/, chalkboard/
-  - Đọc `useSlideTheme()` và áp dụng `buildSlideThemeCssVars(activeId)` cùng CSS custom properties `var(--slide-*)` để hỗ trợ cả 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`).
+  - Đọc `useSlideTheme(props.theme)`, bọc slide trong `SlideThemeProvider` và áp dụng `themeCssVars(theme)` cùng CSS custom properties `var(--theme-*)` để hỗ trợ cả 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`).
````
