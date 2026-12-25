# Hợp đồng hệ interface: theme, hình, template, layout, primitives

- **Ngày:** 2026-12-25
- **Trạng thái:** Hợp đồng đã có mã; các studio chưa chuyển sang
- **Sản phẩm:** `js-interface-packages` (`scene-renderer`, `domain-visuals` và ba studio)
- **Tiền nhiệm (Trước đó):** [guide-008](../guide/guide-008_2026-12-25_mo-ta-chuan-hoa-he-interface-ba-studio.md) · [design-003](design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-087](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md)

Tài liệu này ghi tên cũ đổi thành tên mới nào, để các gói chuyển đổi làm giống nhau. Kiểu dữ liệu, danh sách và phép kiểm nằm trong mã; khi tài liệu và mã khác nhau thì mã đúng.

| Phần | Tệp nguồn | Nhập từ |
| --- | --- | --- |
| Theme, tinh chỉnh theo studio | `scene-renderer/src/theme/contract.ts` | `@webdocs/scene-renderer/theme` |
| Hồ sơ hình chuyên ngành | `domain-visuals/src/contracts/domain-visual.ts` | `@webdocs/domain-visuals/contracts` |
| Hồ sơ và từ điển template | `domain-visuals/src/contracts/templates.ts` | như trên |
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

## 3. Template

### 3.1. Quy ước chung

- Bốn phần chung chỉ có một tên: `eyebrow`, `title` (bắt buộc), `subtitle`, `footer`.
- Video và Sách giữ `highlights`, `caption`, `style`, `children`. Sách thêm `anchorId` (bắt buộc).
- Slide thêm `theme`, `sectionCode` (góc trên), `sectionTag` (chân slide) và `headings`.
- Công thức chính luôn là `formulaLatex`. Trường đuôi `Latex` không chứa dấu `$`; trường chữ được xen `$…$` và từ nhấn `==…==`.
- Thiếu trường bắt buộc là lỗi. Template không tự thay bằng dữ liệu mẫu.
- Dữ liệu có cấu trúc giữ nguyên cấu trúc (`chart`, `variationTable`, `traceTable`, `forceDiagram`, `energyProfile`, `atoms`…); template vẽ bằng hình trong `domain-visuals`. `visual` là lựa chọn thêm khi người soạn tự đưa hình vào.
- Mỗi studio được có thuộc tính đặc thù, khai trong `native` của `TEMPLATE_DATA_FIELDS` kèm một câu lý do. Các thuộc tính tính trực tiếp của SlideKit (`fastCalc*`, `fastGeo*`, `fastStats*`, `fastGraph*`) thuộc loại này.
- Slide có `headings` để đổi nhãn từng khối, thay cho các thuộc tính rời như `objectivesHeading`, `specTitle`.
- Mục con dùng cùng tên: `label`, `name`, `heading` → `title`; `description`, `body`, `note`, `reason`, `explanation` → `detail`; `highlight`, `highlighted`, `active`, `accent` → `emphasis`; `formula` trong mục → `latex`.

**Kiểu gốc Video.** Giữ mọi thuộc tính có tác dụng nhìn thấy:

| Thuộc tính cũ | Mới | Ghi chú |
| --- | --- | --- |
| `highlights`, `caption`, `footer`, `showProgressBar`, `maxItems`, `chromeVariant`, `density`, `opticalCenterLift`, `delayFrames`, `staggerFrames`, `style`, `children` | giữ nguyên | |
| `surfaceMode` | giữ `read`, `operate`, `persuade` | `experience` gộp vào `read`: hai giá trị chạy cùng một nhánh mã |
| `archetype="editorial-hero"` | `headerAlign="center"` | Giá trị duy nhất làm đổi hình |
| `archetype` với năm giá trị còn lại | bỏ | Chỉ ghi vào thuộc tính `data-*` cho script kiểm; script đọc `profile.layout` thay thế |
| `showDevMeta` | bỏ | Chỉ hiện mã nhóm cho nhà phát triển |
| – | `holdFrames` | Mới, theo mục 6.4 của guide-008 |

