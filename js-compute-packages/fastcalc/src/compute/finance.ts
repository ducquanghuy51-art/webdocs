import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
} from '../internal/validation/index.js';

export interface SimpleInterestOptions {
  readonly principal?: number | undefined;
  readonly rate?: number | undefined;
  readonly time?: number | undefined;
  readonly amount?: number | undefined;
}

export interface SimpleInterestResult {
  readonly kind: 'simple-interest';
  readonly principal: number;
  readonly rate: number;
  readonly time: number;
  readonly interest: number;
  readonly amount: number;
}

/** Simple interest A = P(1 + r*t) with forward evaluation and inverse solving for P, r, or t. */
export function computeSimpleInterest(options: SimpleInterestOptions): SimpleInterestResult {
  const op = 'computeSimpleInterest';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['principal', 'rate', 'time', 'amount'], op);

  let P = options.principal !== undefined ? validateFinite(options.principal, op, 'principal') : undefined;
  let r = options.rate !== undefined ? validateFinite(options.rate, op, 'rate') : undefined;
  let t = options.time !== undefined ? validateFinite(options.time, op, 'time') : undefined;
  let A = options.amount !== undefined ? validateFinite(options.amount, op, 'amount') : undefined;

  if (P !== undefined && r !== undefined && t !== undefined) {
    A = P * (1 + r * t);
  } else if (A !== undefined && r !== undefined && t !== undefined && P === undefined) {
    const factor = 1 + r * t;
    if (Math.abs(factor) < 1e-12) throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, '1 + r*t cannot be zero.');
    P = A / factor;
  } else if (A !== undefined && P !== undefined && t !== undefined && r === undefined) {
    if (Math.abs(P * t) < 1e-12) throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'P*t cannot be zero.');
    r = (A / P - 1) / t;
  } else if (A !== undefined && P !== undefined && r !== undefined && t === undefined) {
    if (Math.abs(P * r) < 1e-12) throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'P*r cannot be zero.');
    t = (A / P - 1) / r;
  } else {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Provide any 3 of { principal, rate, time, amount }.');
  }

  return deepFreeze({
    kind: 'simple-interest',
    principal: P,
    rate: r,
    time: t,
    interest: A - P,
    amount: A,
  });
}

export interface CompoundInterestOptions {
  readonly principal?: number | undefined;
  readonly rate?: number | undefined;
  readonly time?: number | undefined;
  readonly amount?: number | undefined;
  readonly compoundingPerYear?: number | undefined;
  readonly continuous?: boolean | undefined;
  readonly inflationRate?: number | undefined;
}

export interface CompoundInterestResult {
  readonly kind: 'compound-interest';
  readonly principal: number;
  readonly rate: number;
  readonly time: number;
  readonly compoundingPerYear: number | null;
  readonly continuous: boolean;
  readonly interest: number;
  readonly amount: number;
  readonly effectiveAnnualRate: number;
  readonly realPurchasingPower?: number | undefined;
}

/** Compound interest (discrete or continuous Pe^{rt}), EAR, inflation-adjusted purchasing power, and inverse solving. */
export function computeCompoundInterest(options: CompoundInterestOptions): CompoundInterestResult {
  const op = 'computeCompoundInterest';
  assertPlainObject(options, op);
  rejectUnknownKeys(
    options,
    ['principal', 'rate', 'time', 'amount', 'compoundingPerYear', 'continuous', 'inflationRate'],
    op,
  );

  const continuous = Boolean(options.continuous ?? false);
  const m = continuous
    ? null
    : options.compoundingPerYear !== undefined
      ? Math.max(1, Math.round(validateFinite(options.compoundingPerYear, op, 'compoundingPerYear')))
      : 1;

  let P = options.principal !== undefined ? validateFinite(options.principal, op, 'principal') : undefined;
  let r = options.rate !== undefined ? validateFinite(options.rate, op, 'rate') : undefined;
  let t = options.time !== undefined ? validateFinite(options.time, op, 'time') : undefined;
  let A = options.amount !== undefined ? validateFinite(options.amount, op, 'amount') : undefined;

  if (P !== undefined && r !== undefined && t !== undefined) {
    A = continuous ? P * Math.exp(r * t) : P * Math.pow(1 + r / m!, m! * t);
  } else if (A !== undefined && r !== undefined && t !== undefined && P === undefined) {
    P = continuous ? A * Math.exp(-r * t) : A / Math.pow(1 + r / m!, m! * t);
  } else if (A !== undefined && P !== undefined && t !== undefined && r === undefined) {
    if (P <= 0 || A <= 0 || t <= 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Solving for rate requires positive principal, amount, and time.');
    }
    r = continuous ? Math.log(A / P) / t : m! * (Math.pow(A / P, 1 / (m! * t)) - 1);
  } else if (A !== undefined && P !== undefined && r !== undefined && t === undefined) {
    if (P <= 0 || A <= 0 || r <= 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Solving for time requires positive principal, amount, and rate.');
    }
    t = continuous ? Math.log(A / P) / r : Math.log(A / P) / (m! * Math.log(1 + r / m!));
  } else {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Provide any 3 of { principal, rate, time, amount }.');
  }

  const effectiveAnnualRate = continuous ? Math.exp(r) - 1 : Math.pow(1 + r / m!, m!) - 1;
  const inf = options.inflationRate !== undefined ? validateFinite(options.inflationRate, op, 'inflationRate') : undefined;
  const realPurchasingPower = inf !== undefined ? A / Math.pow(1 + inf, t) : undefined;

  return deepFreeze({
    kind: 'compound-interest',
    principal: P,
    rate: r,
    time: t,
    compoundingPerYear: m,
    continuous,
    interest: A - P,
    amount: A,
    effectiveAnnualRate,
    ...(realPurchasingPower !== undefined ? { realPurchasingPower } : {}),
  });
}

