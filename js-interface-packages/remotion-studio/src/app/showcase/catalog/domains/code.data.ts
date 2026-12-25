import type {RawShowcaseItem} from '../../types';

const demos = () => import('./code.demos');

export const DOMAINS_CODE_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'code-window',
    order: 2040,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeWindow',
  filePath: 'src/lib/domains/code/standalone/CodeWindow.tsx',
  summary: 'Multi-language code window with tabs, window controls, footer, smooth scroll viewport, and CodeContext metric sync.',
  durationInFrames: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CodeWindowDemo),
  usageCode: `import {CodeReveal,
  CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow
    filename="integral.py"
    language="python"
    showWindowControls
    tabs={[
      {id: 'main',
  filename: 'integral.py',
  languageLabel: 'Python 3.12',
  modified: true},
  {id: 'sql',
  filename: 'queries.sql',
  languageLabel: 'SQL'},
  ]}
    activeTabId="main"
  >
    <CodeReveal lines={['def area(x):',
  '    return x ** 3 / 3']} showIndentGuides indentSize={4} />
  </CodeWindow>
);`,
  props: [
      {name: 'language',
  type: "'ts' | 'js' | 'python' | 'cpp' | 'sql' | 'html' | 'plain'",
  defaultValue: 'inferred',
  description: 'Built-in multi-language syntax highlighter propagated via CodeContext.'},
  {name: 'tabs',
  type: 'CodeWindowTab[]',
  defaultValue: 'undefined',
  description: 'Optional multi-file editor tabs with active/modified badges.'},
  {name: 'showWindowControls',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Shows minimal window control dots in the header.'},
  {name: 'maxVisibleLines',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Clips vertical viewport cleanly to N lines while keeping side annotations unclipped.'},
  {name: 'scrollToLine',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Spring-scrolls code viewport to center around the target line.'},
  {name: 'footer',
  type: 'React.ReactNode',
  defaultValue: 'undefined',
  description: 'Optional status/metadata bar rendered at the bottom of the window.'},
  ],
  },
  {
    id: 'code-reveal',
    order: 2050,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeReveal',
  filePath: 'src/lib/domains/code/standalone/CodeReveal.tsx',
  summary: 'Reveals code line-by-line, by revealGroups, or flicker-free typewriter with indentation guides.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CodeRevealDemo),
  usageCode: `import {CodeReveal,
  CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="binary_search.cpp" language="cpp">
    <CodeReveal
      lines={['int l = 0,
  r = n - 1;',
  'while (l <= r) {',
  '  int mid = l + (r - l) / 2;',
  '}']}
      mode="typewriter"
      charsPerFrame={2.4}
      delayFrames={8}
      showIndentGuides
    />
  </CodeWindow>
);`,
  props: [
      {name: 'lines',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Source lines to animate.'},
  {name: 'mode',
  type: "'line' | 'typewriter'",
  defaultValue: "'line'",
  description: 'Line-stepped or pre-tokenized flicker-free typewriter reveal.'},
  {name: 'revealGroups',
  type: 'number[][]',
  defaultValue: 'undefined',
  description: 'Optional 1-indexed line groups revealed together per step.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Renders deterministic vertical indent rails in monospace ch units.'},
  {name: 'indentSize',
  type: 'number',
  defaultValue: '2',
  description: 'Spaces per indentation level for guides.'},
  {name: 'tokenizeLine',
  type: 'CodeTokenizer',
  defaultValue: 'CodeContext',
  description: 'Optional custom tokenizer overriding CodeWindow language.'},
  ],
  },
  {
    id: 'code-line-highlighter',
    order: 2060,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeLineHighlighter',
  filePath: 'src/lib/domains/code/standalone/CodeLineHighlighter.tsx',
  summary: 'Multi-step timeline highlighter supporting disjoint focusRanges, inlineHighlights, and indent guides.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.LineHighlighterDemo),
  usageCode: `import {CodeWindow,
  CodeLineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.py" language="python">
    <CodeLineHighlighter
      lines={lines}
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
      inlineHighlights={[{line: 6,
  match: 'a + i * h',
  color: '#fbbf24'}]}
    />
  </CodeWindow>
);`,
  props: [
      {name: 'lines',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Source lines.'},
  {name: 'focusRange',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: '1-indexed [startLine, endLine] to highlight in single-step mode.'},
  {name: 'steps',
  type: 'LineHighlightStep[]',
  defaultValue: 'undefined',
  description: 'Timeline array of focus ranges & colors smoothly interpolated by frame.'},
  {name: 'focusRanges',
  type: 'Array<[number, number]>',
  defaultValue: 'undefined',
  description: 'Simultaneous disjoint line ranges to keep highlighted.'},
  {name: 'inlineHighlights',
  type: 'InlineCodeHighlight[]',
  defaultValue: 'undefined',
  description: 'Sub-line token/expression highlights inside specific lines.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Renders vertical indentation guides.'},
  ],
  },
  {
    id: 'code-annotation',
    order: 2070,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeAnnotation',
  filePath: 'src/lib/domains/code/standalone/CodeAnnotation.tsx',
  summary: 'Inline SVG arrow or multi-line curly brace callout with side placement, wrapping, and LaTeX support.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CodeAnnotationDemo),
  usageCode: `import {CodeAnnotation,
  CodeWindow,
  CodeLineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.py" width={880}>
    <CodeLineHighlighter lines={lines} focusRange={[5,
  7]} />
    <CodeAnnotation
      targetRange={[5,
  7]}
      side="right"
      maxWidth={430}
      text="Cộng dồn giá trị hàm tại các mốc chia"
      latex="S_n = h\\left(\\frac{f(a)+f(b)}{2} + \\sum_{i=1}^{n-1} f(a+ih)\\right)"
      delayFrames={10}
    />
  </CodeWindow>
);`,
  props: [
      {name: 'targetLine',
  type: 'number',
  defaultValue: '1',
  description: '1-indexed target line for single-line pointer arrow.'},
  {name: 'targetRange',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: 'Multi-line range drawing an SVG curly brace spanning the block.'},
  {name: 'side',
  type: "'right' | 'left' | 'bottom' | 'inline-below'",
  defaultValue: "'right'",
  description: 'Annotation side placement avoiding SplitFrame overflows.'},
  {name: 'maxWidth',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Enables clean multi-line wrapping for longer explanations.'},
  {name: 'latex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional LaTeX expression rendered inside callout.'},
  ],
  },
  {
    id: 'code-diff',
    order: 2080,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeDiff',
  filePath: 'src/lib/domains/code/standalone/CodeDiff.tsx',
  summary: 'Unified or side-by-side split code diff with dual line numbers, word-level diff, and theme-derived tints.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CodeDiffDemo),
  usageCode: `import {CodeDiff,
  CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="two_sum.py" language="python" width={1400}>
    <CodeDiff
      layout="split"
      rows={[
        {type: 'unchanged',
  text: 'def two_sum(nums,
  target):'},
  {type: 'removed',
  text: '    return brute_force(nums,
  target)'},
  {type: 'added',
  text: '    return hash_map_lookup(nums,
  target)'},
  ]}
    />
  </CodeWindow>
);`,
  props: [
      {name: 'rows',
  type: 'CodeDiffRow[]',
  defaultValue: 'required',
  description: 'Diff rows typed as unchanged, removed, or added.'},
  {name: 'layout',
  type: "'unified' | 'split'",
  defaultValue: "'unified'",
  description: 'Single-column dual-numbered diff or 2-column side-by-side comparison.'},
  {name: 'highlightWordDiff',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Highlights intra-line changed spans between paired removed/added rows.'},
  {name: 'revealAddFrames',
  type: 'number',
  defaultValue: '20',
  description: 'ClipWipe duration for added lines.'},
  {name: 'tokenizeLine',
  type: 'CodeTokenizer',
  defaultValue: 'CodeContext',
  description: 'Optional custom tokenizer overriding CodeWindow language.'},
  ],
  },
  {
    id: 'code-terminal-console',
    order: 2090,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeTerminalConsole',
  filePath: 'src/lib/domains/code/standalone/CodeTerminalConsole.tsx',
  summary: 'Deterministic CLI and Python REPL simulator with typed commands, stdin badges, stdout/stderr styling, and smooth scrolling.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.TerminalConsoleDemo),
  usageCode: `import {CodeTerminalConsole} from '@lib/code';

export const Example = () => (
  <CodeTerminalConsole
    title="Terminal — python3 main.py"
    shellLabel="Python 3.12"
    lines={[
      {kind: 'command',
  prompt: '$ ',
  text: 'python3 main.py',
  startFrame: 0},
  {kind: 'stdin',
  prompt: 'n = ',
  text: '29',
  startFrame: 20},
  {kind: 'success',
  text: '✓ 29 is prime',
  startFrame: 42},
  ]}
  />
);`,
  props: [
      {name: 'lines',
  type: 'TerminalLine[]',
  defaultValue: 'required',
  description: 'Sequence of terminal lines typed as command, stdin, stdout, stderr, success, or info.'},
  {name: 'title',
  type: 'string',
  defaultValue: "'Terminal'",
  description: 'Header title text.'},
  {name: 'shellLabel',
  type: 'string',
  defaultValue: "'bash'",
  description: 'Shell/runtime label shown on the right of the header.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '14',
  description: 'Automatic stagger interval when per-line startFrame is omitted.'},
  {name: 'maxVisibleLines',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Scrolls viewport smoothly when output exceeds maxVisibleLines.'},
  ],
  },
  {
    id: 'code-pseudocode-block',
    order: 2100,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodePseudocodeBlock',
  filePath: 'src/lib/domains/code/standalone/CodePseudocodeBlock.tsx',
  summary: 'Academic & THPT algorithm pseudocode block combining bold keywords, inline LaTeX ($...$), indent guides, and step highlighting.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.PseudocodeBlockDemo),
  usageCode: `import {CodePseudocodeBlock} from '@lib/code';

export const Example = () => (
  <CodePseudocodeBlock
    algorithmNumber="Thuật toán 1"
    title="Binary Search"
    inputLatex="A[0..n-1],
  x"
    lines={[
      'while $l \\\\le r$ do',
  {text: 'Set $mid \\\\leftarrow \\\\lfloor (l+r)/2 \\\\rfloor$',
  indent: 1},
  {text: 'if $A[mid] = x$ then return $mid$',
  indent: 1},
  ]}
    steps={[{range: [1,
  1],
  startFrame: 0},
  {range: [2,
  3],
  startFrame: 30}]}
  />
);`,
  props: [
      {name: 'lines',
  type: 'Array<string | PseudocodeLine>',
  defaultValue: 'required',
  description: 'Pseudocode lines supporting inline $...$ LaTeX expressions and automatic keyword bolding.'},
  {name: 'title',
  type: 'string',
  defaultValue: "'Thuật toán'",
  description: 'Algorithm display title.'},
  {name: 'inputLatex / outputLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional Input/Output specifications rendered via LaTeX.'},
  {name: 'steps',
  type: 'PseudocodeStep[]',
  defaultValue: 'undefined',
  description: 'Multi-step timeline focus bar synced by frame.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draws structural vertical guide rails for nested blocks.'},
  ],
  },
  {
    id: 'code-execution-watch',
    order: 2110,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeExecutionWatchPanel',
  filePath: 'src/lib/domains/code/standalone/CodeExecutionWatchPanel.tsx',
  summary: 'Synchronized Variable Watch, spring-sliding Array Pointer Strip, and Call Stack frames driven by execution snapshots.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ExecutionWatchPanelDemo),
  usageCode: `import {CodeExecutionWatchPanel} from '@lib/code';

export const Example = () => (
  <CodeExecutionWatchPanel
    title="Binary Search Trace"
    snapshots={[
      {
        startFrame: 0,
  variables: [{name: 'l',
  value: 0},
  {name: 'r',
  value: 5}],
  arrayState: {name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  pointers: [{name: 'l',
  index: 0}]},
  callStack: [{fn: 'binary_search',
  args: 'a,
  13',
  state: 'active'}],
  },
  ]}
  />
);`,
  props: [
      {name: 'snapshots',
  type: 'ExecutionSnapshot[]',
  defaultValue: 'undefined',
  description: 'Timeline snapshots containing variables, arrayState, and callStack per startFrame.'},
  {name: 'variables',
  type: 'WatchVariable[]',
  defaultValue: 'undefined',
  description: 'Static fallback variable cards with optional LaTeX names.'},
  {name: 'arrayState',
  type: 'ArrayWatchState',
  defaultValue: 'undefined',
  description: 'Static fallback 1D array values and sliding pointers.'},
  {name: 'callStack',
  type: 'CallStackFrame[]',
  defaultValue: 'undefined',
  description: 'Static fallback recursion/call stack frames.'},
  ],
  },
  {
    id: 'code-file-tree',
    order: 2120,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeFileTreeExplorer',
  filePath: 'src/lib/domains/code/standalone/CodeFileTreeExplorer.tsx',
  summary: 'Project file tree with animated folder expansion, status badges, extension SVG icons, and sliding active-file arrow.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.FileTreeExplorerDemo),
  usageCode: `import {CodeFileTreeExplorer} from '@lib/code';

export const Example = () => (
  <CodeFileTreeExplorer
    title="WEB-THPT-12"
    activeSteps={[
      {path: 'index.html',
  startFrame: 0},
  {path: 'styles/theme.css',
  startFrame: 32},
  ]}
    nodes={[
      {name: 'index.html',
  kind: 'file',
  status: 'modified'},
  {
        name: 'styles',
  kind: 'folder',
  children: [{name: 'theme.css',
  kind: 'file',
  status: 'added'}],
  },
  ]}
  />
);`,
  props: [
      {name: 'nodes',
  type: 'FileTreeNode[]',
  defaultValue: 'required',
  description: 'Hierarchical folder/file nodes supporting status badges and expandAtFrame.'},
  {name: 'activePath',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Static active file path highlighted with pointer arrow.'},
  {name: 'activeSteps',
  type: 'FileTreeActiveStep[]',
  defaultValue: 'undefined',
  description: 'Timeline of file paths to slide the active indicator between.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Renders vertical tree hierarchy guide rails.'},
  ],
  },
  {
    id: 'code-notebook-cell',
    order: 2130,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeNotebookCell',
  filePath: 'src/lib/domains/code/standalone/CodeNotebookCell.tsx',
  summary: 'Jupyter/Colab-style In [n] code cell with animated Out [n] stdout, LaTeX math, and DataFrame table outputs.',
  durationInFrames: 110,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.NotebookCodeCellDemo),
  usageCode: `import {CodeNotebookCell} from '@lib/code';

export const Example = () => (
  <CodeNotebookCell
    executionCount={1}
    title="Con lắc đơn"
    language="python"
    code={['g,
  L = 9.81,
  1.0',
  'T = 2 * 3.1416 * (L / g) ** 0.5',
  'print(f"T = {T:.4f} s")']}
    outputText="T = 2.0061 s"
    outputLatex="T = 2\\\\pi\\\\sqrt{\\\\frac{L}{g}} \\\\approx 2.0061\\\\text{ s}"
  />
);`,
  props: [
      {name: 'code',
  type: 'string | string[]',
  defaultValue: 'required',
  description: 'Source code inside the In [n] cell.'},
  {name: 'language',
  type: 'CodeLanguage',
  defaultValue: "'python'",
  description: 'Tokenizer language for cell syntax highlighting.'},
  {name: 'outputText',
  type: 'string | string[]',
  defaultValue: 'undefined',
  description: 'Console stdout lines displayed in Out [n].'},
  {name: 'outputLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Rendered display LaTeX formula inside Out [n].'},
  {name: 'outputTable',
  type: 'NotebookOutputTable',
  defaultValue: 'undefined',
  description: 'Compact DataFrame table rendered in Out [n].'},
  ],
  },
  {
    id: 'code-step-player',
    order: 2140,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeStepPlayer',
  filePath: 'src/lib/domains/code/standalone/CodeStepPlayer.tsx',
  summary: 'All-in-one walkthrough orchestrator syncing CodeWindow, CodeLineHighlighter, CodeAnnotation, CodeExecutionWatchPanel, and CodeTerminalConsole.',
  durationInFrames: 135,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CodeStepPlayerDemo),
  usageCode: `import {CodeStepPlayer} from '@lib/code';

export const Example = () => (
  <CodeStepPlayer
    filename="gcd_euclid.py"
    language="python"
    lines={['def gcd(a,
  b):',
  '    if b == 0:',
  '        return a',
  '    return gcd(b,
  a % b)']}
    walkthroughSteps={[
      {startFrame: 0,
  title: 'Call gcd(48,
  18)',
  focusRange: [4,
  4],
  callStack: [{fn: 'gcd',
  args: '48,
  18'}]},
  {startFrame: 40,
  title: 'Base case',
  focusRange: [2,
  3],
  callStack: [{fn: 'gcd',
  args: '6,
  0',
  state: 'returning',
  returnValue: 6}]},
  ]}
  />
);`,
  props: [
      {name: 'lines',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Source code lines.'},
  {name: 'walkthroughSteps',
  type: 'CodeWalkthroughStep[]',
  defaultValue: 'required',
  description: 'Unified timeline steps driving highlight, scroll, annotations, variables, stack, and progress header.'},
  {name: 'terminalLines',
  type: 'TerminalLine[]',
  defaultValue: 'undefined',
  description: 'Optional synchronized terminal panel rendered underneath.'},
  {name: 'maxVisibleLines',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Enables smooth spring-animated scrolling across walkthrough steps.'},
  ],
  },
  {
    id: 'code-http-api-playground',
    order: 2150,
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeHttpApiPlayground',
  filePath: 'src/lib/domains/code/standalone/CodeHttpApiPlayground.tsx',
  summary: 'Animated REST HTTP Request/Response playground with syntax-highlighted JSON, status code badge, latency pill, and line highlights.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.HttpApiPlaygroundDemo),
  usageCode: `import {CodeHttpApiPlayground} from '@lib/code';

export const Example = () => (
  <CodeHttpApiPlayground
    method="POST"
    url="https://api.example.com/v1/evaluate"
    statusCode={200}
    statusText="OK"
    latencyMs={24}
    requestBody={{studentId: 'HS-01',
  score: 9.5}}
    responseBody={{ok: true,
  rank: 'Gioi'}}
    highlightResponseLines={[2,
  3]}
  />
);`,
  props: [
      {name: 'url',
  type: 'string',
  defaultValue: 'required',
  description: 'Endpoint URL shown in the request bar.'},
  {name: 'method',
  type: "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
  defaultValue: "'GET'",
  description: 'HTTP method badge.'},
  {name: 'statusCode / statusText',
  type: 'number / string',
  defaultValue: "200 / 'OK'",
  description: 'Animated HTTP status badge revealed at responseDelayFrames.'},
  {name: 'requestBody / responseBody',
  type: 'unknown',
  defaultValue: 'undefined',
  description: 'JSON objects or raw strings rendered with deterministic JSON highlighting.'},
  {name: 'layout',
  type: "'split' | 'stacked'",
  defaultValue: "'split'",
  description: 'Side-by-side or stacked Request/Response arrangement.'},
  ],
  },
];