**Slide đổi tên ở mọi template:** `kicker` → `eyebrow`; `sourceCitation`, `footerNote`, `referenceNote`, `referenceText` → `footer`. `sectionCode` và `sectionTag` giữ nguyên vì hiện ở chỗ khác với `eyebrow` và nguồn trích dẫn.

### 3.2. Từng template

Cột "Đổi tên" ghi nơi nội dung chuyển tới. Cột "Bỏ" chỉ gồm thuộc tính trùng hoặc chết, kèm chứng cứ.

#### 1. Mở đầu bài học (`lesson-intro`)

Bắt buộc: `objectives`. Tùy chọn: `courseLabel`, `lessonNumber`, `instructor`, `durationLabel`; đặc thù Slide: `subject`, `level`; đặc thù Sách: `lead`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `lessonNumber`, `courseLabel`, `instructor`, `objectives`, `durationLabel` | – | – |
| Slide | `seriesLabel` → `eyebrow`; `highlightKeyword` → `title`, dùng `==từ==`; `objectivesHeading` → `headings.objectives`; `duration` → `durationLabel`; `course` → `courseLabel` | `lessonNumber`, `subject`, `level`, `title`, `subtitle`, `objectives`, `instructor`, `theme` | `moduleCode`, `specCode` (trùng `seriesLabel`: mã viết `seriesLabel ?? moduleCode ?? specCode`); `trackLabel` (trùng `subject`: mã viết `subject ?? trackLabel`) | – |
| Sách | `summary` → `lead` | `courseLabel`, `instructor`, `durationLabel`, `objectives` | – | `lessonNumber` |

#### 2. Lộ trình & Mục tiêu (`agenda-roadmap`)

Bắt buộc: `agenda`. Tùy chọn: `durationLabel`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `steps` → `agenda`; `durations` → `agenda[].durationLabel` | – | – | `durationLabel` |
| Slide | `kicker` → `eyebrow`; `totalDuration` → `durationLabel`; `items` → `agenda`; `footerNote` → `footer` | `title`, `subtitle`, `theme` | – | – |
| Sách | `steps` → `agenda` | – | – | `durationLabel` |

#### 3. Phân tách chương mục (`section-divider`)

Bắt buộc: `sectionNumber`. Tùy chọn: `lead`, `durationLabel`; đặc thù Slide: `courseLabel`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `sectionNumber`, `lead` | – | `durationLabel` |
| Slide | `partLabel` → `eyebrow`; `deckTitle` → `courseLabel`; `durationHint` → `durationLabel` | `sectionNumber`, `title`, `lead`, `theme` | – | – |
| Sách | – | `sectionNumber`, `lead` | – | `durationLabel` |

#### 4. Tình huống dẫn nhập (`narrative-hook`)

Bắt buộc: `question`. Tùy chọn: `lead`, `statistic`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `hookQuestion` → `question`; `statValue` → `statistic.value`; `statLabel` → `statistic.label` | – | – | `lead` |
| Slide | `headlineLead`, `headlineTail` → `title`; `headlineHighlight` → `title`, dùng `==từ==`; `paradoxStatement` → `lead`; `centralQuestion` → `question`; `statValue` → `statistic.value`; `statUnit` → `statistic.unit`; `statCaption` → `statistic.label`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `sectionTag`, `theme` | – | – |
| Sách | `hookQuestion` → `question`; `statValue` → `statistic.value`; `statNote` → `statistic.detail` | – | – | `lead` |

#### 5. Định nghĩa khái niệm (`concept-definition`)

Bắt buộc: `statement`. Tùy chọn: `formulaLatex`, `notations`, `conditions`, `visual`; đặc thù Slide: `equationNumber`; đặc thù Sách: `equationNumber`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `term` → `title`; `definition` → `statement`; `formulaText` → `formulaLatex` | `notations`, `conditions`, `visual` | – | – |
| Slide | `categoryLabel` → `eyebrow`; `termCode` → `sectionCode`; `formula` → `formulaLatex`; `boundaryCondition` → `conditions` | `title`, `statement`, `equationNumber`, `notations`, `theme` | – | `visual` |
| Sách | `term` → `title`; `definition` → `statement`; `formulaText` → `formulaLatex` | – | – | `notations`, `conditions`, `visual`, `equationNumber` |

