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
- Thêm theo studio: Video có `delayFrames`, `staggerFrames`, `holdFrames`; Slide có `theme`; Sách có `anchorId` (bắt buộc) và `children`.
- Công thức chính luôn là `formulaLatex`. Trường đuôi `Latex` không chứa dấu `$`; trường chữ được xen `$…$` và từ nhấn `==…==`.
- Thiếu trường bắt buộc là lỗi. Template không tự thay bằng dữ liệu mẫu.
- Hình đi qua `visual` hoặc `supportingVisual`. Template không gọi gói tính toán.
- Mục con dùng cùng tên: `label`, `name`, `heading` → `title`; `description`, `body`, `note`, `reason`, `explanation` → `detail`; `highlight`, `highlighted`, `active`, `accent` → `emphasis`; `formula` trong mục → `latex`.

**Kiểu gốc Video bỏ:** `highlights`, `caption`, `showProgressBar`, `maxItems`, `surfaceMode`, `archetype`, `chromeVariant`, `density`, `opticalCenterLift`, `showDevMeta`, `style`, `children`. **Kiểu gốc Sách bỏ:** `highlights`, `caption`, `style`. Riêng `caption` còn ở mẫu Tiêu điểm hình, với nghĩa chú thích hình.

**Slide đổi tên ở mọi template:** `kicker`, `categoryLabel`, `partLabel`, `sectionCode` → `eyebrow`; `sectionTag`, `sourceCitation`, `footerNote`, `referenceNote`, `referenceText`, `deckTitle` → `footer`. Khi nhiều tên cũ cùng về một chỗ, người chuyển đổi chọn nội dung đáng giữ, không nối máy móc.

### 3.2. Từng template

Cột "Đổi tên" ghi nơi nội dung chuyển tới. `visual` nghĩa là dữ liệu đó thành props của hình chuyên ngành truyền vào.

#### 1. Mở đầu bài học (`lesson-intro`)

Bắt buộc: `objectives`. Tùy chọn: `courseLabel`, `lessonNumber`, `instructor`, `durationLabel`; chỉ Sách: `lead`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `lessonNumber`, `courseLabel`, `instructor`, `objectives`, `durationLabel` | – | – |
| Slide | `subject`, `level`, `course` → `courseLabel`; `seriesLabel`, `moduleCode`, `specCode`, `trackLabel` → `eyebrow`; `duration` → `durationLabel` | `lessonNumber`, `title`, `subtitle`, `objectives`, `instructor`, `theme` | `highlightKeyword` (dùng `==từ==` trong title); `objectivesHeading` (nhãn mục do template đặt) | – |
| Sách | `summary` → `lead` | `courseLabel`, `instructor`, `durationLabel`, `objectives` | – | `lessonNumber` |

#### 2. Lộ trình & Mục tiêu (`agenda-roadmap`)

Bắt buộc: `agenda`. Tùy chọn: `durationLabel`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `steps` → `agenda`; `durations` → `agenda[].durationLabel` | – | – | `durationLabel` |
| Slide | `kicker` → `eyebrow`; `totalDuration` → `durationLabel`; `items` → `agenda`; `footerNote` → `footer` | `title`, `subtitle`, `theme` | – | – |
| Sách | `steps` → `agenda` | – | – | `durationLabel` |

#### 3. Phân tách chương mục (`section-divider`)

Bắt buộc: `sectionNumber`. Tùy chọn: `lead`, `durationLabel`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `sectionNumber`, `lead` | – | `durationLabel` |
| Slide | `partLabel` → `eyebrow`; `deckTitle` → `footer`; `durationHint` → `durationLabel` | `sectionNumber`, `title`, `lead`, `theme` | – | – |
| Sách | – | `sectionNumber`, `lead` | – | `durationLabel` |

#### 4. Tình huống dẫn nhập (`narrative-hook`)

