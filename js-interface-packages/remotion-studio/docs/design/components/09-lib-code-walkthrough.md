# 09. Thư viện Code Walkthrough — `@lib/code`

Thư viện phục vụ video giải thích mã nguồn đa ngôn ngữ (Python, C++, SQL, HTML, JS/TS), bài giảng Tin học – Toán – Vật lý – Hóa học THPT và so sánh refactor với **inline style + inline SVG thuần**, đảm bảo tính nhất quán tuyệt đối từng pixel giữa các frame.

## Danh sách file trong thư viện

```text
src/libs/code/
├── tokenizers.ts          # Bộ tách token đa ngôn ngữ (TS/JS, Python, C++, SQL, HTML, Plain) & sliceTokensToLength
├── CodeContext.tsx        # Ngữ cảnh đồng bộ fontSize, lineHeight, paddingTop, scrollOffsetLines & tokenizeLine
├── CodeWindow.tsx         # Khung cửa sổ code, tabs, window controls, footer, cuộn viewport mượt
├── CodeReveal.tsx         # Hiện code theo dòng, nhóm dòng (revealGroups) hoặc gõ từng ký tự không nháy màu
├── LineHighlighter.tsx    # Dim dòng nền, trượt thanh focus đa chặng (steps), focusRanges rời rạc & inlineHighlights
├── CodeAnnotation.tsx     # Mũi tên / ngoặc khối SVG + ghi chú đa hướng (right/left/bottom/inline-below) kèm LaTeX
├── CodeDiff.tsx           # So sánh mã nguồn Unified hoặc Split 2 cột với số dòng kép & word-level diff
├── TerminalConsole.tsx    # Khung giả lập Terminal / Console I/O (stdin/stdout/stderr, Python REPL, cuộn mượt)
├── PseudocodeBlock.tsx    # Khối Mã giả chuẩn SGK/HSG kết hợp từ khóa in đậm + LaTeX nội dòng + thanh focus từng bước
├── ExecutionWatchPanel.tsx # Bảng theo dõi biến, con trỏ mảng trượt mượt và ngăn xếp đệ quy Call Stack
├── FileTreeExplorer.tsx   # Cây thư mục dự án đóng/mở theo timeline, badge trạng thái & mũi tên chỉ tệp đang giảng
├── NotebookCodeCell.tsx   # Khối kiểu Jupyter/Colab kết hợp code In [n]: và kết quả Out [n]: (text/LaTeX/bảng)
├── CodeStepPlayer.tsx     # Trình điều phối walkthrough all-in-one đồng bộ code, focus, annotation, watch & terminal
└── HttpApiPlayground.tsx  # Khung minh họa Request/Response REST JSON, Status Code & Latency cho DevRel/Web API
```

## Nguyên tắc thiết kế riêng cho Code Video

- **Chiều cao dòng cố định (`LINE_HEIGHT`)**: Mọi tính toán vị trí thanh highlight, cuộn dòng và mũi tên chú thích đều dựa trên công thức:
  `y = paddingTop + (lineNumber - 1) * lineHeight`
  Nhờ đó không cần đo DOM (`getBoundingClientRect`), render deterministic 100%.
- **Đồng bộ metric & ngôn ngữ qua `CodeContext`**: `CodeWindow` tự động phân giải ngôn ngữ (`language` hoặc suy luận từ `filename`/`languageLabel`) và truyền `fontSize`, `lineHeight`, `paddingTop`, `paddingBottom`, `tokenizeLine` xuống toàn bộ component con.
- **Không giật chiều cao & không nháy màu khi gõ**: `CodeReveal` giữ nguyên chiều cao khung tổng và gọi `sliceTokensToLength()` trên dòng đã tách token sẵn, loại bỏ hoàn toàn hiện tượng nhấp nháy màu chuỗi khi gõ typewriter.

## Đặc tả Component chính (v2 P0)

### 1. `CodeWindow`
- **Props**:
  - `filename?: string`, `languageLabel?: string`, `language?: 'ts' | 'js' | 'python' | 'cpp' | 'sql' | 'html' | 'plain'`
  - `tabs?: CodeWindowTab[]`, `activeTabId?: string` (chuyển tab nhiều file)
  - `showWindowControls?: boolean`, `footer?: React.ReactNode`
  - `maxVisibleLines?: number`, `scrollToLine?: number` (cuộn mượt bằng `spring()`, vẫn giữ `CodeAnnotation` hai bên không bị cắt)
  - `width?: number | string` (kèm `maxWidth: '100%'`), `fontSize?: number` (`24`), `lineHeight?: number` (`40`), `paddingTop?: number` (`24`), `paddingBottom?: number` (`24`), `tokenizeLine?: CodeTokenizer`

### 2. `CodeReveal`
- **Props**:
  - `lines: string[]`, `mode?: 'line' | 'typewriter'`, `framesPerStep?: number`, `charsPerFrame?: number`, `delayFrames?: number`
  - `showLineNumbers?: boolean`, `showCursor?: boolean`
  - `showIndentGuides?: boolean`, `indentSize?: number` (vạch gióng thụt lề theo đơn vị `ch`)
  - `revealGroups?: number[][]` (mở khóa từng khối lệnh logic theo bước)
  - Kế thừa `fontSize`, `lineHeight`, `paddingTop`, `paddingBottom`, `tokenizeLine` từ `CodeContext`.

