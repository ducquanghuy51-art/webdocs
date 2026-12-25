import { ELEMENT_SYMBOLS, PHYSICS_CONSTANTS } from '../core/constants.js';
import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateNonNegative,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  DecayChainResult,
  FissionFusionYieldInput,
  FissionFusionYieldResult,
  MissingNucleusSpec,
  NucleusEntity,
  RadioactiveDecayResult,
  RadioactiveSampleEntity,
  RadiometricAgeInput,
  RadiometricAgeResult,
  ReactionBalanceResult,
  ReactionEnergyInput,
  ReactionEnergyResult,
  ReactionKinematicsInput,
  ReactionKinematicsResult,
} from '../types/index.js';

function suggestSymbol(z: number, a: number): string {
  if (a === 0 && z === -1) return 'e⁻ (β⁻)';
  if (a === 0 && z === 1) return 'e⁺ (β⁺)';
  if (a === 0 && z === 0) return 'γ';
  if (a === 1 && z === 0) return 'n';
  if (a === 1 && z === 1) return 'p (¹H)';
  if (a === 4 && z === 2) return 'α (⁴He)';
  const sym = z >= 0 && z < ELEMENT_SYMBOLS.length ? ELEMENT_SYMBOLS[z] : undefined;
  return sym ? `${sym}-${a}` : `X(Z=${z},A=${a})`;
}

export function balanceNuclearReaction(
  reactants: readonly NucleusEntity[],
  knownProducts: readonly NucleusEntity[],
): ReactionBalanceResult {
  if (!Array.isArray(reactants) || reactants.length === 0) {
    throw new FastNuclearQuantumError('MISSING_FIELD', 'balanceNuclearReaction', 'reactants must be non-empty.');
  }
  if (!Array.isArray(knownProducts)) {
    throw new FastNuclearQuantumError('INVALID_INPUT', 'balanceNuclearReaction', 'knownProducts must be an array.');
  }
  for (let i = 0; i < reactants.length; i++) {
    assertKind(reactants[i], 'nucleus', 'balanceNuclearReaction', `reactants[${i}]`);
  }
  for (let i = 0; i < knownProducts.length; i++) {
    assertKind(knownProducts[i], 'nucleus', 'balanceNuclearReaction', `knownProducts[${i}]`);
  }

  const totalReactantA = reactants.reduce((acc, n) => acc + n.massNumberA, 0);
  const totalReactantZ = reactants.reduce((acc, n) => acc + n.atomicNumberZ, 0);
  const totalProductA = knownProducts.reduce((acc, n) => acc + n.massNumberA, 0);
  const totalProductZ = knownProducts.reduce((acc, n) => acc + n.atomicNumberZ, 0);

  const deltaA = totalReactantA - totalProductA;
  const deltaZ = totalReactantZ - totalProductZ;
  const isBalanced = deltaA === 0 && deltaZ === 0;

  let missingProduct: MissingNucleusSpec | null = null;
  if (!isBalanced && deltaA >= 0) {
    missingProduct = {
      atomicNumberZ: deltaZ,
      massNumberA: deltaA,
      neutronNumberN: Math.max(0, deltaA - Math.max(0, deltaZ)),
      suggestedSymbol: suggestSymbol(deltaZ, deltaA),
    };
  }

  return deepFreeze({
    kind: 'reaction-balance' as const,
    isBalanced,
    totalReactantA,
    totalReactantZ,
    totalProductA,
    totalProductZ,
    deltaA,
    deltaZ,
    missingProduct,
  });
}

const REACTION_ENERGY_KEYS = [
  'reactantMassesU',
  'productMassesU',
  'reactantBindingEnergiesMeV',
  'productBindingEnergiesMeV',
  'reactantKineticEnergiesMeV',
  'productKineticEnergiesMeV',
] as const;

