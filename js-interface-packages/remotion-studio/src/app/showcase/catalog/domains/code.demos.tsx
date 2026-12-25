import React from 'react';
import {VideoStageLayout} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {
  CodeWindow,
  CodeReveal,
  CodeLineHighlighter,
  CodeAnnotation,
  CodeDiff,
  CodeTerminalConsole,
  CodePseudocodeBlock,
  CodeExecutionWatchPanel,
  CodeFileTreeExplorer,
  CodeNotebookCell,
  CodeStepPlayer,
  CodeHttpApiPlayground,
} from '@lib/code';

const SAMPLE_CODE_LINES = [
  '# Tích phân gần đúng hình thang (Tin & Toán THPT)',
  'def trapezoidal_integral(f, a, b, n=100):',
  '    h = (b - a) / n',
  '    total = 0.5 * (f(a) + f(b))',
  '    for i in range(1, n):',
  '        x_i = a + i * h',
  '        total += f(x_i)',
  '    return total * h',
  ];

export const CodeWindowDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow
      width={1100}
      showWindowControls
      tabs={[
        {id: 'main',
  filename: 'integral.py',
  languageLabel: 'Python 3.12',
  modified: true},
  {id: 'test',
  filename: 'queries.sql',
  languageLabel: 'SQL'},
  ]}
      activeTabId="main"
      footer={
        <>
          <span>Python • Phương pháp hình thang</span>
          <span>UTF-8 • O(n)</span>
        </>
      }
    >
      <CodeReveal
        lines={SAMPLE_CODE_LINES}
        mode="line"
        framesPerStep={1}
        showCursor={false}
        showIndentGuides
        indentSize={4}
      />
    </CodeWindow>
  </VideoStageLayout>
);

export const CodeRevealDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow filename="binary_search.cpp" language="cpp" languageLabel="C++17" width={1100} showWindowControls>
      <CodeReveal
        lines={[
          '#include <vector>',
  'int binarySearch(const std::vector<int>& a, int target) {',
  '  int l = 0, r = (int)a.size() - 1;',
  '  while (l <= r) {',
  '    int mid = l + (r - l) / 2;',
  '    if (a[mid] == target) return mid;',
  '    (a[mid] < target) ? (l = mid + 1) : (r = mid - 1);',
  '  }',
  '  return -1;',
  '}',
  ]}
        mode="typewriter"
        charsPerFrame={3.0}
        delayFrames={8}
        showIndentGuides
        indentSize={2}
      />
    </CodeWindow>
  </VideoStageLayout>
);

export const LineHighlighterDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow filename="integral.py" languageLabel="Python" width={1100} showWindowControls>
      <CodeLineHighlighter
        lines={SAMPLE_CODE_LINES}
        showIndentGuides
        indentSize={4}
        steps={[
          {range: [2,
  4],
  startFrame: 0},
  {range: [5,
  7],
  startFrame: 28,
  color: '#fbbf24'},
  {range: [8,
  8],
  startFrame: 56,
  extraRanges: [[3,
  3]],
  color: '#34d399'},
  ]}
        inlineHighlights={[
          {line: 6,
  match: 'a + i * h',
  color: '#fbbf24'},
  {line: 8,
  match: 'total * h',
  color: '#34d399'},
  ]}
      />
    </CodeWindow>
  </VideoStageLayout>
);

export const CodeAnnotationDemo: React.FC = () => (
  <VideoStageLayout align="start" padding={120}>
    <CodeWindow filename="integral.py" languageLabel="Python" width={880} showWindowControls>
      <CodeLineHighlighter
        lines={SAMPLE_CODE_LINES}
        focusRange={[5,
  7]}
        dimOpacity={0.36}
        showIndentGuides
        indentSize={4}
      />
      <CodeAnnotation
        targetRange={[5,
  7]}
        side="right"
        maxWidth={430}
        text="Cộng dồn giá trị hàm tại các mốc chia trong đoạn"
        latex="S_n = h\left(\frac{f(a)+f(b)}{2} + \sum_{i=1}^{n-1} f(a + ih)\right)"
        delayFrames={10}
      />
    </CodeWindow>
  </VideoStageLayout>
);

