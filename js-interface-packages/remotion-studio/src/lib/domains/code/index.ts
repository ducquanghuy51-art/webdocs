// Native Remotion code extensions; ưu tiên các wrapper chuẩn `Video*` trong `./Video*.tsx` cho thành phần dùng chung đa studio.
export {CodeWindow, tokenizeCodeLine} from './standalone/CodeWindow';
export type {CodeWindowProps, CodeWindowTab, CodeToken, CodeTokenizer, CodeLanguage} from './standalone/CodeWindow';
export {
  tokenizeJsTs,
  tokenizePython,
  tokenizeCpp,
  tokenizeSql,
  tokenizeHtml,
  tokenizePlain,
  getSyntaxPalette,
  getTokenizerForLanguage,
  inferCodeLanguage,
  sliceTokensToLength,
} from './tokenizers';
export type {SyntaxPalette} from './tokenizers';
export {CodeContextProvider, useCodeContext} from './contexts/CodeContext';
export type {CodeContextValue, CodeContextProviderProps} from './contexts/CodeContext';
export {CodeReveal} from './standalone/CodeReveal';
export type {CodeRevealProps} from './standalone/CodeReveal';
export {CodeLineHighlighter} from './standalone/CodeLineHighlighter';
export type {
  CodeLineHighlighterProps,
  LineHighlightStep,
  InlineCodeHighlight,
} from './standalone/CodeLineHighlighter';
export {CodeAnnotation} from './standalone/CodeAnnotation';
export type {CodeAnnotationProps} from './standalone/CodeAnnotation';
export {CodeDiff} from './standalone/CodeDiff';
export type {CodeDiffProps, CodeDiffRow} from './standalone/CodeDiff';
export {CodeTerminalConsole} from './standalone/CodeTerminalConsole';
export type {
  CodeTerminalConsoleProps,
  TerminalLine,
  TerminalLineKind,
} from './standalone/CodeTerminalConsole';
export {CodePseudocodeBlock} from './standalone/CodePseudocodeBlock';
export type {
  CodePseudocodeBlockProps,
  PseudocodeLine,
  PseudocodeStep,
} from './standalone/CodePseudocodeBlock';
export {CodeExecutionWatchPanel} from './standalone/CodeExecutionWatchPanel';
export type {
  CodeExecutionWatchPanelProps,
  ExecutionSnapshot,
  WatchVariable,
  ArrayWatchState,
  ArrayPointer,
  CallStackFrame,
} from './standalone/CodeExecutionWatchPanel';
export {CodeFileTreeExplorer} from './standalone/CodeFileTreeExplorer';
export type {
  CodeFileTreeExplorerProps,
  FileTreeNode,
  FileTreeStatus,
  FileTreeActiveStep,
} from './standalone/CodeFileTreeExplorer';
export {CodeNotebookCell} from './standalone/CodeNotebookCell';
export type {
  CodeNotebookCellProps,
  NotebookOutputTable,
} from './standalone/CodeNotebookCell';
export {CodeStepPlayer} from './standalone/CodeStepPlayer';
export type {
  CodeStepPlayerProps,
  CodeWalkthroughStep,
} from './standalone/CodeStepPlayer';
export {CodeHttpApiPlayground} from './standalone/CodeHttpApiPlayground';
export type {
  CodeHttpApiPlaygroundProps,
  HttpHeaderEntry,
  HttpMethod,
} from './standalone/CodeHttpApiPlayground';
export {VideoCodeWindow} from './VideoCodeWindow';
export type {VideoCodeWindowProps} from './VideoCodeWindow';
export {VideoCodeDiff} from './VideoCodeDiff';
export type {VideoCodeDiffProps} from './VideoCodeDiff';
export {VideoTraceTable} from './VideoTraceTable';
export type {VideoTraceTableProps} from './VideoTraceTable';