export function computeReactionEnergy(input: ReactionEnergyInput): ReactionEnergyResult {
  const obj = assertPlainObject(input, 'computeReactionEnergy');
  rejectUnknownKeys(obj, REACTION_ENERGY_KEYS, 'computeReactionEnergy');

  let method: 'mass' | 'binding-energy' | 'kinetic-energy';
  let qValueMeV: number;

  if (input.reactantMassesU !== undefined && input.productMassesU !== undefined) {
    method = 'mass';
    const sumBefore = input.reactantMassesU.reduce(
      (acc, m, idx) => acc + validatePositive(m, 'computeReactionEnergy', `reactantMassesU[${idx}]`),
      0,
    );
    const sumAfter = input.productMassesU.reduce(
      (acc, m, idx) => acc + validatePositive(m, 'computeReactionEnergy', `productMassesU[${idx}]`),
      0,
    );
    qValueMeV = (sumBefore - sumAfter) * PHYSICS_CONSTANTS.u_MeV;
  } else if (
    input.reactantBindingEnergiesMeV !== undefined &&
    input.productBindingEnergiesMeV !== undefined
  ) {
    method = 'binding-energy';
    const sumBefore = input.reactantBindingEnergiesMeV.reduce(
      (acc, w, idx) => acc + validateNonNegative(w, 'computeReactionEnergy', `reactantBindingEnergiesMeV[${idx}]`),
      0,
    );
    const sumAfter = input.productBindingEnergiesMeV.reduce(
      (acc, w, idx) => acc + validateNonNegative(w, 'computeReactionEnergy', `productBindingEnergiesMeV[${idx}]`),
      0,
    );
    qValueMeV = sumAfter - sumBefore;
  } else if (
    input.reactantKineticEnergiesMeV !== undefined &&
    input.productKineticEnergiesMeV !== undefined
  ) {
    method = 'kinetic-energy';
    const sumBefore = input.reactantKineticEnergiesMeV.reduce(
      (acc, k, idx) => acc + validateNonNegative(k, 'computeReactionEnergy', `reactantKineticEnergiesMeV[${idx}]`),
      0,
    );
    const sumAfter = input.productKineticEnergiesMeV.reduce(
      (acc, k, idx) => acc + validateNonNegative(k, 'computeReactionEnergy', `productKineticEnergiesMeV[${idx}]`),
      0,
    );
    qValueMeV = sumAfter - sumBefore;
  } else {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'computeReactionEnergy',
      'Provide a matching pair of reactant/product masses, binding energies, or kinetic energies.',
      { field: 'reactantMassesU' },
    );
  }

  const qValueJ = qValueMeV * 1e6 * PHYSICS_CONSTANTS.e;
  const energyPerMoleKJ = (qValueJ * PHYSICS_CONSTANTS.N_A) / 1e3;
  const classification =
    Math.abs(qValueMeV) < 1e-6 ? 'neutral' : qValueMeV > 0 ? 'exothermic' : 'endothermic';

  return deepFreeze({
    kind: 'reaction-energy' as const,
    method,
    qValueMeV,
    qValueJ,
    classification,
    energyPerMoleKJ,
  });
}

const KINEMATICS_KEYS = [
  'massProjectileU',
  'massTargetU',
  'massProductCU',
  'massProductDU',
  'kineticProjectileMeV',
  'qValueMeV',
  'angleCDeg',
  'openingAngleDeg',
] as const;

