/** Thử số từng bước và từng cặp bước liền nhau: phép tính, hằng đẳng thức, tập nghiệm. */
import { formatNumberVi, type MathExpression } from '../shared/math-text.js';
import { readStatements, type Operator, type Statement } from './statements.js';
import type { DerivationBoardStep } from './types.js';

export interface DerivationIssue {
  readonly step: number;
  readonly message: string;
}

export interface DerivationReview {
  /** Mỗi bước sai nêu một lỗi. */
  readonly issues: readonly DerivationIssue[];
  /** Chỉ số các bước không thử số được. */
  readonly unverified: readonly number[];
}

/** Lý do cho phép tập nghiệm thay đổi: biến đổi hệ quả, điều kiện, loại nghiệm, xét trường hợp. */
const CONSEQUENCE = /bình phương|hệ quả|suy ra|nhân (?:cả )?(?:hai vế|với mẫu)|khử mẫu|quy đồng/iu;
const NARROWING = /loại|nhận|điều kiện|đkxđ|đk(?!\p{L})|vì|kết hợp|chỉ lấy|trường hợp|nghiệm (?:dương|âm|nguyên)|giao/iu;
/** Bước nêu điều kiện: không phải hệ quả của bước trước. */
const CONDITION = /^\s*(?:điều kiện|đkxđ|đk(?!\p{L})|tập xác định)/iu;
const IDENTITY = /khai triển|hằng đẳng thức|phân tích.*nhân tử/iu;

const near = (a: number, b: number) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));

function holds(a: number, operator: Operator, b: number): boolean {
  if (operator === '=') return near(a, b);
  if (operator === '≠') return !near(a, b);
  if (operator === '<') return a < b && !near(a, b);
  if (operator === '>') return a > b && !near(a, b);
  return near(a, b) || (operator === '≤' ? a < b : a > b);
}

type Relation = Extract<Statement, { kind: 'relation' }>;
type Truth = (x: number) => boolean | undefined;

const variablesOf = (statement: Relation) => [...new Set(statement.sides.flatMap((side) => side.variables))];

/** Đúng, sai, hoặc `undefined` khi có vế không xác định tại đó. */
const truthOf = (statement: Relation, name: string): Truth => (x) => {
  const values = statement.sides.map((side) => side.evaluate({ [name]: x }));
  if (!values.every(Number.isFinite)) return undefined;
  return statement.operators.every((operator, i) => holds(values[i], operator, values[i + 1]));
};

/** Lưới thử: dày quanh 0, thưa dần tới ±1000, thêm các số nguyên và bội của 1/12. */
const GRID: readonly number[] = [
  ...Array.from({ length: 3001 }, (_, i) => Math.sinh(((i - 1500) / 1500) * 7.6)),
  ...Array.from({ length: 201 }, (_, i) => i - 100),
  ...Array.from({ length: 481 }, (_, i) => (i - 240) / 12),
].sort((a, b) => a - b);

/** Nghiệm của `d(x) = 0`: chỗ đổi dấu và chỗ chạm trục (nghiệm kép). */
function zerosOf(d: (x: number) => number): readonly number[] {
  const values = GRID.map(d);
  const zeros: number[] = [];
  const keep = (x: number) => {
    const rounded = Math.round(x * 1e9) / 1e9;
    if (Math.abs(d(rounded)) <= Math.abs(d(x))) x = rounded;
    if (Math.abs(d(x)) <= 1e-7 && !zeros.some((zero) => Math.abs(zero - x) < 1e-6)) zeros.push(x);
  };
  for (let i = 1; i < GRID.length && zeros.length < 200; i += 1) {
    const [a, b, fa, fb] = [GRID[i - 1], GRID[i], values[i - 1], values[i]];
    if (fb === 0) keep(b);
    else if (fa * fb < 0) {
      let [low, high] = [a, b];
      for (let k = 0; k < 60; k += 1) {
        const middle = (low + high) / 2;
        if (d(low) * d(middle) <= 0) high = middle;
        else low = middle;
      }
      keep((low + high) / 2);
    } else if (i + 1 < GRID.length && Math.abs(fb) < Math.abs(fa) && Math.abs(fb) < Math.abs(values[i + 1]) && fb * values[i + 1] > 0) {
      let [low, high] = [a, GRID[i + 1]];
      for (let k = 0; k < 80; k += 1) {
        const [left, right] = [low + (high - low) / 3, high - (high - low) / 3];
        if (Math.abs(d(left)) < Math.abs(d(right))) high = right;
        else low = left;
      }
      keep((low + high) / 2);
    }
  }
  return zeros;
}