export interface SavingsPlanOptions {
  readonly deposit?: number | undefined;
  readonly ratePerPeriod: number;
  readonly periods?: number | undefined;
  readonly targetAmount?: number | undefined;
  readonly initialPrincipal?: number | undefined;
  readonly timing?: 'end' | 'begin' | undefined;
}

export interface SavingsPlanResult {
  readonly kind: 'savings-plan';
  readonly deposit: number;
  readonly ratePerPeriod: number;
  readonly periods: number;
  readonly timing: 'end' | 'begin';
  readonly initialPrincipal: number;
  readonly totalDeposited: number;
  readonly totalInterest: number;
  readonly finalBalance: number;
}

/** Periodic savings (ordinary or annuity-due) with inverse solving for deposit or periods. */
export function computeSavingsPlan(options: SavingsPlanOptions): SavingsPlanResult {
  const op = 'computeSavingsPlan';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['deposit', 'ratePerPeriod', 'periods', 'targetAmount', 'initialPrincipal', 'timing'], op);

  const r = validateFinite(options.ratePerPeriod, op, 'ratePerPeriod');
  const timing = options.timing ?? 'end';
  if (timing !== 'end' && timing !== 'begin') {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, 'timing must be "end" or "begin".');
  }
  const p0 = options.initialPrincipal !== undefined ? validateFinite(options.initialPrincipal, op, 'initialPrincipal') : 0;
  const dueFactor = timing === 'begin' ? 1 + r : 1;

  let D = options.deposit !== undefined ? validateFinite(options.deposit, op, 'deposit') : undefined;
  let N = options.periods !== undefined ? Math.max(1, Math.round(validateFinite(options.periods, op, 'periods'))) : undefined;
  const target = options.targetAmount !== undefined ? validateFinite(options.targetAmount, op, 'targetAmount') : undefined;

  if (D !== undefined && N !== undefined) {
    const fvP0 = p0 * Math.pow(1 + r, N);
    const fvD = Math.abs(r) < 1e-12 ? D * N : D * dueFactor * ((Math.pow(1 + r, N) - 1) / r);
    const finalBalance = fvP0 + fvD;
    const totalDeposited = p0 + D * N;
    return deepFreeze({
      kind: 'savings-plan',
      deposit: D,
      ratePerPeriod: r,
      periods: N,
      timing,
      initialPrincipal: p0,
      totalDeposited,
      totalInterest: finalBalance - totalDeposited,
      finalBalance,
    });
  }

  if (target !== undefined && N !== undefined && D === undefined) {
    const fvP0 = p0 * Math.pow(1 + r, N);
    const annFactor = Math.abs(r) < 1e-12 ? N : dueFactor * ((Math.pow(1 + r, N) - 1) / r);
    D = (target - fvP0) / annFactor;
    const totalDeposited = p0 + D * N;
    return deepFreeze({
      kind: 'savings-plan',
      deposit: D,
      ratePerPeriod: r,
      periods: N,
      timing,
      initialPrincipal: p0,
      totalDeposited,
      totalInterest: target - totalDeposited,
      finalBalance: target,
    });
  }

  if (target !== undefined && D !== undefined && N === undefined) {
    if (D <= 0 || r <= 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Solving for periods requires positive deposit and ratePerPeriod.');
    }
    const coef = (D * dueFactor) / r;
    const ratio = (target + coef) / (p0 + coef);
    if (ratio <= 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Target amount cannot be reached.');
    }
    N = Math.max(1, Math.ceil(Math.log(ratio) / Math.log(1 + r)));
    const finalBalance = p0 * Math.pow(1 + r, N) + coef * (Math.pow(1 + r, N) - 1);
    const totalDeposited = p0 + D * N;
    return deepFreeze({
      kind: 'savings-plan',
      deposit: D,
      ratePerPeriod: r,
      periods: N,
      timing,
      initialPrincipal: p0,
      totalDeposited,
      totalInterest: finalBalance - totalDeposited,
      finalBalance,
    });
  }

  throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Provide { deposit, periods }, { targetAmount, periods }, or { targetAmount, deposit }.');
}