Bắt buộc: `question`. Tùy chọn: `lead`, `statistic`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `hookQuestion` → `question`; `statValue` → `statistic.value`; `statLabel` → `statistic.label` | – | – | `lead` |
| Slide | `sectionCode` → `eyebrow`; `headlineLead`, `headlineTail` → `title`; `headlineHighlight` → `title`, dùng `==từ==`; `paradoxStatement` → `lead`; `centralQuestion` → `question`; `statValue` → `statistic.value`; `statUnit` → `statistic.unit`; `statCaption` → `statistic.label`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `theme` | – | – |
| Sách | `hookQuestion` → `question`; `statValue` → `statistic.value`; `statNote` → `statistic.detail` | – | – | `lead` |

#### 5. Định nghĩa khái niệm (`concept-definition`)

Bắt buộc: `statement`. Tùy chọn: `formulaLatex`, `notations`, `conditions`, `visual`; chỉ Slide: `equationNumber`; chỉ Sách: `equationNumber`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `term` → `title`; `definition` → `statement`; `formulaText` → `formulaLatex` | `notations`, `conditions`, `visual` | – | – |
| Slide | `categoryLabel`, `termCode` → `eyebrow`; `formula` → `formulaLatex`; `boundaryCondition` → `conditions` | `title`, `statement`, `equationNumber`, `notations`, `theme` | – | `visual` |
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

Bắt buộc: `statement`, `proofSteps`. Tùy chọn: `formulaLatex`, `theoremLabel`, `proofMethod`, `visual`; chỉ Slide: `marginNotes`; chỉ Sách: `marginNotes`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `proofSummary` → `subtitle` | `statement`, `proofSteps`, `proofMethod`, `visual` | `activeStepIndex` (bước theo khung hình); `corollaries`, `counterexample` (sang mẫu Hệ quả) | `formulaLatex`, `theoremLabel` |
| Slide | `sectionCode` → `eyebrow`; `theoremKind`, `theoremNumber` → `theoremLabel`; `theoremTitle` → `title`; `formula` → `formulaLatex`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `statement`, `proofSteps`, `marginNotes`, `theme` | `marginHeading` (nhãn mục do template đặt); `fastGeoPreset`, `fastGeoStepIndex` (gọi fast* ở ngoài, đưa hình qua `visual`) | `proofMethod`, `visual` |
| Sách | `proofSummary` → `subtitle` | `statement`, `proofSteps` | – | `formulaLatex`, `theoremLabel`, `proofMethod`, `visual`, `marginNotes` |

#### 9. Hệ quả, Điều kiện & Phản ví dụ (`theorem-corollary-edge`)