export const CodeDiffDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow
      filename="two_sum.py"
      languageLabel="Python • Split Diff"
      width={1420}
      showWindowControls
      footer={
        <>
          <span>Vét cạn O(n²) → Bảng băm O(n)</span>
          <span>Split View + Word Diff</span>
        </>
      }
    >
      <CodeDiff
        layout="split"
        delayFrames={8}
        rows={[
          {type: 'unchanged',
  text: 'def two_sum(nums, target):'},
  {type: 'removed',
  text: '    for i in range(len(nums)):'},
  {type: 'removed',
  text: '        for j in range(i + 1, len(nums)):'},
  {type: 'removed',
  text: '            if nums[i] + nums[j] == target:'},
  {type: 'removed',
  text: '                return [i, j]'},
  {type: 'added',
  text: '    seen = {}'},
  {type: 'added',
  text: '    for i, x in enumerate(nums):'},
  {type: 'added',
  text: '        if target - x in seen:'},
  {type: 'added',
  text: '            return [seen[target - x], i]'},
  {type: 'added',
  text: '        seen[x] = i'},
  ]}
      />
    </CodeWindow>
  </VideoStageLayout>
);

export const TerminalConsoleDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeTerminalConsole
      title="Terminal — python3 prime_check.py"
      shellLabel="Python 3.12 • UTF-8"
      width={1140}
      lines={[
        {kind: 'command',
  prompt: '$ ',
  text: 'python3 prime_check.py',
  startFrame: 0},
  {kind: 'stdin',
  prompt: 'Nhập số nguyên dương n = ',
  text: '29',
  startFrame: 20},
  {kind: 'info',
  text: 'Kiểm tra ước từ 2 đến floor(sqrt(29)) = 5...',
  startFrame: 38},
  {kind: 'success',
  text: '✓ Kết quả: 29 là số nguyên tố!',
  startFrame: 56},
  {kind: 'command',
  prompt: '$ ',
  text: 'python3 prime_check.py < bad_input.txt',
  startFrame: 76},
  {kind: 'stderr',
  text: 'ValueError: n phải là số nguyên >= 2',
  startFrame: 98},
  ]}
      footer={
        <>
          <span>Exit Code: 0 → 1</span>
          <span>stdin / stdout / stderr</span>
        </>
      }
    />
  </VideoStageLayout>
);

export const PseudocodeBlockDemo: React.FC = () => (
  <VideoStageLayout>
    <CodePseudocodeBlock
      algorithmNumber="Thuật toán 1"
      title="Tìm kiếm nhị phân (Binary Search)"
      inputLatex="\\text{Mảng tăng } A[0..n-1], \\; \\text{giá trị cần tìm } x"
      outputLatex="\\text{Chỉ số } k \\text{ sao cho } A[k] = x \\text{ hoặc } -1"
      width={1200}
      lines={[
        {text: 'Set $l \\leftarrow 0, \\; r \\leftarrow n - 1$',
  indent: 0},
  {text: 'while $l \\le r$ do',
  indent: 0,
  commentLatex: 'O(\\log n)'},
  {text: 'Set $mid \\leftarrow \\lfloor (l + r) / 2 \\rfloor$',
  indent: 1},
  {text: 'if $A[mid] = x$ then',
  indent: 1},
  {text: 'return $mid$',
  indent: 2},
  {text: 'else if $A[mid] < x$ then $l \\leftarrow mid + 1$',
  indent: 1},
  {text: 'else $r \\leftarrow mid - 1$',
  indent: 1},
  {text: 'return $-1$',
  indent: 0},
  ]}
      steps={[
        {range: [1,
  1],
  startFrame: 0},
  {range: [2,
  3],
  startFrame: 24,
  color: '#fbbf24'},
  {range: [4,
  5],
  startFrame: 48,
  color: '#34d399'},
  {range: [6,
  7],
  startFrame: 72},
  ]}
    />
  </VideoStageLayout>
);