export interface LoanScheduleOptions {
  readonly principal: number;
  readonly ratePerPeriod: number;
  readonly periods: number;
  readonly method?: 'equal-payment' | 'equal-principal' | undefined;
}

export interface LoanScheduleRow {
  readonly period: number;
  readonly beginningBalance: number;
  readonly payment: number;
  readonly principalPaid: number;
  readonly interestPaid: number;
  readonly endingBalance: number;
}

export interface LoanScheduleResult {
  readonly kind: 'loan-schedule';
  readonly method: 'equal-payment' | 'equal-principal';
  readonly principal: number;
  readonly ratePerPeriod: number;
  readonly periods: number;
  readonly firstPayment: number;
  readonly lastPayment: number;
  readonly totalPayment: number;
  readonly totalInterest: number;
  readonly schedule: readonly LoanScheduleRow[];
}

/** Loan amortization schedule (equal-payment or equal-principal) ensuring final endingBalance === 0. */
export function computeLoanSchedule(options: LoanScheduleOptions): LoanScheduleResult {
  const op = 'computeLoanSchedule';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['principal', 'ratePerPeriod', 'periods', 'method'], op);

  const P = validateFinite(options.principal, op, 'principal');
  const r = validateFinite(options.ratePerPeriod, op, 'ratePerPeriod');
  const N = Math.max(1, Math.round(validateFinite(options.periods, op, 'periods')));
  const method = options.method ?? 'equal-payment';
  if (method !== 'equal-payment' && method !== 'equal-principal') {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, 'method must be "equal-payment" or "equal-principal".');
  }
  if (P <= 0 || r < 0) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'principal must be > 0 and ratePerPeriod >= 0.');
  }

  const fixedPmt =
    method === 'equal-payment'
      ? Math.abs(r) < 1e-12
        ? P / N
        : (P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1)
      : 0;
  const fixedPrin = method === 'equal-principal' ? P / N : 0;

  const schedule: LoanScheduleRow[] = [];
  let balance = P;
  let totalPayment = 0;
  let totalInterest = 0;

  for (let k = 1; k <= N; k += 1) {
    const interestPaid = balance * r;
    const isLast = k === N;
    let principalPaid = method === 'equal-payment' ? fixedPmt - interestPaid : fixedPrin;
    if (isLast) principalPaid = balance;
    const payment = principalPaid + interestPaid;
    const endingBalance = isLast ? 0 : Math.max(0, balance - principalPaid);

    schedule.push({
      period: k,
      beginningBalance: balance,
      payment,
      principalPaid,
      interestPaid,
      endingBalance,
    });
    totalPayment += payment;
    totalInterest += interestPaid;
    balance = endingBalance;
  }

  return deepFreeze({
    kind: 'loan-schedule',
    method,
    principal: P,
    ratePerPeriod: r,
    periods: N,
    firstPayment: schedule[0]!.payment,
    lastPayment: schedule[schedule.length - 1]!.payment,
    totalPayment,
    totalInterest,
    schedule,
  });
}

export interface AnnuityOptions {
  readonly principal?: number | undefined;
  readonly withdrawal?: number | undefined;
  readonly ratePerPeriod: number;
  readonly periods?: number | undefined;
  readonly timing?: 'end' | 'begin' | undefined;
  readonly cashFlows?: readonly number[] | undefined;
}

export interface AnnuityResult {
  readonly kind: 'annuity';
  readonly ratePerPeriod: number;
  readonly presentValue?: number | undefined;
  readonly maxWithdrawal?: number | undefined;
  readonly maxPeriods?: number | undefined;
  readonly endingBalance?: number | undefined;
  readonly npv?: number | undefined;
}