Bắt buộc: `statement`, `corollaries`. Tùy chọn: `formulaLatex`, `conditions`, `counterexample`, `visual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `theoremStatement` → `statement` | `conditions`, `corollaries`, `counterexample`, `visual` | – | `formulaLatex` |
| Slide | `theoremTitle` → `title`; `sectionTag`, `sourceCitation` → `footer` | `eyebrow`, `statement`, `conditions`, `corollaries`, `counterexample`, `theme` | – | `formulaLatex`, `visual` |
| Sách | `theoremStatement` → `statement` | `conditions`, `corollaries`, `counterexample` | – | `formulaLatex`, `visual` |

#### 10. Hệ tiên đề & Tính chất (`property-axioms`)

Bắt buộc: `axioms`. Tùy chọn: `statement`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `systemName` → `title`; `items` → `axioms` | – | `activeIndex` (bước theo khung hình) | `statement` |
| Slide | `systemName` → `title`; `items` → `axioms`; `sectionTag`, `sourceCitation` → `footer` | `eyebrow`, `theme` | – | `statement` |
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

Bắt buộc: `visual`, `annotations`. Tùy chọn: `caption`; chỉ Slide: `figureNumber`; chỉ Sách: `figureNumber`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `focusLabel` → `caption` | `annotations` | – | `visual` |
| Slide | `kicker` → `eyebrow`; `diagramPreset` → `visual` | `title`, `figureNumber`, `caption`, `annotations`, `visual`, `theme` | `fastGeoPreset`, `fastCalcPreset` (gọi fast* ở ngoài, đưa hình qua `visual`) | – |
| Sách | `focusNote` → `caption` | – | – | `visual`, `annotations`, `figureNumber` |

#### 14. Dòng thời gian tiến hóa (`timeline-evolution`)

Bắt buộc: `milestones`. Tùy chọn: không có.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `milestones` | – | – |
| Slide | `kicker` → `eyebrow`; `footerNote` → `footer` | `title`, `subtitle`, `milestones`, `theme` | – | – |
| Sách | – | `milestones` | – | – |

#### 15. Biểu đồ & Số liệu (`data-story-chart`)

Bắt buộc: `visual`, `insight`. Tùy chọn: `metrics`, `source`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `metricLabel` → `metrics[].label`; `metricValue` → `metrics[].value`; `bars` → `visual` | – | – | `insight`, `source` |
| Slide | `sectionCode` → `eyebrow`; `chartTitle`, `chartSubtitle`, `unit`, `categories`, `series`, `baselineValue`, `baselineLabel` → `visual`; `kpis` → `metrics`; `insightBody` → `insight`; `sourceCitation` → `source`; `sectionTag` → `footer` | `eyebrow`, `title`, `theme` | `fastStatsValues`, `fastStatsCsv` (gọi fast* ở ngoài, đưa hình qua `visual`); `insightHeading` (nhãn mục do template đặt) | – |
| Sách | `metricSummary` → `metrics` | – | – | `visual`, `insight`, `source` |

#### 16. Quy trình & Khung phương pháp (`process-framework`)

Bắt buộc: `stages`. Tùy chọn: `principle`, `limitation`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `stages` | – | `principle`, `limitation` |
| Slide | `sectionCode` → `eyebrow`; `steps` → `stages`; `principleHeading` → `principle.title`; `principleBody` → `principle.detail`; `constraintHeading` → `limitation.title`; `constraintBody` → `limitation.detail`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `subtitle`, `theme` | – | – |
| Sách | – | `stages` | – | `principle`, `limitation` |

#### 17. Biến đổi từng bước (`step-derivation`)

Bắt buộc: `steps`. Tùy chọn: `problem`, `givenLatex`, `conclusion`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | – | `steps`, `conclusion` | – | `problem`, `givenLatex` |
| Slide | `kicker` → `eyebrow`; `problemPrompt` → `problem`; `initialFormula` → `givenLatex`; `referenceNote` → `footer` | `title`, `steps`, `conclusion`, `theme` | `fastCalcExpression` (tính trước, đưa vào steps) | – |
| Sách | – | `steps`, `conclusion` | – | `problem`, `givenLatex` |

#### 18. Giải thích mã nguồn (`code-walkthrough`)

Bắt buộc: `code`, `language`, `codeNotes`. Tùy chọn: `filename`, `complexity`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `notes` → `codeNotes` | `code`, `language` | – | `filename`, `complexity` |
| Slide | `kicker` → `eyebrow`; `steps` → `codeNotes`; `complexityNote` → `complexity` | `title`, `filename`, `language`, `code`, `theme` | – | – |
| Sách | – | `code` | – | `language`, `codeNotes`, `filename`, `complexity` |

#### 19. Ví dụ minh họa có lời giải (`worked-example`)

Bắt buộc: `problem`, `steps`, `answer`. Tùy chọn: `givenLatex`, `strategy`, `insight`, `visual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `solution` → `answer` | `problem`, `steps` | – | `givenLatex`, `strategy`, `insight`, `visual` |
| Slide | `kicker` → `eyebrow`; `problemStatement` → `problem`; `givenFormula` → `givenLatex`; `strategyTitle` → `strategy.title`; `strategySummary` → `strategy.detail`; `keyInsight` → `insight`; `finalAnswer` → `answer` | `title`, `steps`, `theme` | `fastCalcExpression` (tính trước, đưa vào steps) | `visual` |
| Sách | `solution` → `answer` | `problem` | – | `steps`, `givenLatex`, `strategy`, `insight`, `visual` |

#### 20. Tổng kết & Checklist (`summary-checklist`)