export function computeReactionKinematics(input: ReactionKinematicsInput): ReactionKinematicsResult {
  const obj = assertPlainObject(input, 'computeReactionKinematics');
  rejectUnknownKeys(obj, KINEMATICS_KEYS, 'computeReactionKinematics');

  const mA = validatePositive(input.massProjectileU, 'computeReactionKinematics', 'massProjectileU');
  const mB = validatePositive(input.massTargetU, 'computeReactionKinematics', 'massTargetU');
  const mC = validatePositive(input.massProductCU, 'computeReactionKinematics', 'massProductCU');
  const mD = validatePositive(input.massProductDU, 'computeReactionKinematics', 'massProductDU');
  const kA = validateNonNegative(input.kineticProjectileMeV, 'computeReactionKinematics', 'kineticProjectileMeV');
  const Q = validateFinite(input.qValueMeV, 'computeReactionKinematics', 'qValueMeV');

  const thresholdKineticMeV = Q < 0 ? (-Q * (mA + mB)) / mB : 0;
  const totalOutgoingKineticMeV = kA + Q;
  if (totalOutgoingKineticMeV <= 0) {
    throw new FastNuclearQuantumError(
      'COMPUTATION_FAILED',
      'computeReactionKinematics',
      `Reaction is energetically forbidden: K_A + Q = ${totalOutgoingKineticMeV.toFixed(4)} MeV <= 0 (threshold K_th = ${thresholdKineticMeV.toFixed(4)} MeV).`,
      { field: 'kineticProjectileMeV', expected: `> ${thresholdKineticMeV.toFixed(4)}` },
    );
  }

  // Non-relativistic nuclear kinematics: p² = 2·m·K (in units of u·MeV, convert to MeV/c via sqrt(2*m*u_MeV*K))
  // Conservation: p_A = p_C + p_D, K_C + K_D = K_A + Q
  let kC: number;
  let kD: number;
  let angleCDeg: number;
  let angleDDeg: number;
  let openingAngleDeg: number;

  if (input.angleCDeg !== undefined) {
    angleCDeg = validateRange(input.angleCDeg, 0, 180, 'computeReactionKinematics', 'angleCDeg');
    const cosThetaC = Math.cos((angleCDeg * Math.PI) / 180);
    // From p_D² = p_A² + p_C² - 2·p_A·p_C·cos(thetaC)
    // mD*(total - kC) = mA*kA + mC*kC - 2*sqrt(mA*kA*mC)*cos(thetaC)*sqrt(kC)
    // => (mC + mD)*x² - [2*sqrt(mA*mC*kA)*cosThetaC]*x + [mA*kA - mD*(kA + Q)] = 0, where x = sqrt(kC)
    const A = mC + mD;
    const B = -2 * Math.sqrt(mA * mC * kA) * cosThetaC;
    const C = mA * kA - mD * totalOutgoingKineticMeV;
    const disc = B * B - 4 * A * C;
    if (disc < -1e-9) {
      throw new FastNuclearQuantumError(
        'COMPUTATION_FAILED',
        'computeReactionKinematics',
        `No real kinematic solution at angleCDeg = ${angleCDeg}° (discriminant < 0).`,
        { field: 'angleCDeg', received: angleCDeg },
      );
    }
    const sqrtDisc = Math.sqrt(Math.max(0, disc));
    const x1 = (-B + sqrtDisc) / (2 * A);
    const x2 = (-B - sqrtDisc) / (2 * A);
    const x = x1 >= 0 ? x1 : x2;
    if (x < 0) {
      throw new FastNuclearQuantumError(
        'COMPUTATION_FAILED',
        'computeReactionKinematics',
        'No non-negative root for product C kinetic energy.',
      );
    }
    kC = x * x;
    kD = totalOutgoingKineticMeV - kC;

    const pA = Math.sqrt(2 * mA * kA);
    const pC = Math.sqrt(2 * mC * kC);
    const pD = Math.sqrt(2 * mD * Math.max(0, kD));
    const sinThetaD = pD > 1e-12 ? Math.min(1, Math.max(-1, (pC * Math.sin((angleCDeg * Math.PI) / 180)) / pD)) : 0;
    const cosThetaD = pD > 1e-12 ? Math.min(1, Math.max(-1, (pA - pC * cosThetaC) / pD)) : 1;
    angleDDeg = (Math.atan2(sinThetaD, cosThetaD) * 180) / Math.PI;
    openingAngleDeg = angleCDeg + Math.abs(angleDDeg);
  } else {
    // Symmetric or specified opening angle case; default assumes K_C = K_D or symmetric masses if not specified
    // Using exact momentum conservation with angleCDeg = 90° if neither given and kA > 0, or 180° back-to-back if kA = 0
    if (kA === 0) {
      kC = (mD / (mC + mD)) * totalOutgoingKineticMeV;
      kD = (mC / (mC + mD)) * totalOutgoingKineticMeV;
      angleCDeg = 0;
      angleDDeg = 180;
      openingAngleDeg = 180;
    } else if (input.openingAngleDeg !== undefined) {
      openingAngleDeg = validateRange(input.openingAngleDeg, 0, 180, 'computeReactionKinematics', 'openingAngleDeg');
      // Assume symmetric emission if mC ≈ mD or solve for equal kinetic energies split around cos(phi)
      // pA² = pC² + pD² + 2*pC*pD*cos(phi)
      const cosPhi = Math.cos((openingAngleDeg * Math.PI) / 180);
      // Scan/bisect kC in [0, total] to satisfy f(kC) = mC*kC + mD*(T-kC) + 2*sqrt(mC*mD*kC*(T-kC))*cosPhi - mA*kA = 0
      const target = mA * kA;
      const evalF = (kc: number): number => {
        const kd = totalOutgoingKineticMeV - kc;
        return mC * kc + mD * kd + 2 * Math.sqrt(Math.max(0, mC * mD * kc * kd)) * cosPhi - target;
      };
      let foundKc: number | null = null;
      const samples = 400;
      let prevKc = 0;
      let prevVal = evalF(0);
      for (let i = 1; i <= samples; i++) {
        const curKc = (totalOutgoingKineticMeV * i) / samples;
        const curVal = evalF(curKc);
        if (prevVal === 0) {
          foundKc = prevKc;
          break;
        }
        if (prevVal * curVal <= 0) {
          let lo = prevKc;
          let hi = curKc;
          let fLo = prevVal;
          for (let it = 0; it < 60; it++) {
            const mid = 0.5 * (lo + hi);
            const fMid = evalF(mid);
            if (fLo * fMid <= 0) {
              hi = mid;
            } else {
              lo = mid;
              fLo = fMid;
            }
          }
          foundKc = 0.5 * (lo + hi);
          break;
        }
        prevKc = curKc;
        prevVal = curVal;
      }
      if (foundKc === null) {
        throw new FastNuclearQuantumError(
          'COMPUTATION_FAILED',
          'computeReactionKinematics',
          `No valid kinetic energy split for openingAngleDeg = ${openingAngleDeg}°.`,
          { field: 'openingAngleDeg', received: openingAngleDeg },
        );
      }
      kC = foundKc;
      kD = totalOutgoingKineticMeV - kC;
      const pA = Math.sqrt(2 * mA * kA);
      const pC = Math.sqrt(2 * mC * kC);
      const pD = Math.sqrt(2 * mD * kD);
      const cosC = pA > 1e-12 && pC > 1e-12 ? Math.min(1, Math.max(-1, (pA * pA + pC * pC - pD * pD) / (2 * pA * pC))) : 1;
      const cosD = pA > 1e-12 && pD > 1e-12 ? Math.min(1, Math.max(-1, (pA * pA + pD * pD - pC * pC) / (2 * pA * pD))) : 1;
      angleCDeg = (Math.acos(cosC) * 180) / Math.PI;
      angleDDeg = (Math.acos(cosD) * 180) / Math.PI;
    } else {
      // Default collinear forward scattering (thetaC = 0)
      return computeReactionKinematics({ ...input, angleCDeg: 0 });
    }
  }

  const { u_MeV } = PHYSICS_CONSTANTS;
  const momentumProjectileMeVPerC = Math.sqrt(2 * mA * u_MeV * kA);
  const momentumCMeVPerC = Math.sqrt(2 * mC * u_MeV * Math.max(0, kC));
  const momentumDMeVPerC = Math.sqrt(2 * mD * u_MeV * Math.max(0, kD));

  return deepFreeze({
    kind: 'reaction-kinematics' as const,
    kineticProjectileMeV: kA,
    qValueMeV: Q,
    totalOutgoingKineticMeV,
    kineticCMeV: kC,
    kineticDMeV: kD,
    momentumProjectileMeVPerC,
    momentumCMeVPerC,
    momentumDMeVPerC,
    angleCDeg,
    angleDDeg,
    openingAngleDeg,
    thresholdKineticMeV,
  });
}