const BINARY_SEARCH_PY = [
  'def binary_search(a, target):',
  '    l, r = 0, len(a) - 1',
  '    while l <= r:',
  '        mid = (l + r) // 2',
  '        if a[mid] == target:',
  '            return mid',
  '        l = mid + 1 if a[mid] < target else l',
  '        r = mid - 1 if a[mid] > target else r',
  '    return -1',
  ];

export const ExecutionWatchPanelDemo: React.FC = () => (
  <VideoStageLayout padding={56}>
    <SplitFrame
      ratio={[1.15,
  1]}
      gap={24}
      primary={
        <CodeWindow filename="binary_search.py" language="python" width="100%" fontSize={21} lineHeight={36} showWindowControls>
          <CodeLineHighlighter
            lines={BINARY_SEARCH_PY}
            showIndentGuides
            indentSize={4}
            steps={[
              {range: [2,
  2],
  startFrame: 0},
  {range: [4,
  7],
  startFrame: 30,
  color: '#fbbf24'},
  {range: [4,
  6],
  startFrame: 65,
  color: '#34d399'},
  ]}
          />
        </CodeWindow>
      }
      secondary={
        <CodeExecutionWatchPanel
          title="Trace — target = 13"
          width="100%"
          snapshots={[
            {
              startFrame: 0,
  line: 2,
  label: 'Khởi tạo biên',
  variables: [
                {name: 'l',
  latexName: 'l',
  value: 0,
  type: 'int'},
  {name: 'r',
  latexName: 'r',
  value: 5,
  type: 'int'},
  {name: 'mid',
  latexName: '\\text{mid}',
  value: '—',
  type: 'int'},
  ],
  arrayState: {
                name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  pointers: [
                  {name: 'l',
  index: 0,
  color: '#38bdf8'},
  {name: 'r',
  index: 5,
  color: '#f87171'},
  ],
  },
  callStack: [{fn: 'binary_search',
  args: 'a, 13',
  state: 'active'}],
  },
  {
              startFrame: 30,
  line: 4,
  label: 'a[2] = 9 < 13',
  variables: [
                {name: 'l',
  latexName: 'l',
  value: 3,
  type: 'int'},
  {name: 'r',
  latexName: 'r',
  value: 5,
  type: 'int'},
  {name: 'mid',
  latexName: '\\text{mid}',
  value: 2,
  type: 'int'},
  ],
  arrayState: {
                name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  highlightedIndices: [2],
  pointers: [
                  {name: 'mid',
  index: 2,
  color: '#fbbf24'},
  {name: 'l',
  index: 3,
  color: '#38bdf8'},
  {name: 'r',
  index: 5,
  color: '#f87171'},
  ],
  },
  callStack: [{fn: 'binary_search',
  args: 'a, 13',
  state: 'active'}],
  },
  {
              startFrame: 65,
  line: 6,
  label: 'Tìm thấy tại mid = 3',
  variables: [
                {name: 'l',
  latexName: 'l',
  value: 3,
  type: 'int'},
  {name: 'r',
  latexName: 'r',
  value: 5,
  type: 'int'},
  {name: 'mid',
  latexName: '\\text{mid}',
  value: 3,
  type: 'int'},
  ],
  arrayState: {
                name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  sortedIndices: [3],
  pointers: [
                  {name: 'mid',
  index: 3,
  color: '#34d399'},
  {name: 'l',
  index: 3,
  color: '#38bdf8'},
  {name: 'r',
  index: 5,
  color: '#f87171'},
  ],
  },
  callStack: [{fn: 'binary_search',
  args: 'a, 13',
  state: 'returning',
  returnValue: 3}],
  },
  ]}
        />
      }
    />
  </VideoStageLayout>
);