Bắt buộc: `checklist`. Tùy chọn: `nextAction`, `nextLesson`, `reading`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `items` → `checklist` | `nextAction` | – | `nextLesson`, `reading` |
| Slide | `kicker` → `eyebrow`; `items` → `checklist`; `homeworkTask` → `nextAction`; `nextSession` → `nextLesson`; `readingReference` → `reading` | `title`, `theme` | `actionTitle` (nhãn mục do template đặt) | – |
| Sách | `items` → `checklist` | – | – | `nextAction`, `nextLesson`, `reading` |

#### 21. Kết thúc & Hỏi đáp (`closing-qa`)

Bắt buộc: `questions`. Tùy chọn: `lead`, `instructor`, `contact`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `promptText` → `lead`; `speaker` → `instructor` | `questions` | – | `contact` |
| Slide | `sectionCode` → `eyebrow`; `closingThesis` → `title`; `closingNote` → `lead`; `speakerName`, `speakerRole` → `instructor`; `contactInfo` → `contact`; `referenceText`, `sectionTag` → `footer` | `eyebrow`, `questions`, `theme` | `questionsHeading` (nhãn mục do template đặt) | – |
| Sách | `promptText` → `lead` | `questions` | – | `instructor`, `contact` |

#### 22. Kiến trúc hệ thống (`system-architecture`)

Bắt buộc: `layers`. Tùy chọn: `specs`; chỉ Slide: `nodes`, `edges`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `slaNotes` → `specs` | `layers` | – | – |
| Slide | `sectionCode` → `eyebrow`; `layerLabels` → `layers`; `specRows` → `specs`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `nodes`, `edges`, `theme` | `canvasTitle`, `specTitle` (nhãn mục do template đặt); `terminalTitle` (nhật ký lệnh là ý khác, đặt ở khung riêng); `terminalEntries` (như trên) | – |
| Sách | – | `layers` | – | `specs` |

#### 23. Khảo sát hàm số (`function-analysis`)

Bắt buộc: `formulaLatex`, `visual`. Tùy chọn: `domainLatex`, `keyPoints`, `notations`; chỉ Slide: `supportingVisual`; chỉ Sách: `supportingVisual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `expression` → `formulaLatex`; `domain` → `domainLatex`; `extrema` → `keyPoints` | – | – | `visual`, `notations` |
| Slide | `sectionCode` → `eyebrow`; `plot` → `visual`; `variationTable` → `supportingVisual`; `formulaParts` → `formulaLatex`; `formulaTerms` → `notations`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `subtitle`, `theme` | `fastCalcExpression` (gọi fast* ở ngoài, đưa hình qua `visual`); `formulaTitle` (nhãn mục do template đặt); `equationTag` (số hiệu chỉ dùng ở mẫu Định nghĩa) | `domainLatex`, `keyPoints` |
| Sách | `expression` → `formulaLatex` | – | – | `visual`, `domainLatex`, `keyPoints`, `notations`, `supportingVisual` |

#### 24. Phân tích lực Vật lý (`physics-force-diagram`)

Bắt buộc: `visual`, `quantities`. Tùy chọn: `steps`, `conditions`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `forces` → `quantities`; `inclineDeg` → `visual` | – | `maxItems` (thay bằng sức chứa) | `steps`, `conditions` |
| Slide | `sectionCode` → `eyebrow`; `diagramLabel`, `inclineAngleDeg`, `bodyLabel`, `vectors` → `visual`; `equations` → `steps`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `quantities`, `theme` | `useDomainVisual` (luôn dùng hình chuyên ngành); `equationTitle` (nhãn mục do template đặt) | `conditions` |
| Sách | `forces` → `quantities` | – | – | `visual`, `steps`, `conditions` |

#### 25. Thí nghiệm Vật lý (`physics-experiment-lab`)

Bắt buộc: `visual`, `conclusion`. Tùy chọn: `formulaLatex`, `hypothesis`, `apparatus`, `measurements`; chỉ Slide: `supportingVisual`; chỉ Sách: `supportingVisual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `measurement` → `measurements`; `regressionNote` → `conclusion` | `hypothesis` | – | `visual`, `formulaLatex`, `apparatus` |
| Slide | `sectionCode` → `eyebrow`; `apparatusSummary` → `apparatus`; `circuit` → `visual`; `plotTitle`, `plotSubtitle`, `xLabel`, `yLabel`, `xUnit`, `yUnit`, `points` → `supportingVisual`; `tableTitle`, `columns`, `rows` → `measurements`; `conclusionBody` → `conclusion`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `theme` | `conclusionHeading` (nhãn mục do template đặt) | `formulaLatex`, `hypothesis` |
| Sách | `measurement` → `measurements` | – | – | `visual`, `conclusion`, `formulaLatex`, `hypothesis`, `apparatus`, `supportingVisual` |