#### 6. Trực giác & Tương đồng (`intuition-analogy`)

Bắt buộc: `analogy`, `formal`. Tùy chọn: `formulaLatex`, `mappings`, `visual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `formalModel` → `formal` | `analogy`, `mappings`, `visual` | – | `formulaLatex` |
| Slide | `kicker` → `eyebrow`; `analogyTitle` → `analogy.title`; `analogyDescription` → `analogy.detail`; `formalTitle` → `formal.title`; `formalDescription` → `formal.detail`; `formalFormula` → `formulaLatex`; `footerNote` → `footer` | `title`, `mappings`, `theme` | – | `visual` |
| Sách | `formalModel` → `formal` | `analogy` | – | `formulaLatex`, `mappings`, `visual` |

#### 7. Điểm nhấn cốt lõi (`key-takeaway-quote`)

Bắt buộc: `quote`. Tùy chọn: `author`, `source`, `context`, `takeaways`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `contextTag` → `context` | `quote`, `author`, `source`, `takeaways` | – | – |
| Slide | `kicker` → `eyebrow`; `contextNote` → `context` | `quote`, `author`, `source`, `theme` | – | `takeaways` |
| Sách | – | `quote`, `author`, `source` | – | `context`, `takeaways` |

#### 8. Định lý & Chứng minh (`theorem-proof`)

Bắt buộc: `statement`, `proofSteps`. Tùy chọn: `formulaLatex`, `theoremLabel`, `lead`, `proofMethod`, `visual`; đặc thù Video: `corollaries`, `counterexample`, `activeIndex`; đặc thù Slide: `marginNotes`, `fastGeoPreset`, `fastGeoStepIndex`; đặc thù Sách: `marginNotes`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `proofSummary` → `lead`; `activeStepIndex` → `activeIndex` | `statement`, `proofSteps`, `proofMethod`, `corollaries`, `counterexample`, `visual` | – | `formulaLatex`, `theoremLabel` |
| Slide | `theoremKind`, `theoremNumber` → `theoremLabel`; `theoremTitle` → `title`; `formula` → `formulaLatex`; `marginHeading` → `headings.marginNotes`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `statement`, `proofSteps`, `marginNotes`, `fastGeoPreset`, `fastGeoStepIndex`, `sectionTag`, `theme` | – | `lead`, `proofMethod`, `visual` |
| Sách | `proofSummary` → `lead` | `statement`, `proofSteps` | – | `formulaLatex`, `theoremLabel`, `proofMethod`, `visual`, `marginNotes` |

#### 9. Hệ quả, Điều kiện & Phản ví dụ (`theorem-corollary-edge`)

Bắt buộc: `statement`, `corollaries`. Tùy chọn: `formulaLatex`, `conditions`, `counterexample`, `visual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `theoremStatement` → `statement` | `conditions`, `corollaries`, `counterexample`, `visual` | – | `formulaLatex` |
| Slide | `theoremTitle` → `title`; `sourceCitation` → `footer` | `eyebrow`, `statement`, `conditions`, `corollaries`, `counterexample`, `sectionTag`, `theme` | – | `formulaLatex`, `visual` |
| Sách | `theoremStatement` → `statement` | `conditions`, `corollaries`, `counterexample` | – | `formulaLatex`, `visual` |

#### 10. Hệ tiên đề & Tính chất (`property-axioms`)

Bắt buộc: `axioms`. Tùy chọn: `statement`; đặc thù Video: `activeIndex`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `systemName` → `title`; `items` → `axioms` | `activeIndex` | – | `statement` |
| Slide | `systemName` → `title`; `items` → `axioms`; `sourceCitation` → `footer` | `eyebrow`, `sectionTag`, `theme` | – | `statement` |
| Sách | `systemName` → `title`; `items` → `axioms` | – | – | `statement` |

#### 11. So sánh đối chiếu (`split-comparison`)

