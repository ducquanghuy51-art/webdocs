import { defaultContext } from '../core/context.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { evaluateAst, parseExpression } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateId } from '../internal/validation/index.js';
import type {
  BaseEntity,
  ContextStore,
  CoreEntityKind,
  CreateIntervalSetOptions,
  Identifier,
  IntervalOpKind,
  IntervalSetEntity,
  IntervalSetInput,
  RealInterval,
  RealIntervalInput,
} from '../types/index.js';

let intervalAutoIdCounter = 0;

function nextIntervalId(): Identifier {
  intervalAutoIdCounter += 1;
  return `iset_${intervalAutoIdCounter}`;
}

function normalizeEndpoint(val: unknown, operation: string, field: string): number {
  if (typeof val !== 'number' || Number.isNaN(val)) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      operation,
      `Field "${field}" must be a number or ±Infinity.`,
      { field, val },
    );
  }
  return Object.is(val, -0) ? 0 : val;
}

function parseEndpointExpr(raw: string, operation: string): number {
  const s = raw.trim();
  if (/^(\+?inf(inity)?|\+?oo|\+?∞)$/i.test(s)) return Infinity;
  if (/^-(\s*)(inf(inity)?|oo|∞)$/i.test(s)) return -Infinity;
  const val = evaluateAst(parseExpression(s), {});
  if (Number.isNaN(val)) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Invalid interval endpoint "${raw}".`);
  }
  return Object.is(val, -0) ? 0 : val;
}

export function normalizeIntervals(raw: readonly RealIntervalInput[], operation: string): readonly RealInterval[] {
  const cleaned: RealInterval[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== 'object') {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Invalid interval at index ${i}.`);
    }
    const start = normalizeEndpoint(item.start, operation, `intervals[${i}].start`);
    const end = normalizeEndpoint(item.end, operation, `intervals[${i}].end`);
    if (start > end) continue;
    const startOpen = !Number.isFinite(start) ? true : Boolean(item.startOpen ?? false);
    const endOpen = !Number.isFinite(end) ? true : Boolean(item.endOpen ?? false);
    if (start === end && (startOpen || endOpen)) continue;
    cleaned.push({ start, end, startOpen, endOpen });
  }

  cleaned.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    if (a.startOpen !== b.startOpen) return a.startOpen ? 1 : -1;
    if (a.end !== b.end) return a.end - b.end;
    return a.endOpen === b.endOpen ? 0 : a.endOpen ? -1 : 1;
  });

  const merged: RealInterval[] = [];
  for (const cur of cleaned) {
    const prev = merged[merged.length - 1];
    if (!prev) {
      merged.push(cur);
      continue;
    }
    const overlaps =
      cur.start < prev.end ||
      (cur.start === prev.end && (!prev.endOpen || !cur.startOpen));
    if (!overlaps) {
      merged.push(cur);
      continue;
    }
    let newEnd = prev.end;
    let newEndOpen = prev.endOpen;
    if (cur.end > prev.end) {
      newEnd = cur.end;
      newEndOpen = cur.endOpen;
    } else if (cur.end === prev.end) {
      newEndOpen = prev.endOpen && cur.endOpen;
    }
    merged[merged.length - 1] = {
      start: prev.start,
      end: newEnd,
      startOpen: prev.startOpen,
      endOpen: newEndOpen,
    };
  }
  return merged;
}

function splitTopLevelBySetDiff(str: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let braceDepth = 0;
  let last = 0;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (ch === '(' || ch === '[') depth += 1;
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === '{') braceDepth += 1;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === '\\' && depth === 0 && braceDepth === 0) {
      parts.push(str.slice(last, i));
      last = i + 1;
    }
  }
  parts.push(str.slice(last));
  return parts;
}