#### 26. Phản ứng & Năng lượng Hóa học (`chemistry-reaction`)

Bắt buộc: `formulaLatex`, `visual`. Tùy chọn: `conditions`, `enthalpyLatex`, `mechanismSteps`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `equation` → `formulaLatex`; `enthalpy` → `enthalpyLatex`; `mechanismNote` → `mechanismSteps` | – | – | `visual`, `conditions` |
| Slide | `sectionCode` → `eyebrow`; `equationLatex` → `formulaLatex`; `conditionsLabel` → `conditions`; `energy`, `energyProfile` → `visual`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `mechanismSteps`, `theme` | `mechanismHeading` (nhãn mục do template đặt) | `enthalpyLatex` |
| Sách | `equation` → `formulaLatex` | – | – | `visual`, `conditions`, `enthalpyLatex`, `mechanismSteps` |

#### 27. Cấu trúc phân tử & Bohr (`chemistry-molecular`)

Bắt buộc: `formulaLatex`, `visual`. Tùy chọn: `geometry`, `properties`, `insight`; chỉ Slide: `supportingVisual`; chỉ Sách: `supportingVisual`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `formula` → `formulaLatex` | `geometry`, `properties` | – | `visual`, `insight` |
| Slide | `sectionCode` → `eyebrow`; `moleculeName` → `title`; `iupacFormula` → `formulaLatex`; `geometryNote` → `geometry`; `bohrAtom` → `supportingVisual`; `atoms`, `bonds` → `visual`; `specRows` → `properties`; `polaritySummary` → `insight`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `theme` | `specTitle` (nhãn mục do template đặt) | – |
| Sách | `formula` → `formulaLatex` | – | – | `visual`, `geometry`, `properties`, `insight`, `supportingVisual` |

#### 28. Vết thực thi thuật toán (`algorithm-trace`)

Bắt buộc: `visual`. Tùy chọn: `lead`, `complexity`, `invariant`; chỉ Slide: `code`, `language`, `filename`; chỉ Sách: `code`, `language`, `filename`.

| Studio | Đổi tên | Giữ nguyên | Bỏ | Thêm mới |
| --- | --- | --- | --- | --- |
| Video | `algorithm` → `title`; `values` → `visual` | `complexity` | `maxItems` (thay bằng sức chứa) | `lead`, `invariant` |
| Slide | `sectionCode` → `eyebrow`; `targetLabel`, `frames`, `traceTable` → `visual`; `timeComplexity`, `spaceComplexity` → `complexity`; `sourceCitation`, `sectionTag` → `footer` | `eyebrow`, `title`, `filename`, `language`, `code`, `theme` | `fastGraphDemo`, `fastGraphSource`, `fastGraphTarget` (gọi fast* ở ngoài, đưa hình qua `visual`) | `lead`, `invariant` |
| Sách | `algorithm` → `title` | – | – | `visual`, `lead`, `complexity`, `invariant`, `code`, `language`, `filename` |

## 4. Layouts

Tên component giữ nguyên, chỉ đổi tên vùng.

