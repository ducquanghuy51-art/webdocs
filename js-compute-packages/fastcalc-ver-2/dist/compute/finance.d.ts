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
export declare function computeSimpleInterest(options: SimpleInterestOptions): SimpleInterestResult;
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
export declare function computeCompoundInterest(options: CompoundInterestOptions): CompoundInterestResult;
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
export declare function computeSavingsPlan(options: SavingsPlanOptions): SavingsPlanResult;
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
export declare function computeLoanSchedule(options: LoanScheduleOptions): LoanScheduleResult;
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
export declare function computeAnnuity(options: AnnuityOptions): AnnuityResult;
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
export declare function compareFinancialPlans(planA: FinancialPlanSummary, planB: FinancialPlanSummary, options?: {
    readonly goal?: 'maximize-balance' | 'minimize-cost' | undefined;
}): ComparePlansResult;