const YIELD_KEYS = [
  'energyPerEventMeV',
  'fuelMassG',
  'molarMassGPerMol',
  'reactionsPerAtom',
  'efficiency',
] as const;

export function computeFissionFusionYield(input: FissionFusionYieldInput): FissionFusionYieldResult {
  const obj = assertPlainObject(input, 'computeFissionFusionYield');
  rejectUnknownKeys(obj, YIELD_KEYS, 'computeFissionFusionYield');

  const energyPerEventMeV = validatePositive(input.energyPerEventMeV, 'computeFissionFusionYield', 'energyPerEventMeV');
  const fuelMassG = validatePositive(input.fuelMassG, 'computeFissionFusionYield', 'fuelMassG');
  const molarMassGPerMol = validatePositive(input.molarMassGPerMol, 'computeFissionFusionYield', 'molarMassGPerMol');
  const reactionsPerAtom =
    input.reactionsPerAtom !== undefined
      ? validatePositive(input.reactionsPerAtom, 'computeFissionFusionYield', 'reactionsPerAtom')
      : 1;
  const efficiency =
    input.efficiency !== undefined
      ? validateRange(input.efficiency, 0, 1, 'computeFissionFusionYield', 'efficiency')
      : 1;

  const { N_A, e } = PHYSICS_CONSTANTS;
  const nucleiCount = (fuelMassG / molarMassGPerMol) * N_A;
  const totalEnergyMeV = nucleiCount * reactionsPerAtom * energyPerEventMeV;
  const totalEnergyJ = totalEnergyMeV * 1e6 * e;
  const totalEnergyMWh = totalEnergyJ / 3.6e9;
  const usefulEnergyJ = totalEnergyJ * efficiency;
  // Standard calorific value of coal ≈ 29.3 MJ/kg
  const equivalentCoalKg = totalEnergyJ / 29.3e6;

  return deepFreeze({
    kind: 'fission-fusion-yield' as const,
    nucleiCount,
    totalEnergyMeV,
    totalEnergyJ,
    totalEnergyMWh,
    usefulEnergyJ,
    equivalentCoalKg,
  });
}