| Nhóm | Vùng | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- | --- |
| `shell` | `header`, `children`, `footer` | `VideoFrame` | `SlideLayoutShell` (`kicker` vào `header`) | `BookSectionShell` (`kicker`, `title`, `subtitle` → `header`) |
| `split` | `primary`, `secondary`, `ratio` | `SplitFrame` (`left` → `primary`, `right` → `secondary`, `ratioPreset` → `ratio`) | `SplitSlideLayout` (`left`, `right` như bên) | `SplitBlockLayout` (`left`, `right` như bên) |
| `grid` | `items`, `columns` | `BentoGridFrame` | `GridSlideLayout` (`children` → `items`) | `GridBlockLayout` (`children` → `items`) |
| `comparison` | `left`, `right`, `verdict` | `ComparisonFrame` (`columns` → `left`, `right`) | `ComparisonSlideLayout` (`columns` như bên) | `ComparisonBlockLayout` (`columns` như bên; bỏ `connector`) |
| `focus` | `focus`, `aside` | `FocusInsetFrame` (`primary` → `focus`, `inset` → `aside`) | `FocusSlideLayout` (`primary` → `focus`, `secondary` → `aside`) | `FocusBlockLayout` (như bên) |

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
| 11 | `ConnectorAnnotation` | Mũi tên chú thích | `from`, `to`, `title` | `shape`, `tone` |
| 12 | `Callout` | Hộp ghi chú | `children` | `title`, `tone` |
| 13 | `QuoteBlock` | Trích dẫn | `quote` | `author`, `source` |
| 14 | `SectionHeader` | Tiêu đề mục | `title` | `eyebrow`, `subtitle`, `badge`, `align` |
| 15 | `BeforeAfterCompare` | So sánh trước và sau | `before`, `after` | `title`, `caption`, `beforeLabel`, `afterLabel` |
| 16 | `CodeBlock` | Khối mã nguồn | `code` | `title`, `caption`, `language`, `highlightLines`, `showLineNumbers` |
| 17 | `MediaFrame` | Khung ảnh và phim | `src` + `alt`, hoặc `children` | `title`, `caption`, `src`, `alt`, `children`, `source`, `aspectRatio`, `fit` |
| 18 | `SurfaceCard` | Thẻ nội dung | `children` | `title`, `variant`, `tone` |

Thuộc tính về nhịp được thêm: Video `delayFrames`, `durationFrames`, `staggerFrames`; Slide `stepSync`, `activeStep`, `printMode`, `morphId`; Sách không có.

### 5.2. Tên cũ và tên mới

Mục con ở mọi khối: `label` → `title`; `description`, `subtitle`, `reason` → `detail`; `highlighted`, `highlight`, `active`, `accent` → `emphasis`. Bảng dưới ghi thêm phần riêng của từng khối.

