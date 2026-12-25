import { estimateTextWidth } from '../../label-layout.js';
import { normalizeVisualText } from '../../theme.js';

/**
 * Ngắt chữ thành các dòng không rộng quá `maxWidth`; một từ quá dài thì giữ nguyên trên dòng riêng.
 * Số luôn đi liền đơn vị: `31 °C` không bị tách làm đôi.
 */
export function wrapText(text: string, fontSize: number, maxWidth: number): readonly string[] {
  const lines: string[] = [];
  for (const word of normalizeVisualText(text).replace(/(\d)\s+(?=[^\d\s(])/g, '$1\u00a0').split(/[^\S\u00a0]+/).filter(Boolean)) {
    const joined = lines.length > 0 ? `${lines[lines.length - 1]} ${word}` : word;
    if (lines.length > 0 && estimateTextWidth(joined, fontSize) <= maxWidth) lines[lines.length - 1] = joined;
    else lines.push(word);
  }
  return lines;
}