export function computeRadioactiveDecay(
  sample: RadioactiveSampleEntity,
  elapsedTimeS: number,
): RadioactiveDecayResult {
  assertKind(sample, 'radioactive-sample', 'computeRadioactiveDecay', 'sample');
  const t = validateNonNegative(elapsedTimeS, 'computeRadioactiveDecay', 'elapsedTimeS');

  const halfLivesElapsed = t / sample.halfLifeS;
  const fractionRemaining = Math.pow(2, -halfLivesElapsed);
  const fractionDecayed = 1 - fractionRemaining;
  const remainingCountN = sample.initialCountN0 * fractionRemaining;
  const decayedCountDeltaN = sample.initialCountN0 * fractionDecayed;
  const remainingMassG = sample.initialMassG * fractionRemaining;
  const decayedMassG = sample.initialMassG * fractionDecayed;
  const activityBq = sample.decayConstantPerS * remainingCountN;
  const activityCi = activityBq / PHYSICS_CONSTANTS.Ci_Bq;
  const daughterToParentCountRatio = fractionRemaining > 0 ? fractionDecayed / fractionRemaining : Number.POSITIVE_INFINITY;

  return deepFreeze({
    kind: 'radioactive-decay' as const,
    isotope: sample.isotope,
    elapsedTimeS: t,
    halfLivesElapsed,
    fractionRemaining,
    fractionDecayed,
    remainingCountN,
    decayedCountDeltaN,
    remainingMassG,
    decayedMassG,
    activityBq,
    activityCi,
    daughterToParentCountRatio,
  });
}

const AGE_KEYS = ['halfLifeS', 'remainingFraction', 'activityRatio', 'daughterToParentRatio'] as const;