const boundariesOf = (statement: Relation, name: string) =>
  statement.sides.slice(1).flatMap((side, i) => zerosOf((x) => side.evaluate({ [name]: x }) - statement.sides[i].evaluate({ [name]: x })));

/** Mệnh đề một biến đã đọc: cách thử đúng sai, điểm cần thử, và có phải dạng đã giải xong. */
interface Claim {
  readonly variable: string;
  readonly family: 'equation' | 'inequality';
  readonly truth: Truth;
  readonly points: () => readonly number[];
  readonly solved: boolean;
  readonly indexed: boolean;
}

function claimOf(statement: Statement): Claim | undefined {
  if (statement.kind === 'solved') {
    const { variable, values, indexed } = statement;
    return { variable, family: 'equation', truth: (x) => values.some((value) => near(x, value)), points: () => values, solved: true, indexed };
  }
  if (statement.kind !== 'relation' || statement.operators.includes('≠')) return undefined;
  const names = variablesOf(statement);
  if (names.length !== 1) return undefined;
  const equations = statement.operators.filter((operator) => operator === '=').length;
  if (equations && equations !== statement.operators.length) return undefined;
  const [left] = statement.texts;
  return {
    variable: names[0],
    family: equations ? 'equation' : 'inequality',
    truth: truthOf(statement, names[0]),
    points: () => boundariesOf(statement, names[0]),
    solved: !equations && statement.sides.length === 2 && left === names[0] && statement.sides[1].variables.length === 0,
    indexed: false,
  };
}

/** Điểm đầu tiên thỏa `when`, lấy trong các nghiệm, mút và lưới thử (bỏ điểm lưới sát nghiệm). */
function witness(claims: readonly Claim[], when: (x: number) => boolean): number | undefined {
  const special = claims.flatMap((claim) => claim.points());
  return special.find(when) ?? GRID.find((x) => special.every((point) => Math.abs(point - x) > 1e-2) && when(x));
}

/** Giá trị của các biến khi thử hằng đẳng thức nhiều biến. */
const PROBES = [-2.7, -1.3, -0.4, 0.6, 1.9, 3.2, 5.5];

/** Hai biểu thức bằng nhau ở mọi điểm thử; `undefined` khi không đủ điểm cùng xác định. */
function identical(a: MathExpression, b: MathExpression, pinned?: string): boolean | undefined {
  const names = [...new Set([...a.variables, ...b.variables])];
  let tested = 0;
  for (let round = 0; round < PROBES.length * 2; round += 1) {
    const scope = Object.fromEntries(
      names.map((name, i) => [name, pinned && name !== pinned ? 0 : PROBES[(round + i * 3 + Math.floor(round / PROBES.length) * i) % PROBES.length]]),
    );
    const [x, y] = [a.evaluate(scope), b.evaluate(scope)];
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    tested += 1;
    if (!near(x, y)) return false;
  }
  return tested >= 2 ? true : undefined;
}

/**
 * Đẳng thức trong một bước được coi là lời khẳng định hằng đẳng thức khi một vế có ngoặc, vế kia đã khai triển,
 * hai vế cùng các biến và: lý do nói vậy, hoặc hai vế trùng nhau mỗi khi chỉ một biến khác 0 (khai triển thiếu hạng tử chéo).
 */
function identityClaim({ sides, operators, texts }: Relation, reason: string): boolean | undefined {
  if (sides.length !== 2 || operators[0] !== '=') return undefined;
  const [a, b] = sides;
  const names = a.variables;
  if (names.length === 0 || names.length !== b.variables.length || !names.every((name) => b.variables.includes(name))) return undefined;
  const same = identical(a, b);
  if (same) return true;
  const factored = texts.map((text) => text.includes('('));
  if (same === undefined || factored[0] === factored[1]) return undefined;
  return IDENTITY.test(reason) || (names.length > 1 && names.every((name) => identical(a, b, name))) ? false : undefined;
}

const shown = (name: string, value: number) => `${name} = ${formatNumberVi(value, 4)}`;