Bắt buộc: `left`, `right`, `rows`. Tùy chọn: `verdict`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `leftTitle` → `left.title`; `leftBody` → `left.detail`; `rightTitle` → `right.title`; `rightBody` → `right.detail` | `rows` | – | `verdict` |
| Slide | `kicker` → `eyebrow`; `leftTitle` → `left.title`; `leftSubtitle` → `left.detail`; `rightTitle` → `right.title`; `rightSubtitle` → `right.detail`; `takeaway` → `verdict` | `title`, `rows`, `theme` | – | – |
| Sách | `leftLabel` → `left.title`; `rightLabel` → `right.title` | `rows` | – | `verdict` |

#### 12. Lưới trụ cột (`pillar-grid`)

Bắt buộc: `pillars`. Tùy chọn: không có.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `pillars` | – | – |
| Slide | `kicker` → `eyebrow`; `footerNote` → `footer` | `title`, `subtitle`, `pillars`, `theme` | – | – |
| Sách | – | `pillars` | – | – |

#### 13. Tiêu điểm trực quan (`visual-spotlight`)

Bắt buộc: `annotations`. Tùy chọn: `visual`, `figureCaption`; đặc thù Slide: `figureNumber`, `diagramPreset`, `fastGeoPreset`, `fastCalcPreset`; đặc thù Sách: `figureNumber`. Cần ít nhất một trong: `visual`, `diagramPreset`, `fastGeoPreset`, `fastCalcPreset`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `focusLabel` → `figureCaption` | `annotations` | – | `visual` |
| Slide | `kicker` → `eyebrow`; `caption` → `figureCaption` | `title`, `figureNumber`, `diagramPreset`, `annotations`, `fastGeoPreset`, `fastCalcPreset`, `visual`, `theme` | – | – |
| Sách | `focusNote` → `figureCaption` | – | – | `annotations`, `visual`, `figureNumber` |

#### 14. Dòng thời gian tiến hóa (`timeline-evolution`)

Bắt buộc: `milestones`. Tùy chọn: không có.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `milestones` | – | – |
| Slide | `kicker` → `eyebrow`; `footerNote` → `footer` | `title`, `subtitle`, `milestones`, `theme` | – | – |
| Sách | – | `milestones` | – | – |

#### 15. Biểu đồ & Số liệu (`data-story-chart`)

Bắt buộc: `insight`. Tùy chọn: `chart`, `visual`, `metrics`, `source`; đặc thù Slide: `fastStatsValues`, `fastStatsCsv`. Cần ít nhất một trong: `chart`, `visual`, `fastStatsValues`, `fastStatsCsv`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `metricLabel` → `metrics[].label`; `metricValue` → `metrics[].value`; `bars` → `chart` | – | – | `insight`, `visual`, `source` |
| Slide | `chartTitle` → `chart.title`; `chartSubtitle` → `chart.subtitle`; `unit` → `chart.unit`; `categories` → `chart.categories`; `series` → `chart.series`; `baselineValue` → `chart.baseline.value`; `baselineLabel` → `chart.baseline.label`; `kpis` → `metrics`; `insightHeading` → `headings.insight`; `insightBody` → `insight`; `sourceCitation` → `source` | `eyebrow`, `sectionCode`, `title`, `fastStatsValues`, `fastStatsCsv`, `sectionTag`, `theme` | – | `visual` |
| Sách | `metricSummary` → `insight` | – | – | `chart`, `visual`, `metrics`, `source` |

#### 16. Quy trình & Khung phương pháp (`process-framework`)

Bắt buộc: `stages`. Tùy chọn: `principle`, `limitation`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `stages` | – | `principle`, `limitation` |
| Slide | `steps` → `stages`; `principleHeading` → `principle.title`; `principleBody` → `principle.detail`; `constraintHeading` → `limitation.title`; `constraintBody` → `limitation.detail`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `subtitle`, `sectionTag`, `theme` | – | – |
| Sách | – | `stages` | – | `principle`, `limitation` |

#### 17. Biến đổi từng bước (`step-derivation`)