function parseSingleIntervalUnion(expr: string, operation: string): readonly RealInterval[] {
  const s = expr.trim();
  if (!s) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Interval expression cannot be empty.');
  }
  if (/^(empty|∅|\{\})$/i.test(s)) return [];
  if (/^(R|ℝ)$/i.test(s)) {
    return [{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }];
  }

  const tokens = s.split(/\s*(?:∪|\b[Uu]\b)\s*/);
  const out: RealIntervalInput[] = [];

  for (const tok of tokens) {
    const t = tok.trim();
    if (!t) continue;
    if (/^(empty|∅|\{\})$/i.test(t)) continue;
    if (/^(R|ℝ)$/i.test(t)) {
      out.push({ start: -Infinity, end: Infinity, startOpen: true, endOpen: true });
      continue;
    }
    if (t.startsWith('{') && t.endsWith('}')) {
      const inner = t.slice(1, -1).trim();
      if (!inner) continue;
      for (const piece of inner.split(/[,;]/)) {
        const v = parseEndpointExpr(piece, operation);
        if (!Number.isFinite(v)) {
          throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Singleton set elements must be finite.');
        }
        out.push({ start: v, end: v, startOpen: false, endOpen: false });
      }
      continue;
    }

    const openCh = t[0];
    const closeCh = t[t.length - 1];
    if ((openCh !== '(' && openCh !== '[') || (closeCh !== ')' && closeCh !== ']')) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.PARSE_ERROR,
        operation,
        `Invalid interval syntax "${t}". Expected e.g. "[1, 3)" or "{2}".`,
      );
    }
    const inner = t.slice(1, -1);
    const sepIdx = inner.includes(';') ? inner.indexOf(';') : inner.indexOf(',');
    if (sepIdx === -1) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.PARSE_ERROR,
        operation,
        `Interval "${t}" must contain two endpoints separated by "," or ";".`,
      );
    }
    const leftRaw = inner.slice(0, sepIdx);
    const rightRaw = inner.slice(sepIdx + 1);
    const start = parseEndpointExpr(leftRaw, operation);
    const end = parseEndpointExpr(rightRaw, operation);
    out.push({
      start,
      end,
      startOpen: openCh === '(',
      endOpen: closeCh === ')',
    });
  }

  return normalizeIntervals(out, operation);
}

function parseIntervalString(expr: string, operation: string): readonly RealInterval[] {
  const diffParts = splitTopLevelBySetDiff(expr);
  let current = parseSingleIntervalUnion(diffParts[0] ?? '', operation);
  for (let i = 1; i < diffParts.length; i += 1) {
    const rhs = parseSingleIntervalUnion(diffParts[i] ?? '', operation);
    current = subtractIntervals(current, rhs);
  }
  return current;
}

export function complementIntervals(intervals: readonly RealInterval[]): readonly RealInterval[] {
  if (intervals.length === 0) {
    return [{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }];
  }
  const res: RealInterval[] = [];
  let cursor = -Infinity;
  let cursorOpen = true;

  for (const iv of intervals) {
    if (iv.start > cursor) {
      res.push({
        start: cursor,
        end: iv.start,
        startOpen: cursorOpen,
        endOpen: !iv.startOpen,
      });
    } else if (iv.start === cursor && !cursorOpen && iv.startOpen) {
      res.push({
        start: cursor,
        end: cursor,
        startOpen: false,
        endOpen: false,
      });
    }
    cursor = iv.end;
    cursorOpen = !iv.endOpen;
  }

  if (cursor < Infinity) {
    res.push({
      start: cursor,
      end: Infinity,
      startOpen: cursorOpen,
      endOpen: true,
    });
  }
  return res;
}

export function intersectIntervals(
  a: readonly RealInterval[],
  b: readonly RealInterval[],
): readonly RealInterval[] {
  const raw: RealInterval[] = [];
  for (const ia of a) {
    for (const ib of b) {
      let start = ia.start;
      let startOpen = ia.startOpen;
      if (ib.start > ia.start) {
        start = ib.start;
        startOpen = ib.startOpen;
      } else if (ib.start === ia.start) {
        startOpen = ia.startOpen || ib.startOpen;
      }

      let end = ia.end;
      let endOpen = ia.endOpen;
      if (ib.end < ia.end) {
        end = ib.end;
        endOpen = ib.endOpen;
      } else if (ib.end === ia.end) {
        endOpen = ia.endOpen || ib.endOpen;
      }

      if (start < end || (start === end && !startOpen && !endOpen)) {
        raw.push({ start, end, startOpen, endOpen });
      }
    }
  }
  return normalizeIntervals(raw, 'computeIntervalOp');
}

export function subtractIntervals(
  a: readonly RealInterval[],
  b: readonly RealInterval[],
): readonly RealInterval[] {
  return intersectIntervals(a, complementIntervals(b));
}

function formatEndpointText(v: number, isLatex: boolean): string {
  if (v === Infinity) return isLatex ? '+\\infty' : '+∞';
  if (v === -Infinity) return isLatex ? '-\\infty' : '-∞';
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(6)));
}