interface Read {
  readonly step: number;
  readonly reason: string;
  readonly statement: Statement;
  readonly claim?: Claim;
}

export function reviewDerivation(steps: readonly DerivationBoardStep[]): DerivationReview {
  const reads: Read[] = steps.flatMap(({ expression, reason = '' }, step) =>
    readStatements(expression).map((statement) => ({ step, reason, statement, claim: claimOf(statement) })),
  );
  const issues = new Map<number, string>();
  const checked = new Set<number>();
  const fail = (step: number, message: string) => {
    if (!issues.has(step)) issues.set(step, message);
  };
  const first = reads[0]?.claim;
  /** Các mệnh đề chưa giải xong đã gặp, để nhận ra chỗ tách trường hợp. */
  const earlier = new Map<string, Claim[]>();

  /** Mệnh đề làm gốc để so, theo biến và loại (phương trình hay bất phương trình). */
  const bases = new Map<string, { claim: Claim; group: Claim[]; groupStep: number; groupReason: string; base?: Claim }>();

  /** Nghiệm của gốc không được mất: phải còn ở nhóm kết luận hoặc ở một bước sau. */
  const closeGroup = (key: string, after: number) => {
    const state = bases.get(key);
    if (!state?.base || state.group.length === 0) return;
    const { base, group, groupStep, groupReason } = state;
    state.group = [];
    if (NARROWING.test(groupReason)) return;
    const later = reads.slice(after).filter(({ reason }) => !CONDITION.test(reason));
    // Bước sau không đọc được mà có nhắc biến này thì không khẳng định là mất nghiệm.
    const vague = later.some(({ statement, claim }) => !claim && statement.kind !== 'definition' && mentions(statement, base.variable));
    if (vague) return;
    const lost = witness(
      [base, ...group],
      (x) =>
        base.truth(x) === true &&
        group.every((claim) => claim.truth(x) === false) &&
        !later.some(({ claim }) => claim?.variable === base.variable && claim.truth(x) === true) &&
        // Nghiệm đã được kết luận ở trên thì không mất.
        !reads.some(({ claim }) => claim?.solved && claim.variable === base.variable && claim.truth(x) === true) &&
        (first?.variable !== base.variable || first.truth(x) !== false),
    );
    if (lost !== undefined) fail(groupStep, `Bước này làm mất nghiệm ${shown(base.variable, lost)}.`);
  };

  reads.forEach(({ step, reason, statement, claim }, index) => {
    if (statement.kind === 'relation') {
      // Các vế chỉ gồm số phải thỏa dấu giữa chúng: `3 < 5`, `Δ = 25 − 24 = 1`.
      const values = statement.sides.map((side) => (side.variables.length === 0 ? side.evaluate({}) : Number.NaN));
      statement.operators.forEach((operator, i) => {
        if (!Number.isFinite(values[i]) || !Number.isFinite(values[i + 1])) return;
        checked.add(step);
        if (!holds(values[i], operator, values[i + 1])) fail(step, `Hệ thức "${steps[step].expression}" không đúng.`);
      });
      const identity = identityClaim(statement, reason);
      if (identity !== undefined) checked.add(step);
      if (identity === false) fail(step, `Hai vế của "${steps[step].expression}" không bằng nhau.`);
    }

    const previous = reads[index - 1]?.statement;
    if (statement.kind === 'expression' && statement.continued && previous) {
      const before =
        previous.kind === 'expression' ? previous.body : previous.kind === 'relation' ? previous.sides[previous.sides.length - 1] : previous.kind === 'definition' ? previous.body : undefined;
      if (before && (statement.body.variables.length > 0 || before.variables.length === 0)) {
        const same = identical(before, statement.body);
        if (same !== undefined) checked.add(step);
        if (same === false) fail(step, 'Biểu thức sau dấu "=" không bằng biểu thức ở bước trước.');
      }
    }
    if (statement.kind === 'definition') {
      const before = reads.slice(0, index).reverse().find((item) => item.statement.kind === 'definition' && item.statement.name === statement.name);
      const body = before?.statement.kind === 'definition' ? before.statement.body : undefined;
      const names = statement.body.variables;
      if (body && body.variables.length === names.length && names.every((name) => body.variables.includes(name))) {
        const same = identical(body, statement.body);
        if (same !== undefined) checked.add(step);
        if (same === false) fail(step, `"${statement.name}" ở bước này không bằng "${statement.name}" ở bước trước.`);
      }
    }

    if (!claim || CONDITION.test(reason)) return;
    // Nghiệm kết luận phải thỏa phương trình ban đầu, trừ khi bước sau loại nó.
    if (statement.kind === 'solved' && index > 0 && first?.variable === claim.variable) {
      const kept = reads.slice(index + 1).map((item) => item.statement);
      const wrong = statement.values.find(
        (value) => first.truth(value) !== true && !kept.some((item) => item.kind === 'solved' && item.variable === claim.variable && !item.values.some((v) => near(v, value))),
      );
      if (wrong !== undefined) {
        checked.add(step);
        fail(step, `${shown(claim.variable, wrong)} không thỏa phương trình ở bước 1.`);
      }
    }

    const key = `${claim.variable}/${claim.family}`;
    const seen = earlier.get(key) ?? [];
    if (!claim.solved) earlier.set(key, [...seen, claim]);
    const state = bases.get(key);
    if (!state) {
      bases.set(key, { claim, group: [], groupStep: step, groupReason: '' });
      return;
    }
    // `x_1 = 2` rồi `x_2 = 3` không có phương trình gốc: là hai nghiệm, không phải phép biến đổi.
    const base = state.base ?? state.claim;
    if (claim.indexed && base.indexed) return;
    checked.add(step);
    // Tách trường hợp: `(x−2)(x−3) = 0`, rồi `x − 2 = 0`, sau đó quay lại `x − 3 = 0`.
    const otherCase =
      !claim.solved &&
      seen.some(
        (old) =>
          old !== base &&
          witness([old, claim], (x) => claim.truth(x) === true && old.truth(x) === false) === undefined &&
          witness([old, claim], (x) => old.truth(x) === true && claim.truth(x) === false) !== undefined,
      );
    if (otherCase && witness([base, claim], (x) => claim.truth(x) === true && base.truth(x) === false) !== undefined) {
      closeGroup(key, index);
      // Gốc của các kết luận tiếp theo là hợp của những trường hợp đã xét.
      const cases: Claim = {
        ...claim,
        truth: (x) => claim.truth(x) === true || base.truth(x) === true,
        points: () => [...claim.points(), ...base.points()],
      };
      bases.set(key, { claim: cases, group: [], groupStep: step, groupReason: '' });
      return;
    }
    const gained = witness([base, claim], (x) => claim.truth(x) === true && base.truth(x) === false);
    const allowed = claim.family === 'equation' && (statement.implied || CONSEQUENCE.test(reason));
    if (gained !== undefined && !allowed) fail(step, `${shown(claim.variable, gained)} thỏa bước này nhưng không thỏa bước trước.`);

    if (claim.solved) {
      // Các kết luận liền nhau (x = 2 rồi x = 3) gộp lại mới đủ tập nghiệm.
      if (state.group.length === 0) {
        state.base = base;
        state.groupStep = step;
        state.groupReason = '';
      }
      state.group.push(claim);
      state.groupReason += ` ${reason}`;
      return;
    }
    closeGroup(key, index);
    state.base = base;
    state.group = [claim];
    state.groupStep = step;
    state.groupReason = reason;
    closeGroup(key, index + 1);
    bases.set(key, { claim, group: [], groupStep: step, groupReason: '' });
  });
  for (const key of bases.keys()) closeGroup(key, reads.length);

  const unverified = steps.flatMap((_, step) => {
    if (checked.has(step)) return [];
    const own = reads.filter((item) => item.step === step);
    // Bước đầu là đề bài: chỉ nêu khi đó là hệ thức mà hình không thử được.
    const given = step === 0 && own.every(({ statement, claim }) => claim || statement.kind === 'definition' || statement.kind === 'expression');
    return given ? [] : [step];
  });
  return { issues: [...issues].map(([step, message]) => ({ step, message })).sort((a, b) => a.step - b.step), unverified };
}

function mentions(statement: Statement, name: string): boolean {
  if (statement.kind === 'relation') return variablesOf(statement).includes(name);
  if (statement.kind === 'expression') return statement.body.variables.includes(name);
  if (statement.kind === 'unknown') return statement.text.replace(/\\[A-Za-z]+/g, '').includes(name);
  return statement.kind === 'solved' && statement.variable === name;
}