export const FileTreeExplorerDemo: React.FC = () => (
  <VideoStageLayout padding={56}>
    <SplitFrame
      ratio={[1,
  1.35]}
      gap={24}
      primary={
        <CodeFileTreeExplorer
          title="WEB-THPT-12"
          width="100%"
          activeSteps={[
            {path: 'index.html',
  startFrame: 0},
  {path: 'styles/theme.css',
  startFrame: 32},
  {path: 'scripts/quiz.js',
  startFrame: 64},
  ]}
          nodes={[
            {name: 'index.html',
  kind: 'file',
  status: 'modified',
  badge: 'HTML'},
  {
              name: 'styles',
  kind: 'folder',
  expanded: true,
  children: [
                {name: 'theme.css',
  kind: 'file',
  status: 'added',
  badge: 'NEW'},
  {name: 'legacy.css',
  kind: 'file',
  status: 'deleted'},
  ],
  },
  {
              name: 'scripts',
  kind: 'folder',
  expandAtFrame: 24,
  children: [
                {name: 'quiz.js',
  kind: 'file',
  status: 'modified',
  description: 'Chấm điểm'},
  {name: 'data.json',
  kind: 'file'},
  ],
  },
  ]}
        />
      }
      secondary={
        <CodeWindow filename="index.html" language="html" languageLabel="HTML5" width="100%" showWindowControls>
          <CodeReveal
            lines={[
              '<!doctype html>',
  '<html lang="vi">',
  '  <head>',
  '    <link rel="stylesheet" href="styles/theme.css" />',
  '  </head>',
  '  <body>',
  '    <main id="quiz-root"></main>',
  '    <script src="scripts/quiz.js"></script>',
  '  </body>',
  '</html>',
  ]}
            framesPerStep={5}
            showIndentGuides
            indentSize={2}
          />
        </CodeWindow>
      }
    />
  </VideoStageLayout>
);

export const NotebookCodeCellDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeNotebookCell
      executionCount={1}
      title="Vật lý tính toán — Con lắc đơn (Euler-Cromer)"
      language="python"
      width={1180}
      codeRevealMode="line"
      framesPerStep={6}
      executionTimeLabel="8.4 ms"
      code={[
        'import math',
  'g, L, theta0 = 9.81, 1.0, 0.20  # rad',
  'T_exact = 2 * math.pi * math.sqrt(L / g)',
  'omega = math.sqrt(g / L)',
  'print(f"T = {T_exact:.4f} s, omega = {omega:.3f} rad/s")',
  ]}
      outputText="T = 2.0061 s, omega = 3.132 rad/s"
      outputLatex="T = 2\\pi\\sqrt{\\frac{L}{g}} \\approx 2.0061\\text{ s}, \\quad \\omega = \\sqrt{\\frac{g}{L}} \\approx 3.132\\text{ rad/s}"
      outputTable={{
        columns: ['t (s)',
  'theta (rad)',
  'v (m/s)',
  'E (J)'],
  rows: [
          ['0.00',
  '0.2000',
  '0.000',
  '0.1956'],
  ['0.50',
  '0.0012',
  '-0.626',
  '0.1956'],
  ['1.00',
  '-0.1999',
  '-0.004',
  '0.1956'],
  ],
  }}
    />
  </VideoStageLayout>
);

