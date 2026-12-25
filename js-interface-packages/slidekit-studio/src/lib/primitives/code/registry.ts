import type { CodeBlockProps } from './index';
import type { DiffCodeBlockProps, TerminalBlockProps } from '../../domains/code';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const codeBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'code-block',
  componentName: 'CodeBlock',
  title: 'Syntax Code Stage',
  category: 'core',
  origin: 'keynote',
  recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khối mã nguồn có tô màu cú pháp thuần TS, đánh số dòng tabular và thanh spotlight trượt spring theo bước.',
  tags: ['code', 'syntax', 'spotlight', 'step-sync', 'programming'],
  defaultProps: {
    filename: 'binarySearch.ts',
    language: 'typescript',
    highlightLines: '3-5',
    surface: 'kinetic',
    syntaxHighlight: true,
    code: `function binarySearch(arr: number[], target: number): number {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
  } satisfies CodeBlockProps,
  buildJsxSnippet: (props: CodeBlockProps) =>
    `<CodeBlock\n  filename="${escapeJsxString(props.filename ?? 'example.ts')}"\n  language="${
      props.language ?? 'typescript'
    }"\n  surface="${props.surface ?? 'kinetic'}"\n  highlightLines="${
      typeof props.highlightLines === 'string'
        ? props.highlightLines
        : (props.highlightLines ?? []).join(', ')
    }"\n  code={\`${props.code.replace(/`/g, '\\`')}\`}\n/>`,
  buildMdxSnippet: (props: CodeBlockProps) =>
    `<CodeBlock\n  filename="${escapeJsxString(props.filename ?? 'example.ts')}"\n  language="${
      props.language ?? 'typescript'
    }"\n  surface="${props.surface ?? 'kinetic'}"\n  code={\`${props.code.replace(/`/g, '\\`')}\`}\n/>`,
};

export const diffCodeBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'diff-code-block',
  componentName: 'DiffCodeBlock',
  title: 'Before / After Code Diff',
  category: 'core',
  origin: 'keynote',
  recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'So sánh mã nguồn Trước/Sau theo chế độ Unified hoặc Split, tô màu cú pháp và đồng bộ nhấn dòng xóa/thêm theo bước.',
  tags: ['diff', 'refactor', 'code', 'comparison', 'step-sync'],
  defaultProps: {
    filename: 'midpoint.ts',
    language: 'typescript',
    mode: 'unified',
    surface: 'kinetic',
    stepSync: true,
    beforeCode: `function midpoint(lo: number, hi: number): number {
  // Có thể tràn số nguyên 32-bit khi lo + hi lớn
  return Math.floor((lo + hi) / 2);
}`,
    afterCode: `function midpoint(lo: number, hi: number): number {
  // An toàn tuyệt đối với chỉ số mảng lớn
  return lo + ((hi - lo) >>> 1);
}`,
  } satisfies DiffCodeBlockProps,
  buildJsxSnippet: (props: DiffCodeBlockProps) =>
    `<DiffCodeBlock\n  filename="${escapeJsxString(props.filename ?? 'refactor.ts')}"\n  language="${
      props.language ?? 'typescript'
    }"\n  mode="${props.mode ?? 'unified'}"\n  surface="${props.surface ?? 'kinetic'}"\n  beforeCode={\`${(
      props.beforeCode ?? ''
    ).replace(/`/g, '\\`')}\`}\n  afterCode={\`${(props.afterCode ?? '').replace(/`/g, '\\`')}\`}\n/>`,
  buildMdxSnippet: (props: DiffCodeBlockProps) =>
    `<DiffCodeBlock\n  filename="${escapeJsxString(props.filename ?? 'refactor.ts')}"\n  mode="${
      props.mode ?? 'unified'
    }"\n  surface="${props.surface ?? 'kinetic'}"\n  beforeCode={\`${(
      props.beforeCode ?? ''
    ).replace(/`/g, '\\`')}\`}\n  afterCode={\`${(props.afterCode ?? '').replace(/`/g, '\\`')}\`}\n/>`,
};

export const terminalBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'terminal-block',
  componentName: 'TerminalBlock',
  title: 'Precision CLI & Output',
  category: 'core',
  origin: 'keynote',
  recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khối dòng lệnh & REPL tối giản chuẩn keynote kỹ thuật, phân lớp prompt/stdout/stderr/exit-code rõ ràng.',
  tags: ['terminal', 'cli', 'shell', 'output', 'step-sync'],
  defaultProps: {
    title: 'Kiểm thử Primitives Engine',
    cwd: '~/slide-kit',
    shell: 'zsh',
    exitCode: 0,
    surface: 'kinetic',
    stepSync: true,
    entries: [
      { kind: 'command', text: 'npx tsx --test tests/lib/primitives/primitives.test.ts', step: 1 },
      { kind: 'info', text: '▶ Chạy bộ kiểm thử đơn vị Primitives System v2...', step: 1 },
      { kind: 'success', text: '✔ 12/12 tests passed (18.4ms)', step: 2 },
      { kind: 'command', text: 'npm run build', step: 3 },
      { kind: 'stdout', text: 'dist/index.html   0.92 kB │ gzip: 0.48 kB', step: 3 },
      { kind: 'success', text: '✓ Built cleanly in 1.42s', step: 3 },
    ],
  } satisfies TerminalBlockProps,
  buildJsxSnippet: (props: TerminalBlockProps) =>
    `<TerminalBlock\n  title="${escapeJsxString(props.title ?? 'CLI Output')}"\n  cwd="${escapeJsxString(
      props.cwd ?? '~/project',
    )}"\n  shell="${props.shell ?? 'zsh'}"${
      typeof props.exitCode === 'number' ? `\n  exitCode={${props.exitCode}}` : ''
    }\n  surface="${props.surface ?? 'kinetic'}"\n  entries={${JSON.stringify(props.entries ?? [], null, 2)}}\n/>`,
  buildMdxSnippet: (props: TerminalBlockProps) =>
    `<TerminalBlock\n  title="${escapeJsxString(props.title ?? 'CLI Output')}"\n  surface="${
      props.surface ?? 'kinetic'
    }"\n  exitCode={${props.exitCode ?? 0}}\n  entries={${JSON.stringify(props.entries ?? [], null, 2)}}\n/>`,
};
