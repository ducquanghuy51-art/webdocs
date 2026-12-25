import type { CodeDiffData, CodeDiffLine } from './types.js';

export const countLines = (lines: readonly CodeDiffLine[], type: CodeDiffLine['type']) =>
  lines.filter((line) => line.type === type).length;

export function describeCodeDiff({ lines }: CodeDiffData): string {
  return `So sánh mã gồm ${lines.length} dòng: ${countLines(lines, 'add')} dòng thêm (+), ${countLines(lines, 'remove')} dòng xóa (−), ${countLines(lines, 'context')} dòng giữ nguyên.`;
}