export function computeRadiometricAge(input: RadiometricAgeInput): RadiometricAgeResult {
  const obj = assertPlainObject(input, 'computeRadiometricAge');
  rejectUnknownKeys(obj, AGE_KEYS, 'computeRadiometricAge');

  const halfLifeS = validatePositive(input.halfLifeS, 'computeRadiometricAge', 'halfLifeS');
  let remainingFraction: number;
  let method: 'remaining-fraction' | 'activity-ratio' | 'daughter-parent-ratio';

  if (input.remainingFraction !== undefined) {
    remainingFraction = validateRange(input.remainingFraction, 1e-15, 1, 'computeRadiometricAge', 'remainingFraction');
    method = 'remaining-fraction';
  } else if (input.activityRatio !== undefined) {
    remainingFraction = validateRange(input.activityRatio, 1e-15, 1, 'computeRadiometricAge', 'activityRatio');
    method = 'activity-ratio';
  } else if (input.daughterToParentRatio !== undefined) {
    const ratio = validateNonNegative(input.daughterToParentRatio, 'computeRadiometricAge', 'daughterToParentRatio');
    remainingFraction = 1 / (1 + ratio);
    method = 'daughter-parent-ratio';
  } else {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'computeRadiometricAge',
      'Provide remainingFraction, activityRatio, or daughterToParentRatio.',
      { field: 'remainingFraction' },
    );
  }

  const halfLivesElapsed = -Math.log2(remainingFraction);
  const ageS = halfLivesElapsed * halfLifeS;

  return deepFreeze({
    kind: 'radiometric-age' as const,
    ageS,
    ageDays: ageS / PHYSICS_CONSTANTS.day_s,
    ageYears: ageS / PHYSICS_CONSTANTS.year_s,
    halfLivesElapsed,
    remainingFraction,
    method,
  });
}

export function computeDecayChain(
  parent: NucleusEntity,
  daughter: NucleusEntity,
): DecayChainResult {
  assertKind(parent, 'nucleus', 'computeDecayChain', 'parent');
  assertKind(daughter, 'nucleus', 'computeDecayChain', 'daughter');

  const deltaA = parent.massNumberA - daughter.massNumberA;
  if (deltaA < 0 || deltaA % 4 !== 0) {
    throw new FastNuclearQuantumError(
      'COMPUTATION_FAILED',
      'computeDecayChain',
      `Mass number difference ΔA = ${deltaA} must be a non-negative multiple of 4 for α/β decay chain.`,
      { field: 'daughter', expected: '(A_parent - A_daughter) % 4 === 0', received: deltaA },
    );
  }

  const alphaCount = deltaA / 4;
  // Z_parent = Z_daughter + 2*alpha - betaMinus + betaPlus
  const netBeta = 2 * alphaCount - (parent.atomicNumberZ - daughter.atomicNumberZ);
  const betaMinusCount = netBeta > 0 ? netBeta : 0;
  const betaPlusCount = netBeta < 0 ? -netBeta : 0;
  const netBetaType = betaMinusCount > 0 ? 'beta-minus' : betaPlusCount > 0 ? 'beta-plus' : 'none';

  const parts: string[] = [];
  if (alphaCount > 0) parts.push(`${alphaCount}α`);
  if (betaMinusCount > 0) parts.push(`${betaMinusCount}β⁻`);
  if (betaPlusCount > 0) parts.push(`${betaPlusCount}β⁺`);
  const emissions = parts.length > 0 ? ` + ${parts.join(' + ')}` : '';
  const equation = `${parent.massNumberA}${parent.symbol}(Z=${parent.atomicNumberZ}) → ${daughter.massNumberA}${daughter.symbol}(Z=${daughter.atomicNumberZ})${emissions}`;

  return deepFreeze({
    kind: 'decay-chain' as const,
    parentSymbol: `${parent.symbol}-${parent.massNumberA}`,
    daughterSymbol: `${daughter.symbol}-${daughter.massNumberA}`,
    alphaCount,
    betaMinusCount,
    betaPlusCount,
    netBetaType,
    totalDecays: alphaCount + betaMinusCount + betaPlusCount,
    equation,
  });
}