| Khối | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- |
| `ScientificNumber` | `to` → `value`; `uncertaintyTo` → `uncertainty`; bỏ `from`, `uncertaintyFrom` (số chạy là `AnimatedNumber`) | `label` → `title` | `label` → `title`; `value`, `uncertainty` chỉ nhận số |
| `AnnotatedEquation` | `annotations[]`: `label` → `symbolLatex`, `sublabel` → `meaning`; bỏ `offsetPercent`, `position`, `color` | `annotations[]`: `symbol` → `symbolLatex` | như SlideKit |
| `EquationDerivation` | giữ | `subtitle` → `caption`; bỏ `revealMode`, `showStepIndex` | giữ |
| `TimelineRail` | `highlighted` → `emphasis` | `milestones` → `items`, `date` → `time`; `subtitle` → `caption` | `highlighted` → `emphasis` |
| `ProcessChevronFlow` | `label` → `title`, `active` → `emphasis` | `subtitle` → `caption` | `label` → `title`, `active` → `emphasis` |
| `CycleRadialDiagram` | `label` → `title`; bỏ `size` | `stages` → `nodes`; bỏ `centerSubtitle` | `label` → `title`; bỏ `size` |
| `HierarchyTreeGraph` | `label` → `title` | `subtitle` → `caption`; bỏ `edgeStyle` | `label` → `title` |
| `MatrixQuadrant2x2` | `highlighted` → `emphasis` | `xAxis`, `yAxis` → `xAxisLabel`, `yAxisLabel`; ô chữ → mục có `title`; `items` (điểm trên mặt phẳng) → hình phân tán | `highlighted` → `emphasis` |
| `VennOverlapDiagram` | `label` → `title`; bỏ `color`, `width`, `height` | `intersectionDetail` → `caption` | `label` → `title`; bỏ `width`, `height` |
| `ConnectorAnnotation` | `label` → `title`; tọa độ theo phần trăm; bỏ `width`, `height` | mỗi mục của `annotations` thành một khối; `kind` → `shape`, bỏ kiểu ngoặc `brace` | như Remotion |
| `Callout` | `CalloutBox`; `label` → `title`; bỏ `variant`, `showIcon` | `CalloutBox`; `kind` → `tone`; `reference` → `title` | `BookCallout` |
| `QuoteBlock` | làm mới | `QuotePullBlock`; bỏ `align` | `BookQuotePullBlock` |
| `SectionHeader` | `kicker` → `eyebrow`, `stepBadge` → `badge`; bỏ `showAccentRule` | làm mới | như Remotion |
| `BeforeAfterCompare` | làm mới | `subtitle` → `caption`; bỏ `initialPosition` | giữ |
| `CodeBlock` | `CodeSnippet` | `filename` → `title`; `highlightLines` chỉ nhận mảng số; bỏ `stepHighlightMap`, `syntaxTheme`, `startLine`, `dimInactiveLines` | `CodeView` |
| `MediaFrame` | bỏ kiểu co `fill` | `MediaMaskFrame`; `credit` → `source`; bỏ `shape`, `zoom` | `BookImage` |
| `SurfaceCard` | `GlassSurface`; bỏ `rimLight`, `sheen` và các thuộc tính màu | `LiquidGlassPanel`; bỏ `meta`, `shimmer`, `depth` | `BookSurfaceCard`; `paper` → `surface`, `muted` → `elevated`, `bordered` → `outline`, `accent` → `tone="info"` |

Các thuộc tính sau bỏ ở mọi khối: `color`, `accentColor`, `backgroundColor`, `fontSize`, `surface`. Màu và cỡ chữ lấy từ theme.

### 5.3. Sắc thái

| `tone` | Remotion | SlideKit (`kind`) | MDX-Book |
| --- | --- | --- | --- |
| `neutral` | – | `note` | `note` |
| `info` | `info`, `theorem` | `definition`, `insight` | `important` |
| `success` | `success`, `tip` | `intuition` | `tip` |
| `warning` | `warning` | `warning` | `warning` |
| `danger` | `danger` | – | – |

Phần nghĩa bị mất ("Định lý", "Trực giác", "Mẹo") chuyển vào `title`.

### 5.4. Khối đặc thù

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
4. **Bỏ 12 thuộc tính ở kiểu gốc Video.** Ai cần bố cục khác thì dùng layout hoặc viết cảnh riêng.
5. **Template không tính toán.** Các thuộc tính `fastCalc*`, `fastGeo*`, `fastStats*`, `fastGraph*` bị bỏ; người gọi tính trước rồi truyền hình vào.
6. **`split` đổi `left`, `right` thành `primary`, `secondary`** theo guide-008. Có 98 tệp ví dụ Remotion dùng `SplitFrame`.
7. **Khối đặc thù cũng mang tiền tố studio.** `TitleCard` được 104 ví dụ dùng.
8. **Khối trùng tên ở hai studio** vẫn để là đặc thù: `KineticText` (Remotion, SlideKit) và `TopicPillBar` (Remotion, MDX-Book). Theo mục 8.2 của guide-008, khối hai studio cùng cần phải vào lõi; nhưng lõi đã chốt 18 khối. Chủ dự án cần chọn.
9. **`visual` nhận mọi `ReactNode`.** Kiểu dữ liệu không ép được đó là hình chuyên ngành; cổng kiểm phải làm việc này.
