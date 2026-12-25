const CIPHER_GLYPHS = '01ΔΣλΦΨΩ#/<>+=*';

/**
 * Splits text into user-perceived Unicode grapheme clusters so Vietnamese letters
 * with stacked diacritics (`ấ`, `ệ`, `ữ`, `ộ`, or decomposed NFD marks) and emoji
 * are NEVER split apart during kinetic typography animations.
 */
export function segmentGraphemes(text: string): string[] {
  if (!text) return [];
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locales?: string | string[],
      options?: { granularity: 'grapheme' | 'word' | 'sentence' },
    ) => { segment(input: string): Iterable<{ segment: string }> };
  };

  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    const segmenter = new IntlWithSegmenter.Segmenter(undefined, {
      granularity: 'grapheme',
    });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }

  return Array.from(text);
}

/**
 * Splits text into words while preserving exact whitespace tokens so natural
 * Vietnamese line-wrapping and spacing are 100% preserved.
 */
export function segmentWords(text: string): string[] {
  if (!text) return [];
  return text.split(/(\s+)/).filter((token) => token.length > 0);
}

/**
 * Splits text into explicit lines (normalized across CRLF/LF).
 */
export function segmentLines(text: string): string[] {
  if (!text) return [];
  return text.replace(/\r\n?/g, '\n').split('\n');
}

/**
 * Deterministically computes a cryptographic scramble frame at progress `t ∈ [0, 1]`.
 * Characters lock cleanly from left to right; whitespace/newlines stay intact;
 * at `progress >= 1`, always returns the exact original string.
 */
export function computeCipherFrame(
  targetGraphemes: string[],
  progress: number,
  frameTick = 0,
): string {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 1));
  if (clamped >= 1) {
    return targetGraphemes.join('');
  }

  const total = targetGraphemes.length;
  const lockedCount = Math.floor(clamped * total);

  return targetGraphemes
    .map((char, idx) => {
      if (idx < lockedCount) return char;
      if (/^\s+$/.test(char)) return char;
      const hash = Math.abs((idx * 17 + frameTick * 7 + char.charCodeAt(0)) % CIPHER_GLYPHS.length);
      return CIPHER_GLYPHS[hash];
    })
    .join('');
}