Bắt buộc: `steps`. Tùy chọn: `problem`, `givenLatex`, `conclusion`; đặc thù Slide: `fastCalcExpression`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `steps`, `conclusion` | – | `problem`, `givenLatex` |
| Slide | `kicker` → `eyebrow`; `problemPrompt` → `problem`; `initialFormula` → `givenLatex`; `referenceNote` → `footer` | `title`, `steps`, `conclusion`, `fastCalcExpression`, `theme` | – | – |
| Sách | – | `steps`, `conclusion` | – | `problem`, `givenLatex` |

#### 18. Giải thích mã nguồn (`code-walkthrough`)

Bắt buộc: `code`, `language`, `codeNotes`. Tùy chọn: `filename`, `complexityNote`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `notes` → `codeNotes` | `code`, `language` | – | `filename`, `complexityNote` |
| Slide | `kicker` → `eyebrow`; `steps` → `codeNotes` | `title`, `filename`, `language`, `code`, `complexityNote`, `theme` | – | – |
| Sách | – | `code` | – | `language`, `codeNotes`, `filename`, `complexityNote` |

#### 19. Ví dụ minh họa có lời giải (`worked-example`)

Bắt buộc: `problem`, `answer`. Tùy chọn: `steps`, `givenLatex`, `strategy`, `insight`, `visual`; đặc thù Slide: `fastCalcExpression`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `solution` → `strategy.detail` | `problem`, `steps` | – | `answer`, `givenLatex`, `insight`, `visual` |
| Slide | `kicker` → `eyebrow`; `problemStatement` → `problem`; `givenFormula` → `givenLatex`; `strategyTitle` → `strategy.title`; `strategySummary` → `strategy.detail`; `keyInsight` → `insight`; `finalAnswer` → `answer` | `title`, `steps`, `fastCalcExpression`, `theme` | – | `visual` |
| Sách | `solution` → `answer` | `problem` | – | `steps`, `givenLatex`, `strategy`, `insight`, `visual` |

#### 20. Tổng kết & Checklist (`summary-checklist`)

Bắt buộc: `checklist`. Tùy chọn: `nextAction`, `nextLesson`, `reading`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `items` → `checklist` | `nextAction` | – | `nextLesson`, `reading` |
| Slide | `kicker` → `eyebrow`; `items` → `checklist`; `actionTitle` → `headings.nextAction`; `homeworkTask` → `nextAction`; `nextSession` → `nextLesson`; `readingReference` → `reading` | `title`, `theme` | – | – |
| Sách | `items` → `checklist` | – | – | `nextAction`, `nextLesson`, `reading` |

#### 21. Kết thúc & Hỏi đáp (`closing-qa`)

Bắt buộc: `questions`. Tùy chọn: `lead`, `instructor`, `instructorRole`, `contact`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `promptText` → `lead`; `speaker` → `instructor` | `questions` | – | `instructorRole`, `contact` |
| Slide | `closingThesis` → `title`; `closingNote` → `lead`; `questionsHeading` → `headings.questions`; `speakerName` → `instructor`; `speakerRole` → `instructorRole`; `contactInfo` → `contact`; `referenceText` → `footer` | `eyebrow`, `sectionCode`, `questions`, `sectionTag`, `theme` | – | – |
| Sách | `promptText` → `lead` | `questions` | – | `instructor`, `instructorRole`, `contact` |

#### 22. Kiến trúc hệ thống (`system-architecture`)

Bắt buộc: `layers`. Tùy chọn: `specs`; đặc thù Slide: `nodes`, `edges`, `terminalEntries`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `slaNotes` → `layers[].metric` | `layers` | – | `specs` |
| Slide | `canvasTitle` → `headings.nodes`; `layerLabels` → `layers`; `specTitle` → `headings.specs`; `specRows` → `specs`; `terminalTitle` → `headings.terminalEntries`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `nodes`, `edges`, `terminalEntries`, `sectionTag`, `theme` | – | – |
| Sách | – | `layers` | – | `specs` |

#### 23. Khảo sát hàm số (`function-analysis`)