### 3. `LineHighlighter`
- **Props**:
  - `lines: string[]`, `focusRange?: [number, number]`, `prevFocusRange?: [number, number]`
  - `focusRanges?: Array<[number, number]>` (highlight nhiều dải dòng rời rạc cùng lúc)
  - `steps?: Array<{range: [number, number]; startFrame: number; color?: string; extraRanges?: Array<[number, number]>}>` (trượt focus liên hoàn qua nhiều bước timeline)
  - `inlineHighlights?: Array<{line: number; match: string; color?: string; occurrence?: number}>` (tô sáng biến/biểu thức nội dòng)
  - `showIndentGuides?: boolean`, `indentSize?: number`, `dimOpacity?: number` (`0.32`)

### 4. `CodeAnnotation`
- **Props**:
  - `targetLine?: number`, `targetRange?: [number, number]` (vẽ dấu ngoặc `{` / `}` ôm khối nhiều dòng)
  - `side?: 'right' | 'left' | 'bottom' | 'inline-below'`
  - `maxWidth?: number` (tự động xuống dòng gọn cho giải thích tiếng Việt dài và `<Latex />`)
  - `text: string`, `latex?: string`, `accentColor?: string`, `delayFrames?: number`
  - Tự động đọc `lineHeight` và `paddingTop` từ `CodeContext`.

### 5. `CodeDiff`
- **Props**:
  - `rows: Array<{type: 'unchanged' | 'removed' | 'added'; text: string; oldLineNumber?: number; newLineNumber?: number}>`
  - `layout?: 'unified' | 'split'` (gộp 1 cột có số dòng kép `old | new`, hoặc đối chiếu song song 2 cột trái–phải)
  - `highlightWordDiff?: boolean` (tô nhấn phần token thay đổi bên trong dòng)
  - Dùng màu nền dẫn xuất từ `theme.colors.tones.danger.ink` / `theme.colors.tones.success.ink`.

### 6. `TerminalConsole`
- **Props**:
  - `title?: string`, `shellLabel?: string`, `defaultPrompt?: string` (`'$ '`)
  - `lines: TerminalLine[]` (hỗ trợ `kind: 'command' | 'stdin' | 'stdout' | 'stderr' | 'success' | 'info' | 'blank'`, `prompt`, `startFrame`, `typewriter`)
  - `maxVisibleLines?: number` (tự động cuộn mượt xuống các dòng mới nhất), `showWindowControls?: boolean`, `footer?: React.ReactNode`.

### 7. `PseudocodeBlock`
- **Props**:
  - `title?: string`, `algorithmNumber?: string`, `inputLatex?: string`, `outputLatex?: string`
  - `lines: Array<string | {text: string; indent?: number; commentLatex?: string}>` (phân tích `$ ... $` nội dòng qua `<Latex />`, tự động in đậm từ khóa thuật toán)
  - `steps?: PseudocodeStep[]` / `focusRange?: [number, number]`, `revealPerStepFrames?: number`, `showIndentGuides?: boolean`.

### 8. `ExecutionWatchPanel`
- **Props**:
  - `title?: string`, `snapshots?: ExecutionSnapshot[]` (đồng bộ theo `startFrame` với `LineHighlighter`)
  - Hỗ trợ `variables` (tự phát hiện và nhấn sáng biến đổi), `arrayState` (mảng 1D + con trỏ `pointers` trượt mượt bằng `spring()`), và `callStack` (ngăn xếp đệ quy active/waiting/returning).

### 9. `FileTreeExplorer`
- **Props**:
  - `title?: string`, `nodes: FileTreeNode[]`, `activePath?: string`, `activeSteps?: FileTreeActiveStep[]`
  - Hỗ trợ đóng/mở thư mục theo `expandAtFrame`, badge trạng thái (`added`, `modified`, `deleted`, `active`), icon file nhận diện theo đuôi mở rộng bằng SVG inline và thanh highlight trượt mượt giữa các bước.

### 10. `NotebookCodeCell`
- **Props**:
  - `executionCount?: number | string`, `title?: string`, `language?: CodeLanguage`, `code: string | string[]`
  - Hỗ trợ `codeRevealMode?: 'instant' | 'line' | 'typewriter'` và `Out [n]:` kết hợp `outputText`, `outputLatex` (`<Latex />`), `outputTable` (bảng DataFrame), hoặc `outputNode`.

### 11. `CodeStepPlayer`
- **Props**:
  - `lines: string[]`, `walkthroughSteps: CodeWalkthroughStep[]`, `terminalLines?: TerminalLine[]`, `maxVisibleLines?: number`
  - Tự động đồng bộ `CodeWindow` (cuộn mượt theo bước), `LineHighlighter` (kèm `inlineHighlights`), `CodeAnnotation`, `ExecutionWatchPanel`, và `TerminalConsole` chỉ từ một mảng cấu hình duy nhất.

### 12. `HttpApiPlayground`
- **Props**:
  - `method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'`, `url: string`, `requestHeaders`, `requestBody`, `statusCode`, `statusText`, `latencyMs`, `responseHeaders`, `responseBody`, `highlightResponseLines`, `layout?: 'split' | 'stacked'`.

## Checklist debug riêng cho `@lib/code`
- **Ghi chú bị tràn khi đặt trong `<SplitFrame>`**: Dùng `side="bottom"` hoặc `side="inline-below"` kèm `maxWidth` trên `CodeAnnotation`.
- **Chữ bị xuống dòng (wrap) làm hỏng tính toán `y`**: Luôn đặt `whiteSpace: 'pre'` trên các dòng code và chỉnh `fontSize` vừa với chiều rộng khung (hoặc bật `maxVisibleLines` + `scrollToLine` với đoạn code dài).
- **Số dòng bị xê dịch khi qua dòng 10**: Đặt `minWidth` cố định và `textAlign: 'right'` cho cột số dòng.