/** Annuity withdrawals, depletion period count, and Net Present Value (NPV) of cash flows. */
export function computeAnnuity(options: AnnuityOptions): AnnuityResult {
  const op = 'computeAnnuity';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['principal', 'withdrawal', 'ratePerPeriod', 'periods', 'timing', 'cashFlows'], op);

  const r = validateFinite(options.ratePerPeriod, op, 'ratePerPeriod');
  const timing = options.timing ?? 'end';
  const due = timing === 'begin' ? 1 + r : 1;

  if (options.cashFlows !== undefined) {
    if (!Array.isArray(options.cashFlows) || options.cashFlows.length === 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'cashFlows must be a non-empty array.');
    }
    const npv = options.cashFlows.reduce((acc, cf, t) => acc + validateFinite(cf, op, `cashFlows[${t}]`) / Math.pow(1 + r, t), 0);
    return deepFreeze({ kind: 'annuity', ratePerPeriod: r, npv });
  }

  const P = options.principal !== undefined ? validateFinite(options.principal, op, 'principal') : undefined;
  const W = options.withdrawal !== undefined ? validateFinite(options.withdrawal, op, 'withdrawal') : undefined;
  const N = options.periods !== undefined ? Math.max(1, Math.round(validateFinite(options.periods, op, 'periods'))) : undefined;

  if (P !== undefined && W !== undefined && N !== undefined) {
    const annFactor = Math.abs(r) < 1e-12 ? N : due * ((Math.pow(1 + r, N) - 1) / r);
    const endingBalance = P * Math.pow(1 + r, N) - W * annFactor;
    return deepFreeze({ kind: 'annuity', ratePerPeriod: r, presentValue: P, endingBalance });
  }

  if (P !== undefined && W !== undefined) {
    if (W <= P * r && r > 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Withdrawal is too small to deplete the fund (perpetuity).');
    }
    const maxPeriods =
      Math.abs(r) < 1e-12
        ? Math.floor(P / W)
        : Math.floor(-Math.log(1 - (P * r) / (W * due)) / Math.log(1 + r));
    return deepFreeze({ kind: 'annuity', ratePerPeriod: r, presentValue: P, maxPeriods });
  }

  if (P !== undefined && N !== undefined) {
    const maxWithdrawal =
      Math.abs(r) < 1e-12 ? P / N : (P * r * Math.pow(1 + r, N)) / (due * (Math.pow(1 + r, N) - 1));
    return deepFreeze({ kind: 'annuity', ratePerPeriod: r, presentValue: P, maxWithdrawal });
  }

  throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Provide cashFlows or valid { principal, withdrawal?, periods? }.');
}

export interface FinancialPlanSummary {
  readonly name?: string | undefined;
  readonly totalInterest?: number | undefined;
  readonly finalBalance?: number | undefined;
  readonly amount?: number | undefined;
  readonly totalPayment?: number | undefined;
}

export interface ComparePlansResult {
  readonly kind: 'financial-comparison';
  readonly goal: 'maximize-balance' | 'minimize-cost';
  readonly interestDiff: number;
  readonly balanceDiff: number;
  readonly paymentDiff: number;
  readonly betterPlan: 'A' | 'B' | 'equal';
}

/** Compare two financial plans by total interest, final balance, or total payment. */
export function compareFinancialPlans(
  planA: FinancialPlanSummary,
  planB: FinancialPlanSummary,
  options: { readonly goal?: 'maximize-balance' | 'minimize-cost' | undefined } = {},
): ComparePlansResult {
  const op = 'compareFinancialPlans';
  assertPlainObject(planA, op);
  assertPlainObject(planB, op);
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['goal'], op);

  const goal = options.goal ?? (planA.totalPayment !== undefined || planB.totalPayment !== undefined ? 'minimize-cost' : 'maximize-balance');
  const intA = planA.totalInterest ?? 0;
  const intB = planB.totalInterest ?? 0;
  const balA = planA.finalBalance ?? planA.amount ?? 0;
  const balB = planB.finalBalance ?? planB.amount ?? 0;
  const pmtA = planA.totalPayment ?? 0;
  const pmtB = planB.totalPayment ?? 0;

  const interestDiff = intA - intB;
  const balanceDiff = balA - balB;
  const paymentDiff = pmtA - pmtB;

  let betterPlan: 'A' | 'B' | 'equal' = 'equal';
  if (goal === 'maximize-balance') {
    if (Math.abs(balanceDiff) > 1e-9) betterPlan = balanceDiff > 0 ? 'A' : 'B';
  } else {
    const costDiff = pmtA !== 0 || pmtB !== 0 ? paymentDiff : interestDiff;
    if (Math.abs(costDiff) > 1e-9) betterPlan = costDiff < 0 ? 'A' : 'B';
  }

  return deepFreeze({
    kind: 'financial-comparison',
    goal,
    interestDiff,
    balanceDiff,
    paymentDiff,
    betterPlan,
  });
}
