export type RichMathTokenKind =
  | 'text'
  | 'inline-math'
  | 'display-math'
  | 'bold'
  | 'highlight';

export interface RichMathToken {
  readonly kind: RichMathTokenKind;
  readonly content: string;
}

const RICH_MATH_TOKEN_PATTERN =
  /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*\n]+?\*\*|==[^=\n]+?==)/g;

/**
 * Splits mixed scientific prose (`$inline$`, `$$display$$`, `**bold**`, `==highlight==`)
 * into safe inline tokens without HTML injection.
 */
export function parseRichMathTokens(input: string): RichMathToken[] {
  const normalized = input.normalize('NFC');
  const tokens: RichMathToken[] = [];
  let cursor = 0;

  for (const match of normalized.matchAll(RICH_MATH_TOKEN_PATTERN)) {
    const idx = match.index ?? 0;
    if (idx > cursor) {
      tokens.push({ kind: 'text', content: normalized.slice(cursor, idx) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ kind: 'display-math', content: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      tokens.push({ kind: 'inline-math', content: raw.slice(1, -1).trim() });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ kind: 'bold', content: raw.slice(2, -2) });
    } else if (raw.startsWith('==') && raw.endsWith('==')) {
      tokens.push({ kind: 'highlight', content: raw.slice(2, -2) });
    }
    cursor = idx + raw.length;
  }

  if (cursor < normalized.length) {
    tokens.push({ kind: 'text', content: normalized.slice(cursor) });
  }

  return tokens;
}

export type ScientificNumberMode =
  | 'scientific'
  | 'uncertainty'
  | 'range'
  | 'standard';

export interface ScientificNumberFormatParams {
  readonly value: number;
  readonly mode?: ScientificNumberMode;
  readonly decimals?: number;
  readonly exponent?: number;
  readonly uncertainty?: number;
  readonly rangeEnd?: number;
  readonly unit?: string;
}

export function splitScientific(
  value: number,
  fixedExp?: number,
): { readonly mantissa: number; readonly exp: number } {
  if (!Number.isFinite(value) || value === 0) {
    return { mantissa: 0, exp: fixedExp ?? 0 };
  }
  const exp =
    fixedExp !== undefined ? fixedExp : Math.floor(Math.log10(Math.abs(value)));
  const mantissa = value / Math.pow(10, exp);
  return { mantissa, exp };
}

/**
 * Formats a number in scientific notation, measurement with `±` uncertainty, or interval `[a, b]` using LaTeX.
 */
export function buildScientificLatex(params: ScientificNumberFormatParams): string {
  const {
    value,
    mode = 'scientific',
    decimals = 2,
    exponent,
    uncertainty,
    rangeEnd,
    unit,
  } = params;
  const safeDec = Math.max(0, Math.min(6, Math.round(decimals)));
  const unitTex = unit ? `\\;\\mathrm{${unit}}` : '';

  if (mode === 'scientific') {
    const { mantissa, exp } = splitScientific(value, exponent);
    const mantStr = mantissa.toFixed(safeDec);
    if (exp === 0) {
      return `${mantStr}${unitTex}`;
    }
    return `${mantStr} \\times 10^{${exp}}${unitTex}`;
  }

  if (mode === 'uncertainty') {
    const valStr = value.toFixed(safeDec);
    const uncStr = (uncertainty ?? 0).toFixed(safeDec);
    if (unitTex) {
      return `(${valStr} \\pm ${uncStr})${unitTex}`;
    }
    return `${valStr} \\pm ${uncStr}`;
  }

  if (mode === 'range') {
    const lowStr = value.toFixed(safeDec);
    const highStr = (rangeEnd ?? value).toFixed(safeDec);
    return `[${lowStr},\\; ${highStr}]${unitTex}`;
  }

  return `${value.toFixed(safeDec)}${unitTex}`;
}

export interface FormattedScientificNumber {
  readonly mantissaText: string;
  readonly exponent: number | null;
  readonly uncertaintyText: string | null;
  readonly unitText: string | null;
  readonly plainText: string;
}

/**
 * Formats a scientific quantity into structured plain-text segments for HTML/tabular rendering.
 */
export function formatScientificNumber(
  params: Omit<ScientificNumberFormatParams, 'value' | 'uncertainty'> & {
    readonly value: number | string;
    readonly uncertainty?: number | string;
  },
): FormattedScientificNumber {
  const { value, mode = 'scientific', decimals = 2, exponent, uncertainty, unit } = params;
  const safeDec = Math.max(0, Math.min(6, Math.round(decimals)));

  let mantissaText: string;
  let resolvedExp: number | null = exponent ?? null;

  if (typeof value === 'number') {
    if (mode === 'scientific' && exponent === undefined && value !== 0 && Number.isFinite(value)) {
      const split = splitScientific(value);
      mantissaText = split.mantissa.toFixed(safeDec);
      resolvedExp = split.exp !== 0 ? split.exp : null;
    } else if (mode === 'scientific' && exponent !== undefined) {
      const split = splitScientific(value, exponent);
      mantissaText = split.mantissa.toFixed(safeDec);
      resolvedExp = split.exp;
    } else {
      mantissaText = Number.isFinite(value) ? value.toFixed(safeDec) : String(value);
    }
  } else {
    mantissaText = value.normalize('NFC');
  }

  const uncertaintyText =
    uncertainty !== undefined
      ? typeof uncertainty === 'number'
        ? uncertainty.toFixed(safeDec)
        : uncertainty.normalize('NFC')
      : null;

  const unitText = unit ? unit.normalize('NFC') : null;
  const plainText = [
    mantissaText,
    uncertaintyText ? `± ${uncertaintyText}` : '',
    resolvedExp !== null ? `× 10^${resolvedExp}` : '',
    unitText ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return {
    mantissaText,
    exponent: resolvedExp,
    uncertaintyText,
    unitText,
    plainText,
  };
}

export interface EquationTermAnnotation {
  readonly id: string;
  readonly label: string;
  readonly sublabel?: string;
  readonly offsetPercent: number;
  readonly position?: 'top' | 'bottom';
  readonly color?: string;
  readonly delayFrames?: number;
}

export interface EquationSymbolAnnotation {
  readonly symbol: string;
  readonly meaning: string;
  readonly unit?: string;
}

export interface DerivationStepSpec {
  readonly latex: string;
  readonly reason?: string;
  readonly highlight?: boolean;
}
