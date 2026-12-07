export {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
} from './core/config.js';
export { FastCalcContext, createContext, defaultContext } from './core/context.js';
export * from './core/factories.js';
export * from './compute/index.js';
export {
  BigRatMath,
  classifyNumber,
  isInNumberSet,
  evaluateExact,
  simplifyRadical,
} from './compute/exact.js';
export {
  createIntervalSet,
  computeIntervalOp,
} from './compute/intervals.js';
export {
  simplifyExpression,
  expandExpression,
  formatLatex,
  createPolynomial,
  computePolynomial,
  computePolynomialOp,
} from './compute/algebra.js';
export {
  solveEquation,
  solveInequality,
  solveSystem,
} from './compute/equations.js';
export {
  solveExpLogEquation,
  solveExpLogInequality,
} from './compute/exp-log.js';
export {
  computeCoord2D,
  computeLineParabola,
  computeAlgebraicExtremum,
  verifyInequality,
} from './compute/elementary.js';
export {
  computeQuadraticSignCondition,
  computeLinearFeasibleRegion,
  solveLinearProgram2D,
} from './compute/linear-programming.js';
export {
  convertAngle,
  computePeriod,
  transformTrig,
  solveTrigEquation,
} from './compute/trigonometry.js';
export {
  createSequence,
  computeSequenceAnalysis,
  computeProgression,
  computeFiniteDifferences,
  transformSequence,
  convertRepeatingDecimal,
  checkProgression,
  computeSequenceSum,
  findSequenceIndex,
  verifyInduction,
  computeIterativeSequence,
  solveLinearFractionalSequence,
  computeStolzLimit,
  computeRiemannLimit,
  computeSequenceAsymptotic,
} from './compute/sequences.js';
export {
  computeComplex,
  computeComplexLocus,
} from './compute/complex.js';
export {
  computeContinuousDistribution,
  welfordStats,
} from './compute/probability.js';
export * from './compute/finance.js';
export * from './compute/theorems-poly.js';
export * from './compute/series.js';
export {
  encodeJson,
  decodeJson,
  exportTable,
  exportDelimited,
  buildVariationModel,
  buildSignTable,
  buildPiecewiseTable,
  type VariationModel,
} from './serialization/index.js';
export {
  parseExpression,
  evaluateAst,
  compileExpression,
  extractVariables,
  MAX_EXPRESSION_LENGTH,
  MAX_AST_DEPTH,
  type ExprNode,
} from './internal/parser/index.js';
export {
  FastCalcError,
  FASTCALC_ERROR_CODES,
  isFastCalcError,
  isFastCalcErrorCode,
} from './errors/index.js';
export { buildScene, createSceneBuilder } from './ir/index.js';
export { renderSvg, SvgDriver } from './drivers/svg/index.js';
export { renderCanvas, CanvasDriver } from './drivers/canvas/index.js';
export type * from './types/index.js';