Bắt buộc: `formulaLatex`. Tùy chọn: `domainLatex`, `keyPoints`, `notations`, `variationTable`, `visual`; đặc thù Slide: `plot`, `fastCalcExpression`, `equationNumber`, `formulaParts`, `formulaTerms`. Cần ít nhất một trong: `variationTable`, `visual`, `plot`, `fastCalcExpression`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `expression` → `formulaLatex`; `domain` → `domainLatex`; `extrema` → `keyPoints` | – | – | `notations`, `variationTable`, `visual` |
| Slide | `formulaTitle` → `headings.formulaParts`; `equationTag` → `equationNumber`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `subtitle`, `plot`, `fastCalcExpression`, `variationTable`, `formulaParts`, `formulaTerms`, `sectionTag`, `theme` | – | `formulaLatex`, `domainLatex`, `keyPoints`, `notations`, `visual` |
| Sách | `expression` → `formulaLatex` | – | – | `domainLatex`, `keyPoints`, `notations`, `variationTable`, `visual` |

#### 24. Phân tích lực Vật lý (`physics-force-diagram`)

Bắt buộc: `quantities`. Tùy chọn: `forceDiagram`, `visual`, `figureCaption`, `steps`, `conditions`. Cần ít nhất một trong: `forceDiagram`, `visual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `forces` → `quantities`; `inclineDeg` → `forceDiagram.inclineAngleDeg` | `maxItems` | – | `visual`, `figureCaption`, `steps`, `conditions` |
| Slide | `diagramLabel` → `figureCaption`; `inclineAngleDeg` → `forceDiagram.inclineAngleDeg`; `bodyLabel` → `forceDiagram.bodyLabel`; `vectors` → `forceDiagram.vectors`; `equationTitle` → `headings.steps`; `equations` → `steps`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `quantities`, `sectionTag`, `theme` | `useDomainVisual` (trùng: hai cách vẽ cùng `vectors` và `bodyLabel`; nay chỉ vẽ bằng hình chuyên ngành) | `visual`, `conditions` |
| Sách | `forces` → `quantities` | – | – | `forceDiagram`, `visual`, `figureCaption`, `steps`, `conditions` |

#### 25. Thí nghiệm Vật lý (`physics-experiment-lab`)

Bắt buộc: `conclusion`. Tùy chọn: `visual`, `formulaLatex`, `hypothesis`, `apparatus`, `measurements`, `scatterPlot`, `dataTable`, `circuit`. Cần ít nhất một trong: `visual`, `scatterPlot`, `dataTable`, `circuit`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `measurement` → `measurements`; `regressionNote` → `conclusion` | `hypothesis` | – | `visual`, `formulaLatex`, `apparatus`, `scatterPlot`, `dataTable`, `circuit` |
| Slide | `apparatusSummary` → `apparatus`; `plotTitle` → `scatterPlot.title`; `plotSubtitle` → `scatterPlot.subtitle`; `xLabel` → `scatterPlot.xLabel`; `yLabel` → `scatterPlot.yLabel`; `xUnit` → `scatterPlot.xUnit`; `yUnit` → `scatterPlot.yUnit`; `points` → `scatterPlot.points`; `tableTitle` → `dataTable.title`; `columns` → `dataTable.columns`; `rows` → `dataTable.rows`; `conclusionHeading` → `headings.conclusion`; `conclusionBody` → `conclusion`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `circuit`, `sectionTag`, `theme` | – | `visual`, `formulaLatex`, `hypothesis`, `measurements` |
| Sách | `measurement` → `measurements` | – | – | `conclusion`, `visual`, `formulaLatex`, `hypothesis`, `apparatus`, `scatterPlot`, `dataTable`, `circuit` |

#### 26. Phản ứng & Năng lượng Hóa học (`chemistry-reaction`)

Bắt buộc: `formulaLatex`. Tùy chọn: `energyProfile`, `visual`, `conditions`, `enthalpyLatex`, `mechanismSteps`. Cần ít nhất một trong: `energyProfile`, `visual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `equation` → `formulaLatex`; `enthalpy` → `enthalpyLatex`; `mechanismNote` → `mechanismSteps` | – | – | `energyProfile`, `visual`, `conditions` |
| Slide | `equationLatex` → `formulaLatex`; `conditionsLabel` → `conditions`; `energy` → `energyProfile`; `mechanismHeading` → `headings.mechanismSteps`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `energyProfile`, `mechanismSteps`, `sectionTag`, `theme` | – | `visual`, `enthalpyLatex` |
| Sách | `equation` → `formulaLatex` | – | – | `energyProfile`, `visual`, `conditions`, `enthalpyLatex`, `mechanismSteps` |