export const CodeStepPlayerDemo: React.FC = () => (
  <VideoStageLayout padding={44}>
    <CodeStepPlayer
      filename="gcd_euclid.py"
      language="python"
      languageLabel="Python 3.12"
      width={1620}
      watchTitle="Call Stack & Biến"
      terminalTitle="Console — python3 gcd_euclid.py"
      lines={[
        'def gcd(a, b):',
  '    if b == 0:',
  '        return a',
  '    return gcd(b, a % b)',
  '',
  'ans = gcd(48, 18)',
  'print("GCD =", ans)',
  ]}
      walkthroughSteps={[
        {
          startFrame: 0,
  title: 'Gọi gcd(48, 18)',
  focusRange: [6,
  6],
  annotation: {
            targetLine: 6,
  side: 'bottom',
  text: 'Bắt đầu bài toán ước chung lớn nhất',
  latex: '\\gcd(48, 18)',
  },
  variables: [
            {name: 'a',
  value: 48,
  type: 'int'},
  {name: 'b',
  value: 18,
  type: 'int'},
  ],
  callStack: [{fn: 'gcd',
  args: '48, 18',
  state: 'active'}],
  },
  {
          startFrame: 32,
  title: 'Đệ quy bước 1: 48 mod 18 = 12',
  focusRange: [4,
  4],
  color: '#fbbf24',
  inlineHighlights: [{line: 4,
  match: 'a % b',
  color: '#fbbf24'}],
  variables: [
            {name: 'a',
  value: 18,
  type: 'int'},
  {name: 'b',
  value: 12,
  type: 'int'},
  ],
  callStack: [
            {fn: 'gcd',
  args: '48, 18',
  state: 'waiting'},
  {fn: 'gcd',
  args: '18, 12',
  state: 'active'},
  ],
  },
  {
          startFrame: 66,
  title: 'Đạt điều kiện dừng b = 0 tại gcd(6, 0)',
  focusRange: [2,
  3],
  color: '#34d399',
  variables: [
            {name: 'a',
  value: 6,
  type: 'int'},
  {name: 'b',
  value: 0,
  type: 'int'},
  ],
  callStack: [
            {fn: 'gcd',
  args: '48, 18',
  state: 'waiting'},
  {fn: 'gcd',
  args: '18, 12',
  state: 'waiting'},
  {fn: 'gcd',
  args: '6, 0',
  state: 'returning',
  returnValue: 6},
  ],
  },
  {
          startFrame: 98,
  title: 'In kết quả ra Console',
  focusRange: [7,
  7],
  color: '#38bdf8',
  variables: [{name: 'ans',
  value: 6,
  type: 'int'}],
  callStack: [{fn: 'gcd',
  args: '48, 18',
  state: 'returning',
  returnValue: 6}],
  },
  ]}
      terminalLines={[
        {kind: 'command',
  prompt: '$ ',
  text: 'python3 gcd_euclid.py',
  startFrame: 0},
  {kind: 'success',
  text: 'GCD = 6',
  startFrame: 100},
  ]}
    />
  </VideoStageLayout>
);

export const HttpApiPlaygroundDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeHttpApiPlayground
      title="REST API — Tính điểm chuẩn & Xếp loại"
      method="POST"
      url="https://api.school.edu.vn/v1/scores/evaluate"
      queryBadge="JSON"
      width={1420}
      statusCode={200}
      statusText="OK"
      latencyMs={24}
      delayFrames={4}
      responseDelayFrames={26}
      requestHeaders={[
        {key: 'Content-Type',
  value: 'application/json'},
  {key: 'Authorization',
  value: 'Bearer eyJhbGciOi...'},
  ]}
      requestBody={{
        studentId: 'HS-12A1-08',
  scores: {math: 9.2,
  physics: 8.75,
  informatics: 9.5},
  }}
      responseHeaders={[
        {key: 'Content-Type',
  value: 'application/json; charset=utf-8'},
  {key: 'X-Cache',
  value: 'MISS'},
  ]}
      responseBody={{
        ok: true,
  average: 9.15,
  rank: 'Gioi',
  eligiblePrograms: ['Khoa hoc May tinh',
  'Toan - Tin'],
  }}
      highlightResponseLines={[3,
  4]}
    />
  </VideoStageLayout>
);
