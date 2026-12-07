import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compareFinancialPlans,
  computeAnnuity,
  computeCompoundInterest,
  computeLoanSchedule,
  computeSavingsPlan,
  computeSimpleInterest,
} from '../src/index.js';

function assertClose(actual: number, expected: number, eps = 1e-6): void {
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${actual} ≈ ${expected}`);
}

test('Wave 19: computeSimpleInterest & computeCompoundInterest (EAR, continuous, inverse)', () => {
  const simple = computeSimpleInterest({ principal: 1000, rate: 0.05, time: 3 });
  assertClose(simple.amount, 1150, 1e-9);
  const invSimple = computeSimpleInterest({ amount: 1150, rate: 0.05, time: 3 });
  assertClose(invSimple.principal, 1000, 1e-9);

  const comp = computeCompoundInterest({ principal: 1000, rate: 0.12, time: 2, compoundingPerYear: 12 });
  assertClose(comp.effectiveAnnualRate, Math.pow(1.01, 12) - 1, 1e-9);
  assertClose(comp.amount, 1000 * Math.pow(1.01, 24), 1e-6);

  const cont = computeCompoundInterest({ principal: 1000, rate: 0.05, time: 2, continuous: true });
  assertClose(cont.amount, 1000 * Math.exp(0.1), 1e-6);
});

test('Wave 19: computeSavingsPlan, computeLoanSchedule, computeAnnuity & compareFinancialPlans', () => {
  const sav = computeSavingsPlan({ deposit: 100, ratePerPeriod: 0.01, periods: 12 });
  assertClose(sav.finalBalance, 100 * ((Math.pow(1.01, 12) - 1) / 0.01), 1e-6);

  const loan = computeLoanSchedule({ principal: 12000, ratePerPeriod: 0.01, periods: 12, method: 'equal-payment' });
  assert.equal(loan.schedule.length, 12);
  assert.equal(loan.schedule[11]!.endingBalance, 0);

  const ann = computeAnnuity({ cashFlows: [-1000, 600, 600], ratePerPeriod: 0.1 });
  assertClose(ann.npv!, -1000 + 600 / 1.1 + 600 / 1.21, 1e-6);

  const cmp = compareFinancialPlans(
    { name: 'A', finalBalance: 1200 },
    { name: 'B', finalBalance: 1150 },
  );
  assert.equal(cmp.betterPlan, 'A');
  assertClose(cmp.balanceDiff, 50, 1e-9);
});