function formatIntervalsNotation(intervals: readonly RealInterval[], isLatex: boolean): string {
  if (intervals.length === 0) return isLatex ? '\\emptyset' : '∅';
  if (intervals.length === 1 && intervals[0]?.start === -Infinity && intervals[0]?.end === Infinity) {
    return isLatex ? '\\mathbb{R}' : 'ℝ';
  }
  const joiner = isLatex ? ' \\cup ' : ' ∪ ';
  return intervals
    .map((iv) => {
      if (iv.start === iv.end && !iv.startOpen && !iv.endOpen) {
        return isLatex ? `\\{${formatEndpointText(iv.start, true)}\\}` : `{${formatEndpointText(iv.start, false)}}`;
      }
      const l = iv.startOpen ? '(' : '[';
      const r = iv.endOpen ? ')' : ']';
      return `${l}${formatEndpointText(iv.start, isLatex)}, ${formatEndpointText(iv.end, isLatex)}${r}`;
    })
    .join(joiner);
}

export function buildIntervalEntity(
  intervals: readonly RealInterval[],
  options: CreateIntervalSetOptions = {},
  operation = 'createIntervalSet',
): IntervalSetEntity {
  assertPlainObject(options, operation);
  rejectUnknownKeys(options, ['id', 'context', 'meta'], operation);
  const id = options.id !== undefined ? validateId(options.id, operation) : nextIntervalId();
  const ctx: ContextStore<BaseEntity<CoreEntityKind>> = options.context ?? defaultContext;

  const isEmpty = intervals.length === 0;
  const isAllReal =
    intervals.length === 1 &&
    intervals[0]?.start === -Infinity &&
    intervals[0]?.end === Infinity;

  const contains = (x: number): boolean => {
    if (typeof x !== 'number' || !Number.isFinite(x)) return false;
    for (const iv of intervals) {
      const afterStart = iv.startOpen ? x > iv.start : x >= iv.start;
      const beforeEnd = iv.endOpen ? x < iv.end : x <= iv.end;
      if (afterStart && beforeEnd) return true;
    }
    return false;
  };

  const entity: IntervalSetEntity = deepFreeze({
    kind: 'interval-set',
    id,
    intervals,
    isEmpty,
    isAllReal,
    notation: formatIntervalsNotation(intervals, false),
    latex: formatIntervalsNotation(intervals, true),
    contains,
    meta: options.meta,
  });

  if (options.id !== undefined) {
    return ctx.register(entity) as IntervalSetEntity;
  }
  return entity;
}

function resolveIntervalList(input: IntervalSetInput, operation: string): readonly RealInterval[] {
  if (typeof input === 'string') {
    return parseIntervalString(input, operation);
  }
  if (Array.isArray(input)) {
    return normalizeIntervals(input, operation);
  }
  if (input && typeof input === 'object' && 'kind' in input && input.kind === 'interval-set') {
    return input.intervals;
  }
  throw new FastCalcError(
    FASTCALC_ERROR_CODES.INVALID_INPUT,
    operation,
    'Expected an IntervalSetEntity, interval notation string, or array of intervals.',
  );
}

/** Create a canonical, normalized real-number interval set (supports union/set-diff notation). */
export function createIntervalSet(
  input: string | readonly RealIntervalInput[],
  options: CreateIntervalSetOptions = {},
): IntervalSetEntity {
  const intervals = resolveIntervalList(input, 'createIntervalSet');
  return buildIntervalEntity(intervals, options, 'createIntervalSet');
}

/** Perform set operations (union, intersection, difference, symmetricDifference, complement) on interval sets. */
export function computeIntervalOp(
  a: IntervalSetInput,
  op: IntervalOpKind,
  b?: IntervalSetInput,
  options: CreateIntervalSetOptions = {},
): IntervalSetEntity {
  const listA = resolveIntervalList(a, 'computeIntervalOp');
  if (op === 'complement') {
    return buildIntervalEntity(complementIntervals(listA), options, 'computeIntervalOp');
  }
  if (b === undefined) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.MISSING_FIELD,
      'computeIntervalOp',
      `Operation "${op}" requires a second interval set argument.`,
    );
  }
  const listB = resolveIntervalList(b, 'computeIntervalOp');

  let result: readonly RealInterval[];
  switch (op) {
    case 'union':
      result = normalizeIntervals([...listA, ...listB], 'computeIntervalOp');
      break;
    case 'intersection':
      result = intersectIntervals(listA, listB);
      break;
    case 'difference':
      result = subtractIntervals(listA, listB);
      break;
    case 'symmetricDifference': {
      const ab = subtractIntervals(listA, listB);
      const ba = subtractIntervals(listB, listA);
      result = normalizeIntervals([...ab, ...ba], 'computeIntervalOp');
      break;
    }
    default:
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_OPTION,
        'computeIntervalOp',
        `Unsupported interval operation "${String(op)}".`,
      );
  }

  return buildIntervalEntity(result, options, 'computeIntervalOp');
}