#### 27. Cấu trúc phân tử & Bohr (`chemistry-molecular`)

Bắt buộc: `formulaLatex`. Tùy chọn: `atoms`, `bonds`, `bohrAtom`, `visual`, `moleculeName`, `geometry`, `properties`, `insight`. Cần ít nhất một trong: `atoms`, `bohrAtom`, `visual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `formula` → `formulaLatex` | `geometry`, `properties` | – | `atoms`, `bonds`, `bohrAtom`, `visual`, `moleculeName`, `insight` |
| Slide | `iupacFormula` → `formulaLatex`; `geometryNote` → `geometry`; `specTitle` → `headings.properties`; `specRows` → `properties`; `polaritySummary` → `insight`; `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `moleculeName`, `bohrAtom`, `atoms`, `bonds`, `sectionTag`, `theme` | – | `visual` |
| Sách | `formula` → `formulaLatex` | – | – | `atoms`, `bonds`, `bohrAtom`, `visual`, `moleculeName`, `geometry`, `properties`, `insight` |

#### 28. Vết thực thi thuật toán (`algorithm-trace`)

Bắt buộc: không có. Tùy chọn: `traceTable`, `visual`, `lead`, `timeComplexity`, `spaceComplexity`, `invariant`; đặc thù Slide: `frames`, `targetLabel`, `code`, `language`, `filename`, `fastGraphDemo`, `fastGraphSource`, `fastGraphTarget`; đặc thù Sách: `code`, `language`, `filename`. Cần ít nhất một trong: `traceTable`, `visual`, `frames`, `fastGraphDemo`, `fastGraphSource`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `algorithm` → `title`; `complexity` → `timeComplexity, spaceComplexity` | `maxItems` | `values` (chết: khai báo ở `VideoAlgorithmTraceScene.tsx:15` nhưng không nơi nào đọc) | `traceTable`, `visual`, `lead`, `invariant` |
| Slide | `sourceCitation` → `footer` | `eyebrow`, `sectionCode`, `title`, `filename`, `language`, `code`, `targetLabel`, `timeComplexity`, `spaceComplexity`, `frames`, `fastGraphDemo`, `fastGraphSource`, `fastGraphTarget`, `traceTable`, `sectionTag`, `theme` | – | `visual`, `lead`, `invariant` |
| Sách | `algorithm` → `title` | – | – | `traceTable`, `visual`, `lead`, `timeComplexity`, `spaceComplexity`, `invariant`, `code`, `language`, `filename` |

## 4. Layouts

Tên component giữ nguyên, chỉ đổi tên vùng. Tên vùng lấy đúng bảng ở mục 7 của guide-008, trong đó `split` là `primary` và `secondary`.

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

Mục con ở mọi khối: `label` → `title`; `description`, `subtitle`, `reason` → `detail`; `phase`, `meta` → `marker`; `highlighted`, `highlight`, `active`, `accent` → `emphasis`. Ở mọi khối, `subtitle` → `caption` (trừ `SectionHeader`), `fontSize` → `textSize`, `borderRadius` → `radius` theo bậc của theme.

| Khối | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- |
| `ScientificNumber` | `to` → `value`; `uncertaintyTo` → `uncertainty` | `label` → `title` | `label` → `title`; giá trị dạng chữ → số kèm `decimals` |
| `AnnotatedEquation` | mục: `label`, `sublabel` → `meaning`, `unit`; thêm `symbolLatex`; `color` → `seriesIndex` | mục: `symbol` → `symbolLatex` | như SlideKit |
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

**Chờ chủ dự án:** `KineticText` có ở Remotion và SlideKit, `TopicPillBar` có ở Remotion và MDX-Book. Mục 8.2 của guide-008 đưa khối hai studio cùng cần vào lõi, còn lõi đã chốt 18 khối. Hiện để cả hai là khối đặc thù.
